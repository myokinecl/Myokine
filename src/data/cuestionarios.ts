// Cuestionarios para mandar por WhatsApp.
// Regla: solo se publican versiones en español con el texto verificado contra la fuente.
// Los que aún no tienen el texto validado quedan como "pendiente" y no se muestran al paciente.

export type Respuestas = Record<string, number | string | boolean | undefined>;

type Base = { id: string; texto: string; grupo?: string; si?: (r: Respuestas) => boolean; sinPeso?: boolean };
export type Item =
  | (Base & { tipo: "escala"; min: number; max: number; izq: string; der: string; opcional?: boolean })
  | (Base & { tipo: "deslizador"; izq: string; der: string; opcional?: boolean; noAplica?: string })
  | (Base & { tipo: "sino"; si_texto?: string; no_texto?: string })
  | (Base & { tipo: "texto"; ayuda?: string; opcional?: boolean })
  | (Base & { tipo: "opciones"; opciones: { valor: number; texto: string }[]; opcional?: boolean });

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
  lectura?: string; // cómo leer el puntaje (va en el resultado y en el WhatsApp)
  altoEsMejor?: boolean; // para ordenar "lo que más pesa": true si un número alto es favorable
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
    lectura: "0 = nada de dolor, 10 = el peor dolor imaginable.",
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
    lectura: "0 = no puede hacer la actividad, 10 = la hace igual que antes del problema.",
    altoEsMejor: true,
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
    lectura: "De −7 (muchísimo peor) a +7 (muchísimo mejor); 0 = igual.",
    altoEsMejor: true,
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
    intro: "Responda marcando sí o no en cada pregunta.",
    items: [
      { id: "q1", tipo: "sino", grupo: "¿Tiene su dolor alguna de estas características?", texto: "Quemazón" },
      { id: "q2", tipo: "sino", grupo: "¿Tiene su dolor alguna de estas características?", texto: "Sensación de frío doloroso" },
      { id: "q3", tipo: "sino", grupo: "¿Tiene su dolor alguna de estas características?", texto: "Descargas eléctricas" },
      { id: "q4", tipo: "sino", grupo: "¿Tiene en la zona donde le duele alguno de estos síntomas?", texto: "Hormigueo" },
      { id: "q5", tipo: "sino", grupo: "¿Tiene en la zona donde le duele alguno de estos síntomas?", texto: "Pinchazos" },
      { id: "q6", tipo: "sino", grupo: "¿Tiene en la zona donde le duele alguno de estos síntomas?", texto: "Entumecimiento" },
      { id: "q7", tipo: "sino", grupo: "¿Tiene en la zona donde le duele alguno de estos síntomas?", texto: "Escozor" },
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
  {
    id: "rmdq",
    lectura: "De 0 a 24; cada frase marcada suma 1 punto. Más alto = más limitación por la espalda.",
    titulo: "Cuestionario de Roland-Morris",
    nombreCorto: "Roland-Morris (RMDQ)",
    categoria: "lumbar",
    paraQue:
      "Discapacidad por dolor lumbar. 24 frases; cada una que el paciente marca suma 1 punto (0 a 24, más alto = más limitación). Versión española (MAPI 2004 / Kovacs 2002), con un cambio de palabra para Chile en el ítem 5.",
    intro:
      "Cuando le duele la espalda, quizás le cueste realizar algunas de sus actividades habituales. Esta lista contiene frases que otras personas han utilizado para describirse a sí mismas cuando tienen dolor de espalda. Piense en su propia situación en el día de hoy y responda «Sí» solo a las frases que esté seguro que describen su situación hoy.",
    items: [
      "Debido a la espalda, me paso la mayor parte del día en casa.",
      "Cambio de postura frecuentemente para encontrar una posición más cómoda para la espalda.",
      "Debido a la espalda, ando más despacio que de costumbre.",
      "Debido a la espalda, no hago ninguna de las tareas en casa que haría normalmente.",
      "Debido a la espalda, subo las escaleras agarrándome de la barandilla.",
      "Debido a la espalda, me echo más a menudo que de costumbre para descansar.",
      "Debido a la espalda, tengo que agarrarme a algo para levantarme de la butaca.",
      "Debido a la espalda, trato de conseguir que otras personas hagan las cosas por mí.",
      "Debido a la espalda, me visto más despacio que de costumbre.",
      "Debido a la espalda, estoy de pie sólo durante breves períodos de tiempo.",
      "Debido a la espalda, intento no inclinarme o arrodillarme.",
      "Debido a la espalda, me cuesta levantarme de la silla.",
      "Me duele la espalda la mayor parte del tiempo.",
      "Debido a la espalda, me cuesta darme la vuelta en la cama.",
      "No tengo muy buen apetito debido al dolor de espalda.",
      "Me cuesta ponerme los calcetines (o las medias), debido al dolor de espalda.",
      "Debido al dolor de espalda, sólo ando distancias cortas.",
      "Debido a la espalda, duermo menos que de costumbre.",
      "Debido al dolor de espalda, me visto con la ayuda de alguien.",
      "Debido a la espalda, me paso la mayor parte del día sentado/a.",
      "Debido a la espalda, evito las tareas pesadas en casa.",
      "Debido al dolor de espalda, estoy más irritable y de peor humor con los demás que de costumbre.",
      "Debido a la espalda, subo las escaleras más despacio que de costumbre.",
      "Debido a la espalda, me paso la mayor parte del día en la cama.",
    ].map((texto, i): Item => ({ id: `q${i + 1}`, tipo: "sino", texto, si_texto: "Sí", no_texto: "No" })),
    resultado: (r) => {
      const marcadas = Array.from({ length: 24 }, (_, i) => i + 1).filter((n) => r[`q${n}`] === true);
      return {
        lineas: [`Roland-Morris: ${marcadas.length}/24`, marcadas.length ? `Frases marcadas: ${marcadas.join(", ")}` : "No marcó ninguna frase"],
      };
    },
    fuente:
      "Roland M, Morris R. Spine. 1983;8(2):141-4. Versión española: Kovacs FM, et al. Spine. 2002;27(5):538-42 (texto MAPI 2004). Ítem 5: «cogiéndome» cambiado por «agarrándome» para Chile.",
    estado: "listo",
  },
  {
    id: "startback",
    lectura: "Total 0-3 = riesgo bajo; total ≥4 con subescala psicosocial ≤3 = medio; subescala psicosocial ≥4 = alto (Hill 2008).",
    titulo: "STarT Back: cribado en dolor lumbar",
    nombreCorto: "STarT Back",
    categoria: "lumbar",
    paraQue:
      "Clasifica el riesgo de mala evolución en dolor lumbar: total 0-3 = bajo; total ≥4 con subescala psicosocial (ítems 5-9) ≤3 = medio; subescala ≥4 = alto (Hill 2008).",
    intro: "Piense en las últimas dos semanas y marque si está de acuerdo o en desacuerdo con cada frase.",
    items: [
      ...[
        "Mi dolor de espalda se ha extendido a lo largo de mi pierna(s) en alguna ocasión en las últimas dos semanas",
        "Me ha dolido el hombro o cuello en alguna ocasión en las dos últimas semanas",
        "En las últimas dos semanas, solo he caminado distancias cortas por mi dolor de espalda",
        "En las dos últimas semanas, me he vestido más lentamente de lo normal por mi dolor de espalda",
        "No es seguro ser físicamente activo con mi dolor de espalda",
        "Me he preocupado mucho por mi dolor de espalda en las dos últimas semanas",
        "Noto que mi dolor de espalda es terrible y que nunca irá a mejor",
        "En general en las últimas dos semanas, no he disfrutado de las cosas lo que habitualmente disfruto",
      ].map((texto, i): Item => ({ id: `q${i + 1}`, tipo: "sino", texto, si_texto: "De acuerdo", no_texto: "Desacuerdo" })),
      {
        id: "q9",
        tipo: "opciones",
        texto: "En general, ¿cómo le ha molestado su espalda en las dos últimas semanas?",
        opciones: [
          { valor: 0, texto: "Nada" },
          { valor: 1, texto: "Un poco" },
          { valor: 2, texto: "Moderadamente" },
          { valor: 3, texto: "Mucho" },
          { valor: 4, texto: "Extremadamente" },
        ],
      },
    ],
    resultado: (r) => {
      const p = (n: number) => (r[`q${n}`] === true ? 1 : 0);
      const q9 = (num(r.q9) ?? 0) >= 3 ? 1 : 0;
      const total = [1, 2, 3, 4, 5, 6, 7, 8].reduce((a, n) => a + p(n), 0) + q9;
      const psico = p(5) + p(6) + p(7) + p(8) + q9;
      const grupo = total <= 3 ? "bajo" : psico >= 4 ? "alto" : "medio";
      return { lineas: [`STarT Back total: ${total}/9`, `Subescala psicosocial (5-9): ${psico}/5`, `Subgrupo STarT: ${grupo} (lo revisamos juntos en la sesión)`] };
    },
    fuente:
      "Hill JC, et al. Arthritis Rheum. 2008;59(5):632-41. Versión española: Gusi N, et al. Aten Primaria. 2011;43(7):356-61. © Keele University. Las opciones de la pregunta 9 son traducción nuestra; en el original, «mucho» y «extremadamente» suman 1 punto.",
    estado: "listo",
  },
  {
    id: "quickdash",
    lectura: "De 0 a 100; más alto = más discapacidad de brazo, hombro o mano.",
    titulo: "QuickDASH (versión Chile)",
    nombreCorto: "QuickDASH",
    categoria: "superior",
    paraQue:
      "Función y síntomas de brazo, hombro o mano en los últimos 7 días. 11 ítems de 1 a 5; puntaje 0 a 100 (más alto = más discapacidad). Versión española para Chile del Institute for Work & Health.",
    intro:
      "Este cuestionario pregunta acerca de sus síntomas, así como también de su capacidad para realizar ciertas actividades. Por favor, responda cada pregunta basándose en su condición durante los últimos 7 días. Si no tuvo la oportunidad de hacer una actividad durante los últimos 7 días, por favor haga su mejor estimación de cuál sería la respuesta más exacta. No importa cuál mano o brazo use para realizar la actividad; por favor responda basándose en su capacidad, independiente de cómo realiza la tarea.",
    items: (() => {
      const dif = ["Ninguna dificultad", "Dificultad leve", "Dificultad moderada", "Dificultad grave", "Incapaz"];
      const op = (t: string[]) => t.map((texto, i) => ({ valor: i + 1, texto }));
      const g1 = "Por favor califique su capacidad durante los últimos 7 días para realizar las siguientes actividades.";
      const g2 = "Por favor califique la gravedad de los siguientes síntomas durante los últimos 7 días.";
      const act = [
        "Abrir un frasco o botella, apretado o nuevo.",
        "Hacer trabajos pesados de la casa (por ej. limpiar vidrios, trapear pisos o barrer).",
        "Llevar una bolsa de compras o un maletín.",
        "Lavarse la espalda.",
        "Usar un cuchillo para cortar la comida.",
        "Actividades recreativas que requieran algún esfuerzo o impacto a través de su brazo, hombro o mano (por ej.: martillar, tenis, jugar paletas).",
      ];
      const items: Item[] = act.map((texto, i) => ({ id: `q${i + 1}`, tipo: "opciones", grupo: g1, texto, opciones: op(dif) }));
      items.push(
        {
          id: "q7",
          tipo: "opciones",
          texto:
            "Durante los últimos 7 días, ¿en qué medida su problema de brazo, hombro o mano interfirió con sus actividades sociales habituales con la familia o amigos?",
          opciones: op(["Nada", "Leve", "Moderadamente", "Mucho", "Muchísimo"]),
        },
        {
          id: "q8",
          tipo: "opciones",
          texto: "Durante los últimos 7 días, ¿su problema del brazo, hombro o mano, limitó su trabajo u otras actividades diarias?",
          opciones: op(["Nada", "Poco", "Moderado", "Mucho", "Incapaz"]),
        },
        { id: "q9", tipo: "opciones", grupo: g2, texto: "Dolor de brazo, hombro o mano.", opciones: op(["Ninguno", "Leve", "Moderado", "Grave", "Extremo"]) },
        {
          id: "q10",
          tipo: "opciones",
          grupo: g2,
          texto: "Hormigueo (pinchazos y agujas) en su brazo, hombro o mano.",
          opciones: op(["Ninguno", "Leve", "Moderado", "Grave", "Extremo"]),
        },
        {
          id: "q11",
          tipo: "opciones",
          texto: "Durante los últimos 7 días, ¿cuánta dificultad ha tenido para dormir debido al dolor del brazo, hombro o mano?",
          opciones: op([...dif.slice(0, 4), "Tanta dificultad que no me deja dormir"]),
        }
      );
      return items;
    })(),
    resultado: (r) => {
      const v = Array.from({ length: 11 }, (_, i) => num(r[`q${i + 1}`])).filter((x): x is number => x !== undefined);
      const puntaje = v.length >= 10 ? ((v.reduce((a, b) => a + b, 0) / v.length - 1) * 25).toFixed(1) : "no calculable";
      return { lineas: [`QuickDASH: ${puntaje}/100`] };
    },
    fuente:
      "Beaton DE, et al. J Bone Joint Surg Am. 2005;87(5):1038-46. © Institute for Work & Health 2006. Traducción Spanish (Chile) cortesía de Alberto Pérez C., Javier Román V. y Alfonso Pérez I. (Hospital Sótero del Río, Hospital del Trabajador, Red de Salud UC).",
    estado: "listo",
  },
  {
    id: "spadi",
    lectura: "De 0 a 100 en dolor, discapacidad y total; más alto = peor.",
    titulo: "Índice de dolor y discapacidad del hombro (SPADI-Sp)",
    nombreCorto: "SPADI",
    categoria: "superior",
    paraQue:
      "Dolor (5 ítems) y discapacidad (8 ítems) del hombro en la última semana, de 0 a 10. Cada subescala se expresa en %, y el total es el promedio de ambas (0-100, más alto = peor).",
    intro:
      "Por favor, marque el número que mejor represente su experiencia durante la última semana como consecuencia de su problema de hombro.",
    items: [
      ...["¿En su peor momento?", "¿Cuándo se tumba sobre ese lado?", "¿Al alcanzar algo en un estante alto?", "¿Al tocarse la parte posterior de su cuello?", "¿Al empujar con el brazo afecto?"].map(
        (texto, i): Item => ({
          id: `d${i + 1}`,
          tipo: "escala",
          grupo: "Escala de dolor: ¿Cómo de grave es el dolor? (0 = ausencia de dolor, 10 = el peor dolor imaginable)",
          texto,
          min: 0,
          max: 10,
          izq: "Ausencia de dolor",
          der: "El peor dolor imaginable",
        })
      ),
      ...[
        "¿Lavándose el pelo?",
        "¿Lavándose la espalda?",
        "¿Poniéndose una camiseta o un jersey?",
        "¿Poniéndose una camisa con los botones delante?",
        "¿Poniéndose los pantalones?",
        "¿Colocando un objeto en un estante alto?",
        "¿Llevando un objeto pesado (4.5 kg)?",
        "¿Cogiendo algo de su bolsillo trasero?",
      ].map(
        (texto, i): Item => ({
          id: `f${i + 1}`,
          tipo: "escala",
          grupo: "Escala de discapacidad: ¿Cuánta dificultad tiene usted? (0 = sin dificultad, 10 = tan difícil que requiere ayuda)",
          texto,
          min: 0,
          max: 10,
          izq: "Sin dificultad",
          der: "Tan difícil que requiere ayuda",
        })
      ),
    ],
    resultado: (r) => {
      const suma = (pre: string, n: number) => Array.from({ length: n }, (_, i) => num(r[`${pre}${i + 1}`]) ?? 0).reduce((a, b) => a + b, 0);
      const dolor = (suma("d", 5) / 50) * 100;
      const disc = (suma("f", 8) / 80) * 100;
      return {
        lineas: [`SPADI total: ${((dolor + disc) / 2).toFixed(1)}/100`, `Dolor: ${dolor.toFixed(1)}%`, `Discapacidad: ${disc.toFixed(1)}%`],
      };
    },
    fuente:
      "Roach KE, et al. Arthritis Care Res. 1991;4(4):143-9. Versión española: Membrilla-Mesa MD, et al. Health Qual Life Outcomes. 2015;13:200. Texto tal cual la versión de España (incluye «cogiendo» en el último ítem).",
    estado: "listo",
  },
  {
    id: "lefs",
    lectura: "De 0 a 80; más alto = mejor función. Un cambio de 9 puntos o más supera el error de medición.",
    altoEsMejor: true,
    titulo: "Escala funcional de las extremidades inferiores (LEFS)",
    nombreCorto: "LEFS",
    categoria: "inferior",
    paraQue:
      "Función de miembro inferior. 20 actividades de 0 a 4; puntaje 0 a 80 (más alto = mejor función). Cambio mínimo detectable: 9 puntos. Traducción de Grand River Health, no es la versión validada en España (Cruz-Díaz 2014).",
    intro:
      "Nos gustaría saber si usted tiene alguna dificultad con las actividades enumeradas a continuación debido a su problema de extremidad inferior para el cual actualmente está buscando tratamiento. Por favor provea una respuesta para cada actividad.",
    items: [
      "Su trabajo habitual, tareas domésticas, o actividades escolares.",
      "Sus aficiones típicas o actividades recreativas o deportivas.",
      "Entrar y salir de la bañera.",
      "Caminar entre habitaciones en la casa.",
      "Ponerse los calcetines o los zapatos.",
      "Sentarse en cuclillas.",
      "Levantar un objeto como una bolsa de comestibles del piso.",
      "Realizar actividades ligeras alrededor de la casa.",
      "Realizar actividades pesadas alrededor de la casa.",
      "Entrar o salir del coche.",
      "Caminar 2 cuadras.",
      "Caminar una milla.",
      "Subir o bajar 10 escaleras (~1 tramo).",
      "Estar de pie por 1 hora.",
      "Sentarse por 1 hora.",
      "Correr en terreno plano.",
      "Correr en terreno irregular.",
      "Doblar bruscamente mientras corre rápidamente.",
      "Dar saltitos.",
      "Dar vueltas en la cama.",
    ].map(
      (texto, i): Item => ({
        id: `q${i + 1}`,
        tipo: "opciones",
        grupo: "Hoy, ¿cree usted que tiene o tendría alguna dificultad con:",
        texto,
        opciones: [
          { valor: 0, texto: "Dificultad extrema o incapaz de realizar la actividad" },
          { valor: 1, texto: "Mucha dificultad" },
          { valor: 2, texto: "Dificultad moderada" },
          { valor: 3, texto: "Un poco de dificultad" },
          { valor: 4, texto: "Ninguna dificultad" },
        ],
      })
    ),
    resultado: (r) => {
      const total = Array.from({ length: 20 }, (_, i) => num(r[`q${i + 1}`]) ?? 0).reduce((a, b) => a + b, 0);
      return { lineas: [`LEFS: ${total}/80`], nota: "el cambio mínimo detectable es de 9 puntos." };
    },
    fuente:
      "Binkley JM, et al. Phys Ther. 1999;79(4):371-83. Traducción al español de Grand River Health (corregido «die pie» → «de pie»). Versión validada en España: Cruz-Díaz D, et al. Disabil Rehabil. 2014;36(23):2005-11.",
    estado: "listo",
  },
  {
    id: "ihot12",
    lectura: "De 0 a 100; 0 = muy afectado, 100 = sin problema de cadera.",
    altoEsMejor: true,
    titulo: "Herramienta internacional de resultados de cadera (iHOT-12)",
    nombreCorto: "iHOT-12",
    categoria: "cadera",
    paraQue:
      "Calidad de vida en personas jóvenes y activas con problemas de cadera, en el último mes. 12 líneas de 0 a 100; el puntaje es el promedio (0 = muy afectado, 100 = sin problema).",
    intro:
      "Estas preguntas se refieren a los problemas que pueda estar usted experimentando en su cadera, a la manera que estos problemas afectan a su vida y a las emociones que le desencadenan estos problemas. Marque en la línea: a la izquierda si está muy afectado, a la derecha si no tiene ningún problema. Intente que sus respuestas reflejen su situación habitual durante el último mes. Si usted no realiza una actividad sobre la que se le pregunta, imagine cómo afectaría a su cadera si tuviera que intentarlo.",
    items: [
      { id: "lado", tipo: "opciones", sinPeso: true, texto: "¿A qué cadera se refiere esta encuesta? Si no le hemos dicho nada, marque la que más le moleste.", opciones: [{ valor: 1, texto: "Derecha" }, { valor: 2, texto: "Izquierda" }] },
      ...(
        [
          ["En conjunto ¿Cuánto dolor tiene en su cadera o ingle?", "Dolor intenso", "Ningún dolor"],
          ["¿Tiene dificultades para levantarse y acostarse en el suelo?", "Dificultad extrema", "Ninguna dificultad"],
          ["¿Cuánta dificultad tiene usted para caminar largas distancias?", "Dificultad extrema", "Ninguna dificultad"],
          ["¿Tiene molestias debido a los chasquidos, crujidos o bloqueos de su cadera?", "Molestias intensas", "Ninguna molestia"],
          ["¿Tiene dificultad para empujar, tirar, levantar o transportar objetos pesados?", "Dificultad extrema", "Ninguna dificultad"],
          ["¿Cuánto le preocupa no poder hacer giros rápidos mientras hace deporte o actividades de ocio?", "Muy preocupado", "No me preocupa"],
          ["¿Cuánto le duele la cadera después de hacer actividad física?", "Dolor intenso", "Ningún dolor"],
          ["¿Le preocupa no poder coger o llevar niños por su dolor de cadera?", "Dolor intenso", "Ningún dolor"],
          ["¿Tiene dificultades durante la actividad sexual debido a su cadera?", "Dificultad extrema", "Ninguna dificultad"],
          ["¿Cuánto tiempo es consciente de la discapacidad que le provoca su cadera?", "Constantemente", "Nunca"],
          ["¿Cuánto le preocupa su capacidad para mantener el nivel de forma física que desea?", "Muy preocupado", "No me preocupa"],
          ["¿Cuánta distracción le provoca su problema cadera?", "Mucha distracción", "Ninguna distracción"],
        ] as const
      ).map(
        ([texto, izq, der], i): Item => ({
          id: `p${i + 1}`,
          tipo: "deslizador",
          texto: `P${i + 1}. ${texto}`,
          izq,
          der,
          ...(i === 8 ? { noAplica: "Esto no me parece relevante" } : {}),
        })
      ),
    ],
    resultado: (r) => {
      const v = Array.from({ length: 12 }, (_, i) => r[`p${i + 1}`]).filter((x): x is number => typeof x === "number");
      const prom = v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0;
      return {
        lineas: [`iHOT-12: ${prom.toFixed(1)}/100 (promedio de ${v.length} ítems)`, `Cadera: ${r.lado === 1 ? "derecha" : "izquierda"}`],
      };
    },
    fuente:
      "Versión española iHOT-12Sv: González-de-la-Flor Á, et al. J Clin Med. 2022;11(21):6232. Corrección menor en P6 («poder hacer giros»). Las anclas de P8 son las del formulario original.",
    estado: "listo",
  },
  {
    id: "visaa",
    lectura: "De 0 a 100; 100 = sin síntomas del tendón de Aquiles.",
    altoEsMejor: true,
    titulo: "VISA-A: tendón de Aquiles (versión Chile)",
    nombreCorto: "VISA-A",
    categoria: "tendon",
    paraQue:
      "Severidad de la tendinopatía de Aquiles. 8 preguntas; puntaje 0 a 100 (100 = sin síntomas). La pregunta 8 tiene tres versiones según si el dolor permite o no terminar el deporte. Versión validada para Chile (Keller 2018).",
    intro: "En este cuestionario, el término dolor se refiere específicamente al dolor de la región del tendón de Aquiles.",
    items: [
      { id: "q1", tipo: "escala", texto: "1. ¿Por cuántos minutos siente rigidez en la zona del tendón de Aquiles al levantarse por la mañana?", min: 0, max: 10, izq: "100 min (0)", der: "0 min (10)" },
      {
        id: "q2",
        tipo: "escala",
        texto:
          "2. ¿Una vez que ha entrado en calor durante el día, siente dolor al estirar completamente el tendón de Aquiles cuando apoya la punta de los pies en el borde de un escalón? (manteniendo la rodilla estirada)",
        min: 0,
        max: 10,
        izq: "Dolor severo",
        der: "Sin dolor",
      },
      {
        id: "q3",
        tipo: "escala",
        texto:
          "3. ¿Después de caminar en terreno plano por 30 minutos, presenta dolor durante las siguientes dos horas? (si no es capaz de caminar en terreno plano por 30 minutos debido al dolor, conteste 0 en esta pregunta)",
        min: 0,
        max: 10,
        izq: "Dolor severo",
        der: "Sin dolor",
      },
      { id: "q4", tipo: "escala", texto: "4. ¿Siente dolor al bajar escaleras a paso normal?", min: 0, max: 10, izq: "Dolor severo", der: "Sin dolor" },
      {
        id: "q5",
        tipo: "escala",
        texto: "5. ¿Siente dolor al colocarse en punta de pies en una superficie plana 10 veces seguidas, o inmediatamente después?",
        min: 0,
        max: 10,
        izq: "Dolor severo",
        der: "Sin dolor",
      },
      { id: "q6", tipo: "escala", texto: "6. ¿Cuántos saltos en un solo pie puede realizar sin dolor?", min: 0, max: 10, izq: "0 saltos", der: "10 saltos" },
      {
        id: "q7",
        tipo: "opciones",
        texto:
          "7. ¿Se encuentra actualmente practicando algún deporte o algún tipo de actividad física? Si no tiene molestias en la zona del tendón de Aquiles marque 10 puntos.",
        opciones: [
          { valor: 0, texto: "No, ninguno." },
          { valor: 4, texto: "Sí, pero el deporte o actividad física ha sufrido modificaciones o adaptaciones debido al dolor." },
          { valor: 7, texto: "Sí, realizo deporte o actividad física sin restricciones, pero no en el mismo nivel desde que comenzaron las molestias." },
          { valor: 10, texto: "Sí, realizo deporte o actividad física al mismo o incluso a un nivel superior desde que comenzaron las molestias." },
        ],
      },
      {
        id: "q8",
        tipo: "opciones",
        sinPeso: true,
        texto: "8. ¿Cuál de estas situaciones le corresponde?",
        opciones: [
          { valor: 1, texto: "No tengo dolor al realizar deportes que exigen al tendón de Aquiles (pregunta 8A)" },
          { valor: 2, texto: "Tengo dolor al realizar esos deportes, pero no me impide terminarlos (pregunta 8B)" },
          { valor: 3, texto: "Tengo dolor al realizar esos deportes y me impide terminarlos (pregunta 8C)" },
        ],
      },
      ...(
        [
          ["q8a", 1, "8A. Si usted no tiene dolor al realizar deportes que exigen al tendón de Aquiles, ¿Por cuánto tiempo puede entrenar o practicar?", [0, 7, 14, 21, 30]],
          ["q8b", 2, "8B. Si usted tiene algo de dolor al realizar deportes que exigen al tendón de Aquiles, pero éste no le impide terminar esas actividades, ¿Por cuánto tiempo puede entrenar o practicar?", [0, 4, 10, 14, 20]],
          ["q8c", 3, "8C. ¿Si usted tiene dolor al realizar deportes que exigen al tendón de Aquiles, y éste le impide terminar esas actividades, por cuánto tiempo puede entrenar o practicar?", [0, 2, 5, 7, 10]],
        ] as const
      ).map(
        ([id, rama, texto, pts]): Item => ({
          id,
          tipo: "opciones",
          texto,
          si: (r) => r.q8 === rama,
          opciones: ["0 min", "1–10 min", "11–20 min", "21–30 min", ">30 min"].map((t, i) => ({ valor: pts[i], texto: t })),
        })
      ),
    ],
    resultado: (r) => {
      const base = [1, 2, 3, 4, 5, 6, 7].reduce((a, n) => a + (num(r[`q${n}`]) ?? 0), 0);
      const rama = r.q8 === 1 ? "q8a" : r.q8 === 2 ? "q8b" : "q8c";
      const p8 = num(r[rama]) ?? 0;
      return { lineas: [`VISA-A: ${base + p8}/100`, `Pregunta 8: ${rama.slice(1).toUpperCase()} (${p8} puntos)`] };
    },
    fuente:
      "Robinson JM, et al. Br J Sports Med. 2001;35(5):335-41. Versión chilena VISA-A-Ch: Keller A, et al. J Orthop Surg Res. 2018;13(1):177.",
    estado: "listo",
  },
  {
    id: "pcs",
    lectura: "De 0 a 52; más alto = más pensamientos catastróficos ante el dolor.",
    titulo: "Escala de catastrofismo ante el dolor (versión deportistas)",
    nombreCorto: "PCS (deportistas)",
    categoria: "creencias",
    paraQue:
      "13 pensamientos ante el dolor, de 0 (nunca) a 4 (siempre); total 0 a 52, con rumiación (8-11), desesperación (1-5, 12) y magnificación (6, 7, 13). Es la adaptación española validada en deportistas; el texto habla de la carrera deportiva.",
    intro:
      "Tomando como referencia la experiencia de dolor presente en su carrera deportiva, indique el grado en el cual experimenta cada uno de los pensamientos o los sentimientos, en una escala de 0 (nunca) a 4 (siempre).",
    items: [
      "Me preocupo sobre si el dolor se acabará.",
      "Siento que ya no puedo continuar debido al dolor.",
      "El dolor es muy fuerte y creo que nunca va a mejorar.",
      "El dolor es muy desagradable y siento que me supera.",
      "Siento que no aguanto más el dolor.",
      "Tengo miedo de que el dolor pueda ir en aumento.",
      "Me vienen a la memoria experiencias dolorosas anteriores.",
      "Deseo con muchas ganas que el dolor desaparezca.",
      "No paro de pensar en el dolor.",
      "Estoy centrado en cuanto me duele.",
      "Pienso en que lo quiero es que me deje de doler.",
      "No puedo hacer nada para disminuir la intensidad del dolor.",
      "Me pregunto si me podría pasar algo grave.",
    ].map(
      (texto, i): Item => ({
        id: `q${i + 1}`,
        tipo: "opciones",
        grupo: "Cuando siento dolor…",
        texto,
        opciones: ["Nunca", "Rara vez", "Algunas veces", "Muchas veces", "Siempre"].map((t, v) => ({ valor: v, texto: `${v} · ${t}` })),
      })
    ),
    resultado: (r) => {
      const s = (ns: number[]) => ns.reduce((a, n) => a + (num(r[`q${n}`]) ?? 0), 0);
      const total = s([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);
      return {
        lineas: [`PCS: ${total}/52`, `Rumiación: ${s([8, 9, 10, 11])}/16`, `Desesperación: ${s([1, 2, 3, 4, 5, 12])}/24`, `Magnificación: ${s([6, 7, 13])}/12`],
      };
    },
    fuente:
      "Sullivan MJL, Bishop SR, Pivik J. Psychol Assess. 1995;7(4):524-32. Versión española en deportistas: Olmedilla Zafra A, et al. Cuadernos de Psicología del Deporte. 2013;13(1):83-93.",
    estado: "listo",
  },
  {
    id: "tsk11",
    lectura: "De 11 (totalmente en desacuerdo con todo) a 44 (totalmente de acuerdo con todo); más alto = más miedo al movimiento.",
    titulo: "Escala Tampa de kinesiofobia (TSK-11)",
    nombreCorto: "TSK-11",
    categoria: "creencias",
    paraQue:
      "Miedo al movimiento y a lesionarse. 11 afirmaciones de 1 (totalmente en desacuerdo) a 4 (totalmente de acuerdo); total 11 a 44, más alto = más miedo. Versión española TSK-11SV (Gómez-Pérez 2011), con dos factores: evitación de la actividad y daño.",
    intro:
      "A continuación se enumeran una serie de afirmaciones. Lo que usted ha de hacer es indicar hasta qué punto eso ocurre en su caso según la siguiente escala: 1 = totalmente en desacuerdo, 4 = totalmente de acuerdo.",
    items: [
      "Tengo miedo de lesionarme si hago ejercicio físico.",
      "Si me dejara vencer por el dolor, el dolor aumentaría.",
      "Mi cuerpo me está diciendo que tengo algo serio.",
      "Tener dolor siempre quiere decir que en el cuerpo hay una lesión.",
      "Tengo miedo a lesionarme sin querer.",
      "Lo más seguro para evitar que aumente el dolor es tener cuidado y no hacer movimientos innecesarios.",
      "No me dolería tanto si no tuviese algo serio en mi cuerpo.",
      "El dolor me dice cuándo debo parar la actividad para no lesionarme.",
      "No es seguro para una persona con mi enfermedad hacer actividades físicas.",
      "No puedo hacer todo lo que la gente normal hace porque me podría lesionar con facilidad.",
      "Nadie debería hacer actividades físicas cuando tiene dolor.",
    ].map(
      (texto, i): Item => ({
        id: `q${i + 1}`,
        tipo: "escala",
        texto: `${i + 1}. ${texto}`,
        min: 1,
        max: 4,
        izq: "Totalmente en desacuerdo",
        der: "Totalmente de acuerdo",
      })
    ),
    resultado: (r) => {
      const total = Array.from({ length: 11 }, (_, i) => num(r[`q${i + 1}`]) ?? 0).reduce((a, b) => a + b, 0);
      return { lineas: [`TSK-11: ${total}/44`] };
    },
    fuente:
      "Gómez-Pérez L, López-Martínez AE, Ruiz-Párraga GT. J Pain. 2011;12(4):425-35. Texto del formulario TSK-11SV publicado por Pain in Motion.",
    estado: "listo",
  },
  // Pendientes: se activan cuando tengamos el texto exacto de la versión validada en español.
  ...(
    [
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
