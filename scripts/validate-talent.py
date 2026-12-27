"""Check a talent's image files against its entry in src/data/talents.ts. `pnpm test` checks the entry itself.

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
# The names of the images that each talent needs, or null if its entry is too incomplete to tell.
IMAGES = json.loads(subprocess.run(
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
process.stdout.write(JSON.stringify(images));
"""],
    cwd=root, stdout=subprocess.PIPE, encoding="utf-8", check=True).stdout)
IMG = os.path.join(root, "static/images/talents")
MASK = re.compile(r"(hair|body|etc)-\d+")
# The images without transparency. All others need an alpha channel.
OPAQUE = re.compile(r"original|base|medium|small|(mouth-blend|nose)-(sub|add)")
SIZES = {"base": (1000, 1000), "tonal-base": (1000, 1000), "medium": (500, 500), "small": (100, 100)}


def check(tid):
    errs, warns = [], []
    names = IMAGES[tid]
    if names is None:
        errs.append("the entry is too incomplete to tell which images it needs (pnpm exec tsc -b says what is missing)")
        return errs, warns
    images = {}
    for name in names:
        path = os.path.join(IMG, tid, f"{name}.webp")
        if os.path.exists(path):
            images[name] = Image.open(path)
        else:
            errs.append(f"missing {tid}/{name}.webp (without it, fusions don't draw)")

    base = images.get("base")
    for name, im in images.items():
        if OPAQUE.fullmatch(name):
            if im.mode != "RGB":
                warns.append(f"{tid}/{name}.webp is {im.mode}, existing talents use RGB")
        # A tonal-base can have a white background, like Coco's. WebP then leaves out the alpha channel.
        elif im.mode != "RGBA" and name != "tonal-base":
            errs.append(f"{tid}/{name}.webp is {im.mode}, needs an alpha channel")
        size = SIZES.get(name)
        if base and (name == "original" or MASK.fullmatch(name)):
            size = base.size
        if size and im.size != size:
            errs.append(f"{tid}/{name}.webp is {im.size}, expected {size}")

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

    check_blend_layers("mouth")
    check_blend_layers("nose")
    left, right = images.get("eye-left"), images.get("eye-right")
    if left and right and left.size != right.size:
        errs.append("eye-left and eye-right differ in size")

    folder = os.path.join(IMG, tid)
    on_disk = set(os.listdir(folder)) if os.path.isdir(folder) else set()
    for extra in sorted(on_disk - {f"{name}.webp" for name in names}):
        warns.append(f"unreferenced file {tid}/{extra} (missing mask or has* flag?)")
    return errs, warns


ids = sys.argv[1:] or list(IMAGES)
failed = False
for tid in ids:
    if tid not in IMAGES:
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
