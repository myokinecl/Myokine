// Temas de la Pizarra (se separan del modelo para que el buscador de la portada
// no cargue toda la Pizarra).
export interface Tema {
  id: string;
  /** Gráfico que representa el tema en la pantalla de inicio. */
  miniatura: string;
  nombre: string;
  ayuda: string;
  plantillas: string[];
  items: string[];
}

export const TEMAS: Tema[] = [
  {
    id: "lesiones-etapas",
    miniatura: "Señales de alarma: ciática",
    nombre: "Lesiones y etapas de la vida",
    ayuda: "Cuello, ciática, esguince y personas mayores: plan, señales de alarma y seguimiento",
    plantillas: ["Dolor de cuello", "Ciática", "Esguince de tobillo", "Moverse para no caerse"],
    items: ["Señales de alarma: ciática", "Señales de alarma: cuello", "Señales de alarma: tobillo", "Personas sin dolor: cuello", "¿Cómo va tu tobillo?", "¿Qué tan seguro te sientes?"],
  },
  {
    id: "confianza",
    miniatura: "Lo que influye hoy en tu dolor",
    nombre: "Confianza y aceptación",
    ayuda: "Lo que influye en el dolor, lo que esperas, tu confianza y lo que te importa",
    plantillas: ["Por qué sigue doliendo", "Confianza y expectativas", "Volver a lo que importa"],
    items: ["Lo que influye hoy en tu dolor", "Lo que esperas", "¿Qué tan capaz te sientes?", "Lo que te importa", "¿Cuánto estás viviendo lo que te importa?", "Una alarma más sensible"],
  },
  {
    id: "descanso",
    miniatura: "¿Cómo te recuperas del día?",
    nombre: "Estrés y descanso",
    ayuda: "Desconectarse, recuperarse del día y dormir mejor",
    plantillas: ["Estrés y descanso", "La cabeza que no para de noche"],
    items: ["¿Cómo te recuperas del día?", "Plan para descansar mejor", "Apagar la cabeza antes de dormir", "Horas de sueño", "Lo que influye en tu dolor", "Una alarma más sensible", "Tu semana"],
  },
  {
    id: "miedo",
    miniatura: "El círculo del miedo",
    nombre: "Miedo y creencias",
    ayuda: "Miedo a moverse, la resonancia y probar de a poco",
    plantillas: ["Miedo a moverse"],
    items: ["El círculo del miedo", "Lo que creo / lo que pasó", "Personas sin dolor: columna", "Personas sin dolor: hombro", "Personas sin dolor: rodilla", "Traductor del informe", "Ni evitar ni aguantar", "Una alarma más sensible"],
  },
  {
    id: "dolor",
    miniatura: "Una alarma más sensible",
    nombre: "Dolor persistente",
    ayuda: "Alarma sensible, qué suma peligro y cómo avanzar",
    plantillas: ["Por qué sigue doliendo", "Dolor persistente"],
    items: ["Lo que influye hoy en tu dolor", "Una alarma más sensible", "DIMs y SIMs", "Lo que influye en tu dolor", "Ni evitar ni aguantar", "El margen de protección", "La mejora no es lineal", "Lo que me contaste"],
  },
  {
    id: "hombro",
    miniatura: "Tú, en tu contexto",
    nombre: "Hombro",
    ayuda: "La persona en su contexto y de dónde viene el dolor",
    plantillas: ["Dolor de hombro persistente"],
    items: ["Cuerpo de frente", "Tú, en tu contexto", "De arriba abajo y de abajo arriba", "Lo que dice la evidencia", "Personas sin dolor: hombro", "Subir de a poco"],
  },
  {
    id: "espalda",
    miniatura: "Ni evitar ni aguantar",
    nombre: "Espalda",
    ayuda: "Dolor lumbar, miedo a moverse y volver a cargar",
    plantillas: ["Dolor persistente"],
    items: ["Cuerpo de espalda", "Una alarma más sensible", "Escala de dolor 0 a 10", "Ni evitar ni aguantar", "Personas sin dolor: columna", "Traductor del informe", "La mejora no es lineal", "Tu cuerpo es fuerte"],
  },
  {
    id: "rodilla",
    miniatura: "Rodilla por dentro",
    nombre: "Rodilla y LCA",
    ayuda: "Por dentro de la rodilla, etapas y plan",
    plantillas: ["LCA o post operatorio"],
    items: ["Rodilla por dentro", "Personas sin dolor: rodilla", "Etapas LCA", "Etapas post operatorio", "Subir de a poco", "Semáforo del dolor", "Tu semana"],
  },
  {
    id: "tendon",
    miniatura: "Músculo, tendón y hueso",
    nombre: "Tendón",
    ayuda: "Aquiles, rotuliano o glúteo: carga y etapas",
    plantillas: ["Tendinopatía o desgarro"],
    items: ["Músculo, tendón y hueso", "Etapas tendinopatía", "Semáforo del dolor", "Carga vs lo que tolera", "Subir de a poco", "El margen de protección"],
  },
  {
    id: "carga",
    miniatura: "Carga de las últimas semanas",
    nombre: "Lesión muscular y carga",
    ayuda: "Qué pasó con la carga y cómo volver",
    plantillas: ["Lesión por carga"],
    items: ["Carga de las últimas semanas", "Carga vs lo que tolera", "Etapas desgarro", "Cuerpo de espalda", "Subir de a poco", "Semáforo del dolor"],
  },
  {
    id: "entrenar",
    miniatura: "Etapas al empezar a entrenar",
    nombre: "Volver a entrenar",
    ayuda: "Qué esperar, tu semana y el esfuerzo",
    plantillas: ["Empezar a entrenar"],
    items: ["Etapas al empezar a entrenar", "Fuerza primero, tamaño después", "Tu semana", "Escala de esfuerzo", "Subir de a poco", "Tu cuerpo es fuerte"],
  },
  {
    id: "habitos",
    miniatura: "Cómo armar tu plato",
    nombre: "Sueño y nutrición",
    ayuda: "Plato, proteína y horas de sueño",
    plantillas: ["Nutrición y sueño"],
    items: ["Cómo armar tu plato", "Proteína al día", "Horas de sueño", "Lo que influye en tu dolor"],
  },
];
