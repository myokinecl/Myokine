// Modelo de datos de la Pizarra de consulta.
// Todo vive en coordenadas de la hoja (1080×1350 vertical o 1600×1000 horizontal).

export type Kind =
  | "cuerpo"
  | "tendon"
  | "rodilla"
  | "carga"
  | "capacidad"
  | "semaforo"
  | "tiempo"
  | "fuerza"
  | "semana"
  | "escala"
  | "protecto"
  | "barras"
  | "torta"
  | "proteina"
  | "nota"
  | "titulo"
  | "plan"
  | "flecha"
  | "contexto"
  | "arribaabajo"
  | "camino"
  | "dato"
  | "escucha"
  | "metafora"
  | "miedo"
  | "prediccion"
  | "hallazgos"
  | "traductor"
  | "recuperacion"
  | "plandescanso"
  | "rutinasueno"
  | "seguimiento"
  | "expectativas"
  | "valores"
  | "alarmas";

export interface Item {
  id: string;
  kind: Kind;
  x: number;
  y: number;
  s: number; // escala
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  d: any; // datos propios de cada elemento
}

export interface Stroke {
  c: string;
  w: number;
  pts: [number, number][];
}

export type Formato = "vertical" | "horizontal";

export interface Hoja {
  formato: Formato;
  items: Item[];
  strokes: Stroke[];
}

export const TAM: Record<Formato, { w: number; h: number }> = {
  vertical: { w: 1080, h: 1350 },
  horizontal: { w: 1600, h: 1000 },
};

export const C = {
  ink: "#1D2433",
  ink2: "#5A6170",
  rule: "#E3E5E8",
  soft: "#F6F7F8",
  hl: "#F5E663",
  go: "#0F5C4D",
  rojo: "#c0392b",
  naranjo: "#e67e22",
  azul: "#2563eb",
  verde: "#2E8B57",
  amarillo: "#E9B949",
};

export const FONT = "'Bricolage Grotesque', system-ui, -apple-system, sans-serif";

export const nuevoId = () => Math.random().toString(36).slice(2, 10);

// ---------- Presets de líneas de tiempo ----------
export const TIEMPOS: Record<string, { titulo: string; fases: { n: string; t: string }[] }> = {
  lca: {
    titulo: "Tu camino después de la cirugía de LCA",
    fases: [
      { n: "Bajar la inflamación y extender la rodilla", t: "0–2 sem" },
      { n: "Caminar bien y fuerza básica", t: "2–6 sem" },
      { n: "Fuerza y control", t: "6–12 sem" },
      { n: "Trote y saltos", t: "3–6 meses" },
      { n: "Cambios de dirección y deporte sin contacto", t: "6–9 meses" },
      { n: "Vuelta al deporte", t: "desde 9 meses" },
    ],
  },
  desgarro: {
    titulo: "Tu camino después del desgarro",
    fases: [
      { n: "Proteger y moverse sin dolor", t: "primeros días" },
      { n: "Fuerza progresiva", t: "1–3 sem" },
      { n: "Carrera y velocidad", t: "2–6 sem" },
      { n: "Vuelta al entrenamiento y a competir", t: "según evolución" },
    ],
  },
  tendinopatia: {
    titulo: "Tu camino con el tendón",
    fases: [
      { n: "Calmar el dolor con carga tolerable", t: "0–2 sem" },
      { n: "Fuerza lenta y pesada", t: "2–8 sem" },
      { n: "Fuerza rápida y saltos", t: "8–12 sem" },
      { n: "Vuelta al deporte", t: "desde 12 sem" },
    ],
  },
  postop: {
    titulo: "Tu camino después de la cirugía",
    fases: [
      { n: "Proteger, controlar el dolor y moverse", t: "0–2 sem" },
      { n: "Recuperar movilidad", t: "2–6 sem" },
      { n: "Fuerza", t: "6–12 sem" },
      { n: "Volver a tus actividades", t: "según evolución" },
    ],
  },
  entreno: {
    titulo: "Lo que viene al entrenar",
    fases: [
      { n: "Aprender la técnica", t: "sem 1–4" },
      { n: "Más fuerza (aprende tu sistema nervioso)", t: "sem 4–8" },
      { n: "Empieza a notarse el tamaño", t: "sem 8–12" },
      { n: "Seguir progresando", t: "desde sem 12" },
    ],
  },
  vacia: {
    titulo: "Las etapas",
    fases: [
      { n: "Etapa 1", t: "" },
      { n: "Etapa 2", t: "" },
      { n: "Etapa 3", t: "" },
    ],
  },
};

export const DIMS_SUGERIDOS = [
  "Miedo a moverme",
  "Lo que me dijeron de la imagen",
  "Dormir mal",
  "Estrés",
  "Pensar que algo está dañado",
  "No entender qué me pasa",
  "Dolor anterior",
];
export const SIMS_SUGERIDOS = [
  "Entender qué me pasa",
  "Caminar",
  "Dormir bien",
  "Ejercicio que disfruto",
  "Mi familia y amigos",
  "Tener un plan claro",
  "Saber que mi cuerpo es fuerte",
];

// ---------- Miedo y creencias ----------
/** Cambios en la imagen de personas sin dolor. Solo cifras publicadas (extremos de edad). */
export const HALLAZGOS: Record<string, { titulo: string; edades: string[]; filas: { n: string; v: number[] }[]; nota: string; fuente: string }> = {
  lumbar: {
    titulo: "Cambios en la columna de personas sin dolor",
    edades: ["20 años", "30 años", "40 años", "50 años"],
    filas: [
      { n: "Cambios en el disco", v: [37, 52, 68, 80] },
      { n: "Disco abombado", v: [30, 40, 50, 60] },
      { n: "Protrusión del disco", v: [29, 31, 33, 36] },
      { n: "Fisura del anillo del disco", v: [19, 20, 22, 23] },
    ],
    nota: "3.110 personas sin dolor, en 33 estudios con resonancia o escáner.",
    fuente: "Brinjikji et al. · AJNR 2015",
  },
  hombro: {
    titulo: "Cambios en el manguito rotador según la edad",
    edades: ["20 años o menos", "80 años o más"],
    filas: [{ n: "Cambios en el manguito rotador", v: [10, 62] }],
    nota: "6.112 hombros en 30 estudios. El aumento con la edad fue parecido en personas con y sin dolor.",
    fuente: "Teunis et al. · J Shoulder Elbow Surg 2014",
  },
  cuello: {
    titulo: "Disco del cuello abombado en personas sin dolor",
    edades: ["Hombres 20–29", "Mujeres 20–29", "Todas 20–70"],
    filas: [{ n: "Disco abombado", v: [73, 78, 88] }],
    nota: "1.211 personas sin síntomas, de 20 a 70 años, con resonancia de cuello.",
    fuente: "Nakashima et al. · Spine 2015",
  },
  rodilla: {
    titulo: "Cambios en la rodilla de personas sin dolor",
    edades: ["Menos de 40 años", "40 años o más"],
    filas: [
      { n: "Cambios en el cartílago", v: [11, 43] },
      { n: "Cambios en el menisco", v: [4, 19] },
    ],
    nota: "5.397 rodillas sin dolor ni lesión previa, en 63 estudios con resonancia.",
    fuente: "Culvenor et al. · BJSM 2019",
  },
};

