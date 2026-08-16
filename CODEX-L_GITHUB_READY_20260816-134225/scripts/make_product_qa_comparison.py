from pathlib import Path
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1]
source = Image.open(Path(r"C:\Users\86134\.codex\generated_images\01a0040f-4808-74b0-843c-1c849586903d\exec-212d239d-17c3-4b75-90a8-2d7dbd1381c2.png")).convert("RGB")
captures = [
    Image.open(root / "qa-product-top.png").convert("RGB"),
    Image.open(root / "qa-product-custom.png").convert("RGB"),
    Image.open(root / "qa-product-specs.png").convert("RGB"),
]

column_width = 860
scaled = [image.resize((column_width, round(image.height * column_width / image.width)), Image.Resampling.LANCZOS) for image in captures]
right_height = sum(image.height for image in scaled)
source_width = round(source.width * right_height / source.height)
source = source.resize((source_width, right_height), Image.Resampling.LANCZOS)
header = 58
gutter = 22
canvas = Image.new("RGB", (source_width + column_width + gutter, right_height + header), "white")
canvas.paste(source, (0, header))
y = header
for image in scaled:
    canvas.paste(image, (source_width + gutter, y))
    y += image.height

draw = ImageDraw.Draw(canvas)
draw.text((15, 20), "SOURCE DESIGN SYSTEM", fill="#111111")
draw.text((source_width + gutter + 15, 20), "PRODUCT TEMPLATE IMPLEMENTATION", fill="#111111")
canvas.save(root / "product-design-comparison.png", quality=92)
