"""Genera una infografía para pacientes con el estilo de MyoKine (crema, Playfair + DM Sans).

Uso:
    python3 scripts/infografia.py ficha.json src/assets/images/infografias/NN-slug.jpg

La ficha JSON tiene:
    etiqueta   "Para pacientes · Tema"
    titulo     título grande
    bajada     una o dos frases
    datos      {"titulo": "Lo que muestran los estudios",
                "items": [{"cifra": "−3,5", "unidad": "días al mes", "texto": "...", "fuente": "Autor y colaboradores, 2022"}]}
    caja       {"titulo": "Cómo empezar", "pasos": ["...", "..."], "nota": "..."}
    columnas   [{"titulo": "Te ayuda", "icono": "si", "items": [...]}, {"titulo": "No te ayuda", "icono": "no", "items": [...]}]
    recuerda   frase final (va en el recuadro oscuro)
    fuentes    texto de fuentes
    pie        (opcional) por defecto "Material educativo. No reemplaza la evaluación con tu kinesiólogo."

Las cifras grandes deben ser cortas (máximo ~7 caracteres) para que no se salgan.
"""
import base64
import html
import json
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

A = Path(__file__).resolve().parent / "assets"


def b64(nombre):
    return base64.b64encode((A / nombre).read_bytes()).decode()


def e(t):
    return html.escape(t or "")


CSS = f"""
@font-face{{font-family:PF;src:url(data:font/woff2;base64,{b64('pf700.woff2')});font-weight:700}}
@font-face{{font-family:PF;src:url(data:font/woff2;base64,{b64('pf400i.woff2')});font-weight:400;font-style:italic}}
@font-face{{font-family:PF;src:url(data:font/woff2;base64,{b64('pf700i.woff2')});font-weight:700;font-style:italic}}
@font-face{{font-family:DM;src:url(data:font/woff2;base64,{b64('dm400.woff2')});font-weight:400}}
@font-face{{font-family:DM;src:url(data:font/woff2;base64,{b64('dm500.woff2')});font-weight:500}}
@font-face{{font-family:DM;src:url(data:font/woff2;base64,{b64('dm700.woff2')});font-weight:700}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{width:619px;background:#F5F2ED;color:#1B1A18;font-family:DM,sans-serif}}
.w{{padding:40px 45px 40px}}
.top{{display:flex;justify-content:space-between;align-items:center}}
.logo{{display:flex;align-items:center;gap:10px;font-weight:700;letter-spacing:.14em;font-size:14px}}
.logo img{{width:30px;height:30px}}
.tag{{border:1.5px solid #8B3A2A;color:#8B3A2A;border-radius:999px;padding:6px 14px;font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;font-weight:500}}
h1{{font-family:PF;font-weight:700;font-size:44px;line-height:1.08;letter-spacing:-.01em;margin-top:34px}}
.baj{{font-size:19px;line-height:1.45;color:#3A3733;margin-top:12px}}
.lab{{font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#8B3A2A;margin:30px 0 12px}}
.ev{{background:#fff;border-radius:16px;display:grid;grid-template-columns:150px 1fr;gap:20px;align-items:center;padding:22px 22px 22px 18px;margin-bottom:12px}}
.big{{text-align:center}} .big b{{display:block;font-family:PF;font-weight:700;font-size:34px;color:#8B3A2A;line-height:1}} .big span{{font-size:13px;color:#5E5A55}}
.ev p{{font-size:16px;line-height:1.42}} .ev small{{display:block;font-size:12px;color:#7A756E;margin-top:8px}}
.caja{{background:#EAE2D6;border-radius:18px;padding:26px 24px;margin-top:22px}}
.caja h2{{font-family:PF;font-weight:700;font-size:24px;margin-bottom:12px}}
.caja li{{list-style:none;font-size:16.5px;line-height:1.4;padding:6px 0}}
.caja .nota{{font-size:12.5px;color:#5E5A55;margin-top:8px;line-height:1.45}}
.cols{{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:20px}}
.col{{background:#fff;border-radius:16px;padding:20px 18px}}
.col h3{{font-size:16.5px;font-weight:700;margin-bottom:10px;display:flex;gap:8px;align-items:center}}
.col h3 i{{font-style:normal;font-weight:700}} .si i{{color:#2E6B4F}} .no i{{color:#8B3A2A}}
.col li{{font-size:15px;line-height:1.38;margin:0 0 8px 18px}}
.rec{{background:#1B1A18;color:#F5F2ED;border-radius:18px;padding:26px 26px 30px;margin-top:20px}}
.rec small{{display:block;font-size:11.5px;letter-spacing:.16em;color:#E3B29C;font-weight:700;margin-bottom:10px}}
.rec p{{font-family:PF;font-style:italic;font-size:27px;line-height:1.22}}
.fu{{font-size:11.5px;color:#5E5A55;line-height:1.5;margin-top:22px}}
.pie{{font-size:12.5px;margin-top:10px}}
"""


def construir(f):
    d = f["datos"]
    evs = "".join(
        f'<div class="ev"><div class="big"><b>{e(i["cifra"])}</b><span>{e(i["unidad"])}</span></div><div><p>{e(i["texto"])}</p><small>{e(i["fuente"])}</small></div></div>'
        for i in d["items"]
    )
    c = f["caja"]
    pasos = "".join(f"<li>{n} · {e(p)}</li>" for n, p in enumerate(c["pasos"], 1))
    cols = "".join(
        f'<div class="col {col.get("icono","si")}"><h3><i>{"✓" if col.get("icono","si")=="si" else "✕"}</i>{e(col["titulo"])}</h3><ul>'
        + "".join(f"<li>{e(x)}</li>" for x in col["items"])
        + "</ul></div>"
        for col in f["columnas"]
    )
    return f"""<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="w">
<div class="top"><div class="logo"><img src="data:image/png;base64,{b64('cerebro.png')}">MYOKINE</div><div class="tag">{e(f["etiqueta"])}</div></div>
<h1>{e(f["titulo"])}</h1><p class="baj">{e(f["bajada"])}</p>
<div class="lab">{e(d["titulo"])}</div>{evs}
<div class="caja"><h2>{e(c["titulo"])}</h2><ul>{pasos}</ul>{f'<p class="nota">{e(c["nota"])}</p>' if c.get("nota") else ""}</div>
<div class="cols">{cols}</div>
<div class="rec"><small>RECUERDA</small><p>{e(f["recuerda"])}</p></div>
<p class="fu">Fuentes: {e(f["fuentes"])}</p>
<p class="pie">{e(f.get("pie") or "Material educativo. No reemplaza la evaluación con tu kinesiólogo.")}</p>
</div></body></html>"""


def main():
    ficha = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    salida = Path(sys.argv[2])
    tmp = Path("/tmp/infografia_tmp.html")
    tmp.write_text(construir(ficha), encoding="utf-8")
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 619, "height": 900}, device_scale_factor=2)
        pg.goto(tmp.as_uri())
        pg.evaluate("document.fonts.ready")
        anchos = pg.evaluate("[...document.querySelectorAll('.big b')].map(x=>x.scrollWidth)")
        if any(a > 150 for a in anchos):
            print("¡OJO! una cifra grande se sale de su espacio:", anchos)
        pg.screenshot(path=str(salida), full_page=True, type="jpeg", quality=90)
        b.close()
    print("✓", salida)


if __name__ == "__main__":
    main()
