import img01 from '../assets/images/infografias/01-tu-espalda-es-fuerte.jpg';
import img02 from '../assets/images/infografias/02-el-dolor-es-tu-alarma.jpg';
import img03 from '../assets/images/infografias/03-tu-hombro-es-fuerte.jpg';
import img04 from '../assets/images/infografias/04-artrosis-rodilla-moverte-es-tratamiento.jpg';
import img05 from '../assets/images/infografias/05-tendinopatia-carga-no-reposo.jpg';
import img06 from '../assets/images/infografias/06-moverte-es-medicina.jpg';
import img07 from '../assets/images/infografias/07-alimentacion-lo-basico.jpg';
import img08 from '../assets/images/infografias/08-proteina-construir-musculo.jpg';
import img09 from '../assets/images/infografias/09-creatina-que-si-y-que-no.jpg';
import img10 from '../assets/images/infografias/10-las-palabras-importan.jpg';
import img11 from '../assets/images/infografias/11-para-ti-dolor-de-hombro.jpg';
import img12 from '../assets/images/infografias/12-no-existe-la-postura-perfecta.jpg';
import img13 from '../assets/images/infografias/13-10-hechos-dolor-de-espalda.jpg';
import img14 from '../assets/images/infografias/14-carga-y-capacidad.jpg';
import img15 from '../assets/images/infografias/15-que-irrita-a-un-tendon.jpg';
import img16 from '../assets/images/infografias/16-buena-atencion.jpg';
import img17 from '../assets/images/infografias/17-por-que-mejore.jpg';
import img18 from '../assets/images/infografias/18-sueno-y-dolor.jpg';
import img19 from '../assets/images/infografias/19-estilo-de-vida-dolor-persistente.jpg';
import img20 from '../assets/images/infografias/20-plan-crisis-de-dolor.jpg';
import img21 from '../assets/images/infografias/21-como-medir-tu-progreso.jpg';
import img22 from '../assets/images/infografias/22-el-dolor-no-mide-el-dano.jpg';
import img23 from '../assets/images/infografias/23-ni-evitar-ni-aguantar.jpg';
import img24 from '../assets/images/infografias/24-tu-linea-de-partida.jpg';
import img25 from '../assets/images/infografias/25-entrena-sin-que-suene-la-alarma.jpg';
import img26 from '../assets/images/infografias/26-lo-que-muestra-tu-resonancia.jpg';
import img27 from '../assets/images/infografias/27-descansar-no-es-solo-parar.jpg';
import img28 from '../assets/images/infografias/28-cuando-la-cabeza-no-para-de-noche.jpg';
import img29 from '../assets/images/infografias/29-por-que-sigue-doliendo.jpg';
import img30 from '../assets/images/infografias/30-sentirte-capaz.jpg';
import img31 from '../assets/images/infografias/31-lo-que-esperas-cuenta.jpg';
import img32 from '../assets/images/infografias/32-aceptar-no-es-resignarse.jpg';
import img33 from '../assets/images/infografias/33-dolor-de-cuello.jpg';
import img34 from '../assets/images/infografias/34-ciatica.jpg';
import img35 from '../assets/images/infografias/35-esguince-de-tobillo.jpg';
import img36 from '../assets/images/infografias/36-dolor-de-talon.jpg';
import img37 from '../assets/images/infografias/37-moverse-para-no-caerse.jpg';
import img38 from '../assets/images/infografias/38-codo-de-tenista.jpg';
import img39 from '../assets/images/infografias/39-las-palabras-tambien-tratan.jpg';
import img40 from '../assets/images/infografias/40-hipopresivos.jpg';
import img41 from '../assets/images/infografias/41-embarazo-y-ejercicio.jpg';
import img42 from '../assets/images/infografias/42-fibromialgia.jpg';
import img43 from '../assets/images/infografias/43-migrana.jpg';
import img44 from '../assets/images/infografias/44-corazon-y-ejercicio.jpg';

export interface Infografia {
  id: string;
  slug: string;
  title: string;
  topic: string;
  image: string;
  description: string;
  downloadName?: string;
  /** categoryValue de los artículos relacionados (ver CATEGORIES en data.ts) */
  relatedCategories: string[];
}

