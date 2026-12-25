import re, os, urllib.request, concurrent.futures

h = open('.tmp-photos/folder.html', encoding='utf-8').read()
ids = dict((name[:-4], fid) for fid, name in re.findall(r'<div class="flip-entry" id="entry-([^"]+)"[^>]*>.*?flip-entry-title">([^<]+)', h, re.S))

picks = {
    'couple-farras': 'IMG_6541',
    'couple-lily': 'IMG_6563',
    'gallery-1': 'IMG_6577',
    'gallery-2': 'IMG_6624',
    'gallery-3': 'IMG_6622',
    'gallery-4': 'IMG_6587',
    'gallery-5': 'IMG_6614',
    'gallery-6': 'IMG_6609',
    'gallery-7': 'IMG_6630',
    'gallery-8': 'IMG_6585',
    'closing': 'IMG_6626',
}
os.makedirs('.tmp-photos/full', exist_ok=True)

def fetch(kv):
    out_name, src = kv
    fid = ids[src]
    out = f'.tmp-photos/full/{out_name}.jpg'
    if os.path.exists(out) and os.path.getsize(out) > 50000:
        return out_name, os.path.getsize(out)
    url = f'https://drive.google.com/thumbnail?id={fid}&sz=w2400'
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    data = urllib.request.urlopen(req, timeout=120).read()
    open(out, 'wb').write(data)
    return out_name, len(data)

with concurrent.futures.ThreadPoolExecutor(4) as ex:
    for r in ex.map(fetch, picks.items()):
        print(r)
