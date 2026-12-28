import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { Article } from "../data";
import type { Infografia } from "../data/infografias";
import { TEMAS } from "./pizarra/temas";
import { whatsappContactUrl } from "./Contacto";

/** Quita tildes y pasa a minúsculas para comparar. */
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9ñ\s]/g, " ");

/** Palabras que la gente usa y cómo se llaman en los artículos. */
const SINONIMOS: Record<string, string[]> = {
  espalda: ["lumbar", "columna", "lumbago"],
  grave: ["alarma", "preocuparte", "urgencias"],
  preocupar: ["alarma", "preocuparte", "urgencias"],
  preocupante: ["alarma", "preocuparte"],
  urgencia: ["alarma", "urgencias"],
  alarma: ["alarma", "preocuparte"],
  fibromialgia: ["fibromialgia", "nociplastico", "generalizado"],
  fibro: ["fibromialgia"],
  corazon: ["corazon", "cardiaco", "cardiovascular", "chequeo"],
  cardiaco: ["corazon", "cardiovascular"],
  cardiovascular: ["corazon", "chequeo"],
  chequeo: ["chequeo", "corazon", "cardiologo"],
  cardiologo: ["chequeo", "corazon"],
  infarto: ["corazon", "cardiaco"],
  muerte: ["subita", "corazon"],
  ecg: ["electrocardiograma", "ecg"],
  electrocardiograma: ["ecg", "electrocardiograma"],
  deportologo: ["chequeo", "preparticipativa"],
  preparticipativa: ["preparticipativa", "chequeo"],
  migrana: ["migrana", "cabeza", "jaqueca", "cefalea"],
  jaqueca: ["migrana", "cabeza"],
  cefalea: ["cabeza", "migrana"],
  cabeza: ["migrana", "cefalea"],
  generalizado: ["fibromialgia", "nociplastico"],
  lumbago: ["lumbar", "espalda"],
  hernia: ["disco", "discal", "protrusion", "resonancia"],
  resonancia: ["imagen", "informe", "radiografia", "ecografia"],
  tendon: ["tendinopatia", "tendones"],
  aquiles: ["tendon", "tobillo"],
  dormir: ["sueno", "insomnio", "noche"],
  duermo: ["dormir", "sueno", "insomnio", "noche"],
  sueno: ["dormir", "noche", "descanso"],
  estres: ["descanso", "desconectar", "preocupacion"],
  miedo: ["evitar", "moverme", "catastrofizacion"],
  entrenar: ["ejercicio", "fuerza", "carga", "entrenamiento"],
  pesas: ["fuerza", "entrenamiento"],
  rodilla: ["menisco", "cartilago", "artrosis", "patelofemoral"],
  hombro: ["manguito", "supraespinoso"],
  explicar: ["educacion", "explicarle", "paciente", "conversar"],
  tendinitis: ["tendinopatia", "tendon"],
  tendinosis: ["tendinopatia", "tendon"],
  ciatica: ["lumbar", "nervio", "irradiado", "pierna"],
  ciatico: ["lumbar", "nervio", "irradiado", "pierna"],
  kinesiofobia: ["miedo", "evitar", "moverme"],
  catastrofizacion: ["miedo", "catastrofizacion"],
  cuello: ["cervical"],
  cervical: ["cuello"],
  esguince: ["tobillo", "ligamento"],
  tobillo: ["esguince", "aquiles", "dorsiflexion"],
  fascitis: ["plantar", "talon"],
  plantar: ["fascitis", "talon"],
  talon: ["plantar", "aquiles"],
  proteina: ["nutricion", "musculo", "creatina"],
  comer: ["nutricion", "alimentacion", "proteina"],
  escaleras: ["patelofemoral", "rodilla"],
  correr: ["running", "carrera", "trotar", "corredor"],
  trotar: ["correr", "running", "carrera"],
  nervio: ["neuropatico", "nervioso"],
  pinzado: ["nervio", "neuropatico"],
  cadera: ["gluteo", "trocanter", "pelvis"],
  operacion: ["cirugia", "operar"],
  operar: ["cirugia"],
  cirugia: ["operar", "operacion"],
  ansiedad: ["estres", "preocupacion", "mente"],
  confianza: ["autoeficacia", "capaz"],
  capaz: ["autoeficacia", "confianza"],
  aceptar: ["aceptacion"],
  atencion: ["consulta", "calidad"],
  consulta: ["atencion", "calidad"],
  kinesiologo: ["consulta", "atencion"],
  atendiendo: ["atencion", "consulta"],
  atienden: ["atencion", "consulta"],
  profesional: ["atencion", "consulta"],
  hipopresivo: ["hipopresivos", "suelo", "pelvico", "abdomen"],
  hipopresivos: ["hipopresivo", "suelo", "pelvico", "abdomen"],
  abdomen: ["hipopresivos", "abdominal", "core"],
  guata: ["abdomen", "hipopresivos"],
  embarazo: ["embarazada", "gestacional", "prenatal"],
  embarazada: ["embarazo", "gestacional", "prenatal"],
  mayor: ["mayores", "caidas", "equilibrio"],
  mayores: ["caidas", "equilibrio"],
  abuelo: ["mayores", "caidas"],
  abuela: ["mayores", "caidas"],
  caida: ["caidas", "equilibrio", "mayores"],
  caidas: ["equilibrio", "mayores"],
  codo: ["epicondilalgia", "tenista"],
  tenista: ["codo", "epicondilalgia"],
  epicondilitis: ["epicondilalgia", "codo", "tenista"],
  infiltracion: ["corticoide", "infiltracion"],
  palabras: ["lenguaje", "confianza"],
  lenguaje: ["palabras", "confianza"],
  pierna: ["ciatica", "irradiado"],
  doble: ["esguince"],
  torci: ["esguince"],
  torcido: ["esguince"],
  // Palabras comunes en consulta que antes no encontraban su artículo.
  saltador: ["tendinopatia rotuliana", "rotuliana", "tendinopatia"],
  rotula: ["rotuliana", "patelofemoral"],
  patelar: ["rotuliana", "patelofemoral"],
  patelofemoral: ["patelofemoral", "rotula"],
  torticolis: ["cuello", "cervical"],
  cervicalgia: ["cuello", "cervical"],
  lumbalgia: ["lumbar", "espalda"],
  desgarro: ["isquiotibial", "recto femoral", "lesion muscular"],
  desgarre: ["isquiotibial", "recto femoral", "lesion muscular"],
  isquiotibiales: ["isquiotibial"],
  isquiotibial: ["isquiotibial", "desgarro"],
  muscular: ["lesion muscular", "musculo"],
  elongar: ["estirar", "estiramiento", "elongacion"],
  elongacion: ["estirar", "estiramiento"],
  estirar: ["estirar", "estiramiento", "elongar"],
  estiramiento: ["estirar", "elongar"],
  estiramientos: ["estirar", "elongar"],
  meniscos: ["menisco"],
  manguito: ["hombro", "manguito"],
  supraespinoso: ["hombro", "manguito"],
};

