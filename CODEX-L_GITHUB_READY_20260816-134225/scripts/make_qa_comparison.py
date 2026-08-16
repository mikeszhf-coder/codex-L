from pathlib import Path
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1]
source_path = Path(r"C:\Users\86134\.codex\generated_images\01a0040f-4808-74b0-843c-1c849586903d\exec-212d239d-17c3-4b75-90a8-2d7dbd1381c2.png")
captures = [
    root / "qa-top.png",
    root / "qa-mid.png",
    root / "qa-lower.png",
    root / "qa-bottom.png",
]

source = Image.open(source_path).convert("RGB")
right_width = 900
segments = []
for path in captures:
    image = Image.open(path).convert("RGB")
    height = round(image.height * right_width / image.width)
    segments.append(image.resize((right_width, height), Image.Resampling.LANCZOS))

right_height = sum(image.height for image in segments)
left_width = round(source.width * right_height / source.height)
source = source.resize((left_width, right_height), Image.Resampling.LANCZOS)
header = 62
gutter = 24
canvas = Image.new("RGB", (left_width + right_width + gutter, right_height + header), "white")
canvas.paste(source, (0, header))
y = header
for image in segments:
    canvas.paste(image, (left_width + gutter, y))
    y += image.height

draw = ImageDraw.Draw(canvas)
draw.text((16, 20), "SOURCE: DESIGN DIRECTION 02", fill="#111111")
draw.text((left_width + gutter + 16, 20), "IMPLEMENTATION: 1440px SEGMENTED CAPTURES", fill="#111111")
canvas.save(root / "design-comparison.png", quality=92)
