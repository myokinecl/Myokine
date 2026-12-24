import { useMemo, useState } from "react";
import type { Article } from "../data";
import { PARA_HOY } from "../data/paraHoy";
import { SITE_URL, whatsappShareUrl } from "./Contacto";

const CLAVE = "myokine:dias";

/** Día del año en Chile como número (cambia a medianoche de Santiago). */
function diaDeHoy(): { n: number; iso: string; texto: string } {
  const ahora = new Date();
  const iso = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Santiago" }).format(ahora);
  const texto = new Intl.DateTimeFormat("es-CL", { timeZone: "America/Santiago", weekday: "long", day: "numeric", month: "long" }).format(ahora);
  return { n: Math.floor(Date.parse(iso + "T12:00:00Z") / 86400000), iso, texto };
}

/** Orden fijo y mezclado de los artículos, para que días seguidos no repitan tema. */
function ordenMezclado<T>(lista: T[]): T[] {
  const a = [...lista];
  let s = 20261224;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) % 2147483648;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Días seguidos en que la persona abrió el bloque (solo en este navegador). */
function racha(iso: string): number {
  try {
    const dias: string[] = JSON.parse(localStorage.getItem(CLAVE) || "[]");
    if (!dias.includes(iso)) dias.push(iso);
    const ult = dias.slice(-60);
    localStorage.setItem(CLAVE, JSON.stringify(ult));
    let n = 0;
    const d = new Date(iso + "T12:00:00Z");
    while (ult.includes(d.toISOString().slice(0, 10))) {
      n++;
      d.setUTCDate(d.getUTCDate() - 1);
    }
    return n;
  } catch {
    return 0;
  }
}

export default function TresMinutos({ articulos, onAbrir }: { articulos: Article[]; onAbrir: (a: Article) => void }) {
  const hoy = useMemo(diaDeHoy, []);
  const lista = useMemo(
    () => ordenMezclado(articulos.filter((a) => a.paraHoy ?? PARA_HOY[a.slug]).sort((x, y) => x.slug.localeCompare(y.slug))),
    [articulos]
  );
  const [extra, setExtra] = useState(0);
  const dias = useMemo(() => racha(hoy.iso), [hoy.iso]);
  if (lista.length === 0) return null;
  const art = lista[(hoy.n + extra) % lista.length];
  const ph = (art.paraHoy ?? PARA_HOY[art.slug])!;
  const link = `${SITE_URL}/articulo/${art.slug}`;

  return (
    <section aria-labelledby="tres-min-titulo" className="rounded-[20px] border border-[#1D2433]/12 px-5 py-7 sm:px-10 sm:py-9">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="text-[15px] font-semibold text-[#0F5C4D] first-letter:uppercase">
          {extra === 0 ? hoy.texto : "Otro para hoy"}
        </p>
        {dias >= 2 && extra === 0 && <p className="text-[14px] text-[#5A6170]">Llevas {dias} días seguidos</p>}
      </div>
      <h2 id="tres-min-titulo" className="font-display text-[28px] sm:text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#1D2433] mt-2">
        Tus <mark className="hl">3 minutos</mark> de hoy
      </h2>
      <p className="font-serif text-[18px] leading-relaxed text-[#5A6170] mt-3">
        Una idea para usar en tu próxima consulta, o contigo.
      </p>

      <button type="button" onClick={() => onAbrir(art)} className="block text-left mt-6 group cursor-pointer">
        <span className="block text-[14px] font-semibold text-[#5A6170]">{art.categoryLabel}</span>
        <span className="block font-display text-[21px] sm:text-[24px] font-bold leading-snug text-[#1D2433] group-hover:text-[#0F5C4D] mt-1">
          {art.title}
        </span>
      </button>

      <dl className="mt-5 grid gap-3 sm:grid-cols-3">
        {[
          ["Qué decir", ph.decir],
          ["Qué hacer", ph.hacer],
          ["Qué evitar", ph.evitar],
        ].map(([t, v]) => (
          <div key={t} className="rounded-xl bg-[#F6F7F8] p-4 sm:p-5">
            <dt className="font-display text-[15px] font-bold text-[#0F5C4D]">{t}</dt>
            <dd className="font-serif text-[16px] leading-relaxed text-[#1D2433] mt-1.5">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center gap-3 mt-6">
        <button
          type="button"
          onClick={() => onAbrir(art)}
          className="inline-flex items-center rounded-xl bg-[#0F5C4D] hover:bg-[#0B4A3E] text-white font-semibold text-[15px] px-5 py-3 cursor-pointer"
        >
          Leer completo · {art.readingTime} min
        </button>
        <a
          href={whatsappShareUrl(`${art.title}: ${link}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-xl border border-[#1D2433]/20 hover:border-[#1D2433] font-semibold text-[15px] px-5 py-3"
        >
          Compartir por WhatsApp
        </a>
        <button
          type="button"
          onClick={() => setExtra((e) => e + 1)}
          className="text-[15px] font-semibold text-[#5A6170] hover:text-[#1D2433] underline underline-offset-4 min-h-11 px-1 cursor-pointer"
        >
          Ver otro
        </button>
      </div>
    </section>
  );
}
