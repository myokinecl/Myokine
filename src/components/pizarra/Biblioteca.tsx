import { useMemo, useState } from "react";
import { CATALOGO, PLANTILLAS, TEMAS, TODAS_ENTRADAS, base, buscarEntrada, datosIniciales, type Entrada, type Plantilla } from "./modelo";
import { Elemento } from "./elementos";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Dibujo en pequeño de un elemento, para reconocerlo sin leer. */
export function Miniatura({ kind, preset, alto = 104 }: { kind: Entrada["kind"]; preset?: string; alto?: number }) {
  const it = { id: "m", kind, x: 0, y: 0, s: 1, d: datosIniciales(kind, preset) };
  const b = base(it);
  return (
    <svg viewBox={`-12 -12 ${b.w + 24} ${b.h + 24}`} style={{ width: "100%", height: alto, display: "block" }} aria-hidden="true">
      <Elemento it={it} />
    </svg>
  );
}

function TarjetaEntrada({ en, onClick }: { en: Entrada; onClick: () => void; key?: string }) {
  return (
    <button type="button" onClick={onClick} className="flex flex-col justify-start text-left rounded-[14px] bg-white border-[1.5px] border-[#E3E5E8] hover:border-[#0F5C4D] p-2.5 cursor-pointer transition-colors">
      <div className="rounded-[10px] bg-[#F6F7F8] p-1.5 pointer-events-none">
        <Miniatura kind={en.kind} preset={en.preset} />
      </div>
      <span className="block text-[15px] font-semibold text-[#1D2433] mt-2 leading-snug">{en.nombre}</span>
      <span className="block text-[13px] text-[#5A6170] leading-snug">{en.ayuda}</span>
    </button>
  );
}

function TarjetaPlantilla({ p, onClick }: { p: Plantilla; onClick: () => void; key?: string }) {
  const hojas = 1 + (p.mas?.length || 0);
  return (
    <button type="button" onClick={onClick} className="flex flex-col justify-start text-left rounded-[14px] bg-[#0F5C4D] text-white p-4 hover:bg-[#0B4A3E] cursor-pointer">
      <span className="block text-[13px] text-white/75">Plantilla lista · {hojas === 1 ? "1 hoja" : `${hojas} hojas`}</span>
      <span className="block font-display text-[19px] font-bold mt-0.5">{p.nombre}</span>
      <span className="block text-[14px] text-white/80 mt-1 leading-snug">{p.ayuda}</span>
    </button>
  );
}

