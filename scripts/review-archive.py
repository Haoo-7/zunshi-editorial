"""Read-only inventory of the source collection and visual review sheets."""
import hashlib
import json
import re
from pathlib import Path

from docx import Document
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path("/Users/haoo/zunshi-website/materials/photos/尊师节实物资料汇编整理")
OUT = ROOT / "output/archive-review"
OUT.mkdir(parents=True, exist_ok=True)

catalog = []
for i, paragraph in enumerate(Document(SOURCE / "按编号顺序整理.docx").paragraphs):
    match = re.match(r"^(?:编号)?#(\d+(?:-\d+)?)\s+(.+)", paragraph.text.strip())
    if match:
        catalog.append({"id": match[1], "title": match[2], "paragraph": i})

files = sorted(
    (p for p in (SOURCE / "照片合集").iterdir() if p.suffix.lower() in {".jpg", ".jpeg", ".pdf"}),
    key=lambda p: p.name,
)
existing = {
    hashlib.sha256(p.read_bytes()).hexdigest(): p.name
    for p in (ROOT / "public/archive").iterdir() if p.is_file()
}
inventory = []
for file in files:
    digest = hashlib.sha256(file.read_bytes()).hexdigest()
    inventory.append({
        "source": file.name, "sha256": digest, "bytes": file.stat().st_size,
        "existing": existing.get(digest),
    })
(OUT / "inventory.json").write_text(
    json.dumps({"catalog": catalog, "files": inventory}, ensure_ascii=False, indent=2) + "\n"
)

font = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Unicode.ttf", 16)
images = [p for p in files if p.suffix.lower() != ".pdf"]
for offset in range(0, len(images), 20):
    sheet = Image.new("RGB", (1200, 1320), "white")
    draw = ImageDraw.Draw(sheet)
    for n, file in enumerate(images[offset:offset + 20]):
        x, y = (n % 5) * 240, (n // 5) * 330
        with Image.open(file) as image:
            image = ImageOps.exif_transpose(image).convert("RGB")
            image.thumbnail((230, 298))
            sheet.paste(image, (x + (240 - image.width) // 2, y + 25))
        draw.text((x + 6, y + 4), file.name, font=font, fill="black")
    sheet.save(OUT / f"sheet-{offset // 20 + 1:02}.jpg", quality=90)

print(json.dumps({
    "images": len(images), "pdfs": len(files) - len(images),
    "existing_exact_matches": sum(bool(x["existing"]) for x in inventory),
    "sheets": (len(images) + 19) // 20, "output": str(OUT),
}, ensure_ascii=False))
