import React, { useState } from "react";
import { REPASOS, type Pregunta } from "../data/repaso";

/** Preguntas de alternativas para repasar un tema. Se elige una opción y aparece la explicación. */
function PreguntaRepaso({ p, n }: { p: Pregunta; n: number; key?: React.Key }) {
  const [elegida, setElegida] = useState<number | null>(null);
  const respondida = elegida !== null;
  return (
    <li className="rounded-xl border border-[#E3E5E8] bg-white p-4 sm:p-5">
      <p className="font-sans font-semibold text-[16px] sm:text-[17px] text-[#1D2433] leading-snug">
        {n}. {p.pregunta}
      </p>
      <div className="mt-3 grid gap-2">
        {p.opciones.map((op, i) => {
          const esCorrecta = i === p.correcta;
          let estilo = "border-[#E3E5E8] hover:border-[#0F5C4D]";
          if (respondida && esCorrecta) estilo = "border-[#0F5C4D] bg-[#E8F2EF]";
          else if (respondida && i === elegida) estilo = "border-[#c0392b] bg-[#FBEDEB]";
          else if (respondida) estilo = "border-[#E3E5E8] opacity-60";
          return (
            <button
              key={i}
              type="button"
              disabled={respondida}
              onClick={() => setElegida(i)}
              className={`text-left font-sans text-[15px] sm:text-[16px] rounded-lg border px-3 py-2.5 transition-colors ${estilo}`}
            >
              {op}
            </button>
          );
        })}
      </div>
      {respondida && (
        <div className="mt-3 font-sans text-[15px] leading-relaxed text-[#1D2433]">
          <strong className={elegida === p.correcta ? "text-[#0F5C4D]" : "text-[#c0392b]"}>
            {elegida === p.correcta ? "Correcta." : `La respuesta es: ${p.opciones[p.correcta]}.`}
          </strong>{" "}
          {p.explicacion}
          <button
            type="button"
            onClick={() => setElegida(null)}
            className="block mt-2 text-[14px] text-[#5A6170] underline"
          >
            Intentar de nuevo
          </button>
        </div>
      )}
    </li>
  );
}

export function Repaso({ id }: { id: string; key?: React.Key }) {
  const r = REPASOS[id];
  const [ronda, setRonda] = useState(0);
  if (!r) return null;
  return (
    <section className="not-prose rounded-2xl bg-[#F6F7F8] border border-[#E3E5E8] p-4 sm:p-6" aria-label={r.titulo}>
      <div className="flex items-baseline justify-between gap-3 mb-1">
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1D2433]">{r.titulo}</h3>
        <button type="button" onClick={() => setRonda((x) => x + 1)} className="font-sans text-[14px] text-[#0F5C4D] underline shrink-0">
          Reiniciar
        </button>
      </div>
      <p className="font-sans text-[15px] text-[#5A6170] mb-4">
        {r.preguntas.length} preguntas. Responde antes de mirar la explicación.
      </p>
      <ol className="space-y-3" key={ronda}>
        {r.preguntas.map((p, i) => (
          <PreguntaRepaso key={i} p={p} n={i + 1} />
        ))}
      </ol>
    </section>
  );
}