/** Palabras frecuentes de los informes y una forma simple de explicarlas. */
export const TRADUCCIONES: { de: string; a: string }[] = [
  { de: "Degeneración discal", a: "Cambios del disco que aparecen con los años, como las canas. Son muy frecuentes en personas sin dolor." },
  { de: "Protrusión o abombamiento discal", a: "El disco se ve un poco más ancho. Es frecuente en personas sin dolor." },
  { de: "Hernia discal", a: "Una parte del disco salió de su lugar. Muchas se achican solas con el tiempo." },
  { de: "Artrosis", a: "Cambios en la articulación que acompañan la edad y la carga. El ejercicio es el tratamiento principal." },
  { de: "Osteofitos", a: "Pequeños bordes de hueso que el cuerpo forma al adaptarse. Son frecuentes sin dolor." },
  { de: "Disminución del espacio articular", a: "La articulación se ve más junta en la imagen. No mide cuánto te vas a poder mover." },
  { de: "Rotura parcial del manguito rotador", a: "Cambios en el tendón muy frecuentes con los años, incluso sin dolor. Suele mejorar con ejercicio." },
  { de: "Tendinosis o tendinopatía", a: "El tendón está más sensible y cambió su estructura. Responde bien a la carga progresiva." },
  { de: "Rotura de menisco", a: "Un cambio frecuente después de los 40, también sin dolor. El ejercicio suele ser la primera opción." },
  { de: "Espolón calcáneo", a: "Una prolongación del hueso del talón. Muchas personas sin dolor lo tienen." },
];

/** Las cuatro experiencias de recuperación (Sonnentag y Fritz 2007), en palabras simples. */
export const RECUPERACION: { n: string; q: string }[] = [
  { n: "Desconectar", q: "Dejar de pensar en el trabajo y en lo pendiente" },
  { n: "Relajarse", q: "Bajar el ritmo y soltar el cuerpo" },
  { n: "Hacer algo distinto", q: "Algo que disfrutes y te saque de la rutina" },
  { n: "Decidir", q: "Sentir que tú eliges qué hacer con tu tiempo" },
];

export const IDEAS_DESCONEXION = [
  "Anotar lo pendiente antes de terminar el día",
  "Caminar o ducharme al llegar a la casa",
  "Silenciar el correo y los grupos del trabajo desde las 20:00",
  "Entrenar o salir a moverme 3 veces por semana",
  "Un rato al día para algo que disfrute",
  "Dejar el celular fuera de la pieza al acostarme",
];

export const SENALES_DESCANSO = [
  "Me duermo más rápido",
  "Amanezco menos cansado",
  "Pienso menos en el trabajo en la tarde",
  "Menos dolor al despertar",
  "Más ganas de hacer cosas",
];

export const PASOS_SUENO = [
  "Escribir la lista de mañana (5 min, bien específica)",
  "Dejar el celular cargando fuera de la pieza",
  "Bajar las luces y hacer algo tranquilo",
  "Si no me duermo en un rato, levantarme y volver con sueño",
  "Acostarme y levantarme a la misma hora",
];
export const FILAS_REGISTRO_SUENO = ["Me dormí sin dar tantas vueltas", "Amanecí más descansado"];

/** Presets del seguimiento con notas del 1 al 10 en el tiempo. */
export interface FilaSeg { n: string; q: string }
export const SEGUIMIENTOS: Record<string, { titulo: string; pregunta: string; filas: FilaSeg[]; alta: "buena" | "mala"; frase: string; fuente: string }> = {
  influye: {
    titulo: "Lo que influye hoy en tu dolor",
    pregunta: "Del 1 al 10, ¿cuánto pesa hoy en tu dolor?",
    filas: [
      { n: "Dormir mal", q: "Cuánto te cuesta dormir o descansar" },
      { n: "Estrés", q: "Preocupaciones, trabajo, presión" },
      { n: "Miedo a moverme", q: "Evitar movimientos por miedo a dañarte" },
      { n: "Lo que creo que tengo", q: "Pensar que hay algo dañado" },
      { n: "Ánimo", q: "Sentirte decaído o sin ganas" },
    ],
    alta: "mala",
    frase: "Todo esto cambia cómo funciona tu sistema nervioso. Y todo esto se puede trabajar.",
    fuente: "Basado en Fitzcharles y colaboradores, 2021",
  },
  confianza: {
    titulo: "¿Qué tan capaz te sientes?",
    pregunta: "Del 1 al 10, ¿qué tan capaz te sientes de hacerlo, aunque haya algo de dolor?",
    filas: [
      { n: "Agacharme", q: "Recoger algo del suelo" },
      { n: "Caminar", q: "30 minutos seguidos" },
      { n: "Trabajar", q: "Mi jornada completa" },
      { n: "Entrenar", q: "Volver a mi rutina" },
    ],
    alta: "buena",
    frase: "La confianza crece haciendo: cada logro pequeño cuenta.",
    fuente: "Basado en Bandura, 1977, y Martinez-Calderon y colaboradores, 2018",
  },
  equilibrio: {
    titulo: "¿Qué tan seguro te sientes?",
    pregunta: "Del 1 al 10, ¿qué tan seguro te sientes de hacerlo sin caerte?",
    filas: [
      { n: "Levantarme de la silla", q: "Sin apoyarme en los brazos" },
      { n: "Escaleras", q: "Subir y bajar un piso" },
      { n: "Caminar afuera", q: "En la calle o el parque" },
      { n: "Agacharme", q: "Recoger algo del suelo" },
    ],
    alta: "buena",
    frase: "Entrenar el equilibrio y la fuerza es de lo que más protege de las caídas.",
    fuente: "Basado en Sherrington y colaboradores, 2019",
  },
  tobillo: {
    titulo: "¿Cómo va tu tobillo?",
    pregunta: "Del 1 al 10, ¿qué tan bien lo haces hoy?",
    filas: [
      { n: "Caminar", q: "Sin cojear" },
      { n: "Equilibrio", q: "30 segundos en un pie" },
      { n: "Saltar", q: "Saltos suaves en el lugar" },
      { n: "Cambios de dirección", q: "Correr y girar" },
    ],
    alta: "buena",
    frase: "Que ya no te duela no significa que esté listo: terminamos el plan.",
    fuente: "Basado en Vuurberg y colaboradores, 2018",
  },
  vivir: {
    titulo: "¿Cuánto estás viviendo lo que te importa?",
    pregunta: "Del 1 al 10, ¿cuánto espacio le das hoy?",
    filas: [
      { n: "Familia y pareja", q: "Tiempo y planes con ellos" },
      { n: "Trabajo o estudio", q: "Hacerlo como quieres" },
      { n: "Moverme", q: "Entrenar, caminar, jugar" },
      { n: "Amigos y tiempo libre", q: "Salir, compartir, disfrutar" },
    ],
    alta: "buena",
    frase: "No hace falta esperar a que el dolor se vaya para volver a lo que te importa.",
    fuente: "Basado en Hughes y colaboradores, 2017",
  },
};
/** Señales que justifican consultar pronto o de urgencia, por zona. */
export const ALARMAS: Record<string, { titulo: string; senales: string[]; frase: string }> = {
  ciatica: {
    titulo: "Consulta de urgencia si aparece",
    senales: ["Pérdida de fuerza en la pierna que va en aumento", "Adormecimiento en la zona entre las piernas", "Cambios nuevos para orinar o controlar el intestino"],
    frase: "Son poco frecuentes, pero no se esperan.",
  },
  cuello: {
    titulo: "Consulta pronto si aparece",
    senales: ["Pérdida de fuerza en brazos o manos", "Torpeza nueva al usar las manos", "Dificultad para caminar o pérdida de equilibrio"],
    frase: "Son poco frecuentes. Si no están, el dolor de cuello se trabaja moviéndose.",
  },
  tobillo: {
    titulo: "Consulta para descartar fractura si",
    senales: ["No puedes apoyar el pie ni dar unos pasos", "El dolor está justo sobre el hueso", "La hinchazón o el dolor aumentan día a día"],
    frase: "Si no están, el tobillo se recupera mejor moviéndolo de a poco.",
  },
};

