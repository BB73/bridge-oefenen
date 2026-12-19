# Maakt van de kaartenplaat (13 x 4 kaarten) de plaat voor de laptop:
# - in beide hoeken eerst de rang en daaronder het kleursymbool (op elke kaart even groot);
# - een subtiel lichtgrijs lijntje om het middenveld, op alle kaarten (bij boer, vrouw en heer in plaats van het zwarte kader); het houdt op voor de twee hoeken;
# - 2 t/m 10: kleinere symbolen in kolommen (7 = 2-3-2, 8 = 3-2-3), als blok rond het midden;
# - de aas: het grote symbool kleiner.
# Gebruik: python3 tools/kaarten-laptop.py kaarten-2.webp kaarten-2k.webp [symboolmaat 0.48] [hoeksymbool 1.45]
import sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
src, dst = sys.argv[1], sys.argv[2]
S = float(sys.argv[3]) if len(sys.argv) > 3 else .48
C = float(sys.argv[4]) if len(sys.argv) > 4 else 1.45
GRIJS = (208, 212, 218, 255)
im = Image.open(src).convert('RGBA'); W, H = im.size; out = im.copy()
CW, CH = round(W / 13), round(H / 4); fx, fy = CW / 180, CH / 261      # maten hieronder gelden voor een kaart van 180 x 261
PX0, PW, NB = 3, 43, 87      # hoekvak: links, breedte, onderkant
FR = (24.75, 25.25, 155.25, 235.5)      # het kader van de plaatjes
XS = {'L': .34, 'C': .5, 'R': .66}; TOP, BOT = .25, .75
KOL = {2: (0, 2, 0), 3: (0, 3, 0), 4: (2, 0, 2), 5: (2, 1, 2), 6: (3, 0, 3), 7: (2, 3, 2), 8: (3, 2, 3), 9: (3, 3, 3), 10: (4, 2, 4)}
def cell(row, col): return (round(col * W / 13), round(row * H / 4), round((col + 1) * W / 13), round((row + 1) * H / 4))
def inkmask(a): return (a[..., :3].min(axis=2) < 215) & (a[..., 3] > 128)
def strong(a): return (a[..., :3].min(axis=2) < 120) & (a[..., 3] > 128)
def alpha(img):      # wit wordt doorzichtig, de volle kleur dekkend
    a = np.asarray(img).copy(); w = 255 - a[..., :3].min(axis=2).astype(int); a[..., 3] = np.clip(w * 255 / max(1, w.max() * .9), 0, 255); return Image.fromarray(a, 'RGBA')
def uitsnede(card, mask):      # de inkt van het masker als los plaatje op doorzichtig
    ys, xs = np.where(mask); a = np.asarray(card).copy(); a[~ndimage.binary_dilation(mask, iterations=2)] = (255, 255, 255, 255)
    return alpha(Image.fromarray(a, 'RGBA').crop((xs.min() - 1, ys.min() - 1, xs.max() + 2, ys.max() + 2)))
def rang(card):      # het cijfer of de letter linksboven
    a = np.asarray(card); lab, n = ndimage.label(strong(a)); m = np.zeros(lab.shape, bool)
    for i, sl in enumerate(ndimage.find_objects(lab), 1):
        ys, xs = sl
        if xs.start < 27 * fx and 4 <= ys.start < 26 * fy and ys.stop - ys.start < .2 * CH and xs.stop - xs.start < .22 * CW and xs.start >= 1: m |= lab == i
    return uitsnede(card, m)
def ys_kolom(n, mx):      # hoogtes van n symbolen in een kolom, als de volste kolom er mx heeft
    vol = [TOP + (BOT - TOP) * i / (mx - 1) for i in range(mx)] if mx > 1 else [.5]
    if n == mx: return vol
    if n == 1: return [.5]
    if mx - n == 1: return [(vol[i] + vol[i + 1]) / 2 for i in range(n)]
    return [(vol[0] + vol[1]) / 2, (vol[-2] + vol[-1]) / 2]      # 10: twee in het midden tussen de buitenste rijen
