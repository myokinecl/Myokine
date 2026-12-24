"""Genera las láminas de los kits para pacientes (espalda, hombro, rodilla…) y sus páginas para compartir.

Lee cada src/data/kits/<kit>.json y crea, dentro de public/:
  kit/<kit>/<slug>-<n>.jpg   cada lámina en 1080×1350 (formato vertical para celular)
  kit/<kit>/og/<slug>.jpg    vista previa 1200×630 para cuando se comparte el link
  k/<slug>.html              página con la vista previa que abre el recurso en la app
  k/<kit>.html               lo mismo para la portada del kit

Uso:  python3 scripts/kits.py   (correrlo cada vez que cambie un JSON)
"""
import html
import json
import re
from pathlib import Path

from playwright.sync_api import sync_playwright

RAIZ = Path(__file__).resolve().parent.parent
SITE = "https://myokine.web.app"
KITS = [json.loads(f.read_text(encoding="utf-8")) for f in sorted((RAIZ / "src/data/kits").glob("*.json"))]
FONTS = RAIZ / "node_modules/@fontsource"

CSS = f"""
@font-face{{font-family:B;src:url({(FONTS/'bricolage-grotesque/files/bricolage-grotesque-latin-600-normal.woff2').as_uri()});font-weight:600}}
@font-face{{font-family:B;src:url({(FONTS/'bricolage-grotesque/files/bricolage-grotesque-latin-700-normal.woff2').as_uri()});font-weight:700}}
@font-face{{font-family:B;src:url({(FONTS/'bricolage-grotesque/files/bricolage-grotesque-latin-800-normal.woff2').as_uri()});font-weight:800}}
@font-face{{font-family:L;src:url({(FONTS/'literata/files/literata-latin-400-normal.woff2').as_uri()});font-weight:400}}
@font-face{{font-family:L;src:url({(FONTS/'literata/files/literata-latin-500-normal.woff2').as_uri()});font-weight:500}}
*{{box-sizing:border-box;margin:0;padding:0}}
html,body{{width:1080px;height:1350px;background:#fff;color:#1D2433;font-family:B,sans-serif}}
.pag{{position:relative;width:1080px;height:1350px;padding:84px 90px 0;display:flex;flex-direction:column}}
.top{{display:flex;justify-content:space-between;align-items:center;font-size:28px;font-weight:600;color:#5A6170}}
.top b{{color:#1D2433;font-weight:800}} .top b i{{font-style:normal;color:#0F5C4D}}
.cuerpo{{flex:1;display:flex;flex-direction:column;justify-content:center;padding-bottom:40px}}
.port .cuerpo{{justify-content:center}}
h1{{font-weight:800;letter-spacing:-0.02em;line-height:1.04;font-size:78px}}
.port h1{{font-size:104px}}
.mk{{background:linear-gradient(transparent 55%,#F5E663 55%,#F5E663 92%,transparent 92%);padding:0 6px;margin:0 -6px;-webkit-box-decoration-break:clone;box-decoration-break:clone}}
.txt{{font-family:L;font-size:44px;line-height:1.45;color:#3A4152;margin-top:48px}}
.port .txt{{font-size:46px}}
ul,ol{{list-style:none;margin-top:52px;display:flex;flex-direction:column;gap:30px}}
li{{font-family:L;font-size:40px;line-height:1.38;color:#2A3142;display:flex;gap:26px}}
ul li:before{{content:"";flex:0 0 18px;height:18px;border-radius:50%;background:#F5E663;margin-top:16px;box-shadow:inset 0 0 0 3px #1D2433}}
.alarma ul li:before{{background:#fff;box-shadow:inset 0 0 0 4px #1D2433}}
ol{{counter-reset:n}} ol li{{counter-increment:n}}
ol li:before{{content:counter(n);flex:0 0 58px;height:58px;border-radius:50%;background:#F5E663;font-family:B;font-weight:800;font-size:32px;display:flex;align-items:center;justify-content:center;margin-top:-2px}}
.nota{{font-family:L;font-size:34px;line-height:1.4;color:#5A6170;margin-top:44px}}
.fuente{{position:absolute;left:90px;right:90px;bottom:64px;font-size:24px;font-weight:600;color:#8A909C;border-top:2px solid #E3E5E8;padding-top:22px}}
.mito .bloq{{margin-top:34px;border-radius:28px;padding:30px 36px}}
.mito .lab{{font-size:28px;font-weight:700;margin-bottom:10px}}
.mito .b1{{background:#F6F7F8}} .mito .b1 .lab{{color:#5A6170}} .mito .b1 p{{font-family:L;font-size:40px;line-height:1.35;font-style:italic;color:#2A3142}}
.mito .b2{{border:3px solid #1D2433}} .mito .b2 .lab{{color:#1D2433}} .mito .b2 p{{font-family:L;font-size:36px;line-height:1.4}}
.mito .b3{{background:#0F5C4D;color:#fff}} .mito .b3 .lab{{color:#F5E663}} .mito .b3 p{{font-family:B;font-weight:600;font-size:38px;line-height:1.3}}
.cif{{margin-top:56px;display:flex;flex-direction:column;gap:40px}}
.cif div{{display:flex;flex-direction:column;gap:8px;border-left:10px solid #F5E663;padding-left:30px}}
.cif strong{{font-size:96px;font-weight:800;letter-spacing:-0.02em;line-height:1}}
.cif span{{font-family:L;font-size:38px;line-height:1.35;color:#3A4152}}
.per{{margin-top:48px;display:grid;grid-template-columns:1fr 1fr;gap:26px}}
.per div{{background:#F6F7F8;border-radius:28px;padding:30px 30px 34px}}
.per strong{{display:block;font-size:40px;font-weight:800;margin-bottom:12px}}
.per span{{font-family:L;font-size:31px;line-height:1.38;color:#2A3142}}
.est .fila{{margin-top:28px;display:grid;grid-template-columns:200px 1fr;gap:24px;align-items:baseline}}
.est .lab{{font-size:28px;font-weight:700;color:#0F5C4D}}
.est .val{{font-family:L;font-size:34px;line-height:1.38}}
.est .pt{{margin-top:40px;background:#F5E663;border-radius:28px;padding:30px 36px;font-weight:700;font-size:38px;line-height:1.28}}
"""


