# Zet op de kaartenplaat voor de laptop (13 x 4 kaarten) bij aas, heer, vrouw en boer een plaatje in het Hollandse beeld,
# breed tot vlak bij de kaartrand, met een dun kader; de hoeken met rang en kleursymbool blijven zoals ze waren.
# Bron van de plaatjes: Wikimedia Commons, Category:Dutch_pattern ("... z Wzoru Holenderskiego.png"), een spel uit 1865
# uit de Bibliothèque nationale de France (Gallica, ark:/12148/btv1b10525701g). Publiek domein. Zie tools/kaarten-bron/LEESMIJ.md.
# Gebruik: python3 tools/kaarten-hollands.py <plaat in> <plaat uit> [map met de bronplaatjes]
import sys, os
import numpy as np
from PIL import Image, ImageDraw
src, dst = sys.argv[1], sys.argv[2]
bron = sys.argv[3] if len(sys.argv) > 3 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kaarten-bron')
RANG = {9: 'boer', 10: 'vrouw', 11: 'heer', 12: 'aas'}; KLEUR = ['schoppen', 'harten', 'ruiten', 'klaveren']      # rij = SUITS S, H, D, C; kolom = rang - 2
im = Image.open(src).convert('RGBA'); W, H = im.size; out = im.copy()
CW, CH = round(W / 13), round(H / 4); fx, fy = CW / 180, CH / 261      # maten hieronder gelden voor een kaart van 180 x 261
HOEK = (3, 3, 47, 86)      # het hoekvak met rang en symbool (zie kaarten-laptop.py)
VAK = (6.5, 7, 173.5, 254)      # hier komt het plaatje
SNEDE = (.068, .045, .928, .955)      # het deel van de oude kaart binnen zijn eigen kader
KADER = (42, 42, 42, 255)
def cell(row, col): return (round(col * W / 13), round(row * H / 4), round((col + 1) * W / 13), round((row + 1) * H / 4))
def plaatje(pad, maat):      # bijsnijden, het vergeelde papier wit maken, iets meer contrast
    p = Image.open(pad).convert('RGB'); w, h = p.size; p = p.crop((round(w * SNEDE[0]), round(h * SNEDE[1]), round(w * SNEDE[2]), round(h * SNEDE[3])))
    a = np.asarray(p).astype(float); papier = np.percentile(a.reshape(-1, 3), 92, axis=0); a = np.clip(a / papier * 255, 0, 255); a = np.clip((a - 18) * 255 / 237, 0, 255)
    p = Image.fromarray(a.astype('uint8')); s = max(maat[0] / p.width, maat[1] / p.height); p = p.resize((round(p.width * s), round(p.height * s)), Image.LANCZOS)
    x, y = (p.width - maat[0]) // 2, (p.height - maat[1]) // 2; return p.crop((x, y, x + maat[0], y + maat[1])).convert('RGBA')
n = 0
for row in range(4):
    for col, naam in RANG.items():
        pad = os.path.join(bron, naam + '-' + KLEUR[row] + '.jpg')
        if not os.path.exists(pad): print('ontbreekt: ' + pad); continue
        c = cell(row, col); oud = im.crop(c); px = np.asarray(oud).copy(); px[3:-3, 3:-3] = (255, 255, 255, 255); new = Image.fromarray(px, 'RGBA')
        x0, y0, x1, y1 = round(VAK[0] * fx), round(VAK[1] * fy), round(VAK[2] * fx), round(VAK[3] * fy)
        q = 4; art = plaatje(pad, ((x1 - x0) * q, (y1 - y0) * q)); mask = Image.new('L', art.size, 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, art.width - 1, art.height - 1), radius=round(5 * fx * q), fill=255)
        d = ImageDraw.Draw(art); d.rounded_rectangle((0, 0, art.width - 1, art.height - 1), radius=round(5 * fx * q), outline=KADER, width=round(1.6 * fx * q))
        art.putalpha(mask); new.alpha_composite(art.resize((x1 - x0, y1 - y0), Image.LANCZOS), (x0, y0))
        h = tuple(round(v * (fx if i % 2 == 0 else fy)) for i, v in enumerate(HOEK)); hoek = oud.crop(h)
        new.paste(hoek, h[:2]); new.paste(hoek.rotate(180), (CW - h[2], CH - h[3]))
        out.paste(new, c[:2]); n += 1
out.save(dst, quality=90, method=6); print(str(n) + ' kaarten vervangen')
