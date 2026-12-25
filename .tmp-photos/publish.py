import re, os, urllib.request
from PIL import Image

h = open('.tmp-photos/folder.html', encoding='utf-8').read()
ids = dict((name[:-4], fid) for fid, name in re.findall(r'<div class="flip-entry" id="entry-([^"]+)"[^>]*>.*?flip-entry-title">([^<]+)', h, re.S))

os.makedirs('.tmp-photos/full', exist_ok=True)
out = '.tmp-photos/full/gallery-1.jpg'
if not (os.path.exists(out) and os.path.getsize(out) > 50000):
    url = f'https://drive.google.com/thumbnail?id={ids["IMG_6577"]}&sz=w2400'
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    open(out, 'wb').write(urllib.request.urlopen(req, timeout=120).read())
    print('downloaded gallery-1', os.path.getsize(out))

os.makedirs('public/images', exist_ok=True)
plan = {
    'couple-farras': ('groom.jpg', 1200),
    'couple-lily': ('bride.jpg', 1200),
    'gallery-1': ('gallery-1.jpg', 1100),
    'gallery-2': ('gallery-2.jpg', 1100),
    'gallery-3': ('gallery-3.jpg', 1100),
    'gallery-4': ('gallery-4.jpg', 1100),
    'gallery-5': ('gallery-5.jpg', 1100),
    'gallery-6': ('gallery-6.jpg', 1100),
    'gallery-7': ('gallery-7.jpg', 1100),
    'gallery-8': ('gallery-8.jpg', 1100),
    'closing': ('closing.jpg', 1600),
}
for src, (dst, long_side) in plan.items():
    im = Image.open(f'.tmp-photos/full/{src}.jpg').convert('RGB')
    im.thumbnail((long_side, long_side), Image.LANCZOS)
    p = f'public/images/{dst}'
    im.save(p, quality=82, optimize=True, progressive=True)
    print(dst, im.size, os.path.getsize(p) // 1024, 'KB')
