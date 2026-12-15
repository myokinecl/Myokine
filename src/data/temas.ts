/** Temas de la portada: agrupan las categorías del journal en 8 entradas. */
export interface TemaJournal {
  id: string;
  nombre: string;
  icono: "dolor" | "espalda" | "hombro" | "articulaciones" | "fuerza" | "mente" | "nutricion" | "clinicos";
  categorias: string[];
}

export const TEMAS_JOURNAL: TemaJournal[] = [
  { id: "entender-el-dolor", nombre: "Entender el dolor", icono: "dolor", categorias: ["explicar-dolor", "dolor-persistente", "evidencia-dolor"] },
  { id: "lumbar-pelvis-cadera", nombre: "Lumbar, pelvis y cadera", icono: "espalda", categorias: ["columna-lumbar", "cadera"] },
  { id: "hombro", nombre: "Cuello, hombro y codo", icono: "hombro", categorias: ["hombro", "columna-cervical", "codo-muneca"] },
  { id: "rodilla-tobillo-pie", nombre: "Rodilla, tobillo y pie", icono: "articulaciones", categorias: ["rodilla", "tobillo-pie"] },
  { id: "fuerza-entrenamiento", nombre: "Fuerza y entrenamiento", icono: "fuerza", categorias: ["entrenamiento-fuerza", "ciencias-deporte", "retorno-deporte"] },
  { id: "mente-estres-sueno", nombre: "Mente, estrés y sueño", icono: "mente", categorias: ["salud-mental", "sueno"] },
  { id: "nutricion-fisiologia", nombre: "Fisiología, nutrición y etapas de la vida", icono: "nutricion", categorias: ["nutricion", "fisiologia-clinica", "etapas-vida"] },
  { id: "para-clinicos", nombre: "Razonamiento clínico", icono: "clinicos", categorias: ["sesgos-cognitivos", "rehabilitacion-razonamiento", "preguntas-kinesiologo"] },
];
