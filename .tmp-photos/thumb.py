import re, os, urllib.request, concurrent.futures

h = open('.tmp-photos/folder.html', encoding='utf-8').read()
items = re.findall(r'<div class="flip-entry" id="entry-([^"]+)"[^>]*>.*?flip-entry-title">([^<]+)', h, re.S)
os.makedirs('.tmp-photos/thumbs', exist_ok=True)

def fetch(item):
    fid, name = item
    out = f'.tmp-photos/thumbs/{name[:-4]}.jpg'
    if os.path.exists(out) and os.path.getsize(out) > 1000:
        return name, True
    url = f'https://drive.google.com/thumbnail?id={fid}&sz=w480'
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        data = urllib.request.urlopen(req, timeout=30).read()
        if len(data) > 1000:
            open(out, 'wb').write(data)
            return name, True
    except Exception as e:
        return name, str(e)
    return name, False

with concurrent.futures.ThreadPoolExecutor(8) as ex:
    res = list(ex.map(fetch, items))
ok = sum(1 for _, r in res if r is True)
print(f'{ok}/{len(items)} ok')
for n, r in res:
    if r is not True:
        print(n, r)