export const datosSeguimiento = (preset?: string) => {
  const p = SEGUIMIENTOS[preset || "influye"] || SEGUIMIENTOS.influye;
  return {
    titulo: p.titulo,
    pregunta: p.pregunta,
    filas: p.filas.map((f) => ({ ...f })),
    alta: p.alta,
    frase: p.frase,
    fuente: p.fuente,
    mediciones: [
      { etiqueta: "Hoy", notas: p.filas.map(() => null) },
      { etiqueta: "Semana 4", notas: p.filas.map(() => null) },
      { etiqueta: "Semana 8", notas: p.filas.map(() => null) },
    ],
  };
};
export const filaSeg = 104;
export const altoSeguimiento = (d: any) => 190 + Math.min(5, (d.filas || []).length) * filaSeg + 40 + 100;

export const COSAS_IMPORTAN = ["Jugar con mis hijos", "Volver a trotar", "Trabajar sin estar pendiente del dolor", "Juntarme con amigos", "Viajar", "Hacer las cosas de la casa"];

/** Compatibilidad con pizarras guardadas antes del seguimiento. */
export const medicionesRec = (d: any): { etiqueta: string; notas: (number | null)[] }[] =>
  Array.isArray(d.mediciones) && d.mediciones.length ? d.mediciones : [{ etiqueta: "Hoy", notas: Array.isArray(d.notas) ? d.notas : [null, null, null, null] }];

export const PALETA_TORTA = ["#0F5C4D", "#E9B949", "#2563eb", "#c0392b", "#8B5CF6", "#5A6170"];

