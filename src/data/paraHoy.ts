import type { Article } from "../data";

/** Bloque "Para usar hoy" de cada artículo, escrito a partir de su propio contenido. */
export const PARA_HOY: Record<string, NonNullable<Article["paraHoy"]>> = {
  "explicar-el-dolor-1-el-dolor-protege": {
    decir: "El dolor no mide cuánto daño hay. Muestra cuánto cree tu cuerpo que necesita protegerte.",
    hacer: "Usar un ejemplo cotidiano, como el corte con papel que duele más que un esguince en pleno partido, para explicar que dolor y daño no van siempre juntos.",
    evitar: "Decir que el dolor está \"en la cabeza\". El dolor es real; lo que cambia es lo que lo explica.",
  },
  "explicar-el-dolor-2-el-contexto-cambia-el-dolor": {
    decir: "Tu dolor cambia de un día a otro porque también depende de lo que significa para ti, de dónde estás y de lo que esperas que pase.",
    hacer: "Preguntar en qué situaciones el dolor sube y en cuáles baja, y anotarlas juntos durante una semana.",
    evitar: "Explicar el dolor solo desde el tejido, sin mirar el contexto de la persona.",
  },
  "explicar-el-dolor-3-una-alarma-mas-sensible": {
    decir: "La alarma no está fallando: está haciendo demasiado bien su trabajo. Y esa sensibilidad se puede bajar.",
    hacer: "Explicar la alarma del auto que suena cuando pasa un camión, y buscar con la persona ejemplos de su día a día.",
    evitar: "Interpretar cada aumento de dolor como una nueva lesión.",
  },
  "explicar-el-dolor-4-la-cancion-que-se-repite": {
    decir: "Tu cerebro aprendió esta canción a fuerza de tocarla. Lo que se aprende, se puede volver a aprender.",
    hacer: "Sumar de a poco actividades y movimientos nuevos que le den al cerebro otras canciones que practicar.",
    evitar: "Hacer sentir a la persona que el dolor que dura es permanente.",
  },
  "explicar-el-dolor-5-las-amenazas-escondidas": {
    decir: "Lo que crees que tienes, lo que te dijeron o sentir que no te creen puede pesar tanto como el tejido.",
    hacer: "Preguntar qué le han dicho sobre su dolor, qué cree que le pasa y qué le preocupa, y anotar esas amenazas como parte del plan.",
    evitar: "Dejar fuera el trabajo, el estrés o lo que la persona cree, como si no tuvieran que ver con el dolor.",
  },
  "explicar-el-dolor-6-ni-evitar-ni-aguantar": {
    decir: "Al dolor hay que entenderlo y trabajar con él, sin temerle y sin pelear contra él.",
    hacer: "Preguntar si la persona tiende a evitar todo o a aguantar hasta no poder más, y buscar juntos un punto medio.",
    evitar: "Recomendar reposo total o, al revés, \"aguanta, no pasa nada\".",
  },
  "explicar-el-dolor-7-tu-linea-de-partida": {
    decir: "Haz un poco más que ayer, pero no mucho más.",
    hacer: "Elegir una actividad, encontrar la cantidad que la persona tolera hoy y planificar cuánto subir cada semana, con un plan para los brotes.",
    evitar: "Subir según cómo amanece ese día, con días de mucho seguidos de días en cama.",
  },
  "explicar-el-dolor-8-entrenar-sin-que-suene-la-alarma": {
    decir: "La idea es que tu cerebro se pregunte \"¿y ahora qué?\" en vez de \"¿esto es peligroso?\".",
    hacer: "Cambiar el cómo, el dónde o el para qué de un movimiento: imaginarlo, hacerlo en el agua, frente a un espejo o conversando.",
    evitar: "Repetir siempre el mismo ejercicio que la persona ya asocia con dolor.",
  },
  "guia-holandesa-tendinopatia-aquiles-de-vos-2021": {
    decir: "Lo que muestra la ecografía no dice cómo te va a ir. El tratamiento toma su tiempo y conviene saberlo desde el inicio.",
    hacer: "Diagnosticar con la historia y el examen, educar, ajustar la carga y hacer fuerza de pantorrilla, con un retorno al deporte gradual.",
    evitar: "Pedir una imagen de rutina o prometer resultados en dos semanas.",
  },
  "aquiles-seguir-corriendo-monitoreo-dolor-silbernagel": {
    decir: "Puedes seguir corriendo mientras el dolor se mantenga tolerable y a la mañana siguiente estés como antes.",
    hacer: "Enseñar el monitoreo del dolor como un semáforo, para que la persona decida cuándo mantener y cuándo bajar la carga.",
    evitar: "Suspender toda la carrera y los saltos solo porque aparece algo de dolor.",
  },
  "tendinopatia-rotuliana-carga-progresiva-breda-2021": {
    decir: "El tendón mejora cuando lo cargamos de forma progresiva, paso a paso.",
    hacer: "Partir con ejercicios que el tendón tolera y avanzar por etapas hasta cargas más altas y gestos de salto.",
    evitar: "Quedarse solo con ejercicios excéntricos dolorosos como única herramienta.",
  },
  "tendinopatia-glutea-educacion-ejercicio-leap-mellor-2018": {
    decir: "El dolor al costado de la cadera suele mejorar con educación y ejercicio, y esa mejoría se mantiene en el tiempo.",
    hacer: "Explicar qué posiciones comprimen el tendón y armar un programa de ejercicio progresivo para la cadera.",
    evitar: "Ofrecer la infiltración como primera opción o recomendar solo esperar.",
  },
  "tendinopatia-isquiotibial-proximal-goom-2016": {
    decir: "Estar sentado también carga el tendón. Al principio vamos a cuidar esa compresión y después a fortalecerlo de a poco.",
    hacer: "Bajar la compresión al inicio (asiento más blando, pausas al estar sentado) y avanzar con carga progresiva del isquiotibial.",
    evitar: "Estirar fuerte el isquiotibial como tratamiento principal en la fase de más dolor.",
  },
  "pliometria-potencia-personas-mayores": {
    decir: "Moverse rápido y saltar también se puede entrenar después de los 60, partiendo de una base de fuerza.",
    hacer: "Agregar intención de velocidad en ejercicios conocidos, como pararse rápido de una silla, y avanzar a saltos bajos con buen aterrizaje.",
    evitar: "Dejar a las personas mayores solo con ejercicios lentos y suaves por miedo.",
  },
  "maquina-de-creer-alcock": {
    decir: "Entiendo que sientas que algo está fuera de lugar. ¿Qué fue lo que notaste la primera vez que lo pensaste?",
    hacer: "Dejar que la creencia se explique y después ofrecer experiencias, como moverse y ver que no pasa nada malo, que la contradigan desde el cuerpo.",
    evitar: "Discutir la creencia de frente o tratar a la persona como si no entendiera.",
  },
  "patologizacion-narrativa-adaptacion": {
    decir: "Tu cuerpo se adaptó a lo que vivió, y lo que se adaptó una vez puede volver a adaptarse.",
    hacer: "Preguntar por la historia antes de explicar, y describir lo que encuentras como una respuesta del cuerpo: \"está protegiendo\", \"se sensibilizó\".",
    evitar: "Usar palabras como \"degenerado\" o \"dañado\" sin explicarlas.",
  },
  "ejercicio-diabetes-pediatrica-ispad-2022": {
    decir: "Moverse le hace muy bien, y con un plan se puede hacer ejercicio con tranquilidad.",
    hacer: "Seguir los cinco pasos: metas, tipo de ejercicio, horario e insulina activa, contexto de riesgo, y revisar y ajustar con los datos de la glicemia.",
    evitar: "Dar una misma receta para todos los niños o frenar el ejercicio por miedo a la hipoglicemia sin un plan.",
  },
  "pasos-diarios-cambio-minimo-relevante": {
    decir: "No necesitas llegar a una meta enorme: sumar algunos cientos de pasos al día ya es un cambio que se nota.",
    hacer: "Medir los pasos actuales de la persona y poner una meta de aumento realista, revisándola en las semanas siguientes.",
    evitar: "Poner una meta fija e igual para todos que la persona siente imposible.",
  },
  "fitness-cardiorrespiratorio-signo-vital": {
    decir: "Tu condición física es un dato de salud tan importante como la presión, y se puede mejorar.",
    hacer: "Evaluar la condición cardiorrespiratoria con una prueba simple al inicio y usarla para prescribir y seguir el ejercicio.",
    evitar: "Prescribir ejercicio aeróbico sin haber medido de dónde parte la persona.",
  },
  "once-recomendaciones-buena-atencion-dolor-lin-2020": {
    decir: "Una buena atención te escucha, descarta lo grave, te explica qué pasa y pone el ejercicio al centro.",
    hacer: "Revisar con la persona estas recomendaciones y animarla a preguntar lo que no le quedó claro.",
    evitar: "Pedir imágenes que no van a cambiar lo que se hace.",
  },
  "dolor-hombro-atencion-primaria-haas-2026": {
    decir: "La mayoría de los dolores de hombro no son graves y mejoran, aunque a veces toma tiempo y tiene altibajos.",
    hacer: "Descartar lo grave, explicar, ajustar la actividad y acompañar con un plan claro de ejercicio.",
    evitar: "Partir con una imagen o usar etiquetas que asustan.",
  },
  "relaciones-sociales-longevidad-holt-lunstad": {
    decir: "Estar acompañado y sentirte parte de algo también cuida tu salud.",
    hacer: "Preguntar por la red de apoyo de la persona y proponer actividades que la conecten con otros, como entrenar acompañada.",
    evitar: "Pensar la salud solo desde el cuerpo, sin mirar con quién vive y se mueve la persona.",
  },
  "modelo-transteorico-cambio-adherencia": {
    decir: "¿Qué tan listo te sientes hoy para hacer este cambio? Partamos desde ahí.",
    hacer: "Identificar en qué momento del cambio está la persona y ajustar lo que se propone a esa etapa.",
    evitar: "Entregar el mismo plan a todos y leer una recaída como un fracaso.",
  },
  "creatina-inmovilizacion-rehabilitacion-pratt-2026": {
    decir: "La creatina podría ayudar cuando vuelves a entrenar, pero no reemplaza al ejercicio.",
    hacer: "Volver a cargar el músculo apenas se pueda, de forma segura y progresiva, y conversar la creatina con el equipo de salud si hay enfermedad renal o medicamentos.",
    evitar: "Presentar la creatina como la solución para no perder músculo durante la inmovilización.",
  },
  "decision-cirugia-hombro-manguito-rotador-malliaras-2021": {
    decir: "Que la imagen muestre una rotura no significa que tengas que operarte. Muchos hombros mejoran con ejercicio bien guiado.",
    hacer: "Preguntar qué entiende la persona de su resonancia y qué espera de la cirugía, y explicar con calma qué opciones tiene.",
    evitar: "Decir \"tienes el tendón roto\" sin explicar qué significa.",
  },
  "musculos-espalda-dolor-lumbar-cronico-matheve-2023": {
    decir: "Vamos a entrenar tu espalda apuntando a lo que necesitas para volver a lo que te importa.",
    hacer: "Evaluar antes de asumir cambios musculares y, si entrenas la musculatura, hacerlo con carga real y progresión.",
    evitar: "Quedarse solo en ejercicios de activación de baja carga para todos.",
  },
  "beneficios-salud-ejercicio-mecanismos-moleculares-celulares-ying-2026": {
    decir: "Cuando te mueves, el ejercicio le manda señales a todo tu cuerpo, desde el músculo hasta el cerebro.",
    hacer: "Usar estos efectos para explicar por qué el ejercicio es parte del tratamiento en distintas condiciones de salud.",
    evitar: "Reducir el ejercicio a una forma de bajar de peso.",
  },
  "restauracion-dorsiflexion-tobillo-deportistas-sistema-toma-decisiones-clinicas-tourillon-2025": {
    decir: "Vamos a buscar qué es lo que limita el movimiento de tu tobillo para tratar justo eso.",
    hacer: "En el lunge test, preguntar y palpar dónde se siente el bloqueo, y elegir la intervención según el tejido que limita.",
    evitar: "Aplicar el mismo estiramiento a todos los tobillos rígidos.",
  },
  "neurociencia-dolor-practica-parte-8-dolor-nociceptivo-neuropatico-nociplastico-hoegh-2025": {
    decir: "Tu dolor puede tener más de un componente, y el tratamiento se arma pensando en ti, no en una etiqueta.",
    hacer: "Usar los descriptores como una guía clínica y mirar siempre a la persona completa.",
    evitar: "Usar \"nociplástico\" como un cajón donde cae todo lo que no se entiende.",
  },
  "neurociencia-dolor-practica-parte-7-evaluacion-modulacion-descendente-cpm-placebo-hoegh-2024": {
    decir: "Tu cuerpo tiene sus propios frenos para el dolor, y el ejercicio es una forma de activarlos.",
    hacer: "Conocer cómo se evalúa la modulación descendente para entender por qué cada persona responde distinto al ejercicio.",
    evitar: "Esperar que todos respondan igual al mismo tratamiento.",
  },
  "neurociencia-dolor-practica-parte-6-modulacion-descendente-ejercicio-eih-hoegh-2024": {
    decir: "Moverte ayuda a que tu cuerpo use sus propios frenos del dolor.",
    hacer: "Incluir ejercicio regular y explicar que el sedentarismo debilita esos frenos.",
    evitar: "Indicar reposo prolongado como tratamiento del dolor.",
  },
  "neurociencia-dolor-practica-parte-5-sensibilizacion-central-wind-up-ltp-hoegh-2023": {
    decir: "Cuando el dolor dura, el sistema nervioso puede quedar más sensible, y eso también puede cambiar.",
    hacer: "Distinguir entre fenómenos que duran segundos y cambios que se prolongan, para explicar mejor por qué el dolor persiste.",
    evitar: "Sacar conclusiones clínicas directas de estudios de laboratorio sin mirar cómo se midió.",
  },
  "neurociencia-dolor-practica-parte-4-sensibilizacion-central-plasticidad-glia-hoegh-2023": {
    decir: "Que te duela al roce suave no significa que haya más daño: el sistema nervioso está más sensible.",
    hacer: "Explicar la sensibilización con palabras simples y usarla para darle sentido a lo que la persona siente.",
    evitar: "Interpretar la sensibilidad al tacto como una señal de lesión.",
  },
  "neurociencia-dolor-practica-parte-3-sensibilizacion-periferica-reflejo-axonico-hoegh-2022": {
    decir: "Después de una lesión, la zona puede quedar más sensible por un tiempo. Es parte de cómo el cuerpo se protege.",
    hacer: "Explicar que la sensibilidad aumentada en la zona lesionada es esperable y que va bajando a medida que la zona se recupera.",
    evitar: "Alarmarse o alarmar a la persona porque cosas suaves molestan en la zona lesionada.",
  },
  "neurociencia-dolor-practica-parte-2-canales-ionicos-receptores-mecanismos-hoegh-2022": {
    decir: "La educación, el ejercicio y la terapia manual actúan sobre los mismos sistemas que regulan el dolor.",
    hacer: "Combinar herramientas, como educación y ejercicio, en vez de buscar una sola técnica milagrosa.",
    evitar: "Presentar una sola técnica como la única que funciona.",
  },
  "neurociencia-dolor-practica-parte-1-transduccion-transmision-percepcion-hoegh-2022": {
    decir: "Te creo. Lo que sientes es real, aunque no encontremos daño en una imagen.",
    hacer: "Separar la nocicepción del dolor al explicar, y validar siempre la experiencia de la persona.",
    evitar: "Descalificar el dolor que describe la persona porque no se ve una lesión.",
  },
  "ejercicio-paterno-herencia-epigenetica-micrornas-esperma-2025": {
    decir: "Entrenar también podría influir en la salud de tus hijos, aunque esto se ha visto sobre todo en animales.",
    hacer: "Usarlo como dato motivador para el ejercicio aeróbico, aclarando que gran parte de la evidencia viene de estudios en ratones.",
    evitar: "Presentarlo como algo comprobado en personas.",
  },
  "actividad-muscular-complejo-lumbo-pelvis-cadera-trx-rip-trainer-2019": {
    decir: "Cambiando el lado y la dirección del elástico, cambiamos qué músculos trabajan más.",
    hacer: "Elegir el lado de anclaje y la dirección de la resistencia según qué músculos del tronco y la cadera quieres cargar.",
    evitar: "Pensar que todos los ejercicios de core con elástico dan lo mismo.",
  },
  "efecto-dr-house-impolite-expertos-persuasion-2026": {
    decir: "Moverte es seguro y lo vamos a hacer de a poco.",
    hacer: "Ser claro y directo sobre la seguridad del movimiento, cuidando siempre la empatía y la relación con la persona.",
    evitar: "Ser tan cauteloso al hablar que la persona entienda que su cuerpo es frágil.",
  },
  "guia-mecanobiologia-biologia-fisica-2015": {
    decir: "Tus tejidos sienten la carga y se adaptan a ella. Por eso el ejercicio es parte del tratamiento.",
    hacer: "Usar la carga progresiva como base para tendones, músculo y hueso, y evitar la inmovilización innecesaria.",
    evitar: "Traducir directo estudios de células a una dosis exacta de ejercicio.",
  },
  "futuro-gestion-obesidad-desafios-oportunidades-2026": {
    decir: "Tu salud no se resume en un número de la balanza.",
    hacer: "Mirar más allá del IMC: función, condición física y metas de salud que tengan sentido para la persona.",
    evitar: "Reducir la conversación a bajar de peso.",
  },
  "aspetar-rectus-femoris-injury-pathway-2026": {
    decir: "Vamos a avanzar por etapas hasta que puedas volver a patear y correr con seguridad.",
    hacer: "Cargar el recto femoral en posiciones largas y en sus dos funciones, y planificar la progresión del pateo tanto como la de la carrera.",
    evitar: "Rehabilitarlo como un cuádriceps más y olvidar el gesto que lo lesionó.",
  },
  "aspetar-hamstring-injury-pathway-2026": {
    decir: "Vas a volver cuando cumplas los objetivos de cada etapa, no por una fecha en el calendario.",
    hacer: "Evaluar bien al inicio, avanzar por criterios, cargar el músculo en posición alargada y correr desde temprano.",
    evitar: "Dar el alta cuando el deportista está listo para entrenar, pero todavía no para competir.",
  },
  "cambios-control-motor-dolor-lumbar-2019": {
    decir: "No todas las personas con dolor lumbar necesitan lo mismo. Vamos a ver cómo te mueves tú.",
    hacer: "Observar tareas que le importan a la persona (agacharse, levantar, girar) y conversar sobre lo que teme.",
    evitar: "Etiquetar a alguien como \"rígido\" o \"laxo\" en la primera sesión.",
  },
  "cambios-estructurales-funcionales-musculos-espalda-2019": {
    decir: "Si llevas meses con dolor, tu espalda va a necesitar fortalecerse de a poco, y lo vamos a hacer con carga real.",
    hacer: "Considerar el tiempo de evolución y, en dolor persistente, avanzar hacia fuerza y resistencia de los extensores con progresión.",
    evitar: "Quedarse en ejercicios suaves de activación o pedir una resonancia para decidir el ejercicio.",
  },
  "revision-dolor-lumbar-jama-2026": {
    decir: "La mayoría de los dolores lumbares no tienen una causa grave, y lo que muestran las imágenes es frecuente en personas sin dolor.",
    hacer: "Tranquilizar, explicar y ajustar expectativas, con un ejercicio suficiente y sostenido que la persona pueda hacer.",
    evitar: "Explicar el dolor solo desde la columna, sin mirar sueño, ánimo, miedo y trabajo.",
  },
  "conceptos-actuales-ejercicio-pliometrico-2015": {
    decir: "Antes de saltar vamos a preparar el cuerpo, para que los saltos sumen y no molesten.",
    hacer: "Revisar criterios de entrada (sin dolor ni inflamación, rango completo, equilibrio en un pie y fuerza base) antes de partir.",
    evitar: "Empezar con saltos en tejidos que todavía no están preparados.",
  },
  "analgesia-ejercicio-meta-metaanalisis-2026": {
    decir: "No necesitas un programa perfecto: el ejercicio que disfrutes y puedas mantener ya te puede ayudar con el dolor.",
    hacer: "Partir con una dosis que la persona sienta posible y planificar cómo mantener el hábito cuando termine el programa.",
    evitar: "Buscar el ejercicio \"perfecto\" en vez del que la persona va a hacer.",
  },
  "fisiologia-ejercicio-analgesia-inducida": {
    decir: "Al principio puede doler algo más después de entrenar. Eso no significa daño, y con el tiempo el ejercicio ayuda a bajar el dolor.",
    hacer: "Empezar con poco, subir de forma gradual, buscar regularidad y elegir actividades que la persona disfrute.",
    evitar: "Partir con sesiones muy intensas en alguien con dolor persistente.",
  },
  "nuevo-modelo-clinico-triangulacion-radar-evaluacion-dolor-walton-2018": {
    decir: "Dos personas con el mismo diagnóstico pueden necesitar planes muy distintos.",
    hacer: "Mirar los distintos dominios del dolor (tejido, sensibilidad, miedo, ánimo, contexto) y confirmar cada idea con más de una fuente antes de decidir.",
    evitar: "Decidir el plan a partir de un solo test o de una etiqueta diagnóstica.",
  },
  "fuerza-no-es-todo-rehabilitacion-musculoesqueletica-bjsm-2025": {
    decir: "El ejercicio es una de las mejores herramientas para tu dolor, y ganar fuerza además te va a servir para muchas cosas.",
    hacer: "Elegir ejercicios con más libertad según preferencia y adherencia, y medir también miedo, confianza y función.",
    evitar: "Explicar el dolor como un problema de debilidad o fragilidad.",
  },
  "educacion-neurociencia-dolor-pne-metanalisis-louw": {
    decir: "¿Cómo le explicarías esto a alguien de tu familia?",
    hacer: "Mezclar la educación con el movimiento en la misma sesión, usar metáforas y adaptarla a lo que la persona necesita.",
    evitar: "Dar una charla aislada y asumir que con eso basta.",
  },
  "guia-dolor-lumbar-inespecifico-jama-2026": {
    decir: "La mayoría de los dolores lumbares mejoran, y lo que más ayuda está en tus manos: moverte y retomar de a poco.",
    hacer: "Explicar bien, acompañar y preguntarse antes de cada examen o remedio si va a cambiar lo que se hace.",
    evitar: "Pedir una resonancia de rutina o indicar reposo.",
  },
  "ejercicio-no-compensa-sedentarismo-resistencia-ejercicio": {
    decir: "Entrenar es muy valioso, y moverte durante el día también suma. Las dos cosas cuentan.",
    hacer: "Proponer pausas realistas para cortar el tiempo sentado: caminar unos minutos, subir escaleras, hablar por teléfono de pie.",
    evitar: "Pensar que una hora de entrenamiento compensa un día entero sentado.",
  },
  "neuroendocrinologia-estres-continuo-enfermedad-cronica": {
    decir: "Lo que estás viviendo también influye en cómo responde tu cuerpo. No es un tema aparte de tu dolor.",
    hacer: "Preguntar por el sueño y el contexto, ajustar la carga total del entrenamiento en períodos difíciles y sumar herramientas de regulación.",
    evitar: "Subir la intensidad del entrenamiento en semanas de mucho estrés como si nada pasara.",
  },
  "sinergia-span-sueno-actividad-nutricion-longevidad": {
    decir: "No necesitas cambiarlo todo: pequeños ajustes en sueño, movimiento y alimentación, sumados, hacen diferencia.",
    hacer: "Proponer cambios chicos y posibles, como acostarse un poco antes, caminar más rápido unos minutos o sumar una porción de verduras.",
    evitar: "Pedir cambios drásticos a alguien con dolor, cansancio o poco tiempo.",
  },
  "homeostasis-tisular-dolor-patelofemoral-dye": {
    decir: "Tu rodilla no es frágil: hoy tolera menos carga de lo habitual y la vamos a recuperar de a poco.",
    hacer: "Bajar temporalmente las actividades que superan lo que la rodilla tolera y volver a subir la carga de forma progresiva.",
    evitar: "Explicar el dolor como un cartílago gastado o dañado.",
  },
  "riesgo-de-confundir-correlacion-causalidad-deporte": {
    decir: "Que algo se asocie con más lesiones no significa que cambiarlo te vaya a proteger.",
    hacer: "Preguntarse si una asociación sirve para predecir o si de verdad explica la lesión antes de intervenir sobre ella.",
    evitar: "Tratar todo \"factor de riesgo modificable\" como si fuera una causa comprobada.",
  },
  "definicion-lesion-deportiva-percepciones": {
    decir: "¿Esto te está impidiendo entrenar o rendir como quieres?",
    hacer: "Preguntar por el rendimiento además del dolor, construir confianza y acordar con el equipo qué entienden por lesión y molestia.",
    evitar: "Que contar una molestia signifique quedar fuera automáticamente.",
  },
  "precision-test-fuerza-manguito-rotador": {
    decir: "Cuando hay dolor, el cuerpo frena la fuerza. Por eso el test puede marcar menos sin que haya una lesión del músculo.",
    hacer: "Medir la fuerza para comparar en el tiempo con el mismo método, orientar la carga y detectar debilidad marcada tras un trauma.",
    evitar: "Usar un test de fuerza para diagnosticar qué músculo está lesionado.",
  },
  "mito-inestabilidad-lumbar-paradigma-sistemas": {
    decir: "Tu columna es fuerte. Protegerla de más, apretando todo al moverte, puede mantener el dolor.",
    hacer: "Mirar cómo se mueve la persona, conversar sobre lo que teme y ayudarla a moverse con más soltura y confianza.",
    evitar: "Decir que la columna está \"inestable\" o es \"frágil\".",
  },
  "biomecanica-injerto-lca-ejercicio-seguro": {
    decir: "Cada ejercicio carga el injerto distinto, y por eso los vamos sumando en un orden pensado.",
    hacer: "Considerar el tipo de ejercicio, el rango de flexión y el tiempo desde la cirugía al elegir y progresar los ejercicios.",
    evitar: "Elegir ejercicios sin pensar cuánto cargan el injerto en cada etapa.",
  },
  "mitos-tendon-aquiles-fuerza-dolor": {
    decir: "El ejercicio de carga es lo que mejor funciona para el tendón: ayuda a que tolere más y duela menos, y lo vamos ajustando.",
    hacer: "Mantener la carga progresiva, medir la fuerza para decidir el retorno y mirar también el miedo, el sueño y la carga de entrenamiento.",
    evitar: "Prometer que el dolor se va a ir solo cuando la persona esté más fuerte.",
  },
  "pliometria-rehabilitacion-deportiva-davies": {
    decir: "Antes de volver a tu deporte vamos a entrenar los gestos rápidos, partiendo por la base.",
    hacer: "Asegurar fuerza y control en un pie, cuidar el aterrizaje y progresar según cómo responde la persona al día siguiente.",
    evitar: "Dar el alta solo con fuerza de gimnasio, sin trabajo de potencia.",
  },
  "sesgo-confirmacion-camilla-clinica": {
    decir: "Que mejores después de una sesión no siempre se explica por la técnica: también influyen el tiempo y otras cosas.",
    hacer: "Medir la evolución con datos y preguntarse qué más pudo explicar la mejoría antes de atribuírsela a una técnica.",
    evitar: "Confiar solo en la impresión de que \"a mí me funciona\".",
  },
  "mitos-cartilago-rodilla-neumaticos": {
    decir: "Tu cartílago es tejido vivo y se nutre con la carga, por eso moverte lo cuida.",
    hacer: "Explicar que moverse y cargar la rodilla de forma progresiva es parte del tratamiento.",
    evitar: "Decir que la rodilla está \"desgastada\" o que \"ya no hay cartílago\".",
  },
  "fuerza-neuromuscular-cortex": {
    decir: "Las primeras semanas tu cuerpo aprende a usar mejor los músculos que ya tienes. Por eso vas a sentir que puedes más antes de ver cambios.",
    hacer: "Usar ejercicios suficientemente desafiantes, hechos con intención, y progresar en el tiempo.",
    evitar: "Medir el avance solo por el tamaño del músculo.",
  },
  "diskinesia-escapular-hombro": {
    decir: "Tu escápula se mueve un poco distinto, y eso es frecuente. Vamos a trabajar para que el hombro tolere más.",
    hacer: "Probar si modificar la escápula cambia el dolor y entrenar el hombro completo, sin perseguir la simetría.",
    evitar: "Decir que la escápula \"está mal\" o \"desalineada\".",
  },
  "paradoja-imagenologia-lumbar": {
    decir: "Lo que muestra tu resonancia es muy frecuente en personas sin dolor, y no alcanza por sí solo para explicar lo que sientes.",
    hacer: "Explicar el informe con palabras simples y basar el plan en la evaluación y en cómo responde la persona al movimiento.",
    evitar: "Atribuir el dolor a la protrusión o al \"desgaste\" del informe.",
  },
};
