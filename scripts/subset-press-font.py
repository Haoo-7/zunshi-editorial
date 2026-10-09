"""Build a local webfont from the licensed Huiwen Mincho source."""

import argparse
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

parser = argparse.ArgumentParser()
parser.add_argument("source", type=Path)
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
characters = set("尊师纪事")

font = TTFont(args.source)
cmap = font.getBestCmap()
missing = sorted(char for char in characters if "\u4e00" <= char <= "\u9fff" and ord(char) not in cmap)
if missing:
    raise SystemExit("Missing Chinese glyphs: " + "".join(missing))

options = subset.Options()
options.flavor = "woff2"
options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]
subsetter = subset.Subsetter(options=options)
subsetter.populate(text="".join(sorted(characters)))
subsetter.subset(font)
font.flavor = "woff2"
destination = root / "public/fonts/huiwen-mincho-subset.woff2"
destination.parent.mkdir(parents=True, exist_ok=True)
font.save(destination)
print(f"{len(characters)} characters; {destination.stat().st_size:,} bytes")