// ---------- Datos iniciales de cada elemento ----------
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function datosIniciales(kind: Kind, preset?: string): any {
  switch (kind) {
    case "cuerpo":
      return { vista: preset === "espalda" ? "espalda" : "frente" };
    case "tendon":
      return { marca: "ninguna" };
    case "rodilla":
      return { marca: "ninguna" };
    case "carga":
      return {
        titulo: "Tu carga de las últimas semanas",
        unidad: "min",
        semanas: [180, 200, 190, 210],
        actual: 340,
      };
    case "capacidad":
      return { modo: preset === "plan" ? "plan" : "pico" };
    case "semaforo":
      return { valor: -1 };
    case "tiempo": {
      const p = TIEMPOS[preset || "lca"] || TIEMPOS.vacia;
      return { titulo: p.titulo, fases: p.fases.map((f) => ({ ...f })), hoy: 0 };
    }
    case "fuerza":
      return {};
    case "semana":
      return { titulo: "Tu semana", dias: ["Fuerza", "", "Trote suave", "", "Fuerza", "Deporte", ""] };
    case "escala":
      return preset === "rpe"
        ? { titulo: "Esfuerzo (0 a 10)", valor: 7, izq: "Nada", der: "Máximo" }
        : { titulo: "Dolor hoy", valor: 4, izq: "Sin dolor", der: "El peor imaginable" };
    case "protecto":
      return { dims: ["Miedo a moverme", "Dormir mal"], sims: ["Entender qué me pasa", "Caminar"] };
    case "barras":
      if (preset === "sueno")
        return {
          titulo: "Tus horas de sueño",
          etiquetas: ["L", "M", "M", "J", "V", "S", "D"],
          valores: [6, 5.5, 7, 6, 5, 8, 8],
          meta: 7,
          metaTexto: "Meta: 7 h o más",
          destacar: -1,
        };
      return {
        titulo: "Título del gráfico",
        etiquetas: ["A", "B", "C", "D"],
        valores: [3, 5, 4, 7],
        meta: null,
        metaTexto: "",
        destacar: 3,
      };
    case "torta":
      if (preset === "plato")
        return {
          titulo: "Cómo armar tu plato",
          partes: [
            { n: "Verduras y frutas", v: 50 },
            { n: "Proteína", v: 25 },
            { n: "Carbohidratos", v: 25 },
          ],
        };
      if (preset === "dolor")
        return {
          titulo: "Lo que influye en tu dolor",
          partes: [
            { n: "Carga", v: 30 },
            { n: "Sueño", v: 20 },
            { n: "Estrés", v: 25 },
            { n: "Lo que crees que pasa", v: 25 },
          ],
        };
      return { titulo: "Título", partes: [{ n: "Parte 1", v: 50 }, { n: "Parte 2", v: 50 }] };
    case "proteina":
      return { peso: 70, gkg: 1.6, comidas: 4 };
    case "nota":
      return {
        texto:
          preset === "alarma"
            ? "El dolor es una alarma que te protege. No siempre significa daño."
            : preset === "fuerte"
              ? "Tu cuerpo es fuerte y se adapta a la carga."
              : "Escribe aquí",
        color: C.hl,
      };
    case "titulo":
      return { texto: "Título" };
    case "plan":
      if (preset === "evidencia")
        return {
          titulo: "Lo que dice la evidencia",
          items: ["Entender qué te pasa", "Ejercicio progresivo, adaptado a ti", "Ajustar la carga del día a día", "Cuidar sueño, alimentación y estrés"],
        };
      return {
        titulo: "Lo que vamos a hacer",
        items: ["Bajar la carga esta semana", "Fuerza 2 veces por semana", "Volver a subir de a poco"],
      };
    case "flecha":
      return { r: 0, color: C.ink };
    case "contexto":
      return {
        titulo: "Tú, en tu contexto",
        factores: ["Cómo duermes", "Qué comes", "Cuánto te mueves", "Lo que haces cada día", "Qué crees que te pasa", "Estrés y emociones"],
        frase: "Todo esto también cuenta.",
      };
    case "arribaabajo":
      return {
        arriba: ["Lo que crees que pasa", "Miedo o preocupación", "Estrés", "Dormir mal"],
        abajo: ["Tejido irritado", "Carga del día a día", "Más sensibilidad"],
        zona: "Hombro",
      };
    case "camino":
      return {};
    case "miedo":
      return {
        titulo: "El círculo del miedo",
        circulo: ["Siento dolor", "Pienso que es algo grave", "Me da miedo moverme", "Evito moverme y vigilo mi cuerpo", "Me muevo menos y pierdo confianza"],
        salida: ["Entiendo qué me pasa", "Pruebo moverme de a poco", "Recupero confianza y fuerza"],
        mostrarSalida: true,
      };
    case "prediccion":
      return {
        titulo: "Lo que creo / lo que pasó",
        actividad: "Agacharme a tomar una caja del suelo",
        creo: "Se me va a trabar la espalda",
        antes: 80,
        paso: "",
        despues: null,
        frase: "Cada prueba le enseña algo nuevo a tu sistema nervioso.",
      };
    case "hallazgos": {
      const z = HALLAZGOS[preset || "lumbar"] ? preset || "lumbar" : "lumbar";
      return { zona: z, frase: "Estos cambios son parte de vivir, como las canas. Se interpretan junto a cómo estás tú." };
    }
    case "traductor":
      return {
        titulo: "Lo que dice tu informe",
        pares: TRADUCCIONES.slice(0, 3).map((p) => ({ ...p })),
        frase: "El informe describe la imagen. No dice cuánto te va a doler ni qué puedes hacer.",
      };
    case "recuperacion":
      return {
        titulo: "¿Cómo te recuperas del día?",
        mediciones: [
          { etiqueta: "Hoy", notas: [3, 6, 4, 5] },
          { etiqueta: "Semana 3", notas: [null, null, null, null] },
          { etiqueta: "Semana 6", notas: [null, null, null, null] },
        ],
        frase: "Descansar no es solo parar: es darle a la cabeza un rato para salir de lo pendiente.",
      };
    case "rutinasueno":
      return {
        titulo: "Apagar la cabeza antes de dormir",
        pasos: [
          { hora: "22:30", texto: PASOS_SUENO[0] },
          { hora: "22:40", texto: PASOS_SUENO[1] },
          { hora: "23:00", texto: PASOS_SUENO[2] },
        ],
        registro: [Array(14).fill(null), Array(14).fill(null)],
      };
    case "plandescanso":
      return {
        titulo: "Nuestro plan para descansar mejor",
        probar: [IDEAS_DESCONEXION[0], IDEAS_DESCONEXION[1]],
        cuando: "De lunes a viernes, al terminar el trabajo",
        senales: [SENALES_DESCANSO[0], SENALES_DESCANSO[1]],
        revisar: "En 2 semanas, volvemos a poner nota",
      };
    case "seguimiento":
      return datosSeguimiento(preset);
    case "expectativas":
      return {
        titulo: "Lo que esperas",
        espera: "Que se me quite el dolor",
        tiempo: "En un par de semanas",
        confianza: null,
        probable: "Mejorar de a poco, con días mejores y peores. El dolor baja a medida que vuelves a hacer cosas.",
        tu: "Moverme cada día y hacer los ejercicios",
        yo: "Explicarte qué pasa y ajustar el plan contigo",
        frase: "Lo que esperas también cuenta. Por eso lo conversamos.",
      };
    case "alarmas": {
      const z = ALARMAS[preset || "ciatica"] ? preset || "ciatica" : "ciatica";
      return { zona: z, ...ALARMAS[z], senales: [...ALARMAS[z].senales] };
    }
    case "valores":
      return {
        titulo: "Lo que te importa",
        importa: [COSAS_IMPORTAN[0], COSAS_IMPORTAN[1]],
        deje: ["Salir a trotar", "Jugar a la pelota en la plaza"],
        paso: "Jugar 10 minutos en la plaza el sábado",
        frase: "El dolor puede venir contigo. Lo que te importa marca el camino.",
      };
    case "metafora":
      return { tipo: preset || "alarma" };
    case "escucha":
      return {
        titulo: "Lo que me contaste",
        frases: ["Me duele al levantar el brazo para tomar cosas altas", "Tengo miedo de que sea algo grave"],
        meta: "Volver a jugar tenis con mi hijo",
      };
    case "dato":
      return preset === "hombro"
        ? { numero: "La mayoría", texto: "de las personas con dolor subacromial se recupera por completo con una intervención mínima. Las causas graves son raras.", fuente: "Haas, Ibounig y Buchbinder · JAMA Intern Med 2026" }
        : { numero: "00%", texto: "Escribe aquí lo que significa el dato.", fuente: "Fuente" };
  }
}

