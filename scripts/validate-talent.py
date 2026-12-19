"""Check a talent's JSON entry against its image files.

Usage: python scripts/validate-talent.py [talent-id ...]
With no ids, checks every talent in talents.json. Needs Pillow (pip install pillow).
Exit code 1 if any talent has errors. Warnings are judgment calls, not failures.
See docs/adding-a-talent.md for what each check means.
"""
import json
import os
import re
import sys

from PIL import Image

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TALENTS = json.load(open(os.path.join(root, "src/js/json/talents.json"), encoding="utf-8"))
IMG = os.path.join(root, "static/images/talents")
PALETTE = ["hair", "body", "etc"]
HEX = re.compile(r"^#[0-9a-fA-F]{6}$")


def check(tid):
    errs, warns = [], []
    t = TALENTS[tid]
    first, second = t["draw"]["first"], t["draw"]["second"]
    expected = set()

    def img(suffix, mode=None, size=None):
        name = f"{tid}/{suffix}.webp"
        expected.add(f"{suffix}.webp")
        path = os.path.join(IMG, tid, f"{suffix}.webp")
        if not os.path.exists(path):
            errs.append(f"missing {name} (a missing image makes the fusion hang silently)")
            return None
        im = Image.open(path)
        if mode == "rgb" and im.mode != "RGB":
            warns.append(f"{name} is {im.mode}, existing talents use RGB")
        if mode == "rgba" and im.mode != "RGBA":
            errs.append(f"{name} is {im.mode}, needs an alpha channel")
        if size and im.size != size:
            errs.append(f"{name} is {im.size}, expected {size}")
        return im

    if t.get("id") != tid:
        errs.append(f"id field {t.get('id')!r} != key {tid!r}")
    for k in ["last", "first", "lastBefore", "lastAfter", "firstBefore", "firstAfter"]:
        v = t["name"].get(k)
        if not v:
            errs.append(f"name.{k} missing")
        elif v != v.lower():
            warns.append(f"name.{k} {v!r} not lowercase (existing entries are)")

    base = img("base", "rgb")
    if "tonal" in t["draw"]:
        if t["draw"]["tonal"].get("reuseBase"):
            if base and base.size != (1000, 1000):
                errs.append("tonal rendering needs a 1000x1000 base")
        else:
            img("tonal-base", "rgba", (1000, 1000))
        for mask in t["draw"]["tonal"].get("masks", []):
            img("tonal-" + mask, "rgba", (1000, 1000))
    img("original", "rgb", base.size if base else None)
    img("medium", "rgb", (500, 500))
    img("small", "rgb", (100, 100))

    for kind in PALETTE:
        cols = first.get(kind, {}).get("colors")
        if cols is not None:
            bad = [c for c in cols if not HEX.match(c)]
            if bad or not cols:
                errs.append(f"first.{kind}.colors invalid: {cols}")
        count = second.get(kind, {}).get("count", 0)
        for i in range(count):
            im = img(f"{kind}-{i}", "rgba", base.size if base else None)
            if im is None or im.mode != "RGBA":
                continue
            pixels = getattr(im, "get_flattened_data", im.getdata)()
            px = [p for p in pixels if p[3] > 200]
            if not px:
                errs.append(f"{kind}-{i} has no opaque pixels")
                continue
            sat = max(max(p[:3]) - min(p[:3]) for p in px)
            med = sorted(sum(p[:3]) // 3 for p in px)[len(px) // 2]
            if sat > 4:
                warns.append(f"{kind}-{i} not grayscale (max saturation {sat})")
            if not 90 <= med <= 170:
                warns.append(f"{kind}-{i} median gray {med}, existing masks sit near 128")

    def check_blend_layers(kind, layers):
        if not layers or any(im is None for im in layers):
            return
        if len({im.size for im in layers}) > 1:
            errs.append(f"{kind} images differ in size (draw.js asserts they match)")
            return
        # All layers share a crop. Ignore near-black blend noise and near-zero alpha.
        w, h = layers[0].size
        margins = (w, h, w, h)
        for im in layers:
            signal = im.getchannel("A") if im.mode == "RGBA" else im.convert("RGB")
            box = signal.point(lambda v: 255 if v > 3 else 0).getbbox()
            if box:
                x, y, right, bottom = box
                margins = tuple(map(min, margins, (x, y, w - right, h - bottom)))
        if any(margins):
            warns.append(f"{kind} empty margins in pixels (left, top, right, bottom): {margins}")

    m = first.get("mouth")
    if m:
        ims = []
        for flag, suffix, mode in [("hasSub", "mouth-blend-sub", "rgb"),
                                   ("hasAdd", "mouth-blend-add", "rgb"),
                                   ("hasCutout", "mouth-cutout", "rgba")]:
            if m.get(flag):
                ims.append(img(suffix, mode))
        if not ims:
            errs.append("first.mouth has none of hasSub/hasAdd/hasCutout")
        check_blend_layers("mouth", ims)
    n = first.get("nose")
    if n:
        ims = [img(s, "rgb") for f, s in [("hasSub", "nose-sub"), ("hasAdd", "nose-add")] if n.get(f)]
        if not ims:
            errs.append("first.nose has neither hasSub nor hasAdd")
        check_blend_layers("nose", ims)
        if not m:
            warns.append("nose is only drawn when a mouth exists")
    e = first.get("eyes")
    if e:
        left = img("eye-left", "rgba")
        if e.get("areDifferent"):
            right = img("eye-right", "rgba")
            if left and right and left.size != right.size:
                errs.append("eye-left and eye-right differ in size")
        if not 0 <= e["xLeft"] < e["xRight"] <= 1:
            errs.append(f"eyes xLeft/xRight out of order: {e['xLeft']}, {e['xRight']}")

    need =["faceCenterX", "unitinu.faceChinY", "mouth.y", "mouth.width", "nose.y",
            "eyes.y", "eyes.width", "eyes.faceCenterXToEyeDistance", "eyes.sides"]
    for dotted in need:
        node = second
        for part in dotted.split("."):
            node = node.get(part) if isinstance(node, dict) else None
        if node is None:
            errs.append(f"second.{dotted} missing")
    if second.get("eyes", {}).get("sides") not in ("both", "left", "right"):
        errs.append("second.eyes.sides must be both/left/right")

    folder = os.path.join(IMG, tid)
    on_disk = set(os.listdir(folder)) if os.path.isdir(folder) else set()
    for extra in sorted(on_disk - expected):
        warns.append(f"unreferenced file {tid}/{extra} (count or has* flag too low?)")
    return errs, warns


ids = sys.argv[1:] or list(TALENTS)
failed = False
for tid in ids:
    if tid not in TALENTS:
        print(f"{tid}: not in talents.json")
        failed = True
        continue
    errs, warns = check(tid)
    status = "FAIL" if errs else ("warn" if warns else "ok")
    print(f"{tid:8} {status}")
    for x in errs:
        print(f"   ERROR {x}")
    for x in warns:
        print(f"   warn  {x}")
    failed |= bool(errs)
sys.exit(1 if failed else 0)