export function Biblioteca({
  temaInicial,
  onAgregar,
  onPlantilla,
  onEvaluacion,
  onCerrar,
}: {
  temaInicial: string | null;
  onAgregar: (en: Entrada) => void;
  onPlantilla: (p: Plantilla) => void;
  onEvaluacion: () => void;
  onCerrar: () => void;
  key?: string;
}) {
  const [tema, setTema] = useState<string | null>(temaInicial);
  const [q, setQ] = useState("");

  const t = TEMAS.find((x) => x.id === tema) || null;
  const resultados = useMemo(() => {
    const n = norm(q.trim());
    if (!n) return null;
    return {
      plantillas: PLANTILLAS.filter((p) => norm(p.nombre + " " + p.ayuda).includes(n)),
      entradas: TODAS_ENTRADAS.filter((e) => norm(e.nombre + " " + e.ayuda).includes(n)),
    };
  }, [q]);

  const chip = (on: boolean) =>
    `px-3.5 py-2 rounded-full text-[15px] font-semibold border-[1.5px] cursor-pointer whitespace-nowrap ${
      on ? "bg-[#1D2433] text-white border-[#1D2433]" : "bg-white text-[#1D2433] border-[#E3E5E8] hover:border-[#1D2433]"
    }`;
  const grid = "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3";

  return (
    <div className="rounded-[18px] border-[1.5px] border-[#E3E5E8] bg-white p-4 sm:p-6">
      <div className="flex items-center justify-between gap-3 mb-4">
        <h2 className="font-display text-2xl font-bold text-[#1D2433]">¿De qué quieres hablar?</h2>
        <button type="button" onClick={onCerrar} className="text-[16px] font-semibold text-[#0F5C4D] underline underline-offset-4 cursor-pointer">Cerrar</button>
      </div>

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar: hombro, alarma, sueño, LCA…"
        className="w-full rounded-[12px] border-[1.5px] border-[#E3E5E8] px-4 py-3 text-[17px] outline-none focus:border-[#1D2433] mb-3"
      />

      {!resultados && (
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 mb-3">
          {TEMAS.map((x) => (
            <button key={x.id} type="button" className={chip(tema === x.id)} onClick={() => setTema(x.id)}>{x.nombre}</button>
          ))}
          <button type="button" className={chip(tema === null)} onClick={() => setTema(null)}>Ver todo</button>
        </div>
      )}

      <div className="max-h-[62vh] overflow-y-auto pr-1 space-y-5">
        {resultados ? (
          <>
            {resultados.plantillas.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {resultados.plantillas.map((p) => <TarjetaPlantilla key={p.nombre} p={p} onClick={() => onPlantilla(p)} />)}
              </div>
            )}
            {resultados.entradas.length > 0 ? (
              <div className={grid}>{resultados.entradas.map((en) => <TarjetaEntrada key={en.nombre} en={en} onClick={() => onAgregar(en)} />)}</div>
            ) : (
              resultados.plantillas.length === 0 && <p className="text-[16px] text-[#5A6170]">No encontré nada con “{q}”. Prueba con otra palabra o elige un tema.</p>
            )}
          </>
        ) : t ? (
          <>
            <p className="text-[15px] text-[#5A6170] -mt-1">{t.ayuda}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {t.plantillas.map((nom) => {
                const p = PLANTILLAS.find((x) => x.nombre === nom);
                return p ? <TarjetaPlantilla key={nom} p={p} onClick={() => onPlantilla(p)} /> : null;
              })}
              <button type="button" onClick={onEvaluacion} className="text-left rounded-[14px] bg-[#F6F7F8] p-4 hover:bg-[#EEF0F2] cursor-pointer">
                <span className="block text-[13px] text-[#5A6170]">Ya tienes tu evaluación escrita</span>
                <span className="block font-display text-[19px] font-bold text-[#1D2433] mt-0.5">Armar desde mi evaluación</span>
                <span className="block text-[14px] text-[#5A6170] mt-1 leading-snug">Pegas lo que escribiste y se arma la pizarra para enviar.</span>
              </button>
            </div>
            <div>
              <h3 className="font-display text-[18px] font-bold text-[#1D2433] mb-2">O agrega un gráfico</h3>
              <div className={grid}>
                {t.items.map((nom) => {
                  const en = buscarEntrada(nom);
                  return en ? <TarjetaEntrada key={nom} en={en} onClick={() => onAgregar(en)} /> : null;
                })}
              </div>
            </div>
          </>
        ) : (
          <>
            <div>
              <h3 className="font-display text-[18px] font-bold text-[#1D2433] mb-2">Plantillas listas</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {PLANTILLAS.map((p) => <TarjetaPlantilla key={p.nombre} p={p} onClick={() => onPlantilla(p)} />)}
              </div>
            </div>
            {CATALOGO.map((g) => (
              <div key={g.grupo}>
                <h3 className="font-display text-[18px] font-bold text-[#1D2433] mb-2">{g.grupo}</h3>
                <div className={grid}>{g.items.map((en) => <TarjetaEntrada key={en.nombre} en={en} onClick={() => onAgregar(en)} />)}</div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

/** Pantalla de inicio cuando la pizarra está vacía: una sola pregunta. */
export function InicioPizarra({ onTema, onEvaluacion, onBlanco }: { onTema: (id: string) => void; onEvaluacion: () => void; onBlanco: () => void }) {
  return (
    <div className="rounded-[20px] bg-[#F6F7F8] p-5 sm:p-8">
      <h2 className="font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.02em] text-[#1D2433]">¿De qué quieres hablar hoy?</h2>
      <p className="text-[16px] text-[#5A6170] mt-1 mb-5">Elige un tema y te muestro la plantilla y los gráficos que sirven para eso.</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {TEMAS.map((t) => {
          const en = buscarEntrada(t.miniatura);
          return (
            <button key={t.id} type="button" onClick={() => onTema(t.id)} className="flex flex-col justify-start text-left rounded-[14px] bg-white border-[1.5px] border-transparent hover:border-[#0F5C4D] p-3 cursor-pointer transition-colors">
              {en && (
                <div className="rounded-[10px] bg-[#F6F7F8] p-1.5 pointer-events-none">
                  <Miniatura kind={en.kind} preset={en.preset} alto={86} />
                </div>
              )}
              <span className="block font-display text-[18px] font-bold text-[#1D2433] mt-2 leading-tight">{t.nombre}</span>
              <span className="block text-[13px] text-[#5A6170] leading-snug mt-0.5">{t.ayuda}</span>
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-3 mt-5">
        <button type="button" onClick={onEvaluacion} className="px-5 py-3 rounded-[12px] bg-[#0F5C4D] text-white text-[16px] font-semibold hover:bg-[#0B4A3E] cursor-pointer">Armar desde mi evaluación</button>
        <button type="button" onClick={onBlanco} className="px-5 py-3 rounded-[12px] bg-white border-[1.5px] border-[#E3E5E8] text-[16px] font-semibold text-[#1D2433] hover:border-[#1D2433] cursor-pointer">Empezar en blanco</button>
      </div>
    </div>
  );
}