def esc(t):
    return html.escape(t or "")


def con_marca(titulo, marca):
    t = esc(titulo)
    if marca and marca in titulo:
        m = esc(marca)
        t = t.replace(m, f'<span class="mk">{m}</span>', 1)
    return t


def lamina_html(rec, lam, i, n):
    tipo = lam.get("tipo", "")
    clases = {"portada": "port", "mito": "mito", "estudio": "est"}.get(tipo, "")
    if lam.get("alarma"):
        clases += " alarma"
    etiqueta = "Para quienes les gusta la evidencia" if rec["grupo"] == "estudio" else rec["titulo"]
    paso = f"{i}/{n}" if n > 1 else ""
    h = [f'<div class="pag {clases}"><div class="top"><b>Myo<i>Kine</i></b><span>{esc(etiqueta)}{" · " + paso if paso else ""}</span></div><div class="cuerpo">']
    if tipo == "mito":
        h.append(f'<h1>{esc(lam["titulo"])}</h1>')
        h.append(f'<div class="bloq b1"><div class="lab">Lo que se cree</div><p>“{esc(lam["cree"])}”</p></div>')
        h.append(f'<div class="bloq b2"><div class="lab">Lo que dice la evidencia</div><p>{esc(lam["evidencia"])}</p></div>')
        h.append(f'<div class="bloq b3"><div class="lab">Lo que hacemos</div><p>{esc(lam["hacemos"])}</p></div>')
    elif tipo == "estudio":
        h.append(f'<h1>{con_marca(lam["titulo"], lam.get("marca"))}</h1>')
        for lab, k in [("Quiénes", "quien"), ("Qué probaron", "que"), ("Qué pasó", "resultado")]:
            h.append(f'<div class="fila"><div class="lab">{lab}</div><div class="val">{esc(lam[k])}</div></div>')
        h.append(f'<div class="pt">{esc(lam["paraTi"])}</div>')
    else:
        h.append(f'<h1>{con_marca(lam["titulo"], lam.get("marca"))}</h1>')
        if lam.get("texto"):
            h.append(f'<p class="txt">{esc(lam["texto"])}</p>')
        if lam.get("lista"):
            h.append("<ul>" + "".join(f"<li>{esc(x)}</li>" for x in lam["lista"]) + "</ul>")
        if lam.get("numerada"):
            h.append("<ol>" + "".join(f"<li>{esc(x)}</li>" for x in lam["numerada"]) + "</ol>")
        if lam.get("cifras"):
            h.append('<div class="cif">' + "".join(f"<div><strong>{esc(a)}</strong><span>{esc(b)}</span></div>" for a, b in lam["cifras"]) + "</div>")
        if lam.get("perillas"):
            h.append('<div class="per">' + "".join(f"<div><strong>{esc(a)}</strong><span>{esc(b)}</span></div>" for a, b in lam["perillas"]) + "</div>")
        if lam.get("nota"):
            h.append(f'<p class="nota">{esc(lam["nota"])}</p>')
    h.append("</div>")
    pie = lam.get("fuente") or ("myokine.web.app" if not lam.get("fuente") else "")
    h.append(f'<div class="fuente">{esc(pie)}</div></div>')
    return f"<!DOCTYPE html><html lang='es'><head><meta charset='utf-8'><style>{CSS}</style></head><body>{''.join(h)}</body></html>"