/**
 * Infografías para pacientes de MyoKine.
 * Para agregar una: copia la imagen en src/assets/images/infografias/,
 * impórtala arriba y añade un objeto con un `slug` único (es el link compartible).
 * Después corre: python3 scripts/infografias_compartir.py (crea el PDF, las dos partes
 * para WhatsApp, la vista previa del link y la página /i/<slug>).
 */
export const INFOGRAFIAS: Infografia[] = [
  {
    id: 'inf-1',
    relatedCategories: ['columna-lumbar'],
    slug: "tu-espalda-es-fuerte",
    title: "Tu espalda es fuerte",
    topic: "Espalda",
    image: img01,
    description: "El dolor lumbar es muy común y la mayoría de las personas mejora. Que duela no significa que algo esté dañado.",
    downloadName: 'MyoKine-tu-espalda-es-fuerte.jpg',
  },
  {
    id: 'inf-2',
    relatedCategories: ['dolor-persistente', 'evidencia-dolor'],
    slug: "el-dolor-es-tu-alarma",
    title: "El dolor es tu alarma de protección",
    topic: "Dolor",
    image: img02,
    description: "Tu sistema nervioso crea el dolor para protegerte. Como una alarma de humo: a veces suena fuerte aunque no haya incendio.",
    downloadName: 'MyoKine-el-dolor-es-tu-alarma.jpg',
  },
  {
    id: 'inf-3',
    relatedCategories: ['hombro'],
    slug: "tu-hombro-es-fuerte",
    title: "Tu hombro es más fuerte de lo que crees",
    topic: "Hombro",
    image: img03,
    description: "Lo que aparece en una imagen no siempre explica el dolor. La mayoría mejora con ejercicio, ajustes de carga y tiempo.",
    downloadName: 'MyoKine-tu-hombro-es-fuerte.jpg',
  },
  {
    id: 'inf-4',
    relatedCategories: ['rodilla'],
    slug: "artrosis-rodilla-moverte-es-tratamiento",
    title: "Artrosis de rodilla: moverte es tratamiento",
    topic: "Rodilla y tendones",
    image: img04,
    description: "La artrosis es muy frecuente y no significa que tu rodilla esté “acabada”. El ejercicio es el tratamiento principal.",
    downloadName: 'MyoKine-artrosis-rodilla-moverte-es-tratamiento.jpg',
  },
  {
    id: 'inf-5',
    relatedCategories: ['tobillo-pie', 'rodilla'],
    slug: "tendinopatia-carga-no-reposo",
    title: "Tendinopatía: el tendón necesita carga, no reposo",
    topic: "Rodilla y tendones",
    image: img05,
    description: "Aquiles, rotuliano o glúteo: el tendón se adapta a lo que le pides, con ejercicio progresivo y paciencia.",
    downloadName: 'MyoKine-tendinopatia-carga-no-reposo.jpg',
  },
  {
    id: 'inf-6',
    relatedCategories: ['ciencias-deporte', 'entrenamiento-fuerza'],
    slug: "moverte-es-medicina",
    title: "Moverte es medicina",
    topic: "Actividad física",
    image: img06,
    description: "Algo de actividad física es mejor que nada, y más es mejor. Lo importante es empezar desde donde estás.",
    downloadName: 'MyoKine-moverte-es-medicina.jpg',
  },
  {
    id: 'inf-7',
    relatedCategories: ['nutricion'],
    slug: "alimentacion-lo-basico",
    title: "Alimentación: lo básico que sí está claro",
    topic: "Nutrición",
    image: img07,
    description: "No hay alimentos mágicos. Lo que más pesa es lo que comes la mayoría de los días.",
    downloadName: 'MyoKine-alimentacion-lo-basico.jpg',
  },
  {
    id: 'inf-8',
    relatedCategories: ['nutricion', 'entrenamiento-fuerza'],
    slug: "proteina-construir-musculo",
    title: "Proteína: el material para construir músculo",
    topic: "Nutrición",
    image: img08,
    description: "Junto con el ejercicio de fuerza, comer suficiente proteína ayuda a ganar fuerza y masa muscular.",
    downloadName: 'MyoKine-proteina-construir-musculo.jpg',
  },
  {
    id: 'inf-9',
    relatedCategories: ['nutricion'],
    slug: "creatina-que-si-y-que-no",
    title: "Creatina: qué sí y qué no",
    topic: "Nutrición",
    image: img09,
    description: "Uno de los suplementos más estudiados. Ayuda sobre todo cuando se combina con ejercicio de fuerza.",
    downloadName: 'MyoKine-creatina-que-si-y-que-no.jpg',
  },
  {
    id: 'inf-10',
    relatedCategories: ['hombro', 'sesgos-cognitivos'],
    slug: "las-palabras-importan",
    title: "Las palabras importan",
    topic: "Hombro",
    image: img10,
    description: "El nombre de tu diagnóstico puede cambiar cómo vives tu dolor. “Desgarro” o “pinzamiento” suenan peor de lo que suelen ser.",
    downloadName: 'MyoKine-las-palabras-importan.jpg',
  },
  {
    id: 'inf-11',
    relatedCategories: ['hombro'],
    slug: "para-ti-dolor-de-hombro",
    title: "Para ti, que tienes dolor de hombro",
    topic: "Hombro",
    image: img11,
    description: "Tu dolor es real, y la mayoría de las personas mejora. Esto es lo que hoy sabemos.",
    downloadName: 'MyoKine-para-ti-dolor-de-hombro.jpg',
  },
  {
    id: 'inf-12',
    relatedCategories: ['columna-lumbar'],
    slug: "no-existe-la-postura-perfecta",
    title: "No existe la postura perfecta",
    topic: "Espalda",
    image: img12,
    description: "Sentarte “derecho” no previene el dolor. La mejor postura es la siguiente: cambiar de posición seguido.",
    downloadName: 'MyoKine-no-existe-la-postura-perfecta.jpg',
  },
  {
    id: 'inf-13',
    relatedCategories: ['columna-lumbar', 'evidencia-dolor'],
    slug: "10-hechos-dolor-de-espalda",
    title: "10 hechos sobre el dolor de espalda",
    topic: "Espalda",
    image: img13,
    description: "Lo que toda persona debería saber, según un grupo de investigadores en dolor lumbar (O'Sullivan y colegas, BJSM 2020).",
    downloadName: 'MyoKine-10-hechos-dolor-de-espalda.jpg',
  },
  {
    id: 'inf-14',
    relatedCategories: ['retorno-deporte', 'entrenamiento-fuerza', 'rehabilitacion-razonamiento'],
    slug: "carga-y-capacidad",
    title: "Carga y capacidad",
    topic: "Actividad física",
    image: img14,
    description: "El dolor por sobrecarga aparece cuando lo que haces supera, por ahora, lo que tu cuerpo tolera. La capacidad se entrena.",
    downloadName: 'MyoKine-carga-y-capacidad.jpg',
  },
  {
    id: 'inf-15',
    relatedCategories: ['tobillo-pie'],
    slug: "que-irrita-a-un-tendon",
    title: "Qué irrita a un tendón (y qué lo calma)",
    topic: "Rodilla y tendones",
    image: img15,
    description: "El tendón responde a cómo lo cargas. Algunas cargas lo irritan más; otras lo ayudan a adaptarse.",
    downloadName: 'MyoKine-que-irrita-a-un-tendon.jpg',
  },
  {
    id: 'inf-16',
    relatedCategories: ['rehabilitacion-razonamiento', 'evidencia-dolor'],
    slug: "buena-atencion",
    title: "Qué esperar de una buena atención",
    topic: "Dolor",
    image: img16,
    description: "Lo que las guías clínicas de mayor calidad dicen que debería recibir una persona con dolor musculoesquelético.",
    downloadName: 'MyoKine-buena-atencion.jpg',
  },
  {
    id: 'inf-17',
    relatedCategories: ['rehabilitacion-razonamiento', 'sesgos-cognitivos'],
    slug: "por-que-mejore",
    title: "¿Por qué mejoré?",
    topic: "Dolor",
    image: img17,
    description: "Cuando te sientes mejor, rara vez es por una sola cosa. Varias razones se suman.",
    downloadName: 'MyoKine-por-que-mejore.jpg',
  },
  {
    id: 'inf-18',
    relatedCategories: ['sueno', 'dolor-persistente'],
    slug: "sueno-y-dolor",
    title: "Sueño y dolor: un camino de ida y vuelta",
    topic: "Hábitos",
    image: img18,
    description: "Dormir mal puede subir el dolor, y el dolor puede empeorar el sueño. Cuidar tu sueño también es tratar tu dolor.",
    downloadName: 'MyoKine-sueno-y-dolor.jpg',
  },
  {
    id: 'inf-19',
    relatedCategories: ['dolor-persistente', 'salud-mental'],
    slug: "estilo-de-vida-dolor-persistente",
    title: "Estilo de vida y dolor persistente",
    topic: "Hábitos",
    image: img19,
    description: "El dolor persistente no depende solo de una zona del cuerpo. Tu día a día también influye, y eso se puede trabajar.",
    downloadName: 'MyoKine-estilo-de-vida-dolor-persistente.jpg',
  },
  {
    id: 'inf-20',
    relatedCategories: ['dolor-persistente', 'columna-lumbar'],
    slug: "plan-crisis-de-dolor",
    title: "Plan para una crisis de dolor",
    topic: "Dolor",
    image: img20,
    description: "Las crisis son parte normal de muchos dolores. No significan que te estés dañando ni que vuelvas a cero.",
    downloadName: 'MyoKine-plan-crisis-de-dolor.jpg',
  },
  {
    id: 'inf-21',
    relatedCategories: ['rehabilitacion-razonamiento', 'retorno-deporte'],
    slug: "como-medir-tu-progreso",
    title: "Cómo medir tu progreso",
    topic: "Dolor",
    image: img21,
    description: "El dolor no es la única medida. Lo más importante es lo que vuelves a poder hacer.",
    downloadName: 'MyoKine-como-medir-tu-progreso.jpg',
  },
  {
    id: 'inf-22',
    relatedCategories: ['explicar-dolor', 'dolor-persistente'],
    slug: "el-dolor-no-mide-el-dano",
    title: "El dolor no mide el daño",
    topic: "Dolor",
    image: img22,
    description: "Puede haber mucho dolor con poco daño y poco dolor con mucho daño. El dolor depende de cuánto peligro percibe tu sistema nervioso.",
    downloadName: 'MyoKine-el-dolor-no-mide-el-dano.jpg',
  },
  {
    id: 'inf-23',
    relatedCategories: ['explicar-dolor', 'dolor-persistente'],
    slug: "ni-evitar-ni-aguantar",
    title: "Ni evitar ni aguantar",
    topic: "Dolor",
    image: img23,
    description: "Evitar todo lo que duele o aguantar hasta reventar terminan en el mismo lugar. Hay un tercer camino: planificar y subir de a poco.",
    downloadName: 'MyoKine-ni-evitar-ni-aguantar.jpg',
  },
  {
    id: 'inf-24',
    relatedCategories: ['explicar-dolor', 'dolor-persistente'],
    slug: "tu-linea-de-partida",
    title: "Tu línea de partida",
    topic: "Dolor",
    image: img24,
    description: "Cómo volver a hacer lo que te importa sin quedar mal al día siguiente: elegir, medir, planificar y subir de a poco.",
    downloadName: 'MyoKine-tu-linea-de-partida.jpg',
  },
  {
    id: 'inf-25',
    relatedCategories: ['explicar-dolor', 'dolor-persistente'],
    slug: "entrena-sin-que-suene-la-alarma",
    title: "Entrena un movimiento sin que suene la alarma",
    topic: "Dolor",
    image: img25,
    description: "Si un movimiento te da miedo o te duele, puedes entrenarlo de otras formas para que tu cerebro vuelva a sentirlo seguro.",
    downloadName: 'MyoKine-entrena-sin-que-suene-la-alarma.jpg',
  },
  {
    id: 'inf-26',
    relatedCategories: ['columna-lumbar', 'evidencia-dolor'],
    slug: "lo-que-muestra-tu-resonancia",
    title: "Lo que muestra tu resonancia",
    topic: "Dolor",
    image: img26,
    description: "Muchas personas sin dolor tienen cambios en la columna, y aumentan con los años. Cómo leer tu informe sin asustarte.",
    downloadName: 'MyoKine-lo-que-muestra-tu-resonancia.jpg',
  },
  {
    id: 'inf-27',
    relatedCategories: ['salud-mental', 'sueno', 'dolor-persistente'],
    slug: "descansar-no-es-solo-parar",
    title: "Descansar no es solo parar",
    topic: "Estrés y descanso",
    image: img27,
    description: "Puedes estar en el sillón y seguir trabajando en tu cabeza. Cuatro formas de recuperarte y cinco ideas para desconectarte.",
    downloadName: 'MyoKine-descansar-no-es-solo-parar.jpg',
  },
  {
    id: 'inf-28',
    relatedCategories: ['salud-mental', 'sueno', 'dolor-persistente'],
    slug: "cuando-la-cabeza-no-para-de-noche",
    title: "Cuando la cabeza no para de noche",
    topic: "Estrés y descanso",
    image: img28,
    description: "Por qué dormir mal se relaciona con el dolor, qué puedes probar esta semana y cuándo consultar por insomnio.",
    downloadName: 'MyoKine-cuando-la-cabeza-no-para-de-noche.jpg',
  },
  {
    id: 'inf-29',
    relatedCategories: ['dolor-persistente', 'explicar-dolor', 'evidencia-dolor'],
    slug: "por-que-sigue-doliendo",
    title: "Por qué sigue doliendo",
    topic: "Dolor persistente",
    image: img29,
    description: "Cuando el dolor dura meses, pesa más cómo funciona tu sistema nervioso que cómo se ve una imagen. Qué vamos a trabajar.",
    downloadName: 'MyoKine-por-que-sigue-doliendo.jpg',
  },
  {
    id: 'inf-30',
    relatedCategories: ['salud-mental', 'dolor-persistente'],
    slug: "la-confianza-tambien-se-entrena",
    title: "La confianza también se entrena",
    topic: "Confianza y aceptación",
    image: img30,
    description: "Sentirte capaz de hacer cosas se asocia a una mejor evolución. Cómo se construye, paso a paso.",
    downloadName: 'MyoKine-la-confianza-tambien-se-entrena.jpg',
  },
  {
    id: 'inf-31',
    relatedCategories: ['salud-mental', 'dolor-persistente'],
    slug: "lo-que-esperas-tambien-cuenta",
    title: "Lo que esperas también cuenta",
    topic: "Confianza y aceptación",
    image: img31,
    description: "Tus expectativas se relacionan con cómo te va. Cuatro preguntas para conversar en tu primera sesión.",
    downloadName: 'MyoKine-lo-que-esperas-tambien-cuenta.jpg',
  },
  {
    id: 'inf-32',
    relatedCategories: ['salud-mental', 'dolor-persistente'],
    slug: "aceptar-no-es-resignarse",
    title: "Aceptar no es resignarse",
    topic: "Confianza y aceptación",
    image: img32,
    description: "Dejar de poner la vida en pausa hasta que el dolor se vaya, y volver de a poco a lo que te importa.",
    downloadName: 'MyoKine-aceptar-no-es-resignarse.jpg',
  },
  {
    id: 'inf-33',
    relatedCategories: ['columna-cervical'],
    slug: "dolor-de-cuello",
    title: "Tu cuello es más fuerte de lo que crees",
    topic: "Cuello",
    image: img33,
    description: "Lo que muestra una resonancia de cuello en personas sin dolor y por qué fortalecer ayuda más que solo estirar.",
    downloadName: 'MyoKine-dolor-de-cuello.jpg',
  },
  {
    id: 'inf-34',
    relatedCategories: ['columna-lumbar'],
    slug: "ciatica",
    title: "Cuando el dolor baja por la pierna",
    topic: "Ciática",
    image: img34,
    description: "La mayoría mejora en un año. Qué ayuda, qué no y cuándo consultar de urgencia.",
    downloadName: 'MyoKine-ciatica.jpg',
  },
  {
    id: 'inf-35',
    relatedCategories: ['tobillo-pie', 'retorno-deporte'],
    slug: "esguince-de-tobillo",
    title: "Esguince de tobillo: qué hacer",
    topic: "Tobillo",
    image: img35,
    description: "El plan por etapas según la guía: menos reposo, más ejercicio y cómo evitar que se repita.",
    downloadName: 'MyoKine-esguince-de-tobillo.jpg',
  },
  {
    id: 'inf-36',
    relatedCategories: ['tobillo-pie'],
    slug: "dolor-de-talon",
    title: "Dolor de talón: cargar ayuda",
    topic: "Pie",
    image: img36,
    description: "Un ejercicio de fuerza simple para la fascitis plantar, día por medio.",
    downloadName: 'MyoKine-dolor-de-talon.jpg',
  },
  {
    id: 'inf-37',
    relatedCategories: ['etapas-vida', 'entrenamiento-fuerza'],
    slug: "moverse-para-no-caerse",
    title: "Moverse para no caerse",
    topic: "Personas mayores",
    image: img37,
    description: "El ejercicio reduce las caídas. Qué entrenar: equilibrio, tareas de la vida diaria y fuerza.",
    downloadName: 'MyoKine-moverse-para-no-caerse.jpg',
  },
  {
    id: 'inf-38',
    relatedCategories: ['codo-muneca'],
    slug: "codo-de-tenista",
    title: "Codo de tenista: decide con información",
    topic: "Codo",
    image: img38,
    description: "Lo que pasa a largo plazo con la infiltración de corticoide y qué preguntar antes de decidir.",
    downloadName: 'MyoKine-codo-de-tenista.jpg',
  },
  {
    id: 'inf-39',
    relatedCategories: ['rehabilitacion-razonamiento', 'salud-mental'],
    slug: "las-palabras-tambien-tratan",
    title: "Las palabras también tratan",
    topic: "Para clínicos",
    image: img39,
    description: "Cómo lo que decimos en la consulta cambia el miedo, las expectativas y la confianza.",
    downloadName: 'MyoKine-las-palabras-tambien-tratan.jpg',
  },
  {
    id: 'inf-40',
    relatedCategories: ['entrenamiento-fuerza'],
    slug: "hipopresivos",
    title: "Hipopresivos: lo que se sabe",
    topic: "Hipopresivos",
    image: img40,
    description: "Qué muestran las revisiones sobre suelo pélvico, cintura y dolor lumbar, y qué elegir según tu objetivo.",
    downloadName: 'MyoKine-hipopresivos.jpg',
  },
  {
    id: 'inf-41',
    relatedCategories: ['etapas-vida'],
    slug: "embarazo-y-ejercicio",
    title: "Moverte en el embarazo",
    topic: "Embarazo",
    image: img41,
    description: "Moverse es seguro y trae beneficios: menos diabetes gestacional, menos dolor lumbar y nada de daño para el bebé.",
    downloadName: 'MyoKine-embarazo-y-ejercicio.jpg',
  },
  {
    id: 'inf-42',
    relatedCategories: ['dolor-persistente', 'explicar-dolor'],
    slug: "fibromialgia",
    title: "Fibromialgia: el dolor es real",
    topic: "Fibromialgia",
    image: img42,
    description: "No hay un daño en tus músculos: tu sistema nervioso está más sensible. El ejercicio es lo que más ayuda y se empieza de a poco.",
    downloadName: 'MyoKine-fibromialgia.jpg',
  },
  {
    id: 'inf-43',
    relatedCategories: ['dolor-persistente'],
    slug: "migrana",
    title: "Migraña: moverse también previene",
    topic: "Migraña",
    image: img43,
    description: "El ejercicio regular, de fuerza o aeróbico, puede reducir los días con migraña. Y las señales para consultar pronto.",
    downloadName: 'MyoKine-migrana.jpg',
  },
  {
    id: 'inf-44',
    relatedCategories: ['fisiologia-clinica'],
    slug: "corazon-y-ejercicio",
    title: "¿Necesitas un chequeo antes de entrenar?",
    topic: "Corazón y ejercicio",
    image: img44,
    description: "El ejercicio es seguro para la mayoría. Tres preguntas y las señales para ver a un médico antes de empezar o subir la intensidad.",
    downloadName: 'MyoKine-corazon-y-ejercicio.jpg',
  },
];
