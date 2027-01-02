import { useMemo, useState } from "react";
import {
  CATEGORIAS_CUESTIONARIO,
  CUESTIONARIOS,
  buscarCuestionario,
  type Item,
  type Respuestas,
} from "../data/cuestionarios";
import { SITE_URL, WHATSAPP_NUMBER, whatsappShareUrl } from "./Contacto";

const linkDe = (id: string) => `${SITE_URL}/#/c/${id}`;

/** Lista para el clínico: copiar o mandar el link de cada cuestionario. */
export function ListaCuestionarios() {
  const [copiado, setCopiado] = useState<string | null>(null);
  const copiar = async (id: string) => {
    try {
      await navigator.clipboard.writeText(linkDe(id));
      setCopiado(id);
      setTimeout(() => setCopiado(null), 1800);
    } catch {
      window.prompt("Copia el link:", linkDe(id));
    }
  };

  return (
    <div className="max-w-[860px] mx-auto px-5 md:px-8 py-10 md:py-14">
      <h1 className="font-display text-[34px] md:text-[44px] leading-[1.08] font-bold tracking-tight text-[#1D2433]">
        Cuestionarios
      </h1>
      <p className="font-serif text-[18px] leading-relaxed text-[#5A6170] mt-4 max-w-[640px]">
        Manda el link por WhatsApp. El paciente responde en su celular y, al terminar, te envía el resultado por WhatsApp con un botón.
        No se guarda nada en internet.
      </p>

      {CATEGORIAS_CUESTIONARIO.map((cat) => {
        const lista = CUESTIONARIOS.filter((c) => c.categoria === cat.id);
        if (!lista.length) return null;
        return (
          <section key={cat.id} className="mt-10">
            <h2 className="font-display text-[22px] font-bold text-[#1D2433] mb-3">{cat.titulo}</h2>
            <div className="divide-y divide-[#E3E5E8] border-y border-[#E3E5E8]">
              {lista.map((c) => (
                <div key={c.id} className="py-4 flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-[18px] font-semibold text-[#1D2433]">
                      {c.titulo}
                      {c.estado === "pendiente" && (
                        <span className="ml-2 align-middle text-[13px] font-medium text-[#5A6170] bg-[#F6F7F8] rounded-full px-2.5 py-0.5">
                          Próximamente
                        </span>
                      )}
                    </p>
                    <p className="font-serif text-[16px] text-[#5A6170] mt-1 leading-snug">{c.paraQue}</p>
                  </div>
                  {c.estado === "listo" && (
                    <div className="flex gap-2 shrink-0">
                      <a
                        href={`#/c/${c.id}`}
                        className="rounded-[10px] border border-[#E3E5E8] px-3.5 py-2 text-[15px] font-semibold text-[#1D2433] no-underline hover:bg-[#F6F7F8]"
                      >
                        Ver
                      </a>
                      <button
                        type="button"
                        onClick={() => copiar(c.id)}
                        className="rounded-[10px] border border-[#E3E5E8] px-3.5 py-2 text-[15px] font-semibold text-[#1D2433] hover:bg-[#F6F7F8]"
                      >
                        {copiado === c.id ? "Copiado" : "Copiar link"}
                      </button>
                      <a
                        href={whatsappShareUrl(`Hola, te dejo un cuestionario corto para tu próxima sesión: ${linkDe(c.id)}`)}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-[10px] bg-[#0F5C4D] px-3.5 py-2 text-[15px] font-semibold text-white no-underline hover:bg-[#0B4A3E]"
                      >
                        Mandar
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function Pregunta({ item, valor, onChange }: { item: Item; valor: Respuestas[string]; onChange: (v: Respuestas[string]) => void }) {
  if (item.tipo === "texto") {
    return (
      <label className="block">
        <span className="font-display text-[19px] font-semibold text-[#1D2433]">
          {item.texto}
          {item.opcional && <span className="text-[#5A6170] font-normal text-[15px]"> (opcional)</span>}
        </span>
        {item.ayuda && <span className="block font-serif text-[15px] text-[#5A6170] mt-1">{item.ayuda}</span>}
        <input
          type="text"
          value={(valor as string) ?? ""}
          onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full rounded-[10px] border border-[#E3E5E8] px-4 py-3 text-[17px] focus:outline-none focus:border-[#0F5C4D]"
        />
      </label>
    );
  }
  if (item.tipo === "sino") {
    return (
      <div role="group" aria-label={item.texto} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <span className="font-display text-[19px] font-semibold text-[#1D2433]">{item.texto}</span>
        <div className="grid grid-cols-2 gap-2 shrink-0 sm:flex">
          {[
            [true, item.si_texto ?? "Sí"],
            [false, item.no_texto ?? "No"],
          ].map(([v, t]) => (
            <button
              key={String(v)}
              type="button"
              aria-pressed={valor === v}
              onClick={() => onChange(v as boolean)}
              className={`min-h-[48px] sm:min-w-[64px] rounded-[10px] px-4 py-2.5 text-[17px] font-semibold border ${
                valor === v ? "bg-[#1D2433] text-white border-[#1D2433]" : "bg-white text-[#1D2433] border-[#E3E5E8]"
              }`}
            >
              {t as string}
            </button>
          ))}
        </div>
      </div>
    );
  }
  if (item.tipo === "opciones") {
    return (
      <fieldset>
        <legend className="font-display text-[19px] font-semibold text-[#1D2433] mb-3">{item.texto}</legend>
        <div className="grid gap-2">
          {item.opciones.map((o) => (
            <button
              key={o.valor}
              type="button"
              aria-pressed={valor === o.valor}
              onClick={() => onChange(o.valor)}
              className={`text-left min-h-[48px] rounded-[10px] px-4 py-3 text-[17px] border ${
                valor === o.valor ? "bg-[#1D2433] text-white border-[#1D2433]" : "bg-white text-[#1D2433] border-[#E3E5E8]"
              }`}
            >
              {o.texto}
            </button>
          ))}
        </div>
      </fieldset>
    );
  }
  if (item.tipo === "deslizador") {
    const tocado = typeof valor === "number";
    return (
      <fieldset>
        <legend className="font-display text-[19px] font-semibold text-[#1D2433] mb-3">{item.texto}</legend>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={tocado ? (valor as number) : 50}
          onChange={(e) => onChange(Number(e.target.value))}
          onClick={(e) => onChange(Number((e.target as HTMLInputElement).value))}
          className={`w-full accent-[#0F5C4D] ${tocado ? "" : "opacity-40"}`}
          aria-label={item.texto}
        />
        <div className="flex justify-between font-serif text-[14px] text-[#5A6170] mt-1.5">
          <span>{item.izq}</span>
          <span className="text-right">{item.der}</span>
        </div>
        <p className="font-serif text-[14px] text-[#5A6170] mt-1">
          {tocado ? `Marcaste ${valor} de 100` : valor === "na" ? "Marcaste que no aplica" : "Toca o desliza en la línea"}
        </p>
        {item.noAplica && (
          <button
            type="button"
            onClick={() => onChange("na")}
            className={`mt-2 rounded-[10px] px-4 py-2 text-[15px] border ${valor === "na" ? "bg-[#1D2433] text-white border-[#1D2433]" : "bg-white text-[#1D2433] border-[#E3E5E8]"}`}
          >
            {item.noAplica}
          </button>
        )}
      </fieldset>
    );
  }
  const n = item.max - item.min + 1;
  return (
    <fieldset>
      <legend className="font-display text-[19px] font-semibold text-[#1D2433] mb-3">
        {item.texto}
        {item.opcional && <span className="text-[#5A6170] font-normal text-[15px]"> (opcional)</span>}
      </legend>
      <div className="grid gap-1 sm:gap-1.5" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {Array.from({ length: n }, (_, i) => item.min + i).map((v) => (
          <button
            key={v}
            type="button"
            aria-label={String(v)}
            aria-pressed={valor === v}
            onClick={() => onChange(v)}
            className={`h-12 sm:h-auto sm:aspect-square rounded-[8px] text-[clamp(14px,4.4vw,17px)] font-semibold border tabular-nums ${
              valor === v ? "bg-[#1D2433] text-white border-[#1D2433]" : "bg-white text-[#1D2433] border-[#E3E5E8]"
            }`}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="flex justify-between font-serif text-[14px] text-[#5A6170] mt-1.5">
        <span>{item.izq}</span>
        <span className="text-right">{item.der}</span>
      </div>
    </fieldset>
  );
}

/** Lo que ve el paciente. */
export function ResponderCuestionario({ id }: { id: string; key?: string }) {
  const c = buscarCuestionario(id);
  const [nombre, setNombre] = useState("");
  const [r, setR] = useState<Respuestas>({});
  const [listo, setListo] = useState(false);

  const visibles = useMemo(() => (c ? c.items.filter((it) => !it.si || it.si(r)) : []), [c, r]);
  const faltan = useMemo(
    () =>
      c
        ? visibles.filter((it) => {
            if ("opcional" in it && it.opcional) return false;
            return r[it.id] === undefined || r[it.id] === "";
          }).length
        : 0,
    [c, r, visibles]
  );

  if (!c) {
    return (
      <div className="max-w-[640px] mx-auto px-5 py-20 text-center">
        <p className="font-display text-[24px] font-bold">No encontramos este cuestionario.</p>
        <p className="font-serif text-[17px] text-[#5A6170] mt-2">Revisa el link o pídele a Lukas que te lo mande de nuevo.</p>
      </div>
    );
  }

  const res = c.resultado(r);
  const fecha = new Date().toLocaleDateString("es-CL");
  // Etiqueta del ítem ("8B.", "P3.", "12.") y texto sin el número repetido
  const partes = (it: Item, i: number) => {
    const m = it.texto.match(/^(P?\d+[A-C]?)\.\s*/);
    return { etiqueta: m ? m[1] : String(i + 1), texto: m ? it.texto.slice(m[0].length) : it.texto };
  };
  const respuestaTexto = (it: Item, v: unknown): string => {
    if (it.tipo === "sino") return v === true ? it.si_texto ?? "Sí" : it.no_texto ?? "No";
    if (it.tipo === "opciones") return it.opciones.find((o) => o.valor === v)?.texto ?? String(v);
    if (it.tipo === "deslizador") return v === "na" ? "No aplica" : `${v} de 100 (0 = ${it.izq.toLowerCase()}, 100 = ${it.der.toLowerCase()})`;
    if (it.tipo === "escala") {
      const extremo = v === it.min ? ` · ${it.izq}` : v === it.max ? ` · ${it.der}` : "";
      return `${v} de ${it.max}${extremo}`;
    }
    return String(v);
  };
  // 0 = respuesta más favorable, 1 = la más desfavorable
  const peso = (it: Item, v: unknown): number | undefined => {
    if (it.sinPeso) return undefined;
    let x: number | undefined;
    if (it.tipo === "sino") x = v === true ? 1 : 0;
    else if (it.tipo === "escala" && typeof v === "number") x = (v - it.min) / (it.max - it.min);
    else if (it.tipo === "deslizador" && typeof v === "number") x = v / 100;
    else if (it.tipo === "opciones" && typeof v === "number") {
      const vals = it.opciones.map((o) => o.valor);
      const lo = Math.min(...vals), hi = Math.max(...vals);
      x = hi === lo ? undefined : (v - lo) / (hi - lo);
    }
    if (x === undefined) return undefined;
    // sí/no siempre: sí = desfavorable. Escalas: según el cuestionario
    return it.tipo !== "sino" && c.altoEsMejor ? 1 - x : x;
  };
  const respondidos = c.items
    .map((it, i) => ({ it, i, v: r[it.id] }))
    .filter(({ it, v }) => visibles.includes(it) && v !== undefined && v !== "");
  const detalle = respondidos.map(({ it, i, v }) => {
    const { etiqueta, texto } = partes(it, i);
    return `${etiqueta}. ${texto}\n   → ${respuestaTexto(it, v)}`;
  });
  const pesan = respondidos
    .map((x) => ({ ...x, p: peso(x.it, x.v) }))
    .filter((x): x is typeof x & { p: number } => x.p !== undefined && x.p > 0)
    .sort((a, b) => b.p - a.p || a.i - b.i)
    .slice(0, 5)
    .map(({ it, i, v }) => {
      const { etiqueta, texto } = partes(it, i);
      return `• (${etiqueta}) ${texto.replace(/[.:]$/, "")} → ${respuestaTexto(it, v)}`;
    });
  const hayPeso = respondidos.some(({ it, v }) => peso(it, v) !== undefined);
  const mensaje = [
    `Hola Lukas, ${nombre.trim() ? `soy ${nombre.trim().replace(/\.$/, "")}. ` : ""}Respondí el cuestionario "${c.nombreCorto}" (${fecha}).`,
    "",
    "RESULTADO",
    ...res.lineas,
    c.lectura ? `Cómo leerlo: ${c.lectura}` : "",
    res.nota ? `Nota: ${res.nota}` : "",
    ...(hayPeso
      ? ["", "LO QUE MÁS PESÓ", ...(pesan.length ? pesan : ["Todas las respuestas quedaron en el extremo más favorable."])]
      : []),
    "",
    "TODAS LAS RESPUESTAS",
    ...detalle,
  ]
    .filter((l, i, a) => !(l === "" && a[i - 1] === ""))
    .join("\n");
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;

  let grupoPrevio = "";
  return (
    <div className="max-w-[640px] mx-auto px-5 md:px-6 py-8 md:py-12">
      <p className="font-display text-[15px] font-semibold text-[#0F5C4D]">Cuestionario de MyoKine</p>
      <h1 className="font-display text-[30px] md:text-[38px] leading-[1.1] font-bold tracking-tight text-[#1D2433] mt-1">{c.titulo}</h1>
      <p className="font-serif text-[18px] leading-relaxed text-[#1D2433] mt-4">{c.intro}</p>

      {!listo ? (
        <form
          className="mt-8 space-y-8"
          onSubmit={(e) => {
            e.preventDefault();
            if (faltan === 0) {
              setListo(true);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          <label className="block">
            <span className="font-display text-[19px] font-semibold text-[#1D2433]">Tu nombre</span>
            <span className="block font-serif text-[15px] text-[#5A6170] mt-1">Para que Lukas sepa quién responde. Puedes poner solo tus iniciales.</span>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="mt-2 w-full rounded-[10px] border border-[#E3E5E8] px-4 py-3 text-[17px] focus:outline-none focus:border-[#0F5C4D]"
            />
          </label>
          {visibles.map((it) => {
            const g = it.grupo && it.grupo !== grupoPrevio ? it.grupo : "";
            if (it.grupo) grupoPrevio = it.grupo;
            return (
              <div key={it.id}>
                {g && <p className="font-serif text-[18px] text-[#1D2433] mb-4 pt-2 border-t border-[#E3E5E8]">{g}</p>}
                <Pregunta item={it} valor={r[it.id]} onChange={(v) => setR((p) => ({ ...p, [it.id]: v }))} />
              </div>
            );
          })}
          <div className="pt-2">
            <button
              type="submit"
              disabled={faltan > 0}
              className="w-full rounded-[12px] bg-[#0F5C4D] text-white text-[18px] font-semibold py-4 disabled:opacity-40"
            >
              {faltan > 0 ? `Te falta${faltan === 1 ? "" : "n"} ${faltan} respuesta${faltan === 1 ? "" : "s"}` : "Ver mi resultado"}
            </button>
          </div>
        </form>
      ) : (
        <div className="mt-8">
          <div className="rounded-[16px] bg-[#F6F7F8] p-6">
            <p className="font-display text-[18px] font-bold text-[#1D2433] mb-2">Tu resultado</p>
            {res.lineas.map((l) => (
              <p key={l} className="font-serif text-[17px] text-[#1D2433] leading-relaxed">
                {l}
              </p>
            ))}
            {c.lectura && <p className="font-serif text-[15px] text-[#5A6170] leading-relaxed mt-3">{c.lectura}</p>}
          </div>
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="mt-6 block text-center rounded-[12px] bg-[#0F5C4D] text-white text-[18px] font-semibold py-4 no-underline hover:bg-[#0B4A3E]"
          >
            Enviar a Lukas por WhatsApp
          </a>
          <p className="font-serif text-[15px] text-[#5A6170] mt-3 text-center">
            Se abre WhatsApp con el mensaje listo. Solo tienes que apretar enviar.
          </p>
          <button type="button" onClick={() => setListo(false)} className="mt-6 w-full text-[16px] font-semibold text-[#5A6170] underline">
            Cambiar mis respuestas
          </button>
        </div>
      )}
      <p className="font-serif text-[13px] text-[#8A8F99] mt-12">Fuente: {c.fuente} Tus respuestas no se guardan en esta página.</p>
    </div>
  );
}