def kader(new, face=False):      # subtiel lichtgrijs lijntje om het middenveld; het houdt op vlak voor de twee hoeken met symbool en rang
    q = 4; lay = Image.new('RGBA', (CW * q, CH * q), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    x0, y0, x1, y1 = FR[0] * fx, FR[1] * fy, FR[2] * fx, FR[3] * fy; nx, ny = (PX0 + PW + 5) * fx, (NB + 4) * fy; S4 = lambda pts: [(x * q, y * q) for x, y in pts]
    if face: d.line(S4([(x0, y0), (x1, y0), (x1, y1), (x0, y1), (x0, y0)]), fill=(255, 255, 255, 255), width=round(3.4 * fx * q), joint='curve')      # het zwarte kader gaat weg
    for pts in ([(nx, y0), (x1, y0), (x1, CH - ny)], [(CW - nx, y1), (x0, y1), (x0, ny)]): d.line(S4(pts), fill=GRIJS, width=round(1.5 * fx * q), joint='curve')
    new.alpha_composite(lay.resize((CW, CH), Image.LANCZOS)); return new
def hoekvak(sym, rk):      # eerst de rang, daaronder het symbool, allebei in het midden van het vak
    p = Image.new('RGBA', (round(PW * fx), round((NB - PX0 - 2) * fy)), (255, 255, 255, 255))
    p.alpha_composite(rk, ((p.width - rk.width) // 2, round(6 * fy))); p.alpha_composite(sym, ((p.width - sym.width) // 2, round(6 * fy) + rk.height + round(4 * fy)))
    return p
for row in range(4):
    two = im.crop(cell(row, 0)); a = np.asarray(two)
    # het telbare symbool: het bovenste, rechtopstaande symbool midden op de 2
    m = inkmask(a); m[:, :int(CW * .22)] = False; m[:, int(CW * .78):] = False; m[int(CH * .5):, :] = False; m[:5, :] = False
    pip = uitsnede(two, m); pw, ph = max(1, round(pip.width * S)), max(1, round(pip.height * S)); up = pip.resize((pw, ph), Image.LANCZOS); down = up.rotate(180)
    # het hoeksymbool: het symbool onder het cijfer van de 2
    lab, n = ndimage.label(strong(a)); hm = np.zeros(lab.shape, bool)
    for i, sl in enumerate(ndimage.find_objects(lab), 1):
        ys, xs = sl
        if xs.start < 27 * fx and 26 * fy <= ys.start < .3 * CH and xs.stop < .3 * CW: hm |= lab == i
    hs = uitsnede(two, hm); HS = round(28 * C * fy); hs = hs.resize((max(1, round(hs.width * HS / hs.height)), HS), Image.LANCZOS)
    for col in range(13):
        c = cell(row, col); card = im.crop(c); px = np.asarray(card).copy(); face = col in (9, 10, 11); patch = hoekvak(hs, rang(card))
        if face:      # het plaatje blijft; de hoeken worden vrijgemaakt, ook het grote symbool dat half onder het hoekvak zou vallen
            x1, y1 = round(68 * fx), round(NB * fy)
            px[3:y1, 3:x1] = (255, 255, 255, 255); px[CH - y1:CH - 3, CW - x1:CW - 3] = (255, 255, 255, 255)
        else: px[3:-3, 3:-3] = (255, 255, 255, 255)
        new = kader(Image.fromarray(px, 'RGBA'), face)
        new.paste(patch, (round(PX0 * fx), round(PX0 * fy))); new.paste(patch.rotate(180), (CW - round(PX0 * fx) - patch.width, CH - round(PX0 * fy) - patch.height))
        if col < 9:
            k = KOL[col + 2]; mx = max(k)
            for key, cnt in zip('LCR', k):
                for y in ys_kolom(cnt, mx) if cnt else []:
                    p = down if y > .5 + 1e-6 else up
                    new.alpha_composite(p, (round(XS[key] * CW - pw / 2), round(y * CH - ph / 2)))
        elif col == 12:      # de aas: het grote symbool, kleiner
            ink = inkmask(np.asarray(card)); lab, n = ndimage.label(ndimage.binary_dilation(ink, iterations=2)); obj = ndimage.find_objects(lab)
            cand = [i for i, sl in enumerate(obj, 1) if sl[1].start > 6 and sl[0].start > 6 and sl[1].stop < CW - 6 and sl[0].stop < CH - 6]
            i = max(cand, key=lambda t: (lab == t).sum()); big = card.crop((obj[i - 1][1].start - 1, obj[i - 1][0].start - 1, obj[i - 1][1].stop + 1, obj[i - 1][0].stop + 1))
            ba = np.asarray(big).copy(); l3, n3 = ndimage.label(inkmask(ba))
            for t, sl in enumerate(ndimage.find_objects(l3), 1):      # losse spikkels weg
                if (l3[sl] == t).sum() < 25: reg = ba[sl]; reg[l3[sl] == t] = (255, 255, 255, 255); ba[sl] = reg
            big = Image.fromarray(ba, 'RGBA'); s = S * 1.25; big = big.resize((round(big.width * s), round(big.height * s)), Image.LANCZOS)
            new.paste(big, (round(CW / 2 - big.width / 2), round(CH / 2 - big.height / 2)))
        out.paste(new, c[:2])
out.save(dst, quality=90, method=6)
