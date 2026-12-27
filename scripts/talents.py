"""What the other Python scripts need to know about the talents. The names of the images come from src/lib/talentImages.ts,
which the app uses too. Needs Node 24.
"""
import json
import os
import subprocess
import sys
from functools import cache

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INCOMPLETE = "the entry is too incomplete to tell which images it needs (pnpm exec tsc -b says what is missing)"


@cache
def load_talents():
    """Every talent by id. print-talents.ts lists what is known about each. None if its entry is too incomplete."""
    script = os.path.join(ROOT, "scripts/print-talents.ts")
    return json.loads(subprocess.run(["node", script], stdout=subprocess.PIPE, encoding="utf-8", check=True).stdout)


def load_talent(tid):
    """One talent. Ends the script if there is none with this id, or if its entry is too incomplete."""
    talents = load_talents()
    if tid not in talents:
        sys.exit(f"Unknown talent: {tid} (not in src/data/talents.ts)")
    if talents[tid] is None:
        sys.exit(f"{tid}: {INCOMPLETE}")
    return talents[tid]


def get_image_path(tid, name):
    return os.path.join(ROOT, "static/images/talents", tid, name + ".webp")
