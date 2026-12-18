# Maakt van de kaartenplaat een versie met kleinere symbolen midden op de kaart (2 t/m 10 en de azen).
# De index in de hoeken en de plaatjes (B, V, H) blijven zoals ze zijn.
# Gebruik: python3 kaarten-klein.py kaarten-2.webp kaarten-2k.webp 0.72
import sys
import numpy as np
from PIL import Image
from scipy import ndimage
src, dst, S = sys.argv[1], sys.argv[2], float(sys.argv[3])
im = Image.open(src).convert('RGBA'); W, H = im.size
out = im.copy()
XS = {'L': .34, 'C': .5, 'R': .66}
LAY = {2: [('C', .2), ('C', .8)], 3: [('C', .2), ('C', .5), ('C', .8)], 4: [('L', .2), ('R', .2), ('L', .8), ('R', .8)],
       5: [('L', .2), ('R', .2), ('C', .5), ('L', .8), ('R', .8)], 6: [('L', .2), ('R', .2), ('L', .5), ('R', .5), ('L', .8), ('R', .8)],
       7: [('L', .2), ('R', .2), ('C', .35), ('L', .5), ('R', .5), ('L', .8), ('R', .8)],
       8: [('L', .2), ('R', .2), ('C', .35), ('L', .5), ('R', .5), ('C', .65), ('L', .8), ('R', .8)],
       9: [('L', .2), ('R', .2), ('L', .4), ('R', .4), ('C', .5), ('L', .6), ('R', .6), ('L', .8), ('R', .8)],
       10: [('L', .2), ('R', .2), ('C', .3), ('L', .4), ('R', .4), ('L', .6), ('R', .6), ('C', .7), ('L', .8), ('R', .8)]}
def cell(row, col): return (round(col * W / 13), round(row * H / 4), round((col + 1) * W / 13), round((row + 1) * H / 4))
def inkmask(a): return (a[..., :3].min(axis=2) < 215) & (a[..., 3] > 128)
def strong(a): return (a[..., :3].min(axis=2) < 120) & (a[..., 3] > 128)
for row in range(4):
    # het symbool komt van de 2: het bovenste, rechtopstaande symbool in het midden
    two = im.crop(cell(row, 0)); a = np.asarray(two); cw, ch = two.size
    m = inkmask(a); m[:, :int(cw * .22)] = False; m[:, int(cw * .78):] = False; m[int(ch * .5):, :] = False; m[:5, :] = False
    ys, xs = np.where(m); box = (xs.min() - 1, ys.min() - 1, xs.max() + 2, ys.max() + 2)
    pip = two.crop(box); pa = np.asarray(pip).copy(); wh = pa[..., :3].min(axis=2).astype(int)
    pa[..., 3] = np.clip(255 - wh, 0, 255) if row != 1 and row != 2 else np.clip((255 - pa[..., 1].astype(int)) * 1.25, 0, 255)      # wit wordt doorzichtig
    pip = Image.fromarray(pa, 'RGBA'); pw, ph = max(1, round(pip.width * S)), max(1, round(pip.height * S))
    up = pip.resize((pw, ph), Image.LANCZOS); down = up.rotate(180)
    bx, by = int(cw * .19), int(ch * .31)
    for col in range(9):
        c = cell(row, col); card = im.crop(c); px = np.asarray(card).copy(); ink = inkmask(px)
        lab, n = ndimage.label(strong(px)); keep = np.zeros(ink.shape, bool)
        for i, sl in enumerate(ndimage.find_objects(lab), 1):      # de index: alles wat in het hoekje begint, blijft heel
            ys, xs = sl; hoek = (xs.start < cw * .15 and ys.start < by) or (xs.stop > cw * .85 and ys.stop > ch - by)
            if hoek and xs.stop - xs.start < cw * .22 and ys.stop - ys.start < ch * .2: keep |= lab == i
            elif hoek and xs.start > 6 and ys.start > 6 and xs.stop < cw - 6 and ys.stop < ch - 6: print('let op: index zit vast aan een symbool', row, col)
        keep = ndimage.binary_dilation(keep, iterations=3)
        keep[:3, :] = keep[-3:, :] = True; keep[:, :3] = keep[:, -3:] = True
        px[~keep] = (255, 255, 255, 255); new = Image.fromarray(px, 'RGBA')
        for k, y in LAY[col + 2]:
            p = up if y <= .5 else down
            new.alpha_composite(p, (round(XS[k] * cw - pw / 2), round(y * ch - ph / 2)))
        out.paste(new, c[:2])
    # de aas: het grote symbool wordt kleiner, op dezelfde plek
    c = cell(row, 12); card = im.crop(c); px = np.asarray(card).copy(); ink = inkmask(px)
    lab, n = ndimage.label(ndimage.binary_dilation(ink, iterations=2)); sizes = ndimage.sum(np.ones(ink.shape), lab, range(1, n + 1))
    cand = [i for i, sl in enumerate(ndimage.find_objects(lab), 1) if sl[1].start > 6 and sl[0].start > 6 and sl[1].stop < cw - 6 and sl[0].stop < ch - 6]
    i = max(cand, key=lambda k: sizes[k - 1]); sl = ndimage.find_objects(lab)[i - 1]; box = (sl[1].start - 1, sl[0].start - 1, sl[1].stop + 1, sl[0].stop + 1)
    big = card.crop(box); by2 = int(ch * .31); bx2 = int(cw * .24)      # alles buiten de twee hoekvakken met de index wordt wit
    keep = np.zeros(ink.shape, bool); keep[:by2, :bx2] = True; keep[ch - by2:, cw - bx2:] = True
    keep[box[1] - 6:box[3] + 6, box[0] - 6:box[2] + 6] = False; keep[:3, :] = keep[-3:, :] = True; keep[:, :3] = keep[:, -3:] = True
    px[~keep] = (255, 255, 255, 255)
    l2, n2 = ndimage.label(inkmask(px) & ~np.pad(np.zeros((ch - 6, cw - 6), bool), 3, constant_values=True))      # losse spikkels weg
    for k, sl in enumerate(ndimage.find_objects(l2), 1):
        if (l2[sl] == k).sum() < 25: reg = px[sl]; reg[l2[sl] == k] = (255, 255, 255, 255); px[sl] = reg
    new = Image.fromarray(px, 'RGBA')
    ba = np.asarray(big).copy(); l3, n3 = ndimage.label(inkmask(ba))
    for k, sl in enumerate(ndimage.find_objects(l3), 1):
        if (l3[sl] == k).sum() < 25: reg = ba[sl]; reg[l3[sl] == k] = (255, 255, 255, 255); ba[sl] = reg
    big = Image.fromarray(ba, 'RGBA')
    s = S * .92; big = big.resize((round(big.width * s), round(big.height * s)), Image.LANCZOS)
    new.paste(big, (round(cw / 2 - big.width / 2), round(ch / 2 - big.height / 2)))
    out.paste(new, c[:2])
out.save(dst, quality=90, method=6)
