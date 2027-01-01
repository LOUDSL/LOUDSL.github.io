# Makes transparent copies of the shop's product photos for the products page.
# Run from the repo root: python3 tools/cutout.py assets/products
# (downloads from partyloud.at / images.booqablecdn.com; rewrites manifest.json)
import json, sys, io, os, urllib.request
import numpy as np
from PIL import Image, ImageFilter

SRC = os.environ.get('CUTOUT_CACHE', '/tmp/cutout-src'); OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True); os.makedirs(SRC, exist_ok=True)

def get(url):
    return json.load(urllib.request.urlopen(url))
items = []
for n in (1, 2, 3):
    d = get('https://partyloud.at/api/boomerang/items?page%5Bsize%5D=100&page%5Bnumber%5D=' + str(n))['data']
    items += d
    if len(d) < 100: break
items = [x for x in items if x['type'] in ('product_groups', 'bundles') and x['attributes']['show_in_store'] and not x['attributes']['archived']]

def dilate(m):
    o = m.copy()
    o[1:] |= m[:-1]; o[:-1] |= m[1:]; o[:, 1:] |= m[:, :-1]; o[:, :-1] |= m[:, 1:]
    return o

# white products or shaded backdrops: cutting these damages the product
KEEP = {'soundboks-4', 'beamz-cyclone400-nebel-seifenblasenmaschine-fobbles-inkl-flussigkeit', 'seifenblasemachine-beamz-b500', 'beamz-seifenblasen-extra-flussigkeit-500ml'}
manifest = {}; report = []
for x in items:
    a = x['attributes']; slug = a['slug']; url = a.get('photo_url')
    if not url or 'hochzeit' in slug: report.append((slug, 'skipped')); continue
    if slug in KEEP: report.append((slug, 'kept original')); continue
    url = url.replace('/w500/h500/', '/w800/')
    path = os.path.join(SRC, slug)
    if not os.path.exists(path):
        urllib.request.urlretrieve(url, path)
    im = Image.open(path).convert('RGBA')
    arr = np.asarray(im).astype(np.int16)
    rgb, alpha = arr[..., :3], arr[..., 3]
    # already transparent around the edges: keep as is
    border = np.concatenate([alpha[0], alpha[-1], alpha[:, 0], alpha[:, -1]])
    if (border < 20).mean() > 0.5:
        report.append((slug, 'already transparent'))
        im.save(os.path.join(OUT, slug + '.webp'), 'WEBP', quality=85); manifest[slug] = slug + '.webp'; continue
    lo, hi = rgb.min(-1), rgb.max(-1)
    whiteish = (lo >= 232) & (hi - lo <= 18)
    # background = near-white pixels connected to the border
    bg = np.zeros_like(whiteish)
    bg[0] = whiteish[0]; bg[-1] = whiteish[-1]; bg[:, 0] = whiteish[:, 0]; bg[:, -1] = whiteish[:, -1]
    while True:
        nb = dilate(bg) & whiteish
        if (nb == bg).all(): break
        bg = nb
    # gaps enclosed by the product (coiled cables, tripod legs): large, flat,
    # pure-white areas; thin highlights and shaded white surfaces stay
    pure = (lo >= 247) & (hi - lo <= 6) & ~bg
    core = pure.copy()
    for _ in range(4):
        e = core.copy()
        e[1:] &= core[:-1]; e[:-1] &= core[1:]; e[:, 1:] &= core[:, :-1]; e[:, :-1] &= core[:, 1:]
        core = e
    holes = core
    for _ in range(6):
        holes = dilate(holes) & pure
    bg = bg | holes
    edge_frac = np.concatenate([bg[0], bg[-1], bg[:, 0], bg[:, -1]]).mean()
    if edge_frac < 0.6:
        report.append((slug, 'not a white background (%.0f%% of edge)' % (edge_frac * 100))); continue
    # soft edge: pixels next to the background fade with their brightness
    a_new = np.where(bg, 0, 255).astype(np.float32)
    ring = dilate(bg) & ~bg
    light = (lo.astype(np.float32) - 180) / (255 - 180)
    a_new[ring] = np.clip(255 * (1 - light[ring]), 60, 255)
    a_img = Image.fromarray(a_new.astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))
    out = im.copy(); out.putalpha(a_img)
    out.save(os.path.join(OUT, slug + '.webp'), 'WEBP', quality=85)
    manifest[slug] = slug + '.webp'
    report.append((slug, 'cut out, %.0f%% background' % (bg.mean() * 100)))

json.dump(manifest, open(os.path.join(OUT, 'manifest.json'), 'w'), indent=1, sort_keys=True)
for r in report: print(r[1][:40].ljust(42), r[0][:70])
print(len(manifest), 'images')