// ---------- Tamaño base de cada elemento (antes de escalar) ----------
export function base(it: Item): { w: number; h: number } {
  switch (it.kind) {
    case "cuerpo":
      return { w: 300, h: 620 };
    case "tendon":
      return { w: 640, h: 250 };
    case "rodilla":
      return { w: 360, h: 470 };
    case "carga":
      return { w: 600, h: 420 };
    case "capacidad":
      return { w: 600, h: 400 };
    case "semaforo":
      return { w: 600, h: 330 };
    case "tiempo":
      return { w: 640, h: 100 + filasTiempo(it.d.fases).reduce((a, b) => a + b, 0) + 60 };
    case "fuerza":
      return { w: 600, h: 420 };
    case "semana":
      return { w: 700, h: 250 };
    case "escala":
      return { w: 640, h: 190 };
    case "protecto":
      return { w: 640, h: 132 + altoListas(it.d.dims, it.d.sims) + 30 + 120 };
    case "barras":
      return { w: 600, h: 420 };
    case "torta":
      return { w: 600, h: 380 };
    case "proteina":
      return { w: 520, h: 330 };
    case "nota":
      return { w: 440, h: 80 + lineas(it.d.texto, 22).length * 44 };
    case "titulo":
      return { w: 900, h: 20 + lineas(it.d.texto, 28).length * 72 };
    case "plan":
      return { w: 600, h: 100 + filasPlan(it.d.items).reduce((a, b) => a + b, 0) };
    case "flecha":
      return { w: 260, h: 80 };
    case "contexto":
      return { w: 760, h: 820 };
    case "arribaabajo":
      return { w: 680, h: 560 };
    case "camino":
      return { w: 600, h: 380 };
    case "metafora":
      return { w: 640, h: it.d.tipo === "montanas" ? 480 : 420 };
    case "dato":
      return { w: 600, h: 300 };
    case "miedo":
      return { w: 820, h: 680 };
    case "recuperacion":
      return { w: 760, h: 760 };
    case "rutinasueno":
      return { w: 760, h: 150 + Math.min(4, (it.d.pasos || []).length) * 76 + 100 + 2 * 96 + 10 };
    case "plandescanso":
      return { w: 720, h: 96 + 44 * 3 + 44 + 32 + Math.min(3, (it.d.probar || []).length) * 44 + Math.min(3, (it.d.senales || []).length) * 44 + 120 };
    case "prediccion":
      return { w: 720, h: 560 };
    case "seguimiento":
      return { w: 760, h: altoSeguimiento(it.d) };
    case "alarmas":
      return { w: 720, h: 110 + (it.d.senales || []).slice(0, 4).reduce((a: number, t: string) => a + 22 + lineas(t, 44).slice(0, 2).length * 30, 0) + 30 + lineas(it.d.frase || "", 56).slice(0, 2).length * 28 + 30 };
    case "expectativas":
      return { w: 760, h: 880 };
    case "valores":
      return { w: 720, h: 254 + Math.min(4, (it.d.importa || []).length) * 48 + Math.min(4, (it.d.deje || []).length) * 40 + 34 * Math.min(3, lineas(it.d.paso || "", 40).length) + 110 };
    case "hallazgos":
      {
      const z = HALLAZGOS[it.d.zona] || HALLAZGOS.lumbar;
      return { w: 720, h: 130 + z.filas.length * filaHallazgo(z.edades.length) + 66 + 90 };
    }
    case "traductor":
      return { w: 760, h: 110 + filasTraductor(it.d.pares).reduce((a, b) => a + b, 0) + 90 };
    case "escucha":
      return { w: 640, h: 96 + altoMotivo(it.d.motivo) + filasEscucha(it.d.frases).reduce((a, b) => a + b, 0) + altoMeta(it.d.meta) + 12 };
  }
}

/** Alto de cada fila según cuántas líneas ocupa su texto (para no cortar textos). */
export const filasTiempo = (fases: { n: string }[]) => fases.map((f) => 40 + Math.min(3, lineas(f.n, 34).length) * 26);
export const filasPlan = (items: string[]) => items.map((t) => 30 + Math.min(3, lineas(t, 36).length) * 28);
export const filasEscucha = (frases: string[]) => frases.map((t) => 22 + Math.min(4, lineas(`“${t}”`, 40).length) * 32);
export const altoMotivo = (m?: string) => (m && m.trim() ? Math.min(4, lineas(m, 46).length) * 28 + 22 : 0);
export const altoMeta = (meta: string) => (meta && meta.trim() ? 70 + Math.min(4, lineas(meta, 36).length) * 34 + 24 : 16);
export function altoListas(a: string[], b: string[]) {
  const col = (xs: string[]) => xs.slice(0, 5).reduce((acc, t) => acc + Math.min(3, lineas(t, 24).length) * 26 + 8, 0);
  return Math.max(col(a), col(b));
}

export const filaHallazgo = (n: number) => 46 + n * 34;

export const filasTraductor = (pares: { de: string; a: string }[]) =>
  pares.map((p) => 26 + Math.max(Math.min(3, lineas(p.de, 18).length) * 28, Math.min(4, lineas(p.a, 34).length) * 27));

/** Corte simple de texto por cantidad de caracteres. */
export function lineas(texto: string, max: number): string[] {
  const out: string[] = [];
  for (const parrafo of String(texto || "").split("\n")) {
    let linea = "";
    for (const w of parrafo.split(/\s+/)) {
      if (!w) continue;
      if ((linea + " " + w).trim().length > max && linea) {
        out.push(linea);
        linea = w;
      } else linea = (linea + " " + w).trim();
    }
    out.push(linea);
  }
  return out.length ? out : [""];
}

// ---------- Catálogo para el menú "Agregar" ----------
export interface Entrada {
  kind: Kind;
  preset?: string;
  nombre: string;
  ayuda: string;
}

