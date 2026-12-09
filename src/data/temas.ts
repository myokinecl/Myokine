/** Temas de la portada: agrupan las categorías del journal en 8 entradas. */
export interface TemaJournal {
  id: string;
  nombre: string;
  icono: "dolor" | "espalda" | "articulaciones" | "tendones" | "fuerza" | "mente" | "nutricion" | "clinicos";
  categorias: string[];
}

export const TEMAS_JOURNAL: TemaJournal[] = [
  { id: "entender-el-dolor", nombre: "Entender el dolor", icono: "dolor", categorias: ["explicar-dolor", "dolor-persistente", "evidencia-dolor"] },
  { id: "espalda", nombre: "Espalda", icono: "espalda", categorias: ["columna-lumbar", "columna-cervical"] },
  { id: "hombro-rodilla-cadera", nombre: "Hombro, rodilla y cadera", icono: "articulaciones", categorias: ["hombro", "rodilla", "cadera", "codo-muneca"] },
  { id: "tobillo-pie-tendones", nombre: "Tobillo, pie y tendones", icono: "tendones", categorias: ["tobillo-pie"] },
  { id: "fuerza-entrenamiento", nombre: "Fuerza y entrenamiento", icono: "fuerza", categorias: ["entrenamiento-fuerza", "ciencias-deporte", "retorno-deporte"] },
  { id: "mente-estres-sueno", nombre: "Mente, estrés y sueño", icono: "mente", categorias: ["salud-mental", "sueno"] },
  { id: "nutricion-fisiologia", nombre: "Nutrición y fisiología", icono: "nutricion", categorias: ["nutricion", "fisiologia-clinica"] },
  { id: "para-clinicos", nombre: "Razonamiento clínico", icono: "clinicos", categorias: ["sesgos-cognitivos", "rehabilitacion-razonamiento", "preguntas-kinesiologo"] },
];
