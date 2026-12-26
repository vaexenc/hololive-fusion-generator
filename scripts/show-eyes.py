"""Show a talent's eye cutouts on several skin and background colors.

Usage: python scripts/show-eyes.py <talent-id> <out.png>
Leftover skin is easy to miss on pale faces, but shows as white specks and wedges on the darker colors.
On the first color, red lines mark xLeft and xRight, which belong at the corners of the eye itself and not
at the lash tips. The blue line marks y. Needs Pillow (pip install pillow) and Node 24.
"""
import json
import os
import subprocess
import sys

from PIL import Image, ImageDraw

WIDTH = 520
GAP = 8
# Pale, tan (Flare) and brown (Sana) skin, then gray and green to see the edges.
BACKGROUNDS = [(255, 244, 236), (236, 188, 158), (203, 148, 108), (150, 156, 170), (70, 160, 80)]

if len(sys.argv) != 3:
    sys.exit("Usage: python scripts/show-eyes.py <talent-id> <out.png>")
tid, out = sys.argv[1:]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# The talent's eye positions, and the name of the image for each side, or null for an unknown talent.
data = json.loads(subprocess.run(
    ["node", "--input-type=module", "-e", """
import {getFeatureImages} from "./src/lib/images.ts";
import {getTalentById, isTalentId} from "./src/lib/talent.ts";
const id = process.argv[1];
const data = isTalentId(id) ? {eyes: getTalentById(id).first.eyes, images: getFeatureImages(id).eyes} : null;
process.stdout.write(JSON.stringify(data));
""", "--", tid],
    cwd=root, stdout=subprocess.PIPE, encoding="utf-8", check=True).stdout)
if not data:
    sys.exit(f"Unknown talent: {tid}")
eyes = data["eyes"]

rows = []
# Both sides can have the same image.
for name in dict.fromkeys(data["images"].values()):
    eye = Image.open(os.path.join(root, "static/images/talents", tid, name + ".webp")).convert("RGBA")
    height = round(eye.height * WIDTH / eye.width)
    eye = eye.resize((WIDTH, height), Image.LANCZOS)
    row = Image.new("RGB", (len(BACKGROUNDS) * (WIDTH + GAP), height + GAP), "white")
    for i, color in enumerate(BACKGROUNDS):
        panel = Image.new("RGBA", eye.size, color + (255,))
        panel.alpha_composite(eye)
        if i == 0:
            draw = ImageDraw.Draw(panel)
            for x in (eyes["xLeft"] * WIDTH, eyes["xRight"] * WIDTH):
                draw.line((x, 0, x, height), fill="red", width=2)
            draw.line((0, eyes["y"] * height, WIDTH, eyes["y"] * height), fill="blue")
        row.paste(panel.convert("RGB"), (i * (WIDTH + GAP), 0))
    rows.append(row)

sheet = Image.new("RGB", (rows[0].width, sum(row.height for row in rows)), "white")
y = 0
for row in rows:
    sheet.paste(row, (0, y))
    y += row.height
sheet.save(out)
print(out)
