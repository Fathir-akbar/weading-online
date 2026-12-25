import os
from PIL import Image, ImageDraw, ImageFont

names = ['IMG_6541','IMG_6542','IMG_6543','IMG_6538','IMG_6554','IMG_6563','IMG_6565','IMG_6566',
         'IMG_6575','IMG_6577','IMG_6587','IMG_6614','IMG_6617','IMG_6622','IMG_6624','IMG_6609',
         'IMG_6630','IMG_6634','IMG_6585','IMG_6626','IMG_6597','IMG_6600','IMG_6632','IMG_6588']
cols, rows = 6, 4
cw, ch = 200, 290
try:
    font = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 15)
except Exception:
    font = ImageFont.load_default()
sheet = Image.new('RGB', (cols*cw, rows*ch), (24,24,24))
d = ImageDraw.Draw(sheet)
for i, n in enumerate(names):
    im = Image.open(f'.tmp-photos/thumbs/{n}.jpg').convert('RGB')
    im.thumbnail((cw-8, ch-26))
    x, y = (i % cols)*cw, (i // cols)*ch
    sheet.paste(im, (x + (cw-im.width)//2, y+2))
    d.text((x+6, y+ch-22), n, fill=(255,220,100), font=font)
sheet.save('.tmp-photos/picks.jpg', quality=88)
print('ok')
