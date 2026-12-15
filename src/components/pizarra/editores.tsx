import { useState } from "react";
import { C, COSAS_IMPORTAN, DIMS_SUGERIDOS, FILAS_REGISTRO_SUENO, HALLAZGOS, IDEAS_DESCONEXION, PASOS_SUENO, RECUPERACION, SENALES_DESCANSO, medicionesRec, SIMS_SUGERIDOS, TIEMPOS, TRADUCCIONES, type Item } from "./modelo";

// Paneles para editar los datos del elemento seleccionado.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Set = (d: any) => void;

const lbl = "block text-[15px] font-medium text-[#5A6170] mb-1.5";
const inp =
  "w-full rounded-[10px] border-[1.5px] border-[#E3E5E8] bg-white px-3 py-2.5 text-[17px] text-[#1D2433] focus:border-[#1D2433] outline-none";

function Texto({ label, value, onChange, area }: { key?: string | number; label: string; value: string; onChange: (v: string) => void; area?: boolean }) {
  return (
    <label className="block">
      <span className={lbl}>{label}</span>
      {area ? (
        <textarea className={inp + " min-h-[90px]"} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input className={inp} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

function Num({ label, value, onChange, step = 1, min, max }: { key?: string | number; label: string; value: number; onChange: (v: number) => void; step?: number; min?: number; max?: number }) {
  return (
    <label className="block">
      <span className={lbl}>{label}</span>
      <input
        className={inp}
        type="number"
        inputMode="decimal"
        step={step}
        min={min}
        max={max}
        value={Number.isFinite(value) ? value : ""}
        onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
      />
    </label>
  );
}

function Opciones<T extends string>({ label, value, opts, onChange }: { label: string; value: T; opts: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div>
      <span className={lbl}>{label}</span>
      <div className="flex flex-wrap gap-2">
        {opts.map(([v, t]) => (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            className={`px-3.5 py-2 rounded-[10px] text-[15px] font-semibold border-[1.5px] cursor-pointer ${
              value === v ? "bg-[#1D2433] text-white border-[#1D2433]" : "bg-white border-[#E3E5E8] text-[#1D2433]"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

function Lista({ label, items, onChange, max = 8, sugeridos }: { label: string; items: string[]; onChange: (v: string[]) => void; max?: number; sugeridos?: string[] }) {
  const [nuevo, setNuevo] = useState("");
  const add = (t: string) => {
    const v = t.trim();
    if (!v || items.length >= max || items.includes(v)) return;
    onChange([...items, v]);
    setNuevo("");
  };
  return (
    <div>
      <span className={lbl}>{label}</span>
      <div className="space-y-2">
        {items.map((t, i) => (
          <div key={i} className="flex gap-2">
            <input className={inp} value={t} onChange={(e) => onChange(items.map((x, k) => (k === i ? e.target.value : x)))} />
            <button type="button" onClick={() => onChange(items.filter((_, k) => k !== i))} className="px-3 rounded-[10px] border-[1.5px] border-[#E3E5E8] text-[15px] cursor-pointer" aria-label="Quitar">
              Quitar
            </button>
          </div>
        ))}
        {items.length < max && (
          <div className="flex gap-2">
            <input className={inp} placeholder="Agregar…" value={nuevo} onChange={(e) => setNuevo(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add(nuevo)} />
            <button type="button" onClick={() => add(nuevo)} className="px-3 rounded-[10px] bg-[#1D2433] text-white text-[15px] font-semibold cursor-pointer">
              Agregar
            </button>
          </div>
        )}
        {sugeridos && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {sugeridos.filter((s) => !items.includes(s)).map((s) => (
              <button key={s} type="button" onClick={() => add(s)} className="px-2.5 py-1.5 rounded-[8px] bg-[#F6F7F8] text-[14px] text-[#1D2433] cursor-pointer">
                + {s}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function Editor({ it, set }: { it: Item; set: Set }) {
  const d = it.d;
  const up = (patch: object) => set({ ...d, ...patch });
  switch (it.kind) {
    case "cuerpo":
      return <Opciones label="Vista" value={d.vista} opts={[["frente", "Frente"], ["espalda", "Espalda"]]} onChange={(v) => up({ vista: v })} />;
    case "tendon":
      return (
        <Opciones label="Marcar zona" value={d.marca} onChange={(v) => up({ marca: v })}
          opts={[["ninguna", "Nada"], ["tendon", "Tendón"], ["union", "Unión músculo-tendón"], ["musculo", "Músculo"]]} />
      );
    case "rodilla":
      return (
        <Opciones label="Marcar estructura" value={d.marca} onChange={(v) => up({ marca: v })}
          opts={[["ninguna", "Nada"], ["lca", "LCA"], ["menisco", "Menisco"], ["lcm", "Ligamento interno"]]} />
      );
    case "carga":
      return (
        <div className="space-y-4">
          <Texto label="Título" value={d.titulo} onChange={(v) => up({ titulo: v })} />
          <Opciones label="Medida" value={d.unidad} onChange={(v) => up({ unidad: v })}
            opts={[["min", "Minutos"], ["km", "Km"], ["series", "Series"], ["UA", "UA (RPE × min)"]]} />
          <div className="grid grid-cols-2 gap-3">
            {d.semanas.map((v: number, i: number) => (
              <Num key={i} label={`Semana ${i + 1}`} value={v} onChange={(n) => up({ semanas: d.semanas.map((x: number, k: number) => (k === i ? n : x)) })} />
            ))}
          </div>
          <Num label="Esta semana" value={d.actual} onChange={(n) => up({ actual: n })} />
          <p className="text-[14px] text-[#5A6170]">Rojo si sube más de 50% sobre el promedio, naranjo si sube más de 30%.</p>
        </div>
      );
    case "capacidad":
      return <Opciones label="Mostrar" value={d.modo} onChange={(v) => up({ modo: v })} opts={[["pico", "Por qué se lesionó"], ["plan", "Cómo vamos a progresar"]]} />;
    case "semaforo":
      return (
        <div className="space-y-3">
          <Num label="Marcar valor (deja -1 para no marcar)" value={d.valor} min={-1} max={10} onChange={(n) => up({ valor: Math.max(-1, Math.min(10, n)) })} />
        </div>
      );
    case "tiempo":
      return (
        <div className="space-y-4">
          <div>
            <span className={lbl}>Usar etapas de</span>
            <div className="flex flex-wrap gap-2">
              {[["lca", "LCA"], ["desgarro", "Desgarro"], ["tendinopatia", "Tendinopatía"], ["postop", "Post operatorio"], ["entreno", "Entrenamiento"], ["vacia", "En blanco"]].map(([k, t]) => (
                <button key={k} type="button" onClick={() => up({ titulo: TIEMPOS[k].titulo, fases: TIEMPOS[k].fases.map((f) => ({ ...f })), hoy: 0 })}
                  className="px-3 py-2 rounded-[10px] border-[1.5px] border-[#E3E5E8] text-[15px] font-semibold cursor-pointer">
                  {t}
                </button>
              ))}
            </div>
          </div>
          <Texto label="Título" value={d.titulo} onChange={(v) => up({ titulo: v })} />
          {d.fases.map((f: { n: string; t: string }, i: number) => (
            <div key={i} className="grid grid-cols-[1fr_120px_auto] gap-2 items-end">
              <Texto label={`Etapa ${i + 1}`} value={f.n} onChange={(v) => up({ fases: d.fases.map((x: object, k: number) => (k === i ? { ...f, n: v } : x)) })} />
              <Texto label="Plazo" value={f.t} onChange={(v) => up({ fases: d.fases.map((x: object, k: number) => (k === i ? { ...f, t: v } : x)) })} />
              <button type="button" onClick={() => up({ fases: d.fases.filter((_: object, k: number) => k !== i), hoy: 0 })} className="h-[46px] px-3 rounded-[10px] border-[1.5px] border-[#E3E5E8] text-[15px] cursor-pointer">Quitar</button>
            </div>
          ))}
          {d.fases.length < 7 && (
            <button type="button" onClick={() => up({ fases: [...d.fases, { n: "Nueva etapa", t: "" }] })} className="px-3.5 py-2 rounded-[10px] bg-[#1D2433] text-white text-[15px] font-semibold cursor-pointer">
              Agregar etapa
            </button>
          )}
          <Opciones label="Estás aquí" value={String(d.hoy)} onChange={(v) => up({ hoy: Number(v) })}
            opts={d.fases.map((_: object, i: number) => [String(i), `Etapa ${i + 1}`] as [string, string])} />
        </div>
      );
    case "semana":
      return (
        <div className="space-y-3">
          <Texto label="Título" value={d.titulo} onChange={(v) => up({ titulo: v })} />
          <div className="grid grid-cols-2 gap-3">
            {["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"].map((n, i) => (
              <Texto key={i} label={n} value={d.dias[i]} onChange={(v) => up({ dias: d.dias.map((x: string, k: number) => (k === i ? v : x)) })} />
            ))}
          </div>
        </div>
      );
    case "escala":
      return (
        <div className="space-y-4">
          <Texto label="Título" value={d.titulo} onChange={(v) => up({ titulo: v })} />
          <div>
            <span className={lbl}>Valor: {d.valor}</span>
            <input type="range" min={0} max={10} step={1} value={d.valor} onChange={(e) => up({ valor: Number(e.target.value) })} className="w-full accent-[#0F5C4D]" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Texto label="Texto en 0" value={d.izq} onChange={(v) => up({ izq: v })} />
            <Texto label="Texto en 10" value={d.der} onChange={(v) => up({ der: v })} />
          </div>
        </div>
      );
    case "protecto":
      return (
        <div className="space-y-5">
          <Lista label="Lo que suma peligro (DIMs)" items={d.dims} max={5} sugeridos={DIMS_SUGERIDOS} onChange={(v) => up({ dims: v })} />
          <Lista label="Lo que suma seguridad (SIMs)" items={d.sims} max={5} sugeridos={SIMS_SUGERIDOS} onChange={(v) => up({ sims: v })} />
        </div>
      );
    case "barras":
      return (
        <div className="space-y-4">
          <Texto label="Título" value={d.titulo} onChange={(v) => up({ titulo: v })} />
          {d.valores.map((v: number, i: number) => (
            <div key={i} className="grid grid-cols-[1fr_110px_auto] gap-2 items-end">
              <Texto label={`Barra ${i + 1}`} value={d.etiquetas[i] ?? ""} onChange={(t) => up({ etiquetas: d.valores.map((_: number, k: number) => (k === i ? t : d.etiquetas[k] ?? "")) })} />
              <Num label="Valor" value={v} step={0.5} onChange={(n) => up({ valores: d.valores.map((x: number, k: number) => (k === i ? n : x)) })} />
              <button type="button" onClick={() => up({ valores: d.valores.filter((_: number, k: number) => k !== i), etiquetas: d.etiquetas.filter((_: string, k: number) => k !== i), destacar: -1 })} className="h-[46px] px-3 rounded-[10px] border-[1.5px] border-[#E3E5E8] text-[15px] cursor-pointer">Quitar</button>
            </div>
          ))}
          {d.valores.length < 10 && (
            <button type="button" onClick={() => up({ valores: [...d.valores, 1], etiquetas: [...d.etiquetas, ""] })} className="px-3.5 py-2 rounded-[10px] bg-[#1D2433] text-white text-[15px] font-semibold cursor-pointer">Agregar barra</button>
          )}
          <Opciones label="Destacar barra" value={String(d.destacar)} onChange={(v) => up({ destacar: Number(v) })}
            opts={[["-1", "Ninguna"], ...d.valores.map((_: number, i: number) => [String(i), String(i + 1)] as [string, string])]} />
          <div className="grid grid-cols-2 gap-3">
            <Num label="Línea de meta (0 = sin línea)" value={d.meta ?? 0} step={0.5} onChange={(n) => up({ meta: n > 0 ? n : null })} />
            <Texto label="Texto de la meta" value={d.metaTexto} onChange={(v) => up({ metaTexto: v })} />
          </div>
        </div>
      );
    case "torta":
      return (
        <div className="space-y-4">
          <Texto label="Título" value={d.titulo} onChange={(v) => up({ titulo: v })} />
          {d.partes.map((p: { n: string; v: number }, i: number) => (
            <div key={i} className="grid grid-cols-[1fr_100px_auto] gap-2 items-end">
              <Texto label={`Parte ${i + 1}`} value={p.n} onChange={(t) => up({ partes: d.partes.map((x: object, k: number) => (k === i ? { ...p, n: t } : x)) })} />
              <Num label="Valor" value={p.v} onChange={(n) => up({ partes: d.partes.map((x: object, k: number) => (k === i ? { ...p, v: n } : x)) })} />
              <button type="button" onClick={() => up({ partes: d.partes.filter((_: object, k: number) => k !== i) })} className="h-[46px] px-3 rounded-[10px] border-[1.5px] border-[#E3E5E8] text-[15px] cursor-pointer">Quitar</button>
            </div>
          ))}
          {d.partes.length < 6 && (
            <button type="button" onClick={() => up({ partes: [...d.partes, { n: "Nueva parte", v: 10 }] })} className="px-3.5 py-2 rounded-[10px] bg-[#1D2433] text-white text-[15px] font-semibold cursor-pointer">Agregar parte</button>
          )}
          <p className="text-[14px] text-[#5A6170]">Los porcentajes se calculan solos con los valores.</p>
        </div>
      );
    case "proteina":
      return (
        <div className="grid grid-cols-3 gap-3">
          <Num label="Peso (kg)" value={d.peso} onChange={(n) => up({ peso: n })} />
          <Num label="g por kilo" value={d.gkg} step={0.1} min={0.8} max={2.5} onChange={(n) => up({ gkg: n })} />
          <Num label="Comidas" value={d.comidas} min={1} max={8} onChange={(n) => up({ comidas: n })} />
        </div>
      );
    case "nota":
      return (
        <div className="space-y-4">
          <Texto label="Texto" area value={d.texto} onChange={(v) => up({ texto: v })} />
          <div>
            <span className={lbl}>Color</span>
            <div className="flex gap-2">
              {[C.hl, "#DCEFE6", "#E3ECFA", "#FBE3DF", "#F6F7F8"].map((c) => (
                <button key={c} type="button" onClick={() => up({ color: c })} aria-label="Color" className={`w-10 h-10 rounded-[10px] cursor-pointer border-2 ${d.color === c ? "border-[#1D2433]" : "border-[#E3E5E8]"}`} style={{ background: c }} />
              ))}
            </div>
          </div>
        </div>
      );
    case "titulo":
      return <Texto label="Texto" area value={d.texto} onChange={(v) => up({ texto: v })} />;
    case "plan":
      return (
        <div className="space-y-4">
          <Texto label="Título" value={d.titulo} onChange={(v) => up({ titulo: v })} />
          <Lista label="Pasos" items={d.items} max={7} onChange={(v) => up({ items: v })} />
        </div>
      );
    case "flecha":
      return (
        <div className="space-y-4">
          <div>
            <span className={lbl}>Girar</span>
            <div className="flex gap-2">
              {[-45, -15, 15, 45].map((g) => (
                <button key={g} type="button" onClick={() => up({ r: ((d.r || 0) + g + 360) % 360 })} className="px-3.5 py-2 rounded-[10px] border-[1.5px] border-[#E3E5E8] text-[15px] font-semibold cursor-pointer">
                  {g > 0 ? `+${g}°` : `${g}°`}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className={lbl}>Color</span>
            <div className="flex gap-2">
              {[C.ink, C.rojo, C.go, C.azul].map((c) => (
                <button key={c} type="button" onClick={() => up({ color: c })} aria-label="Color" className={`w-10 h-10 rounded-full cursor-pointer border-[3px] ${d.color === c ? "border-[#F5E663]" : "border-white"}`} style={{ background: c }} />
              ))}
            </div>
          </div>
        </div>
      );
    case "contexto":
      return (
        <div className="space-y-4">
          <Texto label="Título" value={d.titulo} onChange={(v) => up({ titulo: v })} />
          <Lista label="Lo que puede estar sumando" items={d.factores} max={8} onChange={(v) => up({ factores: v })}
            sugeridos={["Cómo duermes", "Qué comes", "Cuánto te mueves", "Lo que haces cada día", "Qué crees que te pasa", "Estrés y emociones", "Trabajo", "Experiencias anteriores"]} />
          <Texto label="Frase de abajo" value={d.frase} onChange={(v) => up({ frase: v })} />
        </div>
      );
    case "arribaabajo":
      return (
        <div className="space-y-5">
          <Texto label="Zona que duele" value={d.zona} onChange={(v) => up({ zona: v })} />
          <Lista label="De arriba hacia abajo (cerebro → zona)" items={d.arriba} max={5} onChange={(v) => up({ arriba: v })} />
          <Lista label="De abajo hacia arriba (zona → cerebro)" items={d.abajo} max={5} onChange={(v) => up({ abajo: v })} />
        </div>
      );
    case "dato":
      return (
        <div className="space-y-4">
          <Texto label="Número" value={d.numero} onChange={(v) => up({ numero: v })} />
          <Texto label="Qué significa" area value={d.texto} onChange={(v) => up({ texto: v })} />
          <Texto label="Fuente" value={d.fuente} onChange={(v) => up({ fuente: v })} />
        </div>
      );
    case "escucha":
      return (
        <div className="space-y-4">
          <Texto label="Título" value={d.titulo} onChange={(v) => up({ titulo: v })} />
          <Texto label="Por qué consultó (opcional)" area value={d.motivo || ""} onChange={(v) => up({ motivo: v })} />
          <Lista label="Sus palabras (frases que te dijo)" items={d.frases} max={6} onChange={(v) => up({ frases: v })} />
          <Texto label="Lo que más le importa" area value={d.meta} onChange={(v) => up({ meta: v })} />
        </div>
      );
    case "miedo":
      return (
        <div className="space-y-5">
          <Texto label="Título" value={d.titulo} onChange={(v) => up({ titulo: v })} />
          <Lista label="El círculo (usa sus palabras)" items={d.circulo} max={6} onChange={(v) => up({ circulo: v })}
            sugeridos={["Siento dolor", "Pienso que es algo grave", "Me da miedo moverme", "Evito moverme y vigilo mi cuerpo", "Me muevo menos y pierdo confianza", "Duermo peor y me preocupo más"]} />
          <Opciones label="Mostrar la salida" value={d.mostrarSalida === false ? "no" : "si"} opts={[["si", "Sí"], ["no", "Todavía no"]]} onChange={(v) => up({ mostrarSalida: v === "si" })} />
          <Lista label="La salida" items={d.salida} max={4} onChange={(v) => up({ salida: v })} />
          <p className="text-[14px] text-[#5A6170]">Puedes partir sin la salida, conversar el círculo con la persona y después mostrarla.</p>
        </div>
      );
    case "prediccion":
      return (
        <div className="space-y-4">
          <Texto label="Actividad que da miedo" value={d.actividad} onChange={(v) => up({ actividad: v })} />
          <Texto label="Lo que cree que va a pasar" area value={d.creo} onChange={(v) => up({ creo: v })} />
          <Num label="Qué tan seguro está, antes (0 a 100)" value={d.antes} min={0} max={100} onChange={(n) => up({ antes: n })} />
          <Texto label="Lo que pasó (después de probar)" area value={d.paso || ""} onChange={(v) => up({ paso: v })} />
          <Num label="Qué tan seguro está ahora (0 a 100)" value={d.despues ?? NaN} min={0} max={100} onChange={(n) => up({ despues: n })} />
          <Texto label="Frase de abajo" value={d.frase} onChange={(v) => up({ frase: v })} />
        </div>
      );
    case "hallazgos":
      return (
        <div className="space-y-4">
          <Opciones label="Zona" value={d.zona} opts={Object.keys(HALLAZGOS).map((k) => [k, k === "lumbar" ? "Columna" : k === "hombro" ? "Hombro" : k === "cuello" ? "Cuello" : "Rodilla"] as [string, string])} onChange={(v) => up({ zona: v })} />
          <Texto label="Frase de abajo" area value={d.frase} onChange={(v) => up({ frase: v })} />
          <p className="text-[14px] text-[#5A6170]">Las cifras vienen de revisiones sistemáticas y no se editan. La fuente queda en el gráfico.</p>
        </div>
      );
    case "traductor":
      return (
        <div className="space-y-4">
          <Texto label="Título" value={d.titulo} onChange={(v) => up({ titulo: v })} />
          {d.pares.map((p: { de: string; a: string }, i: number) => (
            <div key={i} className="rounded-[12px] bg-[#F6F7F8] p-3 space-y-2">
              <Texto label="En el informe dice" value={p.de} onChange={(v) => up({ pares: d.pares.map((x: object, k: number) => (k === i ? { ...p, de: v } : x)) })} />
              <Texto label="Lo que significa" area value={p.a} onChange={(v) => up({ pares: d.pares.map((x: object, k: number) => (k === i ? { ...p, a: v } : x)) })} />
              <button type="button" onClick={() => up({ pares: d.pares.filter((_: object, k: number) => k !== i) })} className="text-[14px] font-semibold text-[#c0392b] underline underline-offset-4 cursor-pointer">Quitar</button>
            </div>
          ))}
          {d.pares.length < 5 && (
            <div>
              <span className={lbl}>Agregar una palabra del informe</span>
              <div className="flex flex-wrap gap-1.5">
                {TRADUCCIONES.filter((t) => !d.pares.some((p: { de: string }) => p.de === t.de)).map((t) => (
                  <button key={t.de} type="button" onClick={() => up({ pares: [...d.pares, { ...t }] })} className="px-2.5 py-1.5 rounded-[8px] bg-[#F6F7F8] text-[14px] text-[#1D2433] cursor-pointer">+ {t.de}</button>
                ))}
                <button type="button" onClick={() => up({ pares: [...d.pares, { de: "Palabra del informe", a: "Lo que significa, en simple." }] })} className="px-2.5 py-1.5 rounded-[8px] border-[1.5px] border-dashed border-[#C9CDD3] text-[14px] text-[#1D2433] cursor-pointer">+ Otra</button>
              </div>
            </div>
          )}
          <Texto label="Frase de abajo" area value={d.frase} onChange={(v) => up({ frase: v })} />
        </div>
      );
    case "recuperacion": {
      const meds = medicionesRec(d);
      const setMeds = (m: typeof meds) => up({ mediciones: m, notas: undefined });
      return (
        <div className="space-y-5">
          <Texto label="Título" value={d.titulo} onChange={(v) => up({ titulo: v })} />
          {meds.map((m, j) => (
            <div key={j} className="rounded-[12px] bg-[#F6F7F8] p-3 space-y-2">
              <Texto label={j === 0 ? "Primera medición" : `Medición ${j + 1}`} value={m.etiqueta} onChange={(v) => setMeds(meds.map((x, k) => (k === j ? { ...x, etiqueta: v } : x)))} />
              <div className="grid grid-cols-2 gap-2">
                {RECUPERACION.map((r, i) => (
                  <Num key={r.n} label={`${r.n} (1 a 10)`} value={m.notas?.[i] ?? NaN} min={1} max={10}
                    onChange={(n) => setMeds(meds.map((x, k) => (k === j ? { ...x, notas: RECUPERACION.map((_, q) => (q === i ? n : x.notas?.[q] ?? null)) } : x)))} />
                ))}
              </div>
              {j > 0 && (
                <button type="button" onClick={() => setMeds(meds.filter((_, k) => k !== j))} className="text-[14px] font-semibold text-[#c0392b] underline underline-offset-4 cursor-pointer">Quitar esta medición</button>
              )}
            </div>
          ))}
          {meds.length < 4 && (
            <button type="button" onClick={() => setMeds([...meds, { etiqueta: `Semana ${meds.length * 2 + 1}`, notas: [null, null, null, null] }])} className="w-full px-3 py-2.5 rounded-[10px] border-[1.5px] border-dashed border-[#0F5C4D] text-[15px] font-semibold text-[#0F5C4D] cursor-pointer">+ Nueva medición</button>
          )}
          <p className="text-[14px] text-[#5A6170]">Se guarda en este dispositivo. En la próxima sesión agrega una medición y verás el cambio.</p>
          <Texto label="Frase de abajo" area value={d.frase} onChange={(v) => up({ frase: v })} />
        </div>
      );
    }
    case "rutinasueno": {
      const pasos: { hora: string; texto: string }[] = d.pasos || [];
      const reg: (boolean | null)[][] = d.registro || [Array(14).fill(null), Array(14).fill(null)];
      const ciclo = (v: boolean | null | undefined) => (v === null || v === undefined ? true : v === true ? false : null);
      return (
        <div className="space-y-5">
          <Texto label="Título" value={d.titulo} onChange={(v) => up({ titulo: v })} />
          <div className="space-y-2">
            <span className={lbl}>Mi rutina para la noche (máx. 4)</span>
            {pasos.map((p, i) => (
              <div key={i} className="flex gap-2 items-start">
                <input value={p.hora} onChange={(e) => up({ pasos: pasos.map((x, k) => (k === i ? { ...x, hora: e.target.value } : x)) })} className="w-[72px] rounded-[10px] border-[1.5px] border-[#E3E5E8] px-2 py-2 text-[15px]" />
                <input value={p.texto} onChange={(e) => up({ pasos: pasos.map((x, k) => (k === i ? { ...x, texto: e.target.value } : x)) })} className="flex-1 rounded-[10px] border-[1.5px] border-[#E3E5E8] px-2 py-2 text-[15px]" />
                <button type="button" aria-label="Quitar" onClick={() => up({ pasos: pasos.filter((_, k) => k !== i) })} className="px-2 py-2 text-[#c0392b] cursor-pointer">✕</button>
              </div>
            ))}
            {pasos.length < 4 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {PASOS_SUENO.filter((t) => !pasos.some((p) => p.texto === t)).map((t) => (
                  <button key={t} type="button" onClick={() => up({ pasos: [...pasos, { hora: "", texto: t }] })} className="px-2.5 py-1.5 rounded-[8px] bg-[#F6F7F8] text-[14px] text-[#1D2433] cursor-pointer">+ {t}</button>
                ))}
              </div>
            )}
          </div>
          {FILAS_REGISTRO_SUENO.map((f, r) => (
            <div key={f}>
              <span className={lbl}>{f}</span>
              <div className="grid grid-cols-7 gap-1.5">
                {Array.from({ length: 14 }, (_, k) => {
                  const v = reg[r]?.[k];
                  return (
                    <button key={k} type="button" onClick={() => up({ registro: reg.map((fila, q) => (q === r ? Array.from({ length: 14 }, (_, n) => (n === k ? ciclo(fila?.[n]) : fila?.[n] ?? null)) : fila)) })}
                      className={`h-9 rounded-[8px] text-[13px] font-semibold cursor-pointer border-[1.5px] ${v === true ? "bg-[#0F5C4D] text-white border-[#0F5C4D]" : v === false ? "bg-[#F3D9D5] border-[#F3D9D5] text-[#1D2433]" : "bg-white border-[#E3E5E8] text-[#5A6170]"}`}>
                      {k + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          <p className="text-[14px] text-[#5A6170]">Toca cada noche: una vez es sí (verde), dos veces es no, tres veces la deja en blanco. Se guarda en este dispositivo.</p>
        </div>
      );
    }
    case "seguimiento": {
      const filas: { n: string; q: string }[] = d.filas || [];
      const meds: { etiqueta: string; notas: (number | null)[] }[] = d.mediciones || [];
      const setMeds = (m: typeof meds) => up({ mediciones: m });
      const setFilas = (f: typeof filas, quitar?: number) =>
        up({
          filas: f,
          mediciones: meds.map((m) => ({
            ...m,
            notas: quitar !== undefined ? m.notas.filter((_, k) => k !== quitar) : f.map((_, k) => m.notas?.[k] ?? null),
          })),
        });
      return (
        <div className="space-y-5">
          <Texto label="Título" value={d.titulo} onChange={(v) => up({ titulo: v })} />
          <Texto label="Pregunta" area value={d.pregunta} onChange={(v) => up({ pregunta: v })} />
          <div className="space-y-2">
            <span className={lbl}>Filas (máx. 5)</span>
            {filas.map((f, i) => (
              <div key={i} className="flex gap-2 items-start">
                <div className="flex-1 space-y-1">
                  <input value={f.n} onChange={(e) => setFilas(filas.map((x, k) => (k === i ? { ...x, n: e.target.value } : x)))} className={inp} />
                  <input value={f.q} placeholder="Detalle (opcional)" onChange={(e) => setFilas(filas.map((x, k) => (k === i ? { ...x, q: e.target.value } : x)))} className="w-full rounded-[10px] border-[1.5px] border-[#E3E5E8] px-3 py-2 text-[15px]" />
                </div>
                <button type="button" aria-label="Quitar fila" onClick={() => setFilas(filas.filter((_, k) => k !== i), i)} className="px-2 py-2 text-[#c0392b] cursor-pointer">✕</button>
              </div>
            ))}
            {filas.length < 5 && (
              <button type="button" onClick={() => setFilas([...filas, { n: "Nueva fila", q: "" }])} className="w-full px-3 py-2 rounded-[10px] border-[1.5px] border-dashed border-[#0F5C4D] text-[15px] font-semibold text-[#0F5C4D] cursor-pointer">+ Agregar fila</button>
            )}
          </div>
          {meds.map((m, j) => (
            <div key={j} className="rounded-[12px] bg-[#F6F7F8] p-3 space-y-2">
              <Texto label={j === 0 ? "Primera medición" : `Medición ${j + 1}`} value={m.etiqueta} onChange={(v) => setMeds(meds.map((x, k) => (k === j ? { ...x, etiqueta: v } : x)))} />
              <div className="grid grid-cols-2 gap-2">
                {filas.map((f, i) => (
                  <Num key={i} label={`${f.n} (1 a 10)`} value={m.notas?.[i] ?? NaN} min={1} max={10}
                    onChange={(n) => setMeds(meds.map((x, k) => (k === j ? { ...x, notas: filas.map((_, q) => (q === i ? n : x.notas?.[q] ?? null)) } : x)))} />
                ))}
              </div>
              {j > 0 && (
                <button type="button" onClick={() => setMeds(meds.filter((_, k) => k !== j))} className="text-[14px] font-semibold text-[#c0392b] underline underline-offset-4 cursor-pointer">Quitar esta medición</button>
              )}
            </div>
          ))}
          {meds.length < 4 && (
            <button type="button" onClick={() => setMeds([...meds, { etiqueta: `Semana ${meds.length * 4}`, notas: filas.map(() => null) }])} className="w-full px-3 py-2.5 rounded-[10px] border-[1.5px] border-dashed border-[#0F5C4D] text-[15px] font-semibold text-[#0F5C4D] cursor-pointer">+ Nueva medición</button>
          )}
          <p className="text-[14px] text-[#5A6170]">Se guarda en este dispositivo. En la próxima sesión agrega una medición y verás el cambio.</p>
          <Texto label="Frase de abajo" area value={d.frase} onChange={(v) => up({ frase: v })} />
        </div>
      );
    }
    case "expectativas":
      return (
        <div className="space-y-4">
          <Texto label="Título" value={d.titulo} onChange={(v) => up({ titulo: v })} />
          <Texto label="Lo que espera (en sus palabras)" area value={d.espera} onChange={(v) => up({ espera: v })} />
          <Texto label="Cuándo lo espera" value={d.tiempo} onChange={(v) => up({ tiempo: v })} />
          <Num label="¿Cuánto cree que va a mejorar? (1 a 10)" value={d.confianza ?? NaN} min={1} max={10} onChange={(n) => up({ confianza: n })} />
          <Texto label="Lo más probable (lo que le explicas tú)" area value={d.probable} onChange={(v) => up({ probable: v })} />
          <Texto label="Lo que hará la persona" value={d.tu} onChange={(v) => up({ tu: v })} />
          <Texto label="Lo que harás tú" value={d.yo} onChange={(v) => up({ yo: v })} />
          <Texto label="Frase de abajo" value={d.frase} onChange={(v) => up({ frase: v })} />
        </div>
      );
    case "valores":
      return (
        <div className="space-y-5">
          <Texto label="Título" value={d.titulo} onChange={(v) => up({ titulo: v })} />
          <Lista label="Lo que más le importa (máx. 4)" items={d.importa} max={4} onChange={(v) => up({ importa: v })} sugeridos={COSAS_IMPORTAN} />
          <Lista label="Lo que ha dejado de hacer por el dolor (máx. 4)" items={d.deje} max={4} onChange={(v) => up({ deje: v })} />
          <Texto label="Un paso pequeño esta semana" area value={d.paso} onChange={(v) => up({ paso: v })} />
          <Texto label="Frase de abajo" value={d.frase} onChange={(v) => up({ frase: v })} />
        </div>
      );
    case "alarmas":
      return (
        <div className="space-y-5">
          <Texto label="Título" value={d.titulo} onChange={(v) => up({ titulo: v })} />
          <Lista label="Señales (máx. 4)" items={d.senales} max={4} onChange={(v) => up({ senales: v })} />
          <Texto label="Frase de abajo" area value={d.frase} onChange={(v) => up({ frase: v })} />
        </div>
      );
    case "plandescanso":
      return (
        <div className="space-y-5">
          <Texto label="Título" value={d.titulo} onChange={(v) => up({ titulo: v })} />
          <Lista label="Qué vamos a probar (máx. 3)" items={d.probar} max={3} onChange={(v) => up({ probar: v })} sugeridos={IDEAS_DESCONEXION} />
          <Texto label="Cuándo" value={d.cuando} onChange={(v) => up({ cuando: v })} />
          <Lista label="Cómo sabremos si ayuda (máx. 3)" items={d.senales} max={3} onChange={(v) => up({ senales: v })} sugeridos={SENALES_DESCANSO} />
          <Texto label="Lo revisamos" value={d.revisar} onChange={(v) => up({ revisar: v })} />
        </div>
      );
    case "metafora":
      return <p className="text-[15px] text-[#5A6170]">Gráfico listo para explicar. Dibuja encima para marcar dónde está la persona hoy.</p>;
    case "camino":
      return <p className="text-[15px] text-[#5A6170]">Este gráfico no tiene datos que editar. Dibuja encima para marcar dónde va la persona.</p>;
    case "fuerza":
      return <p className="text-[15px] text-[#5A6170]">Este gráfico no tiene datos que editar. Dibuja encima para marcar en qué semana va la persona.</p>;
  }
}
