// Cuestionarios para mandar por WhatsApp.
// Regla: solo se publican versiones en español con el texto verificado contra la fuente.
// Los que aún no tienen el texto validado quedan como "pendiente" y no se muestran al paciente.

export type Respuestas = Record<string, number | string | boolean | undefined>;

export type Item =
  | { id: string; tipo: "escala"; texto: string; min: number; max: number; izq: string; der: string; opcional?: boolean }
  | { id: string; tipo: "sino"; texto: string; grupo?: string }
  | { id: string; tipo: "texto"; texto: string; ayuda?: string; opcional?: boolean }
  | { id: string; tipo: "opciones"; texto: string; opciones: { valor: number; texto: string }[] };

export type Resultado = { lineas: string[]; nota?: string };

export type Cuestionario = {
  id: string;
  titulo: string;
  nombreCorto: string;
  categoria: CategoriaId;
  paraQue: string; // texto para el clínico en la lista
  intro: string; // texto para el paciente
  items: Item[];
  resultado: (r: Respuestas) => Resultado;
  fuente: string;
  estado: "listo" | "pendiente";
};

export type CategoriaId =
  | "seguimiento"
  | "creencias"
  | "neuropatico"
  | "lumbar"
  | "superior"
  | "inferior"
  | "cadera"
  | "tendon";

export const CATEGORIAS_CUESTIONARIO: { id: CategoriaId; titulo: string }[] = [
  { id: "seguimiento", titulo: "Seguimiento" },
  { id: "creencias", titulo: "Creencias y miedo al movimiento" },
  { id: "neuropatico", titulo: "Dolor neuropático" },
  { id: "lumbar", titulo: "Columna lumbar" },
  { id: "superior", titulo: "Miembro superior" },
  { id: "inferior", titulo: "Miembro inferior" },
  { id: "cadera", titulo: "Cadera" },
  { id: "tendon", titulo: "Tendón" },
];

const num = (v: unknown) => (typeof v === "number" ? v : undefined);

const ACTIVIDADES = [1, 2, 3, 4, 5];

