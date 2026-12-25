"""Show a talent's recolor masks and where they leave gaps.

Usage: python scripts/show-masks.py <talent-id> <out folder>
Needs Pillow and NumPy (pip install pillow numpy). Writes three pictures:
  <id>_masks-flat.png     every mask in its own color over the clean portrait, in the order they are drawn
  <id>_masks-shading.png  the grays of every mask without its alpha
  <id>_masks-partial.png  white where the masks cover the portrait only partly. That is normal along the outer
                          edges of a colored part. Lines between two colored parts are gaps.
"""
import glob
import os
import sys

import numpy as np
from PIL import Image

COLORS = [(104, 96, 238), (255, 140, 0), (0, 190, 120), (59, 190, 255), (240, 47, 83), (255, 215, 0),
          (150, 60, 30), (255, 120, 255), (90, 200, 60), (20, 20, 120), (200, 200, 200), (0, 90, 90)]
TILE = 500
COLUMNS = 4

if len(sys.argv) != 3:
    sys.exit("Usage: python scripts/show-masks.py <talent-id> <out folder>")
tid, out = sys.argv[1:]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
folder = os.path.join(root, "static/images/talents", tid)
if not os.path.isdir(folder):
    sys.exit(f"Unknown talent: {tid}")
os.makedirs(out, exist_ok=True)


def read(name):
    return np.asarray(Image.open(os.path.join(folder, name + ".webp")).convert("RGBA")).astype(float)


def save(pixels, name):
    path = os.path.join(out, f"{tid}_{name}.png")
    Image.fromarray(pixels.round().clip(0, 255).astype("uint8")).save(path)
    print(path)


names = [os.path.basename(path)[:-len(".webp")]
         for kind in ("hair", "body", "etc")
         for path in sorted(glob.glob(os.path.join(folder, kind + "-*.webp")))]
if not names:
    sys.exit(f"{tid} has no masks")
base = read("tonal-base" if os.path.exists(os.path.join(folder, "tonal-base.webp")) else "base")
opacity = base[..., 3] / 255
flat = base[..., :3].copy()
coverage = np.zeros(opacity.shape)
shading = Image.new("RGB", (COLUMNS * TILE, -(-len(names) // COLUMNS) * TILE), "#446")
for i, name in enumerate(names):
    mask = read(name)
    color = COLORS[i % len(COLORS)]
    # At the silhouette the base already carries the edge transparency, as in applyMask in src/lib/tonal.ts.
    alpha = np.minimum(1, mask[..., 3] / np.maximum(base[..., 3], 1)) * (base[..., 3] > 0)
    flat += (np.array(color) - flat) * alpha[..., None]
    coverage += alpha * (1 - coverage)
    tile = Image.fromarray(mask[..., :3].astype("uint8")).resize((TILE, TILE), Image.LANCZOS)
    shading.paste(tile, (i % COLUMNS * TILE, i // COLUMNS * TILE))
    opaque = mask[..., 3] > 200
    main = f"median gray {np.median(mask[..., 0][opaque]):.0f}" if opaque.any() else "see-through"
    print(f"{name}: color {color}, {int((alpha > 0.5).sum())} pixels, {main}")

save(flat * opacity[..., None] + 255 * (1 - opacity[..., None]), "masks-flat")
path = os.path.join(out, f"{tid}_masks-shading.png")
shading.save(path)
print(path)
partial = (coverage > 0.02) & (coverage < 0.99) & (opacity > 0)
save(partial * 255.0, "masks-partial")
