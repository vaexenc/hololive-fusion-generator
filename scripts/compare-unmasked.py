"""List the places outside a talent's masks where tonal-base doesn't look like original.

Usage: python scripts/compare-unmasked.py <talent-id> ...
The unmasked parts keep their original look on every fusion, outlines included. Outlines beside a colored part
easily get thicker, jagged or broken when the color is painted out. The painted-out eyes, mouth and nose
don't count. A few single pixels are normal; look at the larger groups, enlarged and next to the original.
Needs Pillow and NumPy (pip install pillow numpy) and Node 24.
"""
import sys

import numpy as np
from PIL import Image

from talents import get_image_path, load_talent

# How much a color channel has to differ, out of 255.
LIMIT = 40
CELL = 40

if len(sys.argv) < 2:
    sys.exit("Usage: python scripts/compare-unmasked.py <talent-id> ...")


def read_on_white(tid, name):
    image = Image.open(get_image_path(tid, name)).convert("RGBA")
    white = Image.new("RGBA", image.size, "white")
    white.alpha_composite(image)
    return np.asarray(white.convert("RGB")).astype(int)


for tid in sys.argv[1:]:
    masks = load_talent(tid)["masks"]
    original = read_on_white(tid, "original")
    base = read_on_white(tid, "base")
    differs = np.abs(read_on_white(tid, "tonal-base") - original).max(axis=2) > LIMIT
    differs &= np.abs(base - original).max(axis=2) <= LIMIT
    for name in masks:
        differs &= np.asarray(Image.open(get_image_path(tid, name)).convert("RGBA"))[..., 3] == 0

    print(f"{tid}: {int(differs.sum())} pixels differ")
    cells = {}
    for y, x in zip(*np.nonzero(differs)):
        cell = (int(x) // CELL * CELL, int(y) // CELL * CELL)
        cells[cell] = cells.get(cell, 0) + 1
    for (x, y), count in sorted(cells.items(), key=lambda item: -item[1])[:10]:
        if count >= 5:
            print(f"  {count:4} around x {x} to {x + CELL}, y {y} to {y + CELL}")
