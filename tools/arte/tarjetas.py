# Fragmentos del Grimorio · Dibuja las imágenes de las tarjetas para Discord y otros sitios (desde la 1.9).
# No corre al publicar: se ejecuta a mano cuando cambian objetos o bestias, y las imágenes se suben al repositorio.
#
#   node tools/arte/lista.mjs > /tmp/tarjetas.json
#   python3 tools/arte/tarjetas.py /tmp/tarjetas.json
#
# Escribe (1200 × 630, para og:image y la tarjeta al pegar enlaces):
#   img/og/objetos/<slug>.jpg, img/og/bestiario/<slug>.jpg, img/og/indices/{objetos,jefes,bestiario}.jpg
# y miniaturas cuadradas para las respuestas del bot:
#   img/ic/objetos/<slug>.png e img/ic/bestiario/<slug>.png (160 × 160). Los jefes usan su ilustración grande.
# Necesita Python 3 con Pillow y fontTools (para leer las fuentes .woff2 de assets/fonts) y rsvg-convert (librsvg)
# para dibujar los íconos del sprite assets/icons.svg. Las imágenes de los jefes (img/og/jefes) son de otro script.
import json, os, re, subprocess, sys, tempfile, io, math
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
W, H = 1200, 630
GOLD = (220, 179, 92); INK = (239, 230, 214); MUTE = (194, 180, 201); BRONZE = (140, 106, 58); LILA = (199, 166, 255)
TMP = tempfile.mkdtemp(prefix='grimorio-arte-')

def fuente(nombre):
    """Convierte assets/fonts/<nombre>.woff2 a .ttf una vez (Pillow no lee woff2)."""
    ttf = os.path.join(TMP, nombre + '.ttf')
    if not os.path.exists(ttf):
        from fontTools.ttLib import TTFont
        f = TTFont(os.path.join(ROOT, 'assets/fonts', nombre + '.woff2')); f.flavor = None; f.save(ttf)
    return ttf
DISP, TXT, ITA = fuente('grenze-gotisch'), fuente('alegreya'), fuente('alegreya-italic')
disp = lambda s: ImageFont.truetype(DISP, s)
txt = lambda s: ImageFont.truetype(TXT, s)
ita = lambda s: ImageFont.truetype(ITA, s)
rgb = lambda h: tuple(int(h.lstrip('#')[i:i + 2], 16) for i in (0, 2, 4))

SPRITE = open(os.path.join(ROOT, 'assets/icons.svg'), encoding='utf-8').read()
_cache = {}
def glifo(gid, acento, px, tinta='#efe7d6'):
    """Un ícono del sprite, como lo dibuja la página (.ic: trazo redondo de 3,2), en PNG transparente."""
    key = (gid, acento, px, tinta)
    if key in _cache: return _cache[key].copy()
    m = re.search(r'<symbol id="%s" viewBox="([^"]+)">(.*?)</symbol>' % re.escape(gid), SPRITE, re.S)
    if not m: raise SystemExit(f'No encontré el ícono {gid} en assets/icons.svg')
    body = re.sub(r'var\(--ac(?:,[^)]*)?\)', acento, m.group(2))
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{m.group(1)}" width="{px}" height="{px}" color="{tinta}" '
           f'fill="none" stroke="{tinta}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" overflow="visible">'
           f'{body.replace("currentColor", tinta)}</svg>')
    png = subprocess.run(['rsvg-convert', '-w', str(px), '-h', str(px)], input=svg.encode(), capture_output=True, check=True).stdout
    im = Image.open(io.BytesIO(png)).convert('RGBA'); _cache[key] = im
    return im.copy()

_BASE = None
def fondo(acento=None):
    """Morado oscuro con luz arriba a la izquierda y, si hay, un brillo del color del objeto detrás del ícono."""
    global _BASE
    if _BASE is None:
        _BASE = Image.new('RGB', (W, H)); px = _BASE.load()
        c0, c1 = (46, 29, 71), (11, 9, 13)
        for y in range(H):
            for x in range(W):
                t = min(1, math.hypot(x - 300, y - 280) / 900)
                px[x, y] = tuple(int(c0[i] + (c1[i] - c0[i]) * t) for i in range(3))
    im = _BASE.copy()
    if acento:
        glow = Image.new('L', (W, H), 0); d = ImageDraw.Draw(glow)
        for r in range(260, 0, -4): d.ellipse([253 - r, 315 - r, 253 + r, 315 + r], fill=int(70 * (1 - r / 260) ** 1.6))
        im = Image.composite(Image.new('RGB', (W, H), rgb(acento)), im, glow)
    return im

