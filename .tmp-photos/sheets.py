import os, math
from PIL import Image, ImageDraw, ImageFont

thumbs = sorted(f for f in os.listdir('.tmp-photos/thumbs') if f.endswith('.jpg'))
os.makedirs('.tmp-photos/sheets', exist_ok=True)

cols, rows = 5, 4
cell_w, cell_h = 240, 300
per = cols * rows
try:
    font = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 18)
except Exception:
    font = ImageFont.load_default()

for s in range(math.ceil(len(thumbs) / per)):
    chunk = thumbs[s * per:(s + 1) * per]
    sheet = Image.new('RGB', (cols * cell_w, rows * cell_h), (24, 24, 24))
    d = ImageDraw.Draw(sheet)
    for i, name in enumerate(chunk):
        im = Image.open(f'.tmp-photos/thumbs/{name}').convert('RGB')
        im.thumbnail((cell_w - 12, cell_h - 34))
        x = (i % cols) * cell_w
        y = (i // cols) * cell_h
        sheet.paste(im, (x + (cell_w - im.width) // 2, y + 4))
        d.text((x + 8, y + cell_h - 26), name[:-4], fill=(255, 220, 100), font=font)
    out = f'.tmp-photos/sheets/sheet-{s+1}.jpg'
    sheet.save(out, quality=82)
    print(out, [n[:-4] for n in chunk])
