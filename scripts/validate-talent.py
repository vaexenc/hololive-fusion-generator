"""Check a talent's entry in src/data/talents.ts against its image files.

Usage: python scripts/validate-talent.py [talent-id ...]
With no ids, checks every talent. Needs Pillow (pip install pillow) and Node 24.
Exit code 1 if any talent has errors. Warnings are judgment calls, not failures.
See docs/adding-a-talent.md for what each check means.
"""
import json
import os
import re
import subprocess
import sys

from PIL import Image

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# The talents, and the names of the images that each needs, or null if its entry is too incomplete to tell.
DATA = json.loads(subprocess.run(
    ["node", "--input-type=module", "-e", """
import {talents} from "./src/data/talents.ts";
import {getImageNames} from "./src/lib/images.ts";
const images = {};
for (const id in talents) {
    try {
        images[id] = getImageNames(id);
    } catch {
        images[id] = null;
    }
}
process.stdout.write(JSON.stringify({talents, images}));
"""],
    cwd=root, stdout=subprocess.PIPE, encoding="utf-8", check=True).stdout)
TALENTS, IMAGES = DATA["talents"], DATA["images"]
IMG = os.path.join(root, "static/images/talents")
PALETTE = ["hair", "body", "etc"]
HEX = re.compile(r"^#[0-9a-fA-F]{6}$")
MASK = re.compile(r"(hair|body|etc)-\d+")
# The images without transparency. All others need an alpha channel.
OPAQUE = re.compile(r"original|base|medium|small|(mouth-blend|nose)-(sub|add)")
SIZES = {"tonal-base": (1000, 1000), "medium": (500, 500), "small": (100, 100)}


def check(tid):
    errs, warns = [], []
    t = TALENTS[tid]
    first, second = t["first"], t["second"]
    names = IMAGES[tid] or []
    if not names:
        errs.append("the entry is too incomplete to tell which images it needs (pnpm exec tsc -b says what is missing)")
    images = {}
    for name in names:
        path = os.path.join(IMG, tid, f"{name}.webp")
        if os.path.exists(path):
            images[name] = Image.open(path)
        else:
            errs.append(f"missing {tid}/{name}.webp (a missing image makes the fusion hang silently)")

    surname = ("last", "lastBefore", "lastAfter")
    single_name = all(t["name"].get(k) == "" for k in surname)
    for k in (*surname, "first", "firstBefore", "firstAfter"):
        if single_name and k in surname:
            continue
        v = t["name"].get(k)
        if not v:
            errs.append(f"name.{k} missing")
        elif k in ("first", "last"):
            if v[0].isupper():
                warns.append(f"name.{k} {v!r} should start lowercase")
        elif single_name and k == "firstAfter":
            # Ends a single-name fusion, so it keeps the name's capitals: "RyS".
            full = t["name"]["first"]
            if v.lower() in full.lower() and v not in full:
                warns.append(f"name.{k} {v!r} should keep the capitals of {full!r}")
        elif v != v.lower():
            warns.append(f"name.{k} {v!r} should be lowercase")

    base = images.get("base")
    if second.get("reuseBase") and base and base.size != (1000, 1000):
        errs.append("reuseBase needs a 1000x1000 base")
    for name, im in images.items():
        if OPAQUE.fullmatch(name):
            if im.mode != "RGB":
                warns.append(f"{tid}/{name}.webp is {im.mode}, existing talents use RGB")
        elif im.mode != "RGBA":
            errs.append(f"{tid}/{name}.webp is {im.mode}, needs an alpha channel")
        size = SIZES.get(name)
        if base and (name == "original" or MASK.fullmatch(name)):
            size = base.size
        if size and im.size != size:
            errs.append(f"{tid}/{name}.webp is {im.size}, expected {size}")

    for kind in PALETTE:
        palettes = first.get("palettes", {}).get(kind)
        if not palettes:
            errs.append(f"first.palettes.{kind} missing or empty")
        for cols in palettes or []:
            if len(cols) != 7 or not all(HEX.match(c) for c in cols):
                errs.append(f"first.palettes.{kind} palette invalid: {cols}")
        for i, mask in enumerate(second.get("masks", {}).get(kind, [])):
            cols = mask.get("palette")
            if cols is not None and (len(cols) != 7 or not all(HEX.match(c) for c in cols)):
                errs.append(f"second.masks.{kind}[{i}] palette invalid: {cols}")
    for name, im in images.items():
        if not MASK.fullmatch(name) or im.mode != "RGBA":
            continue
        pixels = getattr(im, "get_flattened_data", im.getdata)()
        # A mask can be see-through all over, like Niko's lenses.
        px = [p for p in pixels if p[3] > 200] or [p for p in pixels if p[3] > 50]
        if not px:
            errs.append(f"{name} has no visible pixels")
            continue
        sat = max(max(p[:3]) - min(p[:3]) for p in px)
        if sat > 4:
            warns.append(f"{name} not grayscale (max saturation {sat})")

    def check_blend_layers(kind):
        layers = [images.get(name) for name in names if name.startswith(kind + "-")]
        if not layers or any(im is None for im in layers):
            return
        if len({im.size for im in layers}) > 1:
            errs.append(f"{kind} images differ in size (draw.ts asserts they match)")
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
    if m and not any(m.get(flag) for flag in ("hasSub", "hasAdd", "hasCutout")):
        errs.append("first.mouth has none of hasSub/hasAdd/hasCutout")
    check_blend_layers("mouth")
    check_blend_layers("nose")
    if first.get("nose") and not m:
        warns.append("nose is only drawn when a mouth exists")
    e = first.get("eyes")
    if e:
        left, right = images.get("eye-left"), images.get("eye-right")
        if left and right and left.size != right.size:
            errs.append("eye-left and eye-right differ in size")
        if not 0 <= e["xLeft"] < e["xRight"] <= 1:
            errs.append(f"eyes xLeft/xRight out of order: {e['xLeft']}, {e['xRight']}")

    need =["faceCenterX", "mouth.y", "mouth.width", "nose.y",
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
    on_disk = set(os.listdir(folder)) if names and os.path.isdir(folder) else set()
    for extra in sorted(on_disk - {f"{name}.webp" for name in names}):
        warns.append(f"unreferenced file {tid}/{extra} (missing mask or has* flag?)")
    return errs, warns


ids = sys.argv[1:] or list(TALENTS)
failed = False
for tid in ids:
    if tid not in TALENTS:
        print(f"{tid}: not in talents.ts")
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