const STOP = new Set(["el", "la", "los", "las", "de", "del", "y", "a", "en", "me", "mi", "que", "por", "con", "un", "una", "es", "se", "al", "lo", "como", "para", "si", "no", "puedo", "tengo", "duele", "duelen", "hacer", "puedo", "hay", "mucho", "muy", "cuando", "porque", "esta", "estoy", "le", "su", "mis", "o", "mas", "sin", "pero", "son", "ser", "cual", "algo", "sobre", "tan", "mal"]);

/** Palabras que aparecen en casi todo: suman poco y no bastan solas para mostrar un resultado. */
const DEBILES = new Set(["dolor", "dolore"]);

const NO_RECORTAR = new Set(["codo", "tenista", "embarazo", "mayores", "plantar", "fascitis", "talon", "cuello", "cervical", "ciatica", "ciatico", "esguince", "fibromialgia", "fibro", "migrana", "jaqueca", "cefalea", "corazon", "chequeo", "cardiaco", "cardiovascular", "cardiologo", "infarto", "ecg", "deportologo", "muneca", "saltador", "torticolis", "desgarro", "osteoporosis", "osteopenia", "huesos", "elongar", "estirar", "rotula", "patelar", "isquiotibial", "isquiotibiales", "manguito", "menisco", "meniscos"]);