export const CUESTIONARIOS: Cuestionario[] = [
  {
    id: "dolor",
    titulo: "Intensidad del dolor (0 a 10)",
    nombreCorto: "Dolor 0-10",
    categoria: "seguimiento",
    paraQue: "Escala numérica de dolor: ahora, el peor y el promedio de la última semana.",
    intro: "Marca un número de 0 a 10, donde 0 es nada de dolor y 10 es el peor dolor que te puedas imaginar.",
    items: [
      { id: "zona", tipo: "texto", texto: "¿Dónde te duele?", ayuda: "Por ejemplo: rodilla derecha, zona lumbar…", opcional: true },
      { id: "ahora", tipo: "escala", texto: "¿Cuánto te duele ahora?", min: 0, max: 10, izq: "Nada", der: "El peor imaginable" },
      { id: "peor", tipo: "escala", texto: "¿Cuánto te dolió en el peor momento de la última semana?", min: 0, max: 10, izq: "Nada", der: "El peor imaginable" },
      { id: "promedio", tipo: "escala", texto: "En promedio, ¿cuánto te dolió la última semana?", min: 0, max: 10, izq: "Nada", der: "El peor imaginable" },
    ],
    resultado: (r) => ({
      lineas: [
        r.zona ? `Zona: ${r.zona}` : "",
        `Ahora: ${num(r.ahora) ?? "-"}/10`,
        `Peor (última semana): ${num(r.peor) ?? "-"}/10`,
        `Promedio (última semana): ${num(r.promedio) ?? "-"}/10`,
      ].filter(Boolean),
    }),
    fuente: "Escala numérica de dolor (NPRS) de 11 puntos.",
    estado: "listo",
  },
  {
    id: "psfs",
    titulo: "Escala funcional específica del paciente (PSFS)",
    nombreCorto: "PSFS",
    categoria: "seguimiento",
    paraQue: "El paciente elige hasta 5 actividades que le cuestan y las puntúa de 0 a 10. Sirve para cualquier zona.",
    intro:
      "Piensa en actividades importantes para ti que hoy no puedes hacer, o que te cuestan, por tu problema. Escribe hasta 5 y marca qué tan capaz eres de hacer cada una hoy.",
    items: ACTIVIDADES.flatMap((n) => [
      { id: `act${n}`, tipo: "texto" as const, texto: `Actividad ${n}`, ayuda: n === 1 ? "Por ejemplo: correr 5 km, tomar a mi hijo en brazos, estar sentado 1 hora" : undefined, opcional: n > 1 },
      { id: `pun${n}`, tipo: "escala" as const, texto: `¿Qué tan capaz eres hoy de hacer la actividad ${n}?`, min: 0, max: 10, izq: "No puedo hacerla", der: "Igual que antes del problema", opcional: n > 1 },
    ]),
    resultado: (r) => {
      const filas = ACTIVIDADES.filter((n) => r[`act${n}`] && num(r[`pun${n}`]) !== undefined).map(
        (n) => `${r[`act${n}`]}: ${r[`pun${n}`]}/10`
      );
      const vals = ACTIVIDADES.map((n) => (r[`act${n}`] ? num(r[`pun${n}`]) : undefined)).filter((v): v is number => v !== undefined);
      const prom = vals.length ? (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1) : "-";
      return { lineas: [...filas, `Promedio: ${prom}/10`] };
    },
    fuente: "Stratford P, et al. Physiother Can. 1995;47(4):258-263.",
    estado: "listo",
  },
  {
    id: "cambio",
    titulo: "Escala de cambio global",
    nombreCorto: "Cambio global",
    categoria: "seguimiento",
    paraQue: "Cómo percibe el paciente su cambio desde que empezó el tratamiento, de −7 a +7.",
    intro: "Desde que empezamos a trabajar juntos, ¿cómo describirías tu problema hoy?",
    items: [
      {
        id: "cambio",
        tipo: "opciones",
        texto: "Comparado con cuando empezamos, mi problema está…",
        opciones: [
          { valor: 7, texto: "Muchísimo mejor" },
          { valor: 6, texto: "Mucho mejor" },
          { valor: 5, texto: "Bastante mejor" },
          { valor: 4, texto: "Moderadamente mejor" },
          { valor: 3, texto: "Algo mejor" },
          { valor: 2, texto: "Un poco mejor" },
          { valor: 1, texto: "Casi igual, apenas mejor" },
          { valor: 0, texto: "Igual" },
          { valor: -1, texto: "Casi igual, apenas peor" },
          { valor: -2, texto: "Un poco peor" },
          { valor: -3, texto: "Algo peor" },
          { valor: -4, texto: "Moderadamente peor" },
          { valor: -5, texto: "Bastante peor" },
          { valor: -6, texto: "Mucho peor" },
          { valor: -7, texto: "Muchísimo peor" },
        ],
      },
      { id: "comentario", tipo: "texto", texto: "¿Algo que quieras contarme?", opcional: true },
    ],
    resultado: (r) => {
      const v = num(r.cambio);
      return {
        lineas: [`Cambio global: ${v === undefined ? "-" : v > 0 ? `+${v}` : v} (de −7 a +7)`, r.comentario ? `Comentario: ${r.comentario}` : ""].filter(Boolean),
      };
    },
    fuente: "Escala de cambio global de 15 puntos (Kamper SJ, et al. J Man Manip Ther. 2009;17(3):163-170).",
    estado: "listo",
  },
  {
    id: "dn4",
    titulo: "DN4: preguntas al paciente",
    nombreCorto: "DN4 (entrevista)",
    categoria: "neuropatico",
    paraQue:
      "Los 7 ítems de entrevista del DN4. Los 3 ítems de examen (hipoestesia al tacto, al pinchazo y alodinia al roce) los haces en consulta. El punto de corte validado es ≥4 sobre los 10 ítems.",
    intro: "Piensa en tu dolor y responde sí o no a cada característica.",
    items: [
      { id: "q1", tipo: "sino", grupo: "¿Tiene el dolor una o más de las siguientes características?", texto: "Quemazón" },
      { id: "q2", tipo: "sino", grupo: "¿Tiene el dolor una o más de las siguientes características?", texto: "Sensación de frío doloroso" },
      { id: "q3", tipo: "sino", grupo: "¿Tiene el dolor una o más de las siguientes características?", texto: "Descargas eléctricas" },
      { id: "q4", tipo: "sino", grupo: "¿Se asocia el dolor con uno o más de los siguientes síntomas en la misma zona?", texto: "Hormigueo" },
      { id: "q5", tipo: "sino", grupo: "¿Se asocia el dolor con uno o más de los siguientes síntomas en la misma zona?", texto: "Pinchazos" },
      { id: "q6", tipo: "sino", grupo: "¿Se asocia el dolor con uno o más de los siguientes síntomas en la misma zona?", texto: "Entumecimiento" },
      { id: "q7", tipo: "sino", grupo: "¿Se asocia el dolor con uno o más de los siguientes síntomas en la misma zona?", texto: "Escozor" },
    ],
    resultado: (r) => {
      const ids = ["q1", "q2", "q3", "q4", "q5", "q6", "q7"];
      const si = ids.filter((k) => r[k] === true);
      const nombres = ["Quemazón", "Frío doloroso", "Descargas eléctricas", "Hormigueo", "Pinchazos", "Entumecimiento", "Escozor"];
      return {
        lineas: [`DN4 entrevista: ${si.length}/7`, si.length ? `Marcó: ${si.map((k) => nombres[ids.indexOf(k)]).join(", ")}` : "No marcó ninguno"],
        nota: "faltan los 3 ítems de examen en consulta; el punto de corte del DN4 completo es 4 de 10.",
      };
    },
    fuente: "Pérez C, et al. Health Qual Life Outcomes. 2007;5:66 (versión española). Bouhassira D, et al. Pain. 2005;114(1-2):29-36.",
    estado: "listo",
  },
  // Pendientes: se activan cuando tengamos el texto exacto de la versión validada en español.
  ...(
    [
      ["tsk11", "Escala Tampa de kinesiofobia (TSK-11)", "TSK-11", "creencias", "Miedo al movimiento y a volver a lesionarse."],
      ["pcs", "Escala de catastrofización ante el dolor (PCS)", "PCS", "creencias", "Rumiación, magnificación e indefensión."],
      ["rmdq", "Cuestionario de Roland-Morris", "Roland-Morris", "lumbar", "Discapacidad por dolor lumbar (0 a 24)."],
      ["startback", "STarT Back", "STarT Back", "lumbar", "Clasifica el riesgo de mal pronóstico en dolor lumbar."],
      ["quickdash", "QuickDASH", "QuickDASH", "superior", "Función del miembro superior."],
      ["spadi", "SPADI", "SPADI", "superior", "Dolor y discapacidad de hombro."],
      ["lefs", "Escala funcional de la extremidad inferior (LEFS)", "LEFS", "inferior", "Función del miembro inferior (0 a 80)."],
      ["ihot12", "iHOT-12", "iHOT-12", "cadera", "Calidad de vida en personas jóvenes y activas con dolor de cadera."],
      ["visaa", "VISA-A", "VISA-A", "tendon", "Tendinopatía de Aquiles."],
      ["visap", "VISA-P", "VISA-P", "tendon", "Tendinopatía rotuliana."],
    ] as const
  ).map(
    ([id, titulo, nombreCorto, categoria, paraQue]): Cuestionario => ({
      id,
      titulo,
      nombreCorto,
      categoria,
      paraQue,
      intro: "",
      items: [],
      resultado: () => ({ lineas: [] }),
      fuente: "",
      estado: "pendiente",
    })
  ),
];

export const buscarCuestionario = (id: string) => CUESTIONARIOS.find((c) => c.id === id && c.estado === "listo");
