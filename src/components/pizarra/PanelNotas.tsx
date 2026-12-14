import { useState } from "react";
import { RECUPERACION, medicionesRec, type Hoja, type Item } from "./modelo";

// Panel para que la persona ponga sus notas del 1 al 10 tocando botones grandes, durante "Presentar".
// Sirve para las herramientas con mediciones en el tiempo y para "Lo que esperas".

type Med = { etiqueta: string; notas: (number | null)[] };

export const itemsConNotas = (h: Hoja) => h.items.filter((it) => it.kind === "seguimiento" || it.kind === "recuperacion" || it.kind === "expectativas");

const filasDe = (it: Item): string[] =>
  it.kind === "seguimiento" ? (it.d.filas || []).map((f: { n: string }) => f.n) : it.kind === "recuperacion" ? RECUPERACION.map((f) => f.n) : ["¿Cuánto crees que vas a mejorar?"];

const medsDe = (it: Item): Med[] =>
  it.kind === "seguimiento" ? it.d.mediciones || [] : it.kind === "recuperacion" ? medicionesRec(it.d) : [{ etiqueta: "Hoy", notas: [it.d.confianza ?? null] }];

export function PanelNotas({ hoja, onCambio, onCerrar }: { hoja: Hoja; onCambio: (id: string, d: Record<string, unknown>) => void; onCerrar: () => void }) {
  const items = itemsConNotas(hoja);
  const [k, setK] = useState(0);
  const it = items[Math.min(k, items.length - 1)];
  const meds = it ? medsDe(it) : [];
  const [m, setM] = useState(() => {
    // Por defecto, la primera medición que todavía tiene notas vacías.
    const i = meds.findIndex((x) => x.notas.some((v) => v === null || v === undefined));
    return i < 0 ? Math.max(0, meds.length - 1) : i;
  });
  if (!it) return null;
  const mi = Math.min(m, meds.length - 1);
  const filas = filasDe(it);

  const poner = (fila: number, v: number) => {
    if (it.kind === "expectativas") return onCambio(it.id, { confianza: v });
    const nuevas = meds.map((x, j) => (j === mi ? { ...x, notas: filas.map((_, q) => (q === fila ? v : x.notas?.[q] ?? null)) } : x));
    onCambio(it.id, { mediciones: nuevas });
  };

  return (
    <div className="absolute inset-x-0 bottom-0 z-10 max-h-[70dvh] overflow-y-auto bg-white border-t-[1.5px] border-[#E3E5E8] shadow-[0_-8px_24px_rgba(29,36,51,0.08)] px-4 sm:px-6 pt-4 pb-6" role="region" aria-label="Poner notas">
      <div className="flex items-center gap-3 flex-wrap">
        <p className="font-display text-[18px] font-semibold text-[#1D2433]">
          {items.length > 1 ? (
            <select value={k} onChange={(e) => { setK(Number(e.target.value)); setM(0); }} className="rounded-[10px] border-[1.5px] border-[#E3E5E8] px-2 py-2 text-[16px]">
              {items.map((x, i) => (
                <option key={x.id} value={i}>{x.d.titulo || "Notas"}</option>
              ))}
            </select>
          ) : (
            it.d.titulo || "Notas"
          )}
        </p>
        {meds.length > 1 && (
          <div className="inline-flex rounded-[10px] border-[1.5px] border-[#E3E5E8] overflow-hidden">
            {meds.map((x, j) => (
              <button key={j} type="button" onClick={() => setM(j)} className={`min-h-[44px] px-3 text-[15px] font-semibold cursor-pointer ${j === mi ? "bg-[#1D2433] text-white" : "bg-white text-[#1D2433]"}`}>
                {x.etiqueta}
              </button>
            ))}
          </div>
        )}
        <button type="button" onClick={onCerrar} className="ml-auto min-h-[44px] px-4 rounded-[10px] text-[15px] font-semibold bg-[#0F5C4D] text-white cursor-pointer">
          Listo
        </button>
      </div>
      <div className="mt-4 space-y-4">
        {filas.map((f, i) => {
          const actual = meds[mi]?.notas?.[i] ?? null;
          return (
            <div key={i}>
              <p className="text-[16px] font-semibold text-[#1D2433] mb-2">{f}</p>
              <div className="grid grid-cols-10 gap-1.5">
                {Array.from({ length: 10 }, (_, n) => n + 1).map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-label={`${f}: ${v}`}
                    aria-pressed={actual === v}
                    onClick={() => poner(i, v)}
                    className={`h-12 rounded-[10px] text-[18px] font-bold cursor-pointer border-[1.5px] ${actual === v ? "bg-[#0F5C4D] border-[#0F5C4D] text-white" : "bg-white border-[#E3E5E8] text-[#1D2433]"}`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