/** Raíz simple: "moverme" encuentra "moverte", "explico" encuentra "explicar". */
const raiz = (w: string) => (w.length > 5 ? w.slice(0, w.length - 2) : w);

/** Preguntas enteras que las palabras sueltas no resuelven bien: llevan a los artículos que las responden. */
const FRASES: [RegExp, string[]][] = [
  [/(entrenar|entreno|ejercicio|correr|corro|trotar|moverme|moverse|jugar|seguir)\s+(\w+\s+)?con dolor/, ["con dolor", "monitoreo del dolor", "ni evitar ni aguantar", "sin que suene la alarma"]],
  [/saltador/, ["tendinopatia rotuliana", "rotuliana"]],
];

const terminos = (q: string) => {
  const nq = norm(q);
  const palabras = nq.split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w));
  const extra = palabras.flatMap((w) => SINONIMOS[w] || []);
  const fuertes = FRASES.filter(([re]) => re.test(nq)).flatMap(([, x]) => x);
  // Las palabras del vocabulario clínico se buscan tal cual: recortarlas confunde ("plantar" con "plantea").
  const base = palabras.map((w) => (NO_RECORTAR.has(w) ? w : raiz(w)));
  return { base, fuertes, todos: Array.from(new Set([...base, ...extra, ...fuertes])) };
};

const puntaje = (campos: [string, number][], t: { base: string[]; fuertes: string[]; todos: string[] }) => {
  let p = 0;
  for (const w of t.todos) {
    const peso = DEBILES.has(w) ? 0.15 : t.fuertes.includes(w) ? 1.2 : t.base.includes(w) ? 1 : 0.5;
    for (const [texto, f] of campos) if (texto.includes(w)) p += f * peso;
  }
  return p;
};

/** ¿Algún término aparece en el título o el resumen? Si solo está en el cuerpo, el resultado no es pertinente. */
const tocaLoPrincipal = (textos: string[], t: { todos: string[] }) => t.todos.some((w) => !DEBILES.has(w) && textos.some((x) => x.includes(w)));

export const PREGUNTAS = [
  "¿Cuándo preocuparme por un dolor?",
  "Mi resonancia dice hernia",
  "¿Puedo entrenar con dolor?",
  "¿Se me puede cortar el tendón de Aquiles?",
  "Duermo mal y me duele más",
  "Me da miedo moverme",
  "¿Cómo le explico el dolor a un paciente?",
  "¿Cómo sé si me están atendiendo bien?",
];

type Resultado =
  | { tipo: "articulo"; a: Article; p: number }
  | { tipo: "infografia"; i: Infografia; p: number }
  | { tipo: "pizarra"; id: string; nombre: string; ayuda: string; p: number };