export const CATALOGO: { grupo: string; items: Entrada[] }[] = [
  {
    grupo: "Miedo y creencias",
    items: [
      { kind: "miedo", nombre: "El círculo del miedo", ayuda: "Miedo, evitar y vigilar, y la salida" },
      { kind: "prediccion", nombre: "Lo que creo / lo que pasó", ayuda: "Probar una actividad que da miedo" },
      { kind: "hallazgos", preset: "lumbar", nombre: "Personas sin dolor: columna", ayuda: "Cambios en la imagen según la edad" },
      { kind: "hallazgos", preset: "hombro", nombre: "Personas sin dolor: hombro", ayuda: "Manguito rotador según la edad" },
      { kind: "hallazgos", preset: "rodilla", nombre: "Personas sin dolor: rodilla", ayuda: "Cartílago y menisco según la edad" },
      { kind: "hallazgos", preset: "cuello", nombre: "Personas sin dolor: cuello", ayuda: "Disco abombado en la resonancia" },
      { kind: "traductor", nombre: "Traductor del informe", ayuda: "Palabras que asustan, en simple" },
    ],
  },
  {
    grupo: "Confianza y aceptación",
    items: [
      { kind: "seguimiento", preset: "influye", nombre: "Lo que influye hoy en tu dolor", ayuda: "Sueño, estrés, miedo, creencias y ánimo, y cómo cambian" },
      { kind: "seguimiento", preset: "confianza", nombre: "¿Qué tan capaz te sientes?", ayuda: "Confianza para hacer cosas, y cómo crece" },
      { kind: "expectativas", nombre: "Lo que esperas", ayuda: "Qué espera, qué es más probable y quién hace qué" },
      { kind: "valores", nombre: "Lo que te importa", ayuda: "Lo que dejó de hacer y un paso pequeño" },
      { kind: "seguimiento", preset: "vivir", nombre: "¿Cuánto estás viviendo lo que te importa?", ayuda: "Nota por área de la vida, y cómo cambia" },
    ],
  },
  {
    grupo: "Lesiones y etapas de la vida",
    items: [
      { kind: "alarmas", preset: "ciatica", nombre: "Señales de alarma: ciática", ayuda: "Cuándo consultar de urgencia" },
      { kind: "alarmas", preset: "cuello", nombre: "Señales de alarma: cuello", ayuda: "Cuándo consultar pronto" },
      { kind: "alarmas", preset: "tobillo", nombre: "Señales de alarma: tobillo", ayuda: "Cuándo descartar una fractura" },
      { kind: "seguimiento", preset: "tobillo", nombre: "¿Cómo va tu tobillo?", ayuda: "Caminar, equilibrio, saltar y girar en el tiempo" },
      { kind: "seguimiento", preset: "equilibrio", nombre: "¿Qué tan seguro te sientes?", ayuda: "Confianza para no caerse en tareas diarias" },
    ],
  },
  {
    grupo: "Estrés y descanso",
    items: [
      { kind: "recuperacion", nombre: "¿Cómo te recuperas del día?", ayuda: "Nota del 1 al 10 en 4 formas de recuperarse, y cómo cambia" },
      { kind: "plandescanso", nombre: "Plan para descansar mejor", ayuda: "Qué probar, cuándo y cómo sabremos si ayuda" },
      { kind: "rutinasueno", nombre: "Apagar la cabeza antes de dormir", ayuda: "Rutina para la noche y registro de 2 semanas" },
    ],
  },
  {
    grupo: "Cuerpo",
    items: [
      { kind: "cuerpo", preset: "frente", nombre: "Cuerpo de frente", ayuda: "Para marcar dónde duele" },
      { kind: "cuerpo", preset: "espalda", nombre: "Cuerpo de espalda", ayuda: "Columna, isquios, gemelos" },
      { kind: "tendon", nombre: "Músculo, tendón y hueso", ayuda: "Tendinopatía o desgarro" },
      { kind: "rodilla", nombre: "Rodilla por dentro", ayuda: "LCA, menisco, ligamento interno" },
    ],
  },
  {
    grupo: "Carga y lesión",
    items: [
      { kind: "carga", nombre: "Carga de las últimas semanas", ayuda: "4 semanas vs esta semana" },
      { kind: "capacidad", preset: "pico", nombre: "Carga vs lo que tolera", ayuda: "Por qué apareció la lesión" },
      { kind: "capacidad", preset: "plan", nombre: "Subir de a poco", ayuda: "Cómo vamos a progresar" },
      { kind: "semaforo", nombre: "Semáforo del dolor", ayuda: "Cuánto dolor es aceptable" },
      { kind: "tiempo", preset: "lca", nombre: "Etapas LCA", ayuda: "Reconstrucción de ligamento" },
      { kind: "tiempo", preset: "desgarro", nombre: "Etapas desgarro", ayuda: "Lesión muscular" },
      { kind: "tiempo", preset: "tendinopatia", nombre: "Etapas tendinopatía", ayuda: "Aquiles, rotuliano, glúteo" },
      { kind: "tiempo", preset: "postop", nombre: "Etapas post operatorio", ayuda: "Cualquier cirugía" },
    ],
  },
  {
    grupo: "Dolor",
    items: [
      { kind: "escala", preset: "dolor", nombre: "Escala de dolor 0 a 10", ayuda: "Cómo está hoy" },
      { kind: "protecto", nombre: "DIMs y SIMs", ayuda: "Lo que suma peligro y seguridad" },
      { kind: "nota", preset: "alarma", nombre: "El dolor es una alarma", ayuda: "Nota lista" },
      { kind: "torta", preset: "dolor", nombre: "Lo que influye en tu dolor", ayuda: "Torta editable" },
      { kind: "contexto", nombre: "Tú, en tu contexto", ayuda: "La persona al centro y lo que suma" },
      { kind: "arribaabajo", nombre: "De arriba abajo y de abajo arriba", ayuda: "Top-down y bottom-up" },
      { kind: "camino", nombre: "La mejora no es lineal", ayuda: "Días mejores y peores" },
      { kind: "plan", preset: "evidencia", nombre: "Lo que dice la evidencia", ayuda: "Primera línea de tratamiento" },
      { kind: "dato", preset: "hombro", nombre: "Dato de la evidencia", ayuda: "Número grande con su fuente" },
      { kind: "escucha", nombre: "Lo que me contaste", ayuda: "Sus palabras y lo que le importa" },
      { kind: "metafora", preset: "alarma", nombre: "Una alarma más sensible", ayuda: "Suena antes y más fuerte" },
      { kind: "metafora", preset: "evitar", nombre: "Ni evitar ni aguantar", ayuda: "Dos patrones y el tercer camino" },
      { kind: "metafora", preset: "montanas", nombre: "El margen de protección", ayuda: "Dolor, brote y tejido al subir de a poco" },
    ],
  },
  {
    grupo: "Entrenamiento",
    items: [
      { kind: "fuerza", nombre: "Fuerza primero, tamaño después", ayuda: "Primeras 8–12 semanas" },
      { kind: "tiempo", preset: "entreno", nombre: "Etapas al empezar a entrenar", ayuda: "Qué esperar" },
      { kind: "semana", nombre: "Tu semana", ayuda: "Plan de lunes a domingo" },
      { kind: "escala", preset: "rpe", nombre: "Escala de esfuerzo", ayuda: "RPE de 0 a 10" },
      { kind: "nota", preset: "fuerte", nombre: "Tu cuerpo es fuerte", ayuda: "Nota lista" },
    ],
  },
  {
    grupo: "Nutrición y sueño",
    items: [
      { kind: "torta", preset: "plato", nombre: "Cómo armar tu plato", ayuda: "Torta editable" },
      { kind: "proteina", nombre: "Proteína al día", ayuda: "Calcula según tu peso" },
      { kind: "barras", preset: "sueno", nombre: "Horas de sueño", ayuda: "Semana con meta" },
    ],
  },
  {
    grupo: "Para explicar",
    items: [
      { kind: "titulo", nombre: "Título", ayuda: "Texto grande" },
      { kind: "nota", nombre: "Nota", ayuda: "Texto en papel amarillo" },
      { kind: "plan", nombre: "Lo que vamos a hacer", ayuda: "Lista de pasos" },
      { kind: "flecha", nombre: "Flecha", ayuda: "Se puede girar" },
      { kind: "barras", nombre: "Gráfico de barras", ayuda: "En blanco" },
      { kind: "torta", nombre: "Gráfico de torta", ayuda: "En blanco" },
    ],
  },
];