def marco(d):
    d.rectangle([14, 14, W - 15, H - 15], outline=BRONZE, width=2); d.rectangle([22, 22, W - 23, H - 23], outline=(90, 68, 38), width=1)

def losa(size, gid, acento, borde):
    """La «losa» del ícono, como .it.lg de la página: fondo #120a1d, brillo del color del marco y borde."""
    im = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    base = Image.new('RGBA', (size, size), (18, 10, 29, 255))
    glow = Image.new('L', (size, size), 0); d = ImageDraw.Draw(glow)
    R = int(size * 0.72)
    for r in range(R, 0, -2): d.ellipse([size / 2 - r, size * .35 - r, size / 2 + r, size * .35 + r], fill=int(97 * (1 - r / R)))
    base = Image.composite(Image.new('RGBA', (size, size), rgb(borde) + (255,)), base, glow)
    mask = Image.new('L', (size, size), 0); ImageDraw.Draw(mask).rounded_rectangle([0, 0, size - 1, size - 1], radius=int(size * .07), fill=255)
    im.paste(base, (0, 0), mask)
    d = ImageDraw.Draw(im); bw = max(3, size // 60)
    d.rounded_rectangle([bw // 2, bw // 2, size - 1 - bw // 2, size - 1 - bw // 2], radius=int(size * .07), outline=rgb(borde), width=bw)
    g = glifo(gid, acento, int(size * 0.7)); im.alpha_composite(g, ((size - g.width) // 2, (size - g.height) // 2))
    return im

def estrella(d, x, y, r, color):
    p = []
    for i in range(8):
        a = math.pi / 4 * i - math.pi / 2; rr = r if i % 2 == 0 else r * 0.38
        p.append((x + rr * math.cos(a), y + rr * math.sin(a)))
    d.polygon(p, fill=color)

def ajustar(d, s, f, ancho):
    if d.textlength(s, font=f) <= ancho: return s
    while s and d.textlength(s + '…', font=f) > ancho: s = s[:-1]
    return s.rstrip(' ,;:.') + '…'

def lineas(d, s, f, ancho, maxl):
    pal, out, cur = s.split(), [], ''
    for p in pal:
        t = (cur + ' ' + p).strip()
        if d.textlength(t, font=f) <= ancho: cur = t
        else: out.append(cur); cur = p
    if cur: out.append(cur)
    if len(out) > maxl: out = out[:maxl]; out[-1] = ajustar(d, out[-1] + ' …', f, ancho)
    return out

def nombre(d, n, x, y, ancho, size=96, minsize=54):
    while size >= minsize:
        f = disp(size); ls = lineas(d, n, f, ancho, 2)
        if all(d.textlength(l, font=f) <= ancho for l in ls) and len(' '.join(ls).split()) == len(n.split()): break
        size -= 6
    f = disp(size); ls = lineas(d, n, f, ancho, 2)
    for l in ls: d.text((x, y), l, font=f, fill=GOLD); y += int(size * 1.0)
    return y

def pie(d):
    d.text((70, H - 108), 'Fragmentos del Grimorio', font=disp(44), fill=INK)
    d.text((70, H - 62), 'Guía no oficial por Mars · grimorix.org', font=txt(26), fill=MUTE)

def tarjeta(t):
    ac = t['arte']['acento']; borde = t['arte']['marco'] or ac
    im = fondo(borde); d = ImageDraw.Draw(im); marco(d)
    L = losa(330, t['arte']['glifo'], ac, borde); im.paste(L, (88, 118), L)
    x, ancho = 470, 660
    d.text((x, 112), ajustar(d, t['etiqueta'], txt(32), ancho), font=txt(32), fill=rgb(borde) if t['arte']['marco'] else rgb(ac))
    y = nombre(d, t['n'], x - 2, 150, ancho) + 30
    if t['datos']:
        s = ' · '.join(f'{k} {v}' for k, v in t['datos'])
        for l in lineas(d, s, txt(30), ancho, 2): d.text((x, y), l, font=txt(30), fill=INK); y += 40
        y += 6
    if t['pasiva']:
        estrella(d, x + 11, y + 19, 11, LILA)
        d.text((x + 32, y), ajustar(d, t['pasiva'], ita(30), ancho - 32), font=ita(30), fill=LILA); y += 46
    if t['extra'] and y < 440:
        for l in lineas(d, t['extra'], txt(26), ancho, 2 if y < 400 else 1): d.text((x, y), l, font=txt(26), fill=MUTE); y += 34
    pie(d)
    return im

def guardar(im, ruta, **kw):
    os.makedirs(os.path.dirname(ruta), exist_ok=True)
    if ruta.endswith('.jpg'): im.convert('RGB').save(ruta, quality=kw.get('q', 82), optimize=True, progressive=True)
    else: im.save(ruta, optimize=True)

def indice(titulo, sub, glifos):
    im = fondo(); d = ImageDraw.Draw(im); marco(d)
    d.text((70, 96), 'Fragmentos del Grimorio · índice', font=txt(32), fill=GOLD)
    d.text((66, 136), titulo, font=disp(104), fill=GOLD)
    for i, l in enumerate(lineas(d, sub, txt(32), 1060, 2)): d.text((70, 262 + i * 42), l, font=txt(32), fill=INK)
    x = 70
    for gid, ac, borde in glifos[:7]:
        L = losa(132, gid, ac, borde); im.paste(L, (x, 368), L); x += 150
    pie(d)
    return im

def main():
    data = json.load(open(sys.argv[1], encoding='utf-8'))
    hechas = 0
    for t in data['objetos']:
        guardar(tarjeta(t), f"{ROOT}/img/og/objetos/{t['slug']}.jpg")
        guardar(losa(160, t['arte']['glifo'], t['arte']['acento'], t['arte']['marco'] or t['arte']['acento']), f"{ROOT}/img/ic/objetos/{t['slug']}.png"); hechas += 1
    for t in data['bestias']:
        guardar(tarjeta(t), f"{ROOT}/img/og/bestiario/{t['slug']}.jpg")
        guardar(losa(160, t['arte']['glifo'], t['arte']['acento'], t['arte']['acento']), f"{ROOT}/img/ic/bestiario/{t['slug']}.png"); hechas += 1
    c = data['cuentas']
    pick = lambda lst, tipos: [(t['arte']['glifo'], t['arte']['acento'], t['arte']['marco'] or t['arte']['acento']) for t in lst if t['arte']['glifo'] in tipos]
    vistos, glo = set(), []
    for g in pick(data['objetos'], ['w-sword', 'w-axe', 'w-bow', 'w-staff', 'a-chest', 'r-ring', 'm-dragon', 'x-potion']):
        if g[0] not in vistos: vistos.add(g[0]); glo.append(g)
    guardar(indice('Objetos de Cursedon', f"Las {c['objetos']} fichas del Grimorio: armas, armaduras, anillos, materiales, monturas y pociones.", glo), f"{ROOT}/img/og/indices/objetos.jpg")
    vistos, glb = set(), []
    for t in data['bestias']:
        if t['arte']['glifo'] not in vistos: vistos.add(t['arte']['glifo']); glb.append((t['arte']['glifo'], t['arte']['acento'], t['arte']['acento']))
    guardar(indice('Bestiario de Cursedon', f"Las {c['bestias']} bestias del Grimorio con su vida, XP, oro y botín, por zona.", glb), f"{ROOT}/img/og/indices/bestiario.jpg")
    # Jefes: tres ilustraciones en franjas, con el título encima.
    prefer = ['salamandra', 'campeon', 'reygoblin', 'darkrass']
    orden = sorted(data['jefes'], key=lambda j: prefer.index(j['slug']) if j['slug'] in prefer else 99)
    im = fondo(); arts = [j for j in orden if os.path.exists(f"{ROOT}/img/jefes/{j['slug']}.webp")][:4]
    fr = W // max(1, len(arts))
    for i, j in enumerate(arts):
        a = Image.open(f"{ROOT}/img/jefes/{j['slug']}.webp").convert('RGB'); s = H / a.height; a = a.resize((round(a.width * s), H), Image.LANCZOS)
        x0 = (a.width - fr) // 2; im.paste(a.crop((x0, 0, x0 + fr, H)), (i * fr, 0))
    sh = Image.new('L', (W, H), 0); d = ImageDraw.Draw(sh)
    for y in range(H): d.line([(0, y), (W, y)], fill=int(200 * max(0, 1 - abs(y - 250) / 330) ** .8))
    im = Image.composite(Image.new('RGB', (W, H), (11, 9, 13)), im, sh); d = ImageDraw.Draw(im); marco(d)
    d.text((70, 96), 'Fragmentos del Grimorio · índice', font=txt(32), fill=GOLD)
    d.text((66, 136), 'Jefes de Cursedon', font=disp(104), fill=GOLD)
    d.text((70, 262), f"Los {c['jefes']} jefes: dónde salen, cómo pelean y qué sueltan.", font=txt(32), fill=INK)
    pie(d); guardar(im, f"{ROOT}/img/og/indices/jefes.jpg")
    print(f'✓ {hechas} tarjetas y miniaturas de objetos y bestias, y 3 índices')

main()