export function Buscador({
  articulos,
  infografias,
  onArticulo,
  onInfografia,
  onPizarra,
}: {
  articulos: Article[];
  infografias: Infografia[];
  onArticulo: (a: Article) => void;
  onInfografia: (i: Infografia) => void;
  onPizarra: () => void;
}) {
  const [q, setQ] = useState("");

  const indice = useMemo(
    () => ({
      arts: articulos.map((a) => ({ a, t: norm(a.title), s: norm(`${a.subtitle} ${a.summary} ${a.categoryLabel}`), c: norm(a.content) })),
      infs: infografias.map((i) => ({ i, t: norm(i.title), s: norm(`${i.description} ${i.topic}`) })),
      temas: TEMAS.map((t) => ({ t, x: norm(`${t.nombre} ${t.ayuda} ${t.items.join(" ")}`) })),
    }),
    [articulos, infografias]
  );

  const resultados = useMemo<Resultado[]>(() => {
    const t = terminos(q);
    if (!t.base.length) return [];
    const r: Resultado[] = [];
    for (const x of indice.arts) {
      const p = puntaje([[x.t, 6], [x.s, 3], [x.c, 0.4]], t);
      if (p >= 3 && tocaLoPrincipal([x.t, x.s], t)) r.push({ tipo: "articulo", a: x.a, p });
    }
    for (const x of indice.infs) {
      const p = puntaje([[x.t, 6], [x.s, 3]], t);
      if (p >= 3 && tocaLoPrincipal([x.t, x.s], t)) r.push({ tipo: "infografia", i: x.i, p: p * 0.9 });
    }
    for (const x of indice.temas) {
      const p = puntaje([[x.x, 3]], t);
      if (p >= 3) r.push({ tipo: "pizarra", id: x.t.id, nombre: x.t.nombre, ayuda: x.t.ayuda, p: p * 0.8 });
    }
    return r.sort((a, b) => b.p - a.p).slice(0, 7);
  }, [q, indice]);

  const abrir = (r: Resultado) => (r.tipo === "articulo" ? onArticulo(r.a) : r.tipo === "infografia" ? onInfografia(r.i) : onPizarra());

  const etiqueta = (r: Resultado) => (r.tipo === "articulo" ? `Artículo · ${r.a.readingTime} min` : r.tipo === "infografia" ? "Infografía para enviar" : "Herramienta de la Pizarra");

  return (
    <div>
      <label htmlFor="buscador" className="block font-display text-[19px] sm:text-[21px] font-semibold text-[#1D2433] mb-3">
        ¿Qué necesitas entender o explicar hoy?
      </label>
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5A6170]" aria-hidden="true" />
        <input
          id="buscador"
          type="text"
          inputMode="search"
          enterKeyHint="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && resultados[0]) {
              e.preventDefault();
              abrir(resultados[0]);
            } else if (e.key === "Escape") {
              setQ("");
            }
          }}
          aria-describedby="buscador-ayuda"
          placeholder="Escribe una duda, un síntoma o un tema"
          autoComplete="off"
          className="w-full rounded-[14px] border-[1.5px] border-[#1D2433] bg-white pl-12 pr-12 py-4 text-[17px] text-[#1D2433] placeholder:text-[#5A6170] focus:outline-none focus:ring-4 focus:ring-[#F5E663]"
        />
        {q && (
          <button type="button" onClick={() => setQ("")} aria-label="Borrar búsqueda" className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg text-[#5A6170] hover:text-[#1D2433] cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <p id="buscador-ayuda" className="sr-only">Escribe y presiona Enter para abrir el primer resultado. Escape borra la búsqueda.</p>
      {!q && (
        <div className="flex gap-2 mt-4 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible [mask-image:linear-gradient(to_right,black_82%,transparent)] sm:[mask-image:none]">
          {PREGUNTAS.map((p) => (
            <button key={p} type="button" onClick={() => setQ(p)} className="shrink-0 px-3.5 py-2 rounded-[10px] bg-[#F6F7F8] border border-[#E3E5E8] text-[15px] text-[#1D2433] hover:bg-[#F5E663] hover:border-[#F5E663] transition-colors cursor-pointer">
              {p}
            </button>
          ))}
        </div>
      )}

      {q && (
        <div className="mt-4" aria-live="polite">
          {resultados.length ? (
            <ul className="divide-y divide-[#E3E5E8] border-y border-[#E3E5E8]">
              {resultados.map((r, k) => (
                <li key={k}>
                  <button
                    type="button"
                    onClick={() => abrir(r)}
                    className="w-full text-left py-4 flex flex-col gap-1 cursor-pointer group"
                  >
                    <span className="text-[13px] font-semibold text-[#0F5C4D]">{etiqueta(r)}</span>
                    <span className="font-display text-[18px] font-semibold leading-snug text-[#1D2433] group-hover:underline">
                      {r.tipo === "articulo" ? r.a.title : r.tipo === "infografia" ? r.i.title : r.nombre}
                    </span>
                    <span className="font-serif text-[15px] leading-relaxed text-[#5A6170] line-clamp-2">
                      {r.tipo === "articulo" ? r.a.summary : r.tipo === "infografia" ? r.i.description : r.ayuda}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-[14px] bg-[#F6F7F8] p-5">
              <p className="font-serif text-[17px] text-[#1D2433] leading-relaxed">
                Todavía no tengo algo escrito sobre <strong>{q.trim()}</strong>. Me ayuda saber qué buscas: escríbeme y lo considero para los próximos temas.
              </p>
              <a
                href={whatsappContactUrl(`Hola Lukas, busqué "${q.trim()}" en MyoKine y no encontré nada. `)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center min-h-[44px] px-4 rounded-[10px] bg-[#0F5C4D] text-white font-semibold hover:bg-[#0B4A3E] transition-colors"
              >
                Escribir por WhatsApp
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