// ---------- Plantillas: hojas ya armadas ----------
export interface Plantilla {
  nombre: string;
  ayuda: string;
  formato: Formato;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  items: { kind: Kind; preset?: string; x: number; y: number; s: number; d?: any }[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  mas?: { kind: Kind; preset?: string; x: number; y: number; s: number; d?: any }[][];
}

export const PLANTILLAS: Plantilla[] = [
  {
    nombre: "Dolor de cuello",
    ayuda: "Lo que muestra la imagen en personas sin dolor, el plan y las señales de alarma (2 hojas)",
    formato: "vertical",
    items: [
      { kind: "titulo", x: 60, y: 46, s: 0.85, d: { texto: "Tu cuello es más fuerte de lo que crees" } },
      { kind: "hallazgos", preset: "cuello", x: 60, y: 260, s: 1.33 },
    ],
    mas: [[
      { kind: "plan", x: 60, y: 60, s: 1.5, d: { titulo: "Lo que vamos a hacer", items: ["Entender tu imagen sin asustarte", "Fortalecer cuello, espalda alta y brazos", "Seguir moviéndote cada día", "Ajustar la carga según cómo respondes"] } },
      { kind: "alarmas", preset: "cuello", x: 60, y: 760, s: 1.33 },
    ]],
  },
  {
    nombre: "Ciática",
    ayuda: "Cómo suele evolucionar, señales de alarma y lo que esperas (2 hojas)",
    formato: "vertical",
    items: [
      { kind: "titulo", x: 60, y: 46, s: 0.85, d: { texto: "Cuando el dolor baja por la pierna" } },
      { kind: "nota", x: 60, y: 270, s: 1.6, d: { texto: "Más de la mitad de las personas mejora en un año." } },
      { kind: "alarmas", preset: "ciatica", x: 60, y: 560, s: 1.33 },
    ],
    mas: [[
      { kind: "expectativas", x: 52, y: 60, s: 1.28 },
    ]],
  },
  {
    nombre: "Esguince de tobillo",
    ayuda: "Plan por etapas, señales de alarma y seguimiento de la vuelta (2 hojas)",
    formato: "vertical",
    items: [
      { kind: "plan", x: 60, y: 60, s: 1.5, d: { titulo: "Tu plan por etapas", items: ["Primeros días: proteger y bajar la hinchazón", "Volver a apoyar y caminar pronto", "Equilibrio, fuerza y saltos de a poco", "Volver al deporte, con tobillera si te la indican"] } },
      { kind: "alarmas", preset: "tobillo", x: 60, y: 760, s: 1.33 },
    ],
    mas: [[
      { kind: "seguimiento", preset: "tobillo", x: 52, y: 60, s: 1.28 },
    ]],
  },
  {
    nombre: "Moverse para no caerse",
    ayuda: "Confianza en tareas diarias y qué entrenar (2 hojas)",
    formato: "vertical",
    items: [
      { kind: "seguimiento", preset: "equilibrio", x: 52, y: 60, s: 1.28 },
    ],
    mas: [[
      { kind: "plan", x: 60, y: 60, s: 1.5, d: { titulo: "Qué vamos a entrenar", items: ["Equilibrio, con apoyo cerca", "Levantarse y sentarse de la silla", "Subir y bajar un escalón", "Fuerza de piernas, de a poco"] } },
      { kind: "nota", x: 60, y: 820, s: 1.3, d: { texto: "El ejercicio redujo las caídas en un 23%, y hasta un 34% combinando equilibrio y fuerza." } },
    ]],
  },
  {
    nombre: "Por qué sigue doliendo",
    ayuda: "Lo que influye hoy en el dolor, la alarma sensible y qué vamos a trabajar (2 hojas)",
    formato: "vertical",
    items: [
      { kind: "titulo", x: 60, y: 46, s: 0.85, d: { texto: "Por qué sigue doliendo" } },
      { kind: "seguimiento", preset: "influye", x: 52, y: 180, s: 1.28 },
    ],
    mas: [[
      { kind: "metafora", preset: "alarma", x: 60, y: 50, s: 1.5 },
      { kind: "plan", x: 60, y: 750, s: 1.5, d: { titulo: "Lo que vamos a trabajar", items: ["Moverte y entrenar de a poco", "Entender qué te pasa", "Dormir mejor y bajar el estrés", "Volver a lo que te importa"] } },
    ]],
  },
  {
    nombre: "Confianza y expectativas",
    ayuda: "Qué esperas, qué es más probable y cómo crece tu confianza (2 hojas)",
    formato: "vertical",
    items: [
      { kind: "expectativas", x: 52, y: 60, s: 1.28 },
    ],
    mas: [[
      { kind: "seguimiento", preset: "confianza", x: 52, y: 60, s: 1.28 },
    ]],
  },
  {
    nombre: "Volver a lo que importa",
    ayuda: "Lo que te importa, un paso pequeño y cómo cambia con el tiempo (2 hojas)",
    formato: "vertical",
    items: [
      { kind: "valores", x: 60, y: 60, s: 1.33 },
      { kind: "nota", x: 60, y: 980, s: 1.3, d: { texto: "Cada semana revisamos cómo fue y elegimos el siguiente paso." } },
    ],
    mas: [[
      { kind: "seguimiento", preset: "vivir", x: 52, y: 60, s: 1.28 },
    ]],
  },
  {
    nombre: "La cabeza que no para de noche",
    ayuda: "Rutina antes de dormir y registro de 2 semanas (1 hoja)",
    formato: "vertical",
    items: [
      { kind: "titulo", x: 60, y: 46, s: 0.85, d: { texto: "Cuando la cabeza no para" } },
      { kind: "rutinasueno", x: 52, y: 180, s: 1.28 },
    ],
  },
  {
    nombre: "Estrés y descanso",
    ayuda: "Cómo te recuperas del día, un plan juntos y seguimiento (2 hojas)",
    formato: "vertical",
    items: [
      { kind: "titulo", x: 60, y: 46, s: 0.85, d: { texto: "Descansar no es solo parar" } },
      { kind: "recuperacion", x: 52, y: 180, s: 1.28 },
    ],
    mas: [[
      { kind: "plandescanso", x: 60, y: 60, s: 1.33 },
      { kind: "nota", x: 60, y: 940, s: 1.3, d: { texto: "Si algo no funciona, lo ajustamos. No se trata de hacerlo perfecto." } },
    ]],
  },
  {
    nombre: "Miedo a moverse",
    ayuda: "El círculo del miedo, qué muestra la imagen, tu informe y probar de a poco (4 hojas)",
    formato: "vertical",
    items: [
      { kind: "titulo", x: 60, y: 50, s: 0.85, d: { texto: "Por qué cuesta moverse" } },
      { kind: "miedo", x: 52, y: 230, s: 1.19 },
    ],
    mas: [
      [{ kind: "hallazgos", preset: "lumbar", x: 100, y: 36, s: 1.22 }],
      [{ kind: "traductor", x: 60, y: 60, s: 1.26, d: { titulo: "Lo que dice tu informe", pares: TRADUCCIONES.slice(0, 4).map((p) => ({ ...p })), frase: "El informe describe la imagen. No dice cuánto te va a doler ni qué puedes hacer." } }],
      [
        { kind: "prediccion", x: 60, y: 40, s: 1.3 },
        { kind: "plan", x: 60, y: 800, s: 1.35, d: { titulo: "Cómo vamos a probar", items: ["Elegir algo que hoy te da miedo", "Probarlo en una versión más fácil", "Anotar qué pasó", "Subir un escalón"] } },
      ],
    ],
  },
  {
    nombre: "Dolor de hombro persistente",
    ayuda: "La persona en su contexto, de dónde viene el dolor y cómo lo vamos a manejar (3 hojas)",
    formato: "vertical",
    items: [
      { kind: "titulo", x: 60, y: 40, s: 0.85, d: { texto: "Tu dolor de hombro" } },
      { kind: "contexto", x: 80, y: 170, s: 1.21 },
    ],
    mas: [
      [{ kind: "arribaabajo", x: 47, y: 200, s: 1.45, d: { zona: "Hombro" } }],
      [
        { kind: "plan", preset: "evidencia", x: 60, y: 50, s: 1.15 },
        { kind: "camino", x: 60, y: 510, s: 1.15 },
        { kind: "dato", preset: "hombro", x: 60, y: 980, s: 1 },
      ],
    ],
  },
  {
    nombre: "Lesión por carga",
    ayuda: "Dónde duele, qué pasó con la carga y qué haremos",
    formato: "vertical",
    items: [
      { kind: "titulo", x: 60, y: 50, s: 0.8, d: { texto: "Por qué apareció tu dolor" } },
      { kind: "cuerpo", preset: "frente", x: 60, y: 160, s: 0.75 },
      { kind: "carga", x: 330, y: 160, s: 1.15 },
      { kind: "plan", x: 330, y: 680, s: 1.1 },
      { kind: "semaforo", x: 60, y: 1000, s: 0.9 },
    ],
  },
  {
    nombre: "Dolor persistente",
    ayuda: "Escala, DIMs/SIMs y el plan",
    formato: "vertical",
    items: [
      { kind: "nota", preset: "alarma", x: 60, y: 60, s: 1.1 },
      { kind: "cuerpo", preset: "frente", x: 640, y: 50, s: 0.62 },
      { kind: "escala", preset: "dolor", x: 60, y: 300, s: 0.85 },
      { kind: "protecto", x: 60, y: 500, s: 1 },
      { kind: "plan", x: 60, y: 990, s: 1 },
    ],
  },
  {
    nombre: "LCA o post operatorio",
    ayuda: "Rodilla, etapas y plan",
    formato: "vertical",
    items: [
      { kind: "rodilla", x: 60, y: 60, s: 1 },
      { kind: "nota", x: 480, y: 80, s: 1.15, d: { texto: "El LCA ayuda a estabilizar la rodilla al girar y frenar.", color: "#F5E663" } },
      { kind: "tiempo", preset: "lca", x: 60, y: 545, s: 1.2 },
    ],
  },
  {
    nombre: "Tendinopatía o desgarro",
    ayuda: "Tendón, carga tolerable y etapas",
    formato: "vertical",
    items: [
      { kind: "tendon", x: 60, y: 50, s: 1.4 },
      { kind: "semaforo", x: 60, y: 420, s: 1.1 },
      { kind: "tiempo", preset: "tendinopatia", x: 60, y: 790, s: 1.08 },
    ],
  },
  {
    nombre: "Empezar a entrenar",
    ayuda: "Qué esperar, tu semana y proteína",
    formato: "vertical",
    items: [
      { kind: "fuerza", x: 60, y: 50, s: 1.15 },
      { kind: "semana", x: 60, y: 570, s: 1.35 },
      { kind: "proteina", x: 60, y: 920, s: 1 },
      { kind: "escala", preset: "rpe", x: 600, y: 940, s: 0.65 },
    ],
  },
  {
    nombre: "Nutrición y sueño",
    ayuda: "Plato, proteína y horas de sueño",
    formato: "vertical",
    items: [
      { kind: "torta", preset: "plato", x: 60, y: 50, s: 1.15 },
      { kind: "proteina", x: 60, y: 520, s: 1 },
      { kind: "barras", preset: "sueno", x: 60, y: 870, s: 1 },
    ],
  },
];

// ---------- Temas de conversación: ordenan plantillas y gráficos por lo que quieres explicar ----------
export type { Tema } from "./temas";
export { TEMAS } from "./temas";

export const TODAS_ENTRADAS: Entrada[] = CATALOGO.flatMap((g) => g.items);
export const buscarEntrada = (nombre: string) => TODAS_ENTRADAS.find((e) => e.nombre === nombre);