OG = """<!DOCTYPE html><html><head><meta charset='utf-8'><style>{css}
html,body{{width:1200px;height:630px}}
.og{{width:1200px;height:630px;padding:70px 80px;display:flex;flex-direction:column;justify-content:space-between}}
.og h1{{font-size:76px}} .og p{{font-family:L;font-size:34px;color:#3A4152;line-height:1.4;max-width:980px}}
</style></head><body><div class="og"><div class="top"><b>Myo<i>Kine</i></b><span>{kit}</span></div>
<h1>{titulo}</h1><p>{resumen}</p></div></body></html>"""

PAGINA = """<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titulo} · MyoKine</title>
<meta name="description" content="{desc}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="MyoKine">
<meta property="og:title" content="{titulo}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{site}/k/{slug}">
<meta property="og:image" content="{site}/kit/{kitid}/og/{slug}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="es_CL">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{site}/kit/{kitid}/og/{slug}.jpg">
<meta http-equiv="refresh" content="0; url=/#/kit/{ruta}">
<script>location.replace("/#/kit/{ruta}");</script>
</head>
<body><a href="/#/kit/{ruta}">{titulo}</a></body>
</html>"""


def main():
    (RAIZ / "public/k").mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 1080, "height": 1350})
        og = b.new_page(viewport={"width": 1200, "height": 630})
        tmp = Path("/tmp/kit_lamina.html")
        for KIT in KITS:
            kid = KIT["id"]
            OUT = RAIZ / "public/kit" / kid
            (OUT / "og").mkdir(parents=True, exist_ok=True)
            for rec in KIT["recursos"]:
                n = len(rec["laminas"])
                for i, lam in enumerate(rec["laminas"], 1):
                    tmp.write_text(lamina_html(rec, lam, i, n), encoding="utf-8")
                    pg.goto(tmp.as_uri())
                    pg.evaluate("document.fonts.ready")
                    choca = pg.evaluate("(()=>{const c=[...document.querySelector('.cuerpo').children].pop().getBoundingClientRect().bottom; return c > document.querySelector('.fuente').getBoundingClientRect().top - 20})()")
                    if choca:
                        print(f"  ¡OJO! {rec['slug']}-{i} choca con la fuente")
                    pg.screenshot(path=str(OUT / f"{rec['slug']}-{i}.jpg"), type="jpeg", quality=90)
                tmp.write_text(OG.format(css=CSS, kit=esc(KIT["titulo"]), titulo=esc(rec["titulo"]), resumen=esc(rec["resumen"])), encoding="utf-8")
                og.goto(tmp.as_uri()); og.evaluate("document.fonts.ready")
                og.screenshot(path=str(OUT / "og" / f"{rec['slug']}.jpg"), type="jpeg", quality=88)
                (RAIZ / f"public/k/{rec['slug']}.html").write_text(
                    PAGINA.format(titulo=esc(rec["titulo"]), desc=esc(rec["resumen"]), slug=rec["slug"], kitid=kid, site=SITE, ruta=f"{kid}/{rec['slug']}"),
                    encoding="utf-8",
                )
                print("✓", kid, rec["slug"], n, "láminas")
            tmp.write_text(OG.format(css=CSS, kit=esc(KIT["titulo"]), titulo=esc(KIT["titulo"]), resumen=esc(KIT["bajada"])), encoding="utf-8")
            og.goto(tmp.as_uri()); og.evaluate("document.fonts.ready")
            og.screenshot(path=str(OUT / "og" / f"{kid}.jpg"), type="jpeg", quality=88)
            (RAIZ / f"public/k/{kid}.html").write_text(
                PAGINA.format(titulo=esc(KIT["titulo"]), desc=esc(KIT["bajada"]), slug=kid, kitid=kid, site=SITE, ruta=kid), encoding="utf-8"
            )
        b.close()


if __name__ == "__main__":
    main()
