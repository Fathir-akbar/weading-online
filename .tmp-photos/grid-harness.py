import glob, os, re

css = os.path.basename(glob.glob('dist/assets/index-*.css')[0])
spans = ['col-span-2 sm:row-span-2', 'row-span-2', '', '', 'sm:col-span-2', 'sm:row-span-2', 'col-span-2', 'col-span-2 sm:col-span-1 sm:row-span-2']
imgs = ''.join(f'''
  <div class="{spans[i]} h-full">
    <button class="group relative block h-full w-full overflow-hidden bg-moss/10">
      <img src="/images/gallery-{i+1}.jpg" class="h-full w-full object-cover" />
    </button>
  </div>''' for i in range(8))
html = f'''<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="assets/{css}"></head>
<body class="bg-cream"><section class="relative px-6 py-10">
<div class="mx-auto w-full max-w-3xl">
<div class="grid grid-flow-row-dense auto-rows-[8rem] grid-cols-2 gap-1.5 sm:auto-rows-[10rem] sm:grid-cols-4 sm:gap-2">{imgs}
</div></div></section></body></html>'''
open('dist/_grid.html', 'w', encoding='utf-8').write(html)
print('ok')
