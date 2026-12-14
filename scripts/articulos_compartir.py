"""Genera lo necesario para que cada artículo se vea bien al compartirlo y para que Google lo encuentre.

Por cada artículo publicado crea, dentro de public/:
  articulo/<slug>.html        página con título, resumen y vista previa propia, que abre el artículo en la app
  articulo/og/<slug>.jpg      vista previa 1200×630 con el título del artículo
y además:
  sitemap.xml, robots.txt

Uso:  python3 scripts/articulos_compartir.py        (solo los que faltan o cambiaron)
      python3 scripts/articulos_compartir.py --todo (rehace todas las imágenes)
Hay que correrlo cada vez que se agrega o cambia el título de un artículo. `npm run verificar` avisa si falta.
"""
import hashlib
import html
import json
import subprocess
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

RAIZ = Path(__file__).resolve().parent.parent
SITE = "https://myokine.web.app"
PUB = RAIZ / "public"
FONTS = RAIZ / "node_modules/@fontsource"

MESES = {"enero": 1, "febrero": 2, "marzo": 3, "abril": 4, "mayo": 5, "junio": 6, "julio": 7, "agosto": 8,
         "septiembre": 9, "setiembre": 9, "octubre": 10, "noviembre": 11, "diciembre": 12}


def fecha_iso(f):
    try:
        partes = f.replace(",", "").split()
        dia, mes, anio = int(partes[0]), MESES[partes[2].lower()], int(partes[3])
        return f"{anio:04d}-{mes:02d}-{dia:02d}"
    except Exception:
        return None


def cargar():
    out = subprocess.run(["node", "scripts/datos.mjs"], cwd=RAIZ, capture_output=True, text=True, check=True).stdout
    d = json.loads(out)
    return [a for a in d["articulos"] if not a.get("borrador") and a["slug"] not in d["ocultos"]], d["infografias"]


PLANTILLA = """<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:B;src:url('{f}/bricolage-grotesque/files/bricolage-grotesque-latin-800-normal.woff2')}}
@font-face{{font-family:B6;src:url('{f}/bricolage-grotesque/files/bricolage-grotesque-latin-600-normal.woff2')}}
@font-face{{font-family:L;src:url('{f}/literata/files/literata-latin-400-normal.woff2')}}
html,body{{margin:0}}
.c{{width:1200px;height:630px;box-sizing:border-box;padding:64px 72px;background:#fff;display:flex;flex-direction:column;justify-content:space-between;color:#1D2433;border-left:22px solid #F5E663}}
.cat{{font:600 26px B6;color:#0F5C4D}}
h1{{font:800 {tam}px/1.08 B;margin:18px 0 0;letter-spacing:-0.02em}}
h1 span{{background:linear-gradient(transparent 58%,#F5E663 58%);-webkit-box-decoration-break:clone;box-decoration-break:clone}}
.pie{{display:flex;justify-content:space-between;align-items:end;font:600 24px B6;color:#5A6170}}
.m{{font:800 34px B;color:#1D2433}} .m b{{color:#0F5C4D}}
</style></head><body><div class="c"><div><div class="cat">{cat}</div><h1><span>{titulo}</span></h1></div>
<div class="pie"><div class="m">Myo<b>Kine</b></div><div>Lukas · Kinesiólogo · myokine.web.app</div></div></div></body></html>"""


def pagina(a):
    t = html.escape(a["title"])
    desc = html.escape(a["summary"])
    url = f"{SITE}/articulo/{a['slug']}"
    img = f"{SITE}/articulo/og/{a['slug']}.jpg"
    return f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t} · MyoKine</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="MyoKine">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{img}">
<meta property="og:image:secure_url" content="{img}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{t}">
<meta property="og:locale" content="es_CL">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{img}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script>location.replace("/#/articulo/{a['slug']}");</script>
<style>body{{font-family:Georgia,serif;margin:0 auto;max-width:680px;padding:24px;color:#1D2433;line-height:1.6}}a{{color:#0F5C4D}}</style>
</head>
<body>
<h1>{t}</h1>
<p>{desc}</p>
<p><a href="/#/articulo/{a['slug']}">Leer el artículo completo en MyoKine</a></p>
</body>
</html>
"""


def main():
    todo = "--todo" in sys.argv
    arts, infos = cargar()
    (PUB / "articulo/og").mkdir(parents=True, exist_ok=True)
    pendientes = []
    for a in arts:
        (PUB / "articulo" / f"{a['slug']}.html").write_text(pagina(a), encoding="utf-8")
        firma = hashlib.sha1((a["title"] + a["categoryLabel"]).encode()).hexdigest()[:10]
        marca = PUB / "articulo/og" / f".{a['slug']}.firma"
        jpg = PUB / "articulo/og" / f"{a['slug']}.jpg"
        if todo or not jpg.exists() or not marca.exists() or marca.read_text() != firma:
            pendientes.append((a, jpg, marca, firma))
    if pendientes:
        with sync_playwright() as p:
            b = p.chromium.launch()
            pg = b.new_page(viewport={"width": 1200, "height": 630})
            for a, jpg, marca, firma in pendientes:
                n = len(a["title"])
                tam = 76 if n <= 45 else 64 if n <= 70 else 54 if n <= 100 else 46
                tmp = Path(tempfile.gettempdir()) / "myokine-og.html"
                tmp.write_text(PLANTILLA.format(f=FONTS.as_uri(), cat=html.escape(a["categoryLabel"]), titulo=html.escape(a["title"]), tam=tam), encoding="utf-8")
                pg.goto(tmp.as_uri())
                pg.evaluate("document.fonts.ready")
                pg.wait_for_timeout(150)
                pg.screenshot(path=str(jpg), type="jpeg", quality=86)
                marca.write_text(firma)
                print("imagen", a["slug"])
            b.close()
    # sitemap y robots
    urls = [(f"{SITE}/", None), (f"{SITE}/#/articulos", None)]
    urls += [(f"{SITE}/articulo/{a['slug']}", fecha_iso(a["date"])) for a in arts]
    urls += [(f"{SITE}/i/{i['slug']}", None) for i in infos]
    xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for u, f in urls:
        xml.append(f"  <url><loc>{html.escape(u)}</loc>" + (f"<lastmod>{f}</lastmod>" if f else "") + "</url>")
    xml.append("</urlset>")
    (PUB / "sitemap.xml").write_text("\n".join(xml) + "\n", encoding="utf-8")
    (PUB / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n", encoding="utf-8")
    print(f"listo: {len(arts)} páginas, {len(pendientes)} imágenes nuevas, sitemap con {len(urls)} direcciones")


if __name__ == "__main__":
    main()
