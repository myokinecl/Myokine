import type { Article } from '../data';

/**
 * Bloque de artículos agregado en noviembre de 2026:
 * tendones (Aquiles, rotuliano, glúteo, isquiotibial proximal), pliometría en personas mayores,
 * creencias y comunicación, fisiología clínica del ejercicio y contenido para pacientes.
 */
export const ARTICULOS_NUEVOS: Article[] = [
  {
    id: '50',
    slug: 'guia-holandesa-tendinopatia-aquiles-de-vos-2021',
    title: 'Tendinopatía de Aquiles: lo que recomienda la guía holandesa',
    subtitle: 'De Vos y colaboradores (BJSM, 2021) ordenaron la evidencia en seis módulos, con pacientes participando en cada etapa. Diagnóstico, imagen, tratamiento, pronóstico y cómo evitar que vuelva.',
    categoryType: 'segmento',
    categoryValue: 'tobillo-pie',
    categoryLabel: 'Tobillo y pie',
    audience: 'ambos',
    date: '26 de Noviembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 7,
    summary: 'Diagnóstico con cuatro criterios clínicos, ecografía solo en casos puntuales, 12 semanas de educación, ajuste de carga y fuerza de pantorrilla, y paciencia con el retorno. Eso es lo central de la guía.',
    pullQuote: 'Los hallazgos de la imagen no tienen valor pronóstico, y conviene decírselo así al paciente.',
    content: `La tendinopatía de Aquiles es frecuente: en atención primaria se ven entre 2 y 3 casos nuevos por cada 1.000 adultos al año, y en corredores la probabilidad de tenerla alguna vez en la vida llega a cerca de la mitad. Aun así, cada profesional suele manejarla a su manera, y eso confunde a los pacientes.

Por eso un grupo de sociedades holandesas, liderado por Robert-Jan de Vos, publicó en 2021 una guía clínica en el *British Journal of Sports Medicine*. Lo interesante es cómo se hizo: además de médicos, kinesiólogos y otros profesionales, **participaron pacientes en todas las fases**. Antes de escribir una sola recomendación, hicieron grupos focales con pacientes y una encuesta nacional para saber qué les costaba más. Lo que apareció fue justamente la confusión: distintos profesionales les decían cosas distintas.

Para cada pregunta revisaron la literatura, evaluaron la certeza con el sistema GRADE y después sumaron otras consideraciones: valores de los pacientes, costos, disponibilidad y si la recomendación era aplicable en la práctica. La guía tiene seis módulos: factores de riesgo y prevención, diagnóstico, imagen, tratamiento, pronóstico y prevención de recaídas.

Un detalle del inicio que me gusta: la guía recuerda que el problema aparece tanto en deportistas como en personas poco activas. En los primeros, muchas veces porque la carga externa sube demasiado. En los segundos, porque su capacidad de base es tan baja que una carga cotidiana ya les resulta excesiva.

### Cómo se diagnostica

El diagnóstico es clínico. La guía pide que estén presentes **los cuatro criterios** a la vez:

[[figura:aquiles-diagnostico]]

También separa dos cuadros que se manejan algo distinto: la tendinopatía de la **porción media** (unos 2 a 7 cm sobre el talón) y la **insercional** (donde el tendón llega al calcáneo).

Si el cuadro cumple los cuatro criterios, **no hace falta ningún examen adicional**. La imagen se considera solo si los síntomas no calzan con los cuatro criterios, si la evolución es inesperada o cambia durante el seguimiento, o si se está pensando en cirugía.

La guía también pide mirar más allá del tendón en algunos casos:

- **Reumatología**, si la tendinopatía es insercional y hay sospecha de espondiloartritis (por ejemplo, dolor lumbar persistente que empezó antes de los 45 años o psoriasis).
- **Medicina general**, si es de porción media y hay sospecha de hipercolesterolemia familiar: colesterol muy alto sin tratar, familiares directos con enfermedad cardiovascular antes de los 60 años o un arco lipoideo en la córnea antes de los 45.
- **Medicina del deporte o traumatología**, si la duda diagnóstica persiste o la evolución no es la esperada.

Y recuerda que en el dolor posterior del tobillo hay otros diagnósticos posibles que conviene descartar.

### ¿Hace falta una imagen?

Casi nunca para diagnosticar. Si hay dudas, la ecografía es la primera opción; la resonancia queda para casos específicos y, en la insercional, una radiografía lateral del talón puede aportar.

Hay dos recomendaciones que me parecen las más útiles para la consulta:

- **No pedir imágenes para predecir cómo va a evolucionar ni para controlar el tratamiento.**
- **Explicarle a la persona que lo que muestra la imagen no predice su evolución.**

Para seguir el progreso, la guía recomienda el cuestionario **VISA-A** (de 0 a 100), que mide dolor, función y actividad.

### El tratamiento base

Esperar sin hacer nada da poca o ninguna mejoría en el corto plazo. Lo que se recomienda es un tratamiento activo de **al menos 12 semanas**, conversado con la persona:

[[figura:aquiles-tratamiento]]

La educación incluye explicar qué es el cuadro, qué pronóstico tiene, cómo funciona el dolor y qué factores psicológicos pueden estar influyendo. El consejo de carga es bastante concreto: pausar o reemplazar por un tiempo lo que provoca síntomas, volver de forma gradual y usar una escala de dolor para decidir cuánto hacer.

La guía insiste en que el ejercicio tiene que calzar con la persona. Pide considerar su motivación, el tiempo que tiene, cómo vigila su dolor y a qué lugares o materiales tiene acceso. No hay un protocolo único: la mejor versión es la que la persona puede sostener 12 semanas. Lo mismo para quienes tienen un trabajo que carga el tendón: se identifican los factores del trabajo que provocan síntomas y se ajustan por un tiempo.

Otra recomendación que vale la pena: revisar características como el nivel de actividad o las enfermedades asociadas para personalizar el tratamiento, **pero no usarlas para dar un pronóstico**, porque no se han identificado factores que lo predigan bien.

El ejercicio de pantorrilla (gastrocnemio y sóleo) va progresando según el dolor durante y después de cada sesión y según la fatiga muscular. La guía propone un flujograma que parte con ejercicio isotónico, vuelve a isométricos si el dolor sube mucho, agrega peso cuando el tendón lo tolera y termina con ejercicios pliométricos y la vuelta al deporte. En la insercional, al comienzo conviene hacer los ejercicios en suelo plano, sin dejar caer el talón por debajo del escalón.

### Si a los tres meses no hay mejoría

Recién ahí se conversan opciones adicionales, siempre explicando la incertidumbre sobre su efecto: terapia extracorpórea por ondas (ESWT), otras modalidades pasivas, inyecciones o acupuntura. La guía pide **cautela con los antiinflamatorios y con las infiltraciones de corticoides**. La cirugía se considera solo después de **seis meses de tratamiento activo** sin recuperación.

### Qué esperar

[[figura:aquiles-pronostico]]

La mayoría de las personas mejora, aunque puede tomar meses o incluso años. Cerca del 85% de los deportistas vuelve a su deporte, aunque la guía aclara que no se sabe si vuelven a su nivel previo ni si lo hacen sin síntomas. Entre un 23% y un 37% mantiene alguna molestia hasta 10 años después. La guía pide contarle esto a la persona con honestidad, incluido que **hoy no podemos predecir cómo le va a ir a cada uno**. Lo que sí se asocia a más recaídas es **volver al deporte en pocos días**: como regla, volver a la carga completa sin síntomas toma algunos meses de tratamiento activo. Después de recuperarse, vale la pena mantener el ejercicio de pantorrilla.

### Prevención

El factor de riesgo con mejor evidencia es haber tenido antes una tendinopatía en las piernas. Para esas personas la guía sugiere subir el entrenamiento de forma gradual, fortalecer la pantorrilla antes de la temporada, abrigarse en invierno y, si hay alternativa, evitar las fluoroquinolonas (un tipo de antibiótico).

Si te preguntas si el tendón se puede cortar, lo respondo en [este artículo](#/articulo/aquiles-se-me-puede-cortar-el-tendon).

### Lo que me llevo a la consulta

De toda la guía, me quedo con tres cosas. La primera, que el diagnóstico se hace con las manos y la conversación, y que una ecografía con cambios no dice cómo le va a ir a esa persona. La segunda, que 12 semanas es el piso del tratamiento activo, no el techo, y que conviene decirlo desde el primer día para que nadie espere resultados en dos semanas. La tercera, que el momento de mayor riesgo es el retorno: volver en días se asocia a más recaídas, y mantener la fuerza de pantorrilla después de recuperarse es una forma simple de cuidarse.
### Límites

Es una guía nacional, construida con revisiones sistemáticas y consenso. Varias recomendaciones se basan en evidencia de certeza baja o en la opinión del grupo, como suele pasar en tendón.`,
    references: [
      {
        author: 'de Vos RJ, van der Vlist AC, Zwerver J, et al.',
        year: '2021',
        journal: 'British Journal of Sports Medicine, 55(20):1125-1134',
        doi: '10.1136/bjsports-2020-103867',
        title: 'Dutch multidisciplinary guideline on Achilles tendinopathy'
      },
      {
        author: 'Silbernagel KG, Thomeé R, Eriksson BI, Karlsson J.',
        year: '2007',
        journal: 'The American Journal of Sports Medicine, 35(6):897-906',
        doi: '10.1177/0363546506298279',
        title: 'Continued sports activity, using a pain-monitoring model, during rehabilitation in patients with Achilles tendinopathy: a randomized controlled study'
      }
    ]
  },
  {
    id: '51',
    slug: 'aquiles-seguir-corriendo-monitoreo-dolor-silbernagel',
    title: '¿Puedo seguir corriendo con dolor en el Aquiles?',
    subtitle: 'Un ensayo de Silbernagel (AJSM, 2007) comparó seguir entrenando con un modelo de monitoreo del dolor contra hacer reposo activo. A los 12 meses no hubo diferencias.',
    categoryType: 'segmento',
    categoryValue: 'tobillo-pie',
    categoryLabel: 'Tobillo y pie',
    audience: 'ambos',
    date: '26 de Noviembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 5,
    summary: 'Seguir corriendo y saltando mientras haces tu rehabilitación, guiándote por el dolor, no empeoró la recuperación en comparación con dejar de hacerlo por seis semanas.',
    pullQuote: 'No se pudo demostrar ningún efecto negativo de continuar con la carrera y los saltos usando un modelo de monitoreo del dolor.',
    content: `Es una de las preguntas que más me hacen corredores y deportistas: si me duele el Aquiles, ¿tengo que parar? Muchas veces la indicación inicial es reposo. El problema es que parar del todo tiene costos: se pierde condición, se pierde rutina y, para muchas personas, se pierde algo de identidad.

Karin Grävare Silbernagel y su equipo en Suecia lo pusieron a prueba en un ensayo clínico publicado en 2007 en el *American Journal of Sports Medicine*.

### Qué hicieron

Incluyeron a 38 personas con tendinopatía de Aquiles y las dividieron en dos grupos. Ambos hicieron **el mismo programa de ejercicio** para la pantorrilla y el tendón, que iba aumentando la carga de forma gradual.

- **Grupo que siguió entrenando:** podía continuar corriendo y saltando, guiándose por un modelo de monitoreo del dolor.
- **Grupo de reposo activo:** tuvo que dejar de correr y saltar durante las primeras seis semanas.

El programa de ejercicio común duraba 12 semanas y seguía después como mantención. Avanzaba por fases: primero elevaciones de talón con ambas piernas y ejercicios suaves de pantorrilla, después elevaciones con una pierna, luego excéntricos y elevaciones con carga, y al final ejercicios más rápidos y saltos. Se evaluó a las 6 semanas, a los 3, 6 y 12 meses, con el cuestionario VISA-A, el dolor durante la actividad y pruebas de función como saltos y elevaciones de talón repetidas.

### El modelo de monitoreo del dolor

La idea es usar el dolor como una guía en vez de como una alarma:

[[figura:modelo-monitoreo-dolor]]

Durante la actividad se acepta dolor hasta 5 de 10. Lo que se mira con atención es la respuesta: que a la mañana siguiente estés como antes y que, semana a semana, el dolor y la rigidez no vayan subiendo. Si eso pasa, se baja un poco la carga, sin necesidad de suspender todo.

### Qué encontraron

Los dos grupos mejoraron de forma clara y **no hubo diferencias entre ellos**. En el cuestionario VISA-A, que va de 0 a 100, ambos partieron cerca de 57 puntos. A los 12 meses, el grupo que siguió entrenando llegó a 85 y el de reposo activo a 91, una diferencia que no fue significativa.

Los autores concluyen que seguir con la carrera y los saltos, guiados por el dolor, no mostró efectos negativos y puede ser una opción válida.

Ojo con cómo se lee esto: no dice que seguir entrenando sea mejor, dice que **no fue peor**. Y como el estudio es pequeño, una diferencia chica entre grupos podría no haberse detectado. Aun así, para alguien cuya vida gira en torno a correr, saber que no tiene que elegir entre su deporte y su recuperación ya es bastante.

### Por qué me parece importante

Este estudio cambia la conversación. En vez de "para hasta que deje de doler", podemos decir algo más cercano a "sigamos, pero escuchando cómo responde tu tendón". Para muchas personas eso hace una gran diferencia en la adherencia y en cómo viven el proceso.

La guía holandesa de 2021 recoge esta idea cuando recomienda usar una escala de dolor para ajustar la actividad.

### Cómo lo explico en consulta

Me sirve presentarlo como un semáforo. Mientras el dolor durante la actividad esté en 5 de 10 o menos, y a la mañana siguiente vuelvas a estar como antes, puedes seguir. Si amaneces bastante peor o la rigidez matinal viene subiendo semana a semana, no se suspende todo: se baja un poco la carga y se vuelve a mirar.

Lo valioso es que le da a la persona un criterio propio para decidir, sin depender de mí cada vez que siente algo. Y cambia la relación con el dolor: deja de ser una señal de que hay que parar y pasa a ser una información para ajustar.
### Límites

Es un ensayo pequeño, con 38 personas, en adultos con tendinopatía de la porción media. No sabemos si los resultados se repiten igual en tendinopatía insercional o en deportistas de alto rendimiento con mucha carga.`,
    references: [
      {
        author: 'Silbernagel KG, Thomeé R, Eriksson BI, Karlsson J.',
        year: '2007',
        journal: 'The American Journal of Sports Medicine, 35(6):897-906',
        doi: '10.1177/0363546506298279',
        title: 'Continued sports activity, using a pain-monitoring model, during rehabilitation in patients with Achilles tendinopathy: a randomized controlled study'
      },
      {
        author: 'de Vos RJ, van der Vlist AC, Zwerver J, et al.',
        year: '2021',
        journal: 'British Journal of Sports Medicine',
        doi: '10.1136/bjsports-2020-103867',
        title: 'Dutch multidisciplinary guideline on Achilles tendinopathy'
      }
    ]
  },
  {
    id: '52',
    slug: 'tendinopatia-rotuliana-carga-progresiva-breda-2021',
    title: 'Tendinopatía rotuliana: carga progresiva mejor que solo excéntricos',
    subtitle: 'Breda y colaboradores (BJSM, 2021) compararon un programa de carga del tendón en cuatro etapas con el clásico ejercicio excéntrico en plano inclinado. A las 24 semanas, la carga progresiva funcionó mejor.',
    categoryType: 'segmento',
    categoryValue: 'rodilla',
    categoryLabel: 'Rodilla',
    audience: 'ambos',
    date: '26 de Noviembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 5,
    summary: 'En 76 personas con dolor rotuliano de larga data, el programa de carga progresiva mejoró 28 puntos en el VISA-P contra 18 del programa excéntrico.',
    pullQuote: 'La carga progresiva del tendón se recomienda como tratamiento conservador inicial de la tendinopatía rotuliana.',
    content: `La tendinopatía rotuliana, conocida como "rodilla del saltador", es común en deportes con saltos como el vóleibol y el básquetbol. Durante años, el tratamiento más usado fue el ejercicio **excéntrico en plano inclinado**: bajar en sentadilla sobre una tabla inclinada, aunque duela.

Stephan Breda y su grupo en Rotterdam se preguntaron si un programa que va cargando el tendón de forma progresiva funciona mejor. Lo publicaron en 2021 en el *British Journal of Sports Medicine*.

### Quiénes participaron

Fueron 76 deportistas recreativos, competitivos y profesionales, de 18 a 35 años (promedio 24), que entrenaban al menos tres veces por semana. Llevaban **una mediana de dos años con síntomas**, el 42% tenía dolor en ambas rodillas y el 82% ya había probado otros tratamientos sin recuperarse del todo, sobre todo kinesiología. Es decir, no eran casos fáciles.

El diagnóstico se confirmó con examen clínico (dolor al palpar el polo inferior de la rótula y en la sentadilla a una pierna) y con ecografía. Al inicio, el puntaje VISA-P promedio era de 55 sobre 100.

### Las dos intervenciones

Ambos programas duraron 24 semanas, se hacían sin supervisión con folletos y videos, e incluían además ejercicios para la cadera, la pantorrilla y el tronco. Todos recibieron la misma educación: qué es la tendinopatía, cómo se relacionan la carga y el dolor usando el modelo de monitoreo del dolor, y la indicación de bajar o evitar por al menos 4 semanas lo que provocaba mucho dolor.

**Ejercicio excéntrico:** dos veces al día durante 12 semanas, en una tabla inclinada a 25°. Se bajaba con la pierna afectada y se subía con la otra. La indicación era hacerlo **con dolor**, al menos 5 de 10, y agregar peso en una mochila si dolía poco.

**Carga progresiva del tendón**, en cuatro etapas, siempre con dolor de **3 de 10 o menos**:

[[figura:rotuliana-etapas]]

- **Etapa 1, isométricos:** prensa o extensión de rodilla a una pierna, 5 repeticiones de 45 segundos a 60° de flexión, con alrededor del 70% de la fuerza máxima, todos los días.
- **Etapa 2, isotónicos:** día por medio, partiendo con 4 series de 15 repeticiones y avanzando hasta 4 series de 6, con más peso y más rango.
- **Etapa 3, almacenar energía:** cada tres días, sentadillas con salto, saltos al cajón y cambios de dirección, de 3 series de 10 con ambas piernas hasta 6 series de 10 con una.
- **Etapa 4, deporte:** volver de a poco a los gestos del deporte, cada 2 o 3 días.

Para pasar de etapa, la persona hacía una sentadilla a una pierna: si el dolor era de 3 de 10 o menos y llevaba al menos una semana en esa etapa, avanzaba. Lo más rápido posible para volver a competir era 4 semanas.

### Qué encontraron

[[figura:rotuliana-ptle]]

A las 24 semanas, el grupo de carga progresiva mejoró **28 puntos** en el cuestionario VISA-P (de 56 a 84), contra **18 puntos** del grupo excéntrico (de 57 a 75). La diferencia ajustada fue de 9 puntos a favor de la carga progresiva.

Hay un detalle interesante en el tiempo: **a las 12 semanas los dos grupos estaban prácticamente iguales**. La diferencia apareció en la segunda mitad, cuando el grupo de carga progresiva entró a las etapas de saltos y deporte. Los autores lo leen como una señal de que la etapa de almacenar energía importa antes de volver al deporte.

Otros resultados:

- Volvió a su deporte al nivel previo un 43% del grupo de carga progresiva frente a un 27% del excéntrico. La tendencia favorece a la carga progresiva, pero la diferencia no fue significativa.
- Los ejercicios **dolían menos**: 2 de 10 contra 4 de 10.
- La satisfacción general fue parecida (81% y 83%), pero quienes la calificaron como "excelente" fueron muchos más en la carga progresiva: 38% contra 10%.
- La adherencia fue baja en ambos: 40% y 49% de las sesiones indicadas.
- No hubo eventos adversos graves.

### Por qué tiene sentido

El tendón rotuliano funciona como un resorte que almacena y libera energía al saltar. Un programa que primero calma el dolor, luego construye fuerza y después vuelve a entrenar esa función de resorte se parece más a lo que la persona necesita para volver a su deporte. El excéntrico solo trabaja una parte de ese camino.

Se pensaba que la ventaja venía de los isométricos, por su efecto sobre el dolor. Pero los mismos autores reconocen que estudios recientes no han confirmado ese efecto inmediato, y en este ensayo la diferencia apareció tarde, no al principio.

### Lo que me deja

Que el tendón no necesita doler mucho para mejorar. Que la progresión con criterios claros (dolor de 3 de 10 o menos en una sentadilla a una pierna) le da a la persona un mapa. Y que, incluso con el mejor programa, menos de la mitad volvió a su nivel previo en seis meses, con poca adherencia y sin supervisión. Los autores sugieren que con acompañamiento de un kinesiólogo los resultados podrían ser mejores, y estoy de acuerdo: el programa es bueno, pero hay que sostenerlo.
### Límites

El seguimiento principal fue a 24 semanas y menos de la mitad cumplió bien con los ejercicios. Fue un solo centro, con deportistas jóvenes y una mezcla de niveles. Se perdieron 9 personas en el seguimiento, 8 de ellas del grupo excéntrico, y en el peor escenario posible de esos datos perdidos la ventaja de la carga progresiva desaparecería, aunque los autores lo consideran poco probable. La variación entre personas fue grande: a algunos les fue muy bien y a otros poco.`,
    references: [
      {
        author: 'Breda SJ, Oei EHG, Zwerver J, Visser E, Waarsing E, Krestin GP, de Vos RJ.',
        year: '2021',
        journal: 'British Journal of Sports Medicine, 55(9):501-509',
        doi: '10.1136/bjsports-2020-103403',
        title: 'Effectiveness of progressive tendon-loading exercise therapy in patients with patellar tendinopathy: a randomised clinical trial'
      }
    ]
  },
  {
    id: '53',
    slug: 'tendinopatia-glutea-educacion-ejercicio-leap-mellor-2018',
    title: 'Dolor lateral de cadera: educación y ejercicio frente a una infiltración',
    subtitle: 'El ensayo LEAP (Mellor y colaboradores, BMJ 2018) comparó educación más ejercicio, una infiltración de corticoides y esperar sin tratamiento en 204 personas con tendinopatía glútea.',
    categoryType: 'segmento',
    categoryValue: 'cadera',
    categoryLabel: 'Cadera',
    audience: 'ambos',
    date: '26 de Noviembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 6,
    summary: 'A las 8 semanas, el 77% de quienes hicieron educación y ejercicio reportó una mejoría clara, contra el 58% con infiltración y el 29% de quienes esperaron.',
    pullQuote: 'La educación más ejercicio funcionó mejor que la infiltración de corticoides, y la diferencia se mantuvo al año.',
    content: `El dolor en la parte lateral de la cadera, que antes se llamaba casi siempre "bursitis trocantérea", hoy se entiende sobre todo como una **tendinopatía de los glúteos medio y menor**. Es frecuente en mujeres después de la menopausia y puede afectar bastante el sueño y la vida diaria.

Durante mucho tiempo la respuesta habitual fue una infiltración de corticoides. El ensayo LEAP, liderado por Rebecca Mellor y Bill Vicenzino en Australia y publicado en el *BMJ* en 2018, comparó esa opción con un programa de educación y ejercicio. Alison Grimaldi, una de las referentes en cadera, fue parte del equipo.

### Quiénes participaron

Fueron 204 personas de Brisbane y Melbourne, de entre 35 y 70 años (82% mujeres, edad promedio 55 años), con dolor lateral de cadera por más de tres meses y al menos 4 de 10 de intensidad. La mediana de duración de los síntomas era de dos años, y en casi 9 de cada 10 había empezado sin una causa clara. El diagnóstico lo hacía un kinesiólogo con pruebas clínicas y se confirmaba con resonancia. Se excluyó a quienes tenían dolor lumbar, ciático o inguinal relevante, para estudiar el cuadro lo más puro posible.

Según los autores, este problema afecta a una de cada cuatro mujeres mayores de 50 años, y la discapacidad que genera se compara con la de una artrosis de cadera severa.

### Los tres grupos

- **Educación y ejercicio:** 14 sesiones individuales con kinesiólogo durante 8 semanas (una primera de 60 minutos y las demás de 30), con material escrito y en video, más 4 a 6 ejercicios diarios en casa.
- **Infiltración:** una sola inyección de corticoides guiada por ecografía.
- **Esperar y ver:** una sesión con un kinesiólogo que explicó el cuadro y los posibles factores de riesgo, aconsejó seguir activo y aseguró que tiende a mejorar con el tiempo.

El programa de educación y ejercicio tenía dos focos:

1. **Evitar posiciones y movimientos que comprimen los tendones** del glúteo medio y menor contra el trocánter. Por ejemplo, cruzar las piernas, quedarse de pie cargando el peso hacia un lado (con la cadera "colgada") o dormir de lado sin apoyo entre las rodillas.
2. **Fortalecer de forma progresiva y específica** los abductores de cadera y entrenar el control para que la rodilla y la pelvis no se vayan hacia adentro durante tareas como caminar o subir escaleras.

La adherencia a los ejercicios en casa fue alta: más del 80% de las sesiones semanales.

### Qué encontraron

[[figura:glutea-leap]]

A las **8 semanas**, reportó una mejoría clara el 77% del grupo de educación y ejercicio, el 58% del grupo con infiltración y el 29% de quienes esperaron. El dolor promedio fue de 1,5, 2,7 y 3,8 sobre 10, respectivamente.

Para dimensionarlo, los autores calcularon el número necesario a tratar: **por cada 2 personas** que hacen educación y ejercicio en vez de esperar, una más reporta una mejoría clara a las 8 semanas. Comparado con la infiltración, hay que tratar a 5 para que una más mejore.

Un dato que me llamó la atención: a las 4 semanas, educación-ejercicio e infiltración estaban empatadas (58% cada una). La inyección alivia rápido, pero desde ahí el ejercicio siguió subiendo y la infiltración se estancó.

Al **año**, la mejoría global se mantuvo mejor con educación y ejercicio (78%) que con infiltración (57%) o esperando (52%). La infiltración, de hecho, ya no se diferenciaba de esperar. En intensidad de dolor, en cambio, educación-ejercicio e infiltración terminaron parecidas, y ambas mejor que esperar.

Otro hallazgo curioso: a las 8 semanas, la fuerza de los abductores casi no cambió entre grupos. Los autores sugieren que gran parte del beneficio pudo venir de la **educación**: entender qué irrita el tendón, cómo dosificar y sentir más control sobre el problema. El grupo de educación y ejercicio también mejoró más en autoeficacia frente al dolor y en calidad de vida.

### Cómo lo leo

La infiltración ayuda en el corto plazo, pero la educación y el ejercicio ayudan más y por más tiempo, y además dejan a la persona con herramientas propias. También vale notar que la mitad de quienes esperaron mejoraron al año: el cuadro tiende a mejorar, aunque más lento.

En consulta, esto me recuerda que la educación sobre compresión no es una charla de cinco minutos antes del "verdadero" tratamiento. Es una parte central, que hay que repasar, ajustar a la vida de cada persona y acompañar con un ejercicio bien elegido. Un ensayo anterior con ejercicios en casa genéricos, sin educación sobre compresión, había mostrado resultados muy pobres. La diferencia probablemente estuvo en ser específicos.
### Límites

Las personas sabían qué tratamiento recibían y los resultados principales fueron reportados por ellas mismas, lo que puede inflar las diferencias, sobre todo frente a un grupo sin tratamiento. El grupo de ejercicio tuvo muchas más sesiones de contacto con un profesional. Y se excluyó a personas con dolor lumbar o artrosis de cadera, que en la práctica aparecen a menudo junto a este cuadro.`,
    references: [
      {
        author: 'Mellor R, Bennell K, Grimaldi A, Nicolson P, Kasza J, Hodges P, Wajswelner H, Vicenzino B.',
        year: '2018',
        journal: 'BMJ, 361:k1662',
        doi: '10.1136/bmj.k1662',
        title: 'Education plus exercise versus corticosteroid injection use versus a wait and see approach on global outcome and pain from gluteal tendinopathy: prospective, single blinded, randomised clinical trial'
      },
      {
        author: 'Grimaldi A, Fearon A.',
        year: '2015',
        journal: 'Journal of Orthopaedic & Sports Physical Therapy, 45(11):910-922',
        doi: '10.2519/jospt.2015.5829',
        title: 'Gluteal Tendinopathy: Integrating Pathomechanics and Clinical Features in Its Management'
      }
    ]
  },
  {
    id: '54',
    slug: 'tendinopatia-isquiotibial-proximal-goom-2016',
    title: 'Dolor profundo en el glúteo al sentarte: tendinopatía isquiotibial proximal',
    subtitle: 'Goom, Malliaras, Reiman y Purdam (JOSPT, 2016) resumen cómo evaluarla y manejarla, tomando los principios que funcionan en otros tendones.',
    categoryType: 'segmento',
    categoryValue: 'cadera',
    categoryLabel: 'Cadera',
    audience: 'ambos',
    date: '26 de Noviembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 5,
    summary: 'Duele en la parte baja del glúteo, sobre todo al estar sentado o al correr rápido. El manejo combina menos compresión del tendón al principio y carga progresiva después.',
    pullQuote: 'Algunos principios establecidos en la tendinopatía de Aquiles y rotuliana parecen aplicar también aquí.',
    content: `Es ese dolor profundo en la parte baja del glúteo, justo donde te sientas. Aparece en corredores, en deportistas de velocidad y también en personas que no hacen deporte. Suele durar bastante y molesta en cosas tan cotidianas como manejar o pasar horas sentado.

Tom Goom, Peter Malliaras, Michael Reiman y Craig Purdam publicaron en 2016 en el *JOSPT* una revisión narrativa sobre cómo evaluar y manejar la **tendinopatía isquiotibial proximal**. Una aclaración honesta desde el inicio: en ese momento no existían ensayos clínicos sobre su rehabilitación. Lo que proponen se basa en lo que sabemos de otros tendones y en experiencia clínica.

### Cómo se presenta

- Dolor localizado en el origen de los isquiotibiales, en la tuberosidad isquiática.
- Empeora al **estar sentado**, sobre todo en superficies duras.
- Molesta en carreras rápidas, en subidas, en zancadas largas o en estiramientos con la cadera flexionada.

La evaluación busca reproducir ese dolor con cargas progresivas del tendón, empezando con poca flexión de cadera y avanzando a posiciones de más flexión, donde el tendón queda más comprimido y estirado. Algunos ejemplos: un puente sostenido, el puente a una pierna, pruebas de estiramiento con la rodilla flexionada y, si todo eso se tolera, movimientos más rápidos. La idea es encontrar en qué punto aparece el dolor y usarlo como referencia para seguir la evolución.

Igual de importante es **descartar otras fuentes de dolor** en la zona. El dolor glúteo profundo también puede venir de la columna lumbar, del nervio ciático, de la articulación sacroilíaca o de la cadera. Una lesión aguda del tendón, como un desgarro en el origen, se maneja distinto.

### La compresión importa

Igual que en el glúteo medio, el tendón se irrita cuando queda **comprimido contra el hueso**, y eso pasa cuando la cadera está muy flexionada: al sentarse inclinado hacia adelante o al estirar los isquiotibiales. Por eso, al comienzo se sugiere reducir esas posiciones por un tiempo, por ejemplo usando un cojín al sentarse o evitando los estiramientos intensos.

### Cómo se progresa

[[figura:isquio-proximal]]

La propuesta es por etapas:

- **Etapa 1, calmar y cargar sin comprimir.** Isométricos con la cadera poco flexionada, por ejemplo puentes sostenidos o flexión de rodilla contra resistencia. Mantener la actividad que no provoca, como trotar suave si se tolera.
- **Etapa 2, fuerza.** Ejercicios lentos y pesados, primero con poca flexión de cadera y después sumando de a poco más flexión, por ejemplo pasando de puentes a variantes de peso muerto. Fortalecer también glúteos, cuádriceps y pantorrilla.
- **Etapa 3, energía.** Ejercicios más rápidos que usan el tendón como resorte, como saltos y aceleraciones.
- **Etapa 4, retorno.** Carrera a mayor velocidad, subidas, zancadas largas y los gestos propios del deporte.

El dolor durante el ejercicio y la respuesta al día siguiente guían el ritmo, igual que en Aquiles y rotuliana. Como en otros tendones, se suele aceptar algo de dolor durante la carga, siempre que se calme pronto y no empeore al día siguiente.

### El problema de estirar

Muchas personas con este dolor sienten "apretados" los isquiotibiales y los estiran con fuerza. El problema es que el estiramiento en flexión de cadera es justamente la posición que más comprime el tendón irritado. Por eso al comienzo se sugiere suspender los estiramientos intensos y reintroducirlos más adelante, cuando el tendón tolere mejor la carga.

### Sentarse también es carga

Para quienes trabajan sentados, ajustar la silla puede hacer una gran diferencia: un cojín más blando, apoyar el peso más hacia la parte de atrás de los muslos, evitar inclinarse mucho hacia adelante y pararse cada cierto rato. No es un detalle: si el tendón pasa ocho horas comprimido, cuesta que el ejercicio por sí solo alcance.
### Límites

Es una revisión narrativa y una propuesta clínica. No hay ensayos que comparen este enfoque con otros, así que conviene tomarlo como un buen punto de partida y no como una receta.`,
    references: [
      {
        author: 'Goom TSH, Malliaras P, Reiman MP, Purdam CR.',
        year: '2016',
        journal: 'Journal of Orthopaedic & Sports Physical Therapy, 46(6):483-493',
        doi: '10.2519/jospt.2016.5986',
        title: 'Proximal Hamstring Tendinopathy: Clinical Aspects of Assessment and Management'
      }
    ]
  },
  {
    id: '55',
    slug: 'pliometria-potencia-personas-mayores',
    title: 'Saltar después de los 60: potencia y pliometría en personas mayores',
    subtitle: 'Con los años perdemos más rápido la capacidad de generar fuerza veloz que la fuerza máxima. Tres revisiones recientes muestran que eso también se entrena.',
    categoryType: 'tematica',
    categoryValue: 'entrenamiento-fuerza',
    categoryLabel: 'Fuerza como intervención',
    audience: 'ambos',
    date: '26 de Noviembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 5,
    summary: 'Entrenar con intención de moverse rápido mejora algo más la función física que el entrenamiento de fuerza tradicional en personas mayores, y los saltos también mejoran con entrenamiento a cualquier edad.',
    pullQuote: 'El entrenamiento de potencia se asoció a una mejora modesta de la función física frente al entrenamiento de fuerza tradicional.',
    content: `Levantarte rápido de una silla, subir un escalón alto o recuperar el equilibrio cuando tropiezas. Todas esas tareas dependen menos de cuánta fuerza tienes y más de **qué tan rápido puedes generarla**. Esa capacidad, la potencia, se pierde antes y más rápido que la fuerza máxima con el envejecimiento.

Por eso tiene sentido preguntarse si en personas mayores conviene entrenar con velocidad, e incluso con saltos. Durante mucho tiempo la respuesta implícita fue "mejor no". La evidencia actual dice otra cosa.

### Levantar rápido frente a levantar lento

Una revisión sistemática de Balachandran y colaboradores, publicada en *JAMA Network Open* en 2022, juntó **20 ensayos con 566 personas mayores de 60 años** que vivían en la comunidad. Compararon el entrenamiento de fuerza tradicional (subir y bajar el peso controlado) con el de potencia (subir el peso lo más rápido posible y bajarlo controlado).

Los participantes tenían en promedio 70 años y dos tercios eran mujeres. La función física se midió con pruebas como pararse de una silla, subir escaleras o caminar cierta distancia.

El entrenamiento de potencia se asoció a una **mejora pequeña pero mayor en la función física** (diferencia estandarizada de 0,30 en 13 ensayos). En la función reportada por las propias personas la diferencia fue incierta, porque había solo 3 ensayos. La certeza de la evidencia fue baja, por riesgo de sesgo e imprecisión, así que es una señal a favor más que una conclusión cerrada.

Lo que me parece más útil es que **el cambio en el entrenamiento es mínimo**: el mismo ejercicio, con el mismo peso, pero con la intención de subir lo más rápido posible. No requiere máquinas especiales ni saltos.

### Potencia y riesgo de caídas

Otra revisión, de Jiménez-Lupión y colaboradores (*Archives of Physical Medicine and Rehabilitation*, 2023), analizó 12 estudios con 478 personas mayores que podían hacer ejercicio de forma independiente. El entrenamiento de potencia mejoró algo más que otros tipos de ejercicio en pruebas ligadas al riesgo de caídas: unas tres décimas de segundo menos en el *Timed Up and Go* y cerca de 2 repeticiones más en el test de sentarse y pararse en 30 segundos. Son diferencias pequeñas y con intervalos amplios, pero apuntan en la misma dirección.

### ¿Y los saltos?

Una revisión del chileno Rodrigo Ramírez-Campillo y colaboradores (*Sports Medicine*, 2023) reunió 61 estudios con 2.576 participantes de **8 a 73 años**. Miraron el índice de fuerza reactiva, que mide qué tan bien usas el rebote: cuánto saltas en relación al tiempo que estás en el suelo.

El entrenamiento pliométrico mejoró ese índice con un efecto moderado (0,54) y con certeza moderada. El efecto fue **mayor en adultos que en niños**, y mejor con programas de más de 7 semanas, más de 14 sesiones y tres sesiones por semana. La mayoría de los estudios no reportó dolor ni lesiones asociadas.

Hay que decirlo con honestidad: la mayoría de los participantes eran jóvenes y deportistas, y muy pocos eran personas mayores. Lo que muestra esta revisión es que la capacidad de rebote sigue respondiendo al entrenamiento en la adultez, no que esté probado en personas de 75 años.

[[figura:potencia-mayores]]

### Cómo lo llevaría a la práctica

- **Empezar con fuerza.** La potencia se construye sobre una base de fuerza suficiente.
- **Agregar intención de velocidad** en ejercicios conocidos: pararse de una silla lo más rápido posible, subir un escalón rápido, empujar en la prensa con velocidad y bajar lento.
- **Progresar a saltos de baja altura**: pequeños rebotes en el lugar, saltos a un escalón bajo, siempre con buen aterrizaje, pocas repeticiones y bastante pausa entre series.
- **Usar pruebas simples para seguir el progreso**, como el test de sentarse y pararse en 30 segundos o el *Timed Up and Go*.
- **Ajustar según la confianza, el dolor y la historia de cada persona.** Alguien con osteoporosis avanzada, una prótesis reciente o miedo a caerse necesita otro punto de partida, no quedar fuera.

Me parece importante porque muchas veces el entrenamiento en personas mayores se queda en ejercicios lentos y suaves por precaución. La evidencia sugiere que esa precaución, aplicada a todos por igual, puede dejar fuera algo que les sirve para su vida diaria: reaccionar rápido.
### Límites

La mayoría de los estudios incluyó personas mayores sanas y activas. Hay menos información en personas frágiles o con osteoporosis avanzada, y la certeza de la evidencia sigue siendo baja.`,
    references: [
      {
        author: 'Balachandran AT, Steele J, Angielczyk D, et al.',
        year: '2022',
        journal: 'JAMA Network Open, 5(5):e2211623',
        doi: '10.1001/jamanetworkopen.2022.11623',
        title: 'Comparison of Power Training vs Traditional Strength Training on Physical Function in Older Adults: A Systematic Review and Meta-analysis'
      },
      {
        author: 'Jiménez-Lupión D, Chirosa-Ríos L, Martínez-García D, Rodríguez-Pérez M, Jerez-Mayorga D.',
        year: '2023',
        journal: 'Archives of Physical Medicine and Rehabilitation, 104(9):1514-1525',
        doi: '10.1016/j.apmr.2023.01.022',
        title: 'Effects of Power Training on Functional Capacity Related to Fall Risk in Older Adults: A Systematic Review and Meta-analysis'
      },
      {
        author: 'Ramirez-Campillo R, Thapa RK, Afonso J, Perez-Castilla A, Bishop C, Byrne PJ, Granacher U.',
        year: '2023',
        journal: 'Sports Medicine, 53(5):1029-1053',
        doi: '10.1007/s40279-023-01825-0',
        title: 'Effects of Plyometric Jump Training on the Reactive Strength Index in Healthy Individuals Across the Lifespan: A Systematic Review with Meta-analysis'
      }
    ]
  },
  {
    id: '56',
    slug: 'maquina-de-creer-alcock',
    title: 'La máquina de creer: por qué cuesta tanto cambiar una creencia',
    subtitle: 'El psicólogo James Alcock explica que nuestro sistema nervioso no evolucionó para acertar, sino para sobrevivir. Entenderlo cambia cómo conversamos con nuestros pacientes y con nosotros mismos.',
    categoryType: 'tematica',
    categoryValue: 'sesgos-cognitivos',
    categoryLabel: 'Sesgos cognitivos en clínica',
    audience: 'ambos',
    date: '26 de Noviembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 6,
    summary: 'Creemos cosas sin evidencia con la misma seguridad con la que creemos cosas ciertas. No es un problema de inteligencia: es cómo funciona el cerebro.',
    pullQuote: 'La pregunta útil no es por qué alguien cree algo falso, sino qué lo sostiene hoy.',
    content: `Un horóscopo, un amuleto, una técnica que "siempre me ha funcionado". Son creencias muy distintas, pero las sostenemos con una seguridad parecida. James Alcock, psicólogo de la Universidad de York en Canadá, dedicó un libro entero a explicar por qué: *Belief: What It Means to Believe and Why Our Convictions Are So Compelling* (2018).

Su idea central es incómoda y útil a la vez: **nuestro sistema nervioso no evolucionó para distinguir lo verdadero de lo falso. Evolucionó para mantenernos vivos.**

### No es un problema de inteligencia

Hace dos siglos se pensaba que la educación terminaría con las supersticiones. No pasó. Las personas con más años de estudio también sostienen certezas sin evidencia detrás. Un ejemplo simple: casi todos creemos que lavarnos los dientes protege nuestra salud dental, y casi ninguno de nosotros conoce la evidencia que lo respalda. Nos lo enseñaron, tiene sentido y nadie nos pidió cuestionarlo.

### Un sistema que prefiere sobrevivir a acertar

Piensa en un conejo que escucha un crujido entre los pastos. Si se detiene a confirmar si es un zorro, quizás no llega a tener crías. El que arranca ante la duda sobrevive más. Para un cerebro así, a veces equivocarse a tiempo vale más que acertar tarde.

### Cómo nace una creencia

**Por asociación.** El cerebro une cosas que ocurren juntas, aunque no tengan relación. Piensas en alguien y a los minutos te llama: la mente arma la explicación al instante y olvida todas las veces que pensaste en esa persona y no llamó.

**Por percepción y emoción.** No vemos el mundo limpio: lo filtramos con lo que ya creemos, y notamos mucho más rápido lo que confirma una idea que lo que la contradice. Si además la experiencia viene con una emoción fuerte, la creencia queda grabada con más fuerza.

### Cómo se mantiene

**Con una memoria que se reescribe.** No guardamos grabaciones exactas. Reconstruimos el recuerdo cada vez que lo evocamos, y lo ajustamos a lo que creemos hoy. Por eso dos hermanos pueden recordar la misma comida familiar de formas distintas, ambos con total seguridad.

**Con retroalimentación.** Si actúas según una creencia y "te funciona", no hay razón para cambiarla. El entorno pocas veces castiga una creencia falsa que dio el resultado esperado.

### Por qué me importa en la consulta

Muchas creencias sobre el dolor siguen este camino. "Se me salió algo de lugar", "tengo la cadera descuadrada", "si me duele es porque me estoy dañando". Llegan por una explicación que alguien dio, se refuerzan con una emoción fuerte y se sostienen porque, cada vez que la persona descansa, el dolor baja.

Discutir esa creencia de frente rara vez funciona. Alcock propone cambiar la pregunta: **no es por qué cree algo que no es cierto, sino qué retroalimentación la sostiene hoy y qué experiencia nueva podría actualizarla.**

En la práctica, eso puede empezar con algo como: "Entiendo que sientas que algo está fuera de lugar. ¿Qué fue lo que notaste la primera vez que lo pensaste?". Dejar que la creencia se explique antes de intentar reemplazarla. Y después ofrecer experiencias, como moverse y ver que no pasa nada malo, que la contradigan desde el cuerpo y no solo desde el argumento.

### Lo que me deja a mí

Esto no es solo para entender a otros. Si mi sistema nervioso funciona igual, mis certezas clínicas también pueden estar sostenidas por asociación, emoción y retroalimentación. Saberlo me vuelve un poco más humilde con lo que creo que "siempre funciona".`,
    references: [
      {
        author: 'Alcock J.',
        year: '2018',
        journal: 'Prometheus Books',
        title: 'Belief: What It Means to Believe and Why Our Convictions Are So Compelling'
      }
    ]
  },
  {
    id: '57',
    slug: 'patologizacion-narrativa-adaptacion',
    title: 'Contar la historia sin convertir a la persona en un diagnóstico',
    subtitle: 'Peckham y Hamilton (International Journal of Mental Health Nursing, 2026) proponen mirar el sufrimiento como una adaptación y no solo como una patología. Lo que eso le enseña a la kinesiología sobre cómo hablamos.',
    categoryType: 'tematica',
    categoryValue: 'salud-mental',
    categoryLabel: 'Mente, estrés y dolor',
    audience: 'clinico',
    date: '26 de Noviembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 6,
    summary: 'Las palabras con que explicamos lo que le pasa a alguien pueden hacerlo sentir dañado o adaptado. La diferencia no es solo de tono: cambia lo que la persona cree que puede hacer.',
    pullQuote: 'Pasar de "qué tienes de malo" a "qué te ha pasado" es un avance, pero no basta si la historia sigue contada como daño.',
    content: `Hay frases que escuchamos tanto en consulta que dejamos de notarlas: "tienes una espalda de 70 años", "tu rodilla está mal", "tienes el sistema nervioso desregulado". Son explicaciones bien intencionadas, pero cuentan la historia de la persona como una historia de daño.

Haley Peckham y Bridget Hamilton, de la Universidad de Melbourne, escribieron en 2026 un artículo de perspectiva sobre este problema en salud mental. Aunque su foco es el trauma y la adversidad en la infancia, la idea de fondo sirve mucho para quienes trabajamos con dolor.

### El problema que plantean

Desde los estudios sobre experiencias adversas en la infancia sabemos que haber vivido trauma o adversidad se asocia a más problemas de salud física y mental en la adultez. La lectura médica habitual es que esas experiencias **dañan** y producen patología.

Las autoras señalan que incluso los enfoques "informados en trauma", que cambiaron la pregunta "¿qué tienes de malo?" por "¿qué te ha pasado?", pueden seguir contando la historia como daño. Le llaman a eso un **marco patologizante**.

### La alternativa: adaptación

Proponen lo que llaman la *Narrativa Neuroplástica*. La idea es que el cerebro y la fisiología se moldean según el entorno en que crecemos. Si ese entorno fue amenazante, el cuerpo aprendió a funcionar de una forma que tenía sentido para sobrevivir ahí. Eso no es una falla: es haberse adaptado.

Para explicarlo usan una idea de la biología evolutiva, la **teoría de historia de vida**. Todo organismo reparte su energía entre crecer, mantenerse y reproducirse, y el entorno temprano empuja ese reparto hacia una estrategia más "rápida" o más "lenta".

- En entornos **seguros y predecibles**, el desarrollo tiende a ser más lento: más inversión en aprender, planificar y cuidar la salud a largo plazo.
- En entornos **amenazantes e impredecibles**, tiene sentido una estrategia más rápida: estar alerta, aprovechar el presente, tomar más riesgos. Si el futuro es incierto, vivir para hoy es lógico.

Ninguna estrategia es mejor en sí misma. Cada una calza con el entorno en que se formó. El problema aparece cuando una estrategia rápida, que tuvo sentido en un entorno duro, sigue funcionando en un entorno distinto, y además tiene un costo en salud y en años de vida.

A esa variedad de cerebros y fisiologías que resulta de adaptarse a distintas experiencias la llaman **diversidad neuroecológica**. Y sostienen que contarlo así es **menos vergonzante** para la persona, además de llevar la atención hacia las condiciones sociales e injusticias que generan esos entornos.

### Qué tiene que ver con el dolor

Mucho. Un sistema nervioso más sensible, una forma protectora de moverse o un miedo a ciertas actividades también pueden entenderse como adaptaciones que en algún momento tuvieron sentido. Contarlo así cambia el mensaje:

- En vez de "tu sistema nervioso está alterado", algo como "tu cuerpo aprendió a protegerse mucho, y eso se puede volver a entrenar".
- En vez de "tienes una espalda débil", algo como "tu espalda se acostumbró a moverse poco, y puede volver a tolerar más".

La segunda versión no niega lo que pasa. Pero deja a la persona con algo que puede hacer, en vez de con algo que tiene que cargar.

Lo mismo con la historia de cada persona. Alguien que vivió años de estrés, que dormía poco o que trabajaba en condiciones duras no tiene "un cuerpo malo". Tiene un cuerpo que hizo lo que pudo en ese contexto. Y si el contexto cambia, el cuerpo también puede cambiar: esa es justamente la idea de neuroplasticidad que usan las autoras.

### Cómo intento hablar en consulta

- Describir lo que encuentro como una respuesta del cuerpo, no como una falla: "está protegiendo", "se acostumbró", "se sensibilizó".
- Preguntar por la historia antes de explicar: qué pasaba en su vida cuando empezó el dolor, qué cosas lo empeoran.
- Dejar siempre una puerta abierta al cambio: lo que se adaptó una vez puede volver a adaptarse.
- Cuidar los diagnósticos con palabras que asustan y explicarlos cuando aparecen en un informe.

### Por qué me importa

Lo que decimos en consulta se queda con las personas mucho después de la sesión. Si la historia que se lleva es la de un cuerpo dañado, es lógico que se mueva con miedo. Si es la de un cuerpo que se adaptó y que puede seguir adaptándose, hay espacio para el cambio.

Esto no significa evitar los diagnósticos ni endulzar la realidad. Significa elegir con cuidado cómo contamos la historia, porque también es parte del tratamiento.

### Límites

Es un artículo de perspectiva, no un estudio con datos nuevos, escrito para enfermería en salud mental. Su aplicación al dolor musculoesquelético es mi lectura, y la evidencia directa sobre el efecto de este lenguaje en kinesiología todavía es limitada.`,
    references: [
      {
        author: 'Peckham H, Hamilton B.',
        year: '2026',
        journal: 'International Journal of Mental Health Nursing, 35',
        doi: '10.1111/inm.70248',
        title: 'The Neuroplastic Narrative and Neuro-Ecological Diversity: Non-Pathologizing Biological Foundations for Trauma-Informed Medical and Mental Health Nursing'
      }
    ]
  },
  {
    id: '58',
    slug: 'ejercicio-diabetes-pediatrica-ispad-2022',
    title: 'Ejercicio en niños y adolescentes con diabetes: la consulta en cinco pasos',
    subtitle: 'La guía ISPAD 2022 (Adolfsson y colaboradores) ordena qué preguntar, cómo responde la glicemia a cada tipo de ejercicio y cuándo conviene esperar.',
    categoryType: 'tematica',
    categoryValue: 'fisiologia-clinica',
    categoryLabel: 'Fisiología clínica del ejercicio',
    audience: 'clinico',
    date: '26 de Noviembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 6,
    summary: 'El ejercicio baja la HbA1c, mejora la condición física y protege el corazón. Lo que frena a muchos niños es el miedo a la hipoglicemia, y eso se trabaja con un plan.',
    pullQuote: 'No existe un enfoque único: la respuesta de cada niño depende de la duración, la intensidad, la glicemia inicial, la insulina y la comida.',
    content: `El ejercicio es una de las mejores herramientas para un niño o adolescente con diabetes, y también una de las que menos se usa. Menos del 10% de la población juvenil cumple las recomendaciones de movimiento, y los niños con diabetes tipo 1 menores de 7 años se mueven todavía menos que sus pares.

La Sociedad Internacional de Diabetes Pediátrica y del Adolescente (ISPAD) publicó en 2022 su guía sobre ejercicio, liderada por Peter Adolfsson. Lo que sigue es un resumen de lo que revisé en el magíster, pensando en cómo usarlo en consulta.

### Qué gana el niño al moverse

- Baja la HbA1c entre 0,3% y 0,5%.
- Mejora la condición cardiorrespiratoria, la masa y la fuerza muscular y la densidad ósea.
- Mejora la sensibilidad a la insulina y el perfil cardiovascular, y se asocia a menor mortalidad.

### Por qué cuesta

Las barreras más comunes son la hipoglicemia y **el miedo a ella**, la hiperglicemia, la imagen corporal, la planificación y las dudas de los padres. En adolescentes con diabetes tipo 2, la actividad moderada a vigorosa es muy baja. Gran parte del trabajo es darles un plan que les devuelva la confianza.

### Qué pasa con la glicemia al moverse

Entender la fisiología ayuda a anticipar:

- **Ejercicio aeróbico** (trotar, andar en bicicleta): el músculo usa grasas y glucosa, y la glicemia suele bajar. El músculo puede captar glucosa incluso con muy poca insulina, gracias a los transportadores GLUT4 que se activan con la contracción. Por eso, si además hay insulina rápida circulando, el riesgo de hipoglicemia sube.
- **Ejercicio anaeróbico o muy intenso** (sprints, pesas pesadas): predomina el uso de glucógeno y fosfocreatina, y las hormonas de estrés pueden hacer que la glicemia baje poco o incluso suba.
- **Ejercicio mixto o intermitente** (fútbol, básquetbol): la caída suele ser menor que en el aeróbico continuo y a veces no requiere ajustar la insulina.

La respuesta de cada niño depende de la duración, la intensidad, la glicemia al empezar, su condición física, la hora del día, la insulina, las hormonas que contrarregulan y lo que comió.

### La consulta en cinco pasos

[[figura:diabetes-pediatrica-consulta]]

**1. Metas.** Partir de lo que el niño quiere hacer y de lo que lo motiva.

**2. Tipo de ejercicio.** El aeróbico suele bajar la glicemia de forma predecible. El ejercicio muy intenso puede subirla por las hormonas de estrés. El intermitente, como la mayoría de los deportes de equipo, produce una caída menor que el aeróbico continuo.

**3. Horario e insulina activa.** Lo ideal es hacer ejercicio con poca o ninguna insulina rápida circulando. Esa insulina tiene su mayor efecto entre 60 y 100 minutos después de aplicarla y dura unas 5 horas.

**4. Contexto de riesgo.** Una hipoglicemia en las 24 a 48 horas previas aumenta el riesgo de otra, porque la respuesta del cuerpo para subir la glicemia queda atenuada. El riesgo también sigue durante la noche después del ejercicio. El sensor continuo de glucosa ayuda mucho.

**5. Revisar y ajustar.** Usar los datos de la bomba y el sensor, y adaptar el plan a lo que va pasando en cada sesión.

### Cuándo no conviene hacer ejercicio

- Hipoglicemia severa en las 24 horas previas.
- Cetosis elevada, infección o lesión aguda (contraindicación temporal).
- El ejercicio vigoroso no se recomienda con diabetes inestable, complicaciones avanzadas o retinopatía proliferativa avanzada.

### Algunos datos prácticos

- Una hiperglicemia leve o moderada puntual no empeora el rendimiento. Una hipoglicemia leve sí. En cambio, la hiperglicemia sostenida en el tiempo se asocia a menos masa muscular, menos mitocondrias y menos capilares en el músculo.
- La hipoglicemia de las 24 a 48 horas previas, el frío y la obesidad atenúan la respuesta del cuerpo para subir la glicemia.
- El alcohol bloquea la producción de glucosa en el hígado y aumenta el riesgo de hipoglicemia durante y después del ejercicio. En adolescentes, vale la pena conversarlo.
- Las dietas bajas en carbohidratos no se recomiendan en diabetes tipo 1 en niños.
- Los suplementos no tienen beneficio claro bajo los 18 años y pueden venir contaminados con sustancias prohibidas.
- La guía propone rangos de carbohidratos alrededor del ejercicio (entre 0,2 y 0,6 g por kilo según el tipo de ejercicio y la glicemia) y, en quienes usan bomba, bajar la insulina basal nocturna si el ejercicio fue en la tarde y largo. Son **puntos de partida**, con evidencia de nivel bajo, que se afinan con cada niño junto al equipo de diabetes, idealmente midiendo la glicemia cada 30 minutos al principio.

### Mi rol como kinesiólogo

No me toca ajustar la insulina, pero sí puedo hacer mucho: preguntar por hipoglicemias recientes antes de la sesión, conocer cómo responde ese niño a cada tipo de ejercicio, elegir el orden de los ejercicios (hacer fuerza o sprints antes del aeróbico puede atenuar la caída), tener carbohidratos a mano y coordinar con el equipo tratante. Y, sobre todo, ayudar a que la familia confíe en que el ejercicio es posible.
### Límites

Muchas recomendaciones vienen de estudios en adultos con diabetes tipo 1, mayoritariamente hombres, y la variabilidad entre personas es grande. No hay un único plan que sirva para todos.`,
    references: [
      {
        author: 'Adolfsson P, Taplin CE, Zaharieva DP, et al.',
        year: '2022',
        journal: 'Pediatric Diabetes, 23(8):1341-1372',
        doi: '10.1111/pedi.13452',
        title: 'ISPAD Clinical Practice Consensus Guidelines 2022: Exercise in children and adolescents with diabetes'
      }
    ]
  },
  {
    id: '59',
    slug: 'pasos-diarios-cambio-minimo-relevante',
    title: '¿Cuántos pasos más hacen una diferencia?',
    subtitle: 'Antes de prescribir el programa perfecto, conviene saber cuánto se mueve la persona en su día. Y qué cambio en los pasos ya es relevante para su salud.',
    categoryType: 'tematica',
    categoryValue: 'fisiologia-clinica',
    categoryLabel: 'Fisiología clínica del ejercicio',
    audience: 'ambos',
    date: '26 de Noviembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 5,
    summary: 'Según la población, sumar entre 600 y 1.100 pasos diarios ya es un cambio que la persona nota. En personas operadas de estenosis lumbar, el umbral fue de unos 750.',
    pullQuote: 'Si no tenemos esta base, cualquier prescripción queda poco aterrizada.',
    content: `En el magíster hubo una frase que me quedó dando vueltas: por más que queramos prescribir lo último y lo mejor, si no sabemos cuánto se mueve la persona en su día, la prescripción queda en el aire.

Alguien puede entrenar tres veces por semana y pasar el resto del tiempo sentado diez horas. Otra persona puede no "entrenar" nunca y caminar muchísimo por su trabajo. Por eso los pasos diarios son un dato básico, fácil de medir con el teléfono o un reloj, y muy útil para conversar.

### Qué es un cambio mínimo clínicamente importante

Es el cambio más pequeño que la persona percibe como una mejoría real en su vida, no solo uno que sale significativo en un estudio. Se le dice MCID por sus siglas en inglés. Saberlo sirve para poner metas que valgan la pena y para no frustrarse con metas imposibles.

Hay dos formas principales de calcularlo:

- **Con un ancla:** se compara el cambio en los pasos con algo que la persona sí valora, como sentirse satisfecha con cómo camina o mejorar en un cuestionario de discapacidad. El umbral es el cambio que mejor separa a quienes mejoraron de quienes no.
- **Con la distribución:** se usa una fracción de cuánto varían los datos, por ejemplo 0,3 o 0,5 desviaciones estándar. Es más estadístico y menos ligado a la experiencia de la persona.

Por eso los valores cambian según el método, y conviene leerlos como un rango.

### Lo que dicen los estudios

[[figura:pasos-mcid]]

- **EPOC:** Demeyer y colaboradores (2016) estimaron un cambio mínimo de entre 600 y 1.100 pasos diarios. Otro estudio, de Polgar (2021), lo situó cerca de 430.
- **Estenosis lumbar después de cirugía:** McIlroy y colaboradores (*European Spine Journal*, 2025) siguieron a 97 personas de unos 70 años en tres hospitales del Reino Unido. Midieron los pasos con un acelerómetro durante 7 días antes de la operación y tres meses después. Con el ancla de satisfacción al caminar, el umbral fue de **680 pasos**; con el método de distribución, de **750**. En la caminata de 6 minutos, el cambio relevante fue de 26 a 35 metros.
- **Enfermedad arterial periférica:** Gardner (2022) estimó unos 1.200 pasos.

En otras condiciones, como el asma o el Parkinson, los valores reportados también caen en ese orden de magnitud, entre unos 600 y 1.400 pasos.

### Cómo lo uso

El número exacto cambia según la población y el método, así que no lo tomo como una regla fija. Lo que sí me sirve es la idea: **no hace falta llegar a 10.000 pasos para que haya un cambio que importe**. Sumar unos 700 a 1.000 pasos diarios a lo que la persona ya hace es una meta concreta, alcanzable y con sentido.

Algunas formas simples:

- Una caminata de 7 a 10 minutos después de almuerzo.
- Bajarse una parada antes del transporte.
- Hacer las llamadas caminando.

### Por qué el contexto importa

En clases veíamos que hoy obtener energía requiere mucho menos movimiento que antes, y que el trabajo de cada persona influye mucho en su salud. Un conductor de transporte público, por ejemplo, pasa gran parte del día sentado y tiene un riesgo alto de diabetes. En esas personas, sumar pasos durante la jornada puede ser más realista y más útil que pedirles una hora de gimnasio.

Por eso en la evaluación pregunto por los pasos, pero también por el trabajo, los traslados y cuántas horas pasa sentado. Ese contexto me dice dónde hay espacio para moverse más.
### Límites

Cada estudio calcula el cambio mínimo con métodos y poblaciones distintas, y los valores no se pueden trasladar directo de una condición a otra. Sirven como referencia, no como meta universal.`,
    references: [
      {
        author: 'McIlroy S, Mah Y, Tahtis V, Beddard A, Bearne L, Weinman J, Norton S.',
        year: '2025',
        journal: 'European Spine Journal, 34(12):5690-5700',
        doi: '10.1007/s00586-025-09085-4',
        title: 'Minimal clinically important difference of the 6-Minute walk test and daily step count at 3 months following surgery for lumbar spinal stenosis'
      },
      {
        author: 'Demeyer H, Burtin C, Hornikx M, et al.',
        year: '2016',
        journal: 'PLoS One, 11(4):e0154587',
        doi: '10.1371/journal.pone.0154587',
        title: 'The Minimal Important Difference in Physical Activity in Patients with COPD'
      }
    ]
  },
  {
    id: '60',
    slug: 'fitness-cardiorrespiratorio-signo-vital',
    title: 'El fitness cardiorrespiratorio debería medirse como un signo vital',
    subtitle: 'La American Heart Association (Ross y colaboradores, 2016) propone evaluarlo de rutina. Predice la mortalidad tanto o más que el tabaco, la presión o el colesterol, y casi nadie lo mide.',
    categoryType: 'tematica',
    categoryValue: 'fisiologia-clinica',
    categoryLabel: 'Fisiología clínica del ejercicio',
    audience: 'ambos',
    date: '26 de Noviembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 5,
    summary: 'Una condición cardiorrespiratoria baja se asocia a más riesgo cardiovascular, más mortalidad y más muertes por cáncer. Evaluarla es la base para empezar a prescribir ejercicio.',
    pullQuote: 'El fitness cardiorrespiratorio puede ser un predictor de mortalidad más fuerte que factores de riesgo bien establecidos.',
    content: `En una consulta típica se mide la presión, el pulso, a veces el peso. Casi nunca se pregunta o se estima qué tan buena es la condición cardiorrespiratoria de la persona. Y sin embargo es uno de los datos que más dice sobre su salud.

En 2016, la American Heart Association publicó una declaración científica liderada por Robert Ross para proponer algo simple: **tratar el fitness cardiorrespiratorio como un signo vital clínico**.

### Qué es y cómo se mide

Es la capacidad del corazón, los pulmones y los músculos para captar y usar oxígeno durante el ejercicio. Se expresa en VO2máx o en MET (un MET es lo que gastas en reposo).

La forma más precisa es una prueba de esfuerzo con análisis de gases. Le sigue la prueba de esfuerzo sin gases, donde se estima a partir de la velocidad y la pendiente alcanzadas. Pero no siempre hace falta: **existen ecuaciones que lo estiman sin hacer ejercicio**, usando datos como la edad, el sexo, el peso o la cintura, la frecuencia cardiaca en reposo y el nivel de actividad. También sirven pruebas de campo simples, como caminatas o test de escalón.

La declaración propone que, como mínimo, todos los adultos tengan una estimación anual con una de estas ecuaciones, igual que se mide la presión. No es perfecta, pero es mucho mejor que no tener el dato.

### Por qué importa tanto

La declaración resume que una condición cardiorrespiratoria baja se asocia a más enfermedad cardiovascular, más mortalidad por cualquier causa y más mortalidad por varios tipos de cáncer. Plantea incluso que podría ser un predictor más fuerte que el tabaco, la hipertensión, el colesterol alto o la diabetes tipo 2. Además, sumar este dato a los factores de riesgo tradicionales **mejora la forma en que clasificamos el riesgo** de una persona.

Hay otra idea que me parece clave: el fitness cardiorrespiratorio depende en parte de la genética, pero responde mucho al entrenamiento. Y las personas que parten más bajo son las que más ganan. Pasar de muy baja condición a una condición moderada es donde se ve la mayor reducción de riesgo.

[[figura:fitness-signo-vital]]

Un metaanálisis de Kodama y colaboradores (*JAMA*, 2009), con 33 estudios y más de 100 mil personas, mostró que cada MET adicional de capacidad se asocia a cerca de un **13% menos de mortalidad** por cualquier causa y un 15% menos de eventos cardiovasculares. En adultos, una capacidad bajo unos 5 MET se considera de riesgo alto. Una forma práctica de plantearlo: idealmente no estar bajo 7 MET, y mejor aún acercarse a 10.

Para darle una referencia concreta: caminar a paso tranquilo son unos 3 MET, trotar suave unos 7 y correr a buen ritmo 10 o más. Alguien que no puede sostener una caminata rápida probablemente está en la zona de riesgo.

Un ejemplo chileno son los mineros: los turnos rotativos y la hipoxia intermitente de la altura se asociaban a más riesgo cardiovascular. El trabajo y el entorno cambian el riesgo, y una buena condición física es una de las pocas cosas que lo atenúan.

Lo que más me gusta de este dato es que funciona como un **factor protector**: una buena condición física atenúa el efecto de otros factores de riesgo.

### Por qué es la base para prescribir

Si no sé desde dónde parte una persona, no puedo saber qué intensidad es suave, moderada o alta para ella. Estimar su capacidad me permite:

- Elegir intensidades con sentido, y no copiadas de otro.
- Mostrarle a la persona un dato que puede mejorar y que se relaciona directo con su salud.
- Volver a medir y ver el progreso.
### Límites

La mayoría de los datos son de estudios observacionales: muestran asociación, no que mejorar el fitness cause directamente cada beneficio. Las ecuaciones sin ejercicio son útiles, pero menos precisas que una prueba directa.`,
    references: [
      {
        author: 'Ross R, Blair SN, Arena R, et al.',
        year: '2016',
        journal: 'Circulation, 134(24):e653-e699',
        doi: '10.1161/CIR.0000000000000461',
        title: 'Importance of Assessing Cardiorespiratory Fitness in Clinical Practice: A Case for Fitness as a Clinical Vital Sign: A Scientific Statement From the American Heart Association'
      },
      {
        author: 'Kodama S, Saito K, Tanaka S, et al.',
        year: '2009',
        journal: 'JAMA, 301(19):2024-2035',
        doi: '10.1001/jama.2009.681',
        title: 'Cardiorespiratory fitness as a quantitative predictor of all-cause mortality and cardiovascular events in healthy men and women: a meta-analysis'
      }
    ]
  },
  {
    id: '61',
    slug: 'once-recomendaciones-buena-atencion-dolor-lin-2020',
    title: 'Qué deberías encontrar en una buena atención por dolor',
    subtitle: 'Lin y colaboradores (BJSM, 2020) revisaron 44 guías clínicas. Las 11 de mejor calidad coincidieron en las mismas recomendaciones. Te las cuento para que sepas qué esperar en tu kinesiólogo.',
    categoryType: 'paciente',
    categoryValue: 'preguntas-kinesiologo',
    categoryLabel: 'Preguntas para tu kinesiólogo',
    audience: 'paciente',
    date: '26 de Noviembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 5,
    summary: 'Que te escuchen, que descarten lo grave, que te expliquen, que el ejercicio sea el centro y que las imágenes se pidan solo cuando cambian algo. Eso dicen las mejores guías.',
    pullQuote: 'Ninguna de estas recomendaciones depende de tu diagnóstico. Dependen de cómo te atiendan.',
    content: `Si tienes dolor de espalda, cuello, hombro, rodilla u otra articulación, es normal no saber qué esperar de una consulta. Cada profesional parece hacer algo distinto. Por eso me gusta este estudio.

Ivan Lin y su equipo, en Australia, revisaron **44 guías clínicas** sobre dolor musculoesquelético, de 11 países. Evaluaron su calidad con una herramienta estandarizada (AGREE II) y solo 11 tenían alta calidad: 4 de dolor lumbar, 4 de artrosis, 2 de cuello y 1 de hombro. Lo interesante es que, aunque eran de zonas del cuerpo distintas, **coincidieron en las mismas 11 recomendaciones**. Lo publicaron en 2020 en el *British Journal of Sports Medicine*.

Lo hicieron porque en el dolor musculoesquelético hay muchas prácticas que se usan más de lo que deberían. Los autores citan algunos ejemplos: entre un 25% y un 42% de las personas con dolor lumbar recibe una imagen aunque no se recomienda de rutina, las cirugías de hombro y de rodilla siguen creciendo aunque sus resultados no superan al ejercicio en muchos casos, y solo un 20% de las personas con dolor lumbar recibe educación y consejos en atención primaria.

[[figura:once-recomendaciones]]

### Al evaluarte

**1. Que te pregunten qué esperas.** El plan se decide contigo, no por ti.

**2. Que descarten lo grave.** En la primera consulta deberían preguntarte por señales de alarma, como fiebre, baja de peso sin explicación, antecedentes de cáncer o pérdida de fuerza que avanza. Son poco frecuentes, pero hay que mirarlas.

**3. Que pregunten por más que tu cuerpo.** El miedo a moverte, tu ánimo y lo que esperas de tu recuperación influyen tanto como muchos hallazgos físicos.

**4. Que pidan imágenes solo cuando cambian algo.** Una resonancia o radiografía se justifica si hay sospecha de algo serio, si no mejoras con el tratamiento o si el resultado va a cambiar lo que se hará.

**5. Que te examinen de verdad.** Movilidad, fuerza y, si corresponde, pruebas neurológicas.

**6. Que midan tu progreso.** Con cuestionarios o pruebas validadas, no solo con cómo "te ves".

### Durante el tratamiento

**7. Que te expliquen.** Qué te pasa, qué esperar y cómo manejarlo. Entender tu dolor es parte del tratamiento.

**8. Que el ejercicio sea el centro.** La actividad física y el ejercicio son el eje, no una tarea extra para la casa.

**9. Que la terapia manual no vaya sola.** Si se usa, debería ir junto a ejercicio y educación.

**10. Que la cirugía no sea lo primero.** Salvo señales de alarma, antes debería probarse un tratamiento conservador de calidad.

**11. Que te ayuden a seguir con tu vida.** Mantenerte o volver al trabajo y a tus actividades de forma gradual.

### Lo que las guías no recomiendan

Varias de esas guías también señalan cosas que conviene evitar como primera opción: imágenes de rutina sin señales de alarma, reposo prolongado, tratamientos pasivos solos (como aparatos o masajes sin ejercicio), opioides para el dolor persistente y cirugías antes de haber probado un buen tratamiento conservador.

### Preguntas que puedes hacer

Esta lista no es para desconfiar de tu profesional. Es para que sepas qué es razonable esperar y para que te sientas con derecho a preguntar. Algunas preguntas útiles:

- ¿Qué crees que está pasando y qué esperas que pase en las próximas semanas?
- ¿Hay algo que te preocupe y que haya que descartar?
- ¿Necesito una imagen? ¿Qué cambiaría si me la hago?
- ¿Qué ejercicios voy a hacer y cómo sabremos si estoy avanzando?
- ¿Qué puedo hacer yo entre sesiones?

Si algo de esto no aparece en tu atención, puedes preguntar por qué.

### Límites

Las guías se basan sobre todo en dolor lumbar, cervical, de rodilla y de hombro en adultos. No reemplazan la evaluación de tu caso, pero dan un piso común de lo que es una buena atención.`,
    references: [
      {
        author: 'Lin I, Wiles L, Waller R, Goucke R, Nagree Y, Gibberd M, Straker L, Maher CG, O\'Sullivan PPB.',
        year: '2020',
        journal: 'British Journal of Sports Medicine, 54(2):79-86',
        doi: '10.1136/bjsports-2018-099878',
        title: 'What does best practice care for musculoskeletal pain look like? Eleven consistent recommendations from high-quality clinical practice guidelines: systematic review'
      }
    ]
  },
  {
    id: '70',
    slug: 'aquiles-se-me-puede-cortar-el-tendon',
    title: '¿Se me puede cortar el tendón de Aquiles?',
    subtitle: 'Es una de las primeras preguntas que hace alguien con tendinopatía de Aquiles, y la guía holandesa no la responde directamente. Esto es lo que dicen los estudios y cómo lo converso en la consulta.',
    categoryType: 'segmento',
    categoryValue: 'tobillo-pie',
    categoryLabel: 'Tobillo y pie',
    audience: 'ambos',
    date: '2 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 5,
    summary: 'Tener tendinopatía de Aquiles se asocia a un riesgo algo mayor de que el tendón se corte, pero sigue siendo poco frecuente. Hay factores que suman riesgo y otros que están en tus manos, y el ejercicio está entre estos últimos.',
    pullQuote: 'El ejercicio no es lo que pone en riesgo al tendón. Es lo que lo prepara.',
    paraHoy: {
      decir: 'Que el tendón se corte es poco frecuente, incluso con dolor. El ejercicio que vamos a hacer sube de a poco y prepara al tendón.',
      hacer: 'Ejercicio de pantorrilla que progresa según cómo responde el tendón, y avisar al médico que hay un tendón sensible antes de un antibiótico o una infiltración.',
      evitar: 'Volver al deporte en pocos días después de semanas sin entrenar.',
    },
    content: `Cuando alguien llega con dolor en el tendón de Aquiles, muchas veces la pregunta de fondo no es "¿cuándo se me pasa?", sino "¿se me puede cortar?". A veces lo dicen directo. Otras veces aparece cuando les propongo hacer ejercicio con carga y se quedan mirando el pie con desconfianza.

Es una pregunta razonable. Casi todos conocen a alguien, o vieron a un futbolista, a quien se le cortó el Aquiles jugando. Y si el tendón ya duele, la idea de que esté "a punto de ceder" se instala fácil.

En la [guía holandesa](#/articulo/guia-holandesa-tendinopatia-aquiles-de-vos-2021) esta pregunta no tiene un módulo propio, así que junté lo que dicen los estudios para poder responderla con honestidad.

### ¿Tener tendinopatía aumenta el riesgo?

Algo, sí. Un estudio con una base de datos de salud de Estados Unidos (Yasui y colaboradores, 2017) siguió a personas con diagnóstico de tendinopatía de Aquiles y encontró que **cerca del 4% tuvo después una rotura del tendón**. Las personas mayores fueron las más vulnerables.

Dicho al revés: **unas 96 de cada 100 personas con tendinopatía no tuvieron una rotura** durante ese seguimiento. Además, es un estudio hecho con códigos de diagnóstico, que no permiten saber bien qué tan intenso era el cuadro, qué tratamiento recibió cada persona ni si hacía ejercicio. Sirve para dimensionar, no para predecir lo que le va a pasar a alguien en particular.

Una revisión sistemática sobre factores de riesgo de rotura (Xergia y colaboradores, 2023) incluyó la tendinopatía en la lista, junto con otros factores, pero con **certeza de la evidencia baja o muy baja** para todos ellos. Su conclusión es que la rotura es multifactorial: rara vez hay una sola causa.

### Lo que pasa dentro del tendón

Un estudio clásico (Kannus y Józsa, 1991) analizó al microscopio casi 900 tendones que se habían cortado de forma espontánea y los comparó con tendones de personas sanas que murieron por accidentes. Ninguno de los tendones cortados tenía una estructura completamente normal. Pero el dato que más me sirve es otro: **un tercio de los tendones de personas sanas, que nunca habían consultado por dolor, también tenían esos cambios**.

Eso dice dos cosas. Que los cambios en la estructura del tendón son comunes con los años, aunque no duelan. Y que muchas personas que tienen una rotura no habían sentido nada antes. El dolor no es una cuenta regresiva hacia la rotura. Más bien, cuando hay dolor, hay una oportunidad para consultar y empezar a cargar el tendón de forma ordenada.

### Lo que sí suma riesgo

[[figura:aquiles-riesgo-corte]]

Dos factores merecen atención especial porque dependen de decisiones médicas:

- **Antibióticos fluoroquinolonas** (como ciprofloxacino o levofloxacino). En datos nacionales de Dinamarca (Rasmussen y colaboradores, 2024), su uso se asoció a más roturas de Aquiles, sobre todo con dosis más altas y en los 30 días posteriores. Por eso la guía holandesa sugiere evitarlos, si hay otra alternativa, en personas con antecedentes de tendinopatía.
- **Infiltraciones de corticoides.** La guía holandesa pide cautela con ellas. En una revisión Cochrane sobre inyecciones para tendinopatía de Aquiles (Kearney y colaboradores, 2015), el único evento adverso grave registrado fue una rotura, en un estudio con corticoides.

En ambos casos, lo útil es que la persona sepa que puede comentarle a su médico que tiene un tendón sensible. No se trata de rechazar un tratamiento por miedo, sino de que la decisión se tome con esa información sobre la mesa.

### ¿Y el ejercicio?

Es la duda más importante, porque es la que puede hacer que alguien deje de moverse. El ejercicio de pantorrilla progresivo es el tratamiento base de la tendinopatía de Aquiles. En una revisión con metaanálisis en red de 29 ensayos (van der Vlist y colaboradores, 2021), los autores sugieren partir por ahí porque es fácil de indicar, de bajo costo y con pocos efectos adversos.

El tendón responde a la carga: cuando se carga de forma gradual, se adapta. Lo que se asocia a problemas son los cambios bruscos, como volver al deporte en pocos días después de semanas sin hacer nada. Por eso el ejercicio no es lo que pone en riesgo al tendón. Es lo que lo prepara.

### Una forma de responderlo en la consulta

Algo así me ha funcionado, ajustándolo a cada persona:

> "Es una duda muy común y tiene sentido que te preocupe. Que el tendón se corte es poco frecuente, incluso en personas con dolor como el tuyo. Hay cosas que suman algo de riesgo, como algunos antibióticos o las infiltraciones de corticoides, y por eso vale la pena que tu médico sepa que tienes este tendón sensible. Pero el ejercicio que vamos a hacer no te pone en riesgo: va subiendo de a poco y lo ajustamos según cómo responde tu tendón. Es la forma de que se vuelva más fuerte."

Si la persona tiene factores que sí suman riesgo, como una infiltración reciente o uso de fluoroquinolonas, lo converso igual de claro y ajusto la progresión con más calma.

### Señales para consultar de inmediato

Aunque es poco frecuente, conviene que la persona sepa reconocerla: **una sensación de golpe o "patada" en la parte de atrás del tobillo**, a veces con un chasquido, seguida de dificultad para empujar con el pie o pararse en la punta. En ese caso, lo indicado es consultar ese mismo día.

### Lo que me llevo

Me quedo con que la respuesta honesta tiene dos partes. Sí, hay un riesgo algo mayor y hay factores que conviene conocer. Y no, ese riesgo no es motivo para dejar de moverse, porque la carga gradual es justamente lo que el tendón necesita. Lo que más puede cuidar a alguien es entender esto, tener un plan de ejercicio que pueda sostener y no apurar el retorno.

### Límites

La evidencia sobre factores de riesgo de rotura es de certeza baja: viene sobre todo de bases de datos y estudios observacionales, que muestran asociaciones y no causas. El estudio de Kannus y Józsa es antiguo y se hizo en población urbana de Hungría. Ninguno de estos estudios permite predecir quién va a tener una rotura.`,
    references: [
      {
        author: 'Yasui Y, Tonogai I, Rosenbaum AJ, Shimozono Y, Kawano H, Kennedy JG.',
        year: '2017',
        journal: 'BioMed Research International, 2017:7021862',
        doi: '10.1155/2017/7021862',
        title: 'The risk of Achilles tendon rupture in the patients with Achilles tendinopathy: healthcare database analysis in the United States'
      },
      {
        author: 'Xergia SA, Tsarbou C, Liveris NI, Hadjithoma M, Tzanetakou IP.',
        year: '2023',
        journal: 'The Physician and Sportsmedicine, 51(6):506-516',
        doi: '10.1080/00913847.2022.2085505',
        title: 'Risk factors for Achilles tendon rupture: an updated systematic review'
      },
      {
        author: 'Kannus P, Józsa L.',
        year: '1991',
        journal: 'The Journal of Bone and Joint Surgery. American Volume, 73(10):1507-1525',
        title: 'Histopathological changes preceding spontaneous rupture of a tendon. A controlled study of 891 patients'
      },
      {
        author: 'Rasmussen PV, Strange JE, Holt A.',
        year: '2024',
        journal: 'Journal of Sport and Health Science, 13(6):749-750',
        doi: '10.1016/j.jshs.2024.04.001',
        title: 'Oral fluoroquinolones and the risk of Achilles tendon rupture'
      },
      {
        author: 'Kearney RS, Parsons N, Metcalfe D, Costa ML.',
        year: '2015',
        journal: 'Cochrane Database of Systematic Reviews, (5):CD010960',
        doi: '10.1002/14651858.CD010960.pub2',
        title: 'Injection therapies for Achilles tendinopathy'
      },
      {
        author: 'van der Vlist AC, Winters M, Weir A, et al.',
        year: '2021',
        journal: 'British Journal of Sports Medicine, 55(5):249-256',
        doi: '10.1136/bjsports-2019-101872',
        title: 'Which treatment is most effective for patients with Achilles tendinopathy? A living systematic review with network meta-analysis of 29 randomised controlled trials'
      }
    ]
  },
  {
    id: '71',
    slug: 'hombro-rodilla-imagen-personas-sin-dolor',
    title: 'Hombro y rodilla: lo que muestra la imagen en personas sin dolor',
    subtitle: 'Lo que pasa en la columna también pasa en el hombro y la rodilla. Cinco estudios que me ayudan a explicar un informe de resonancia o ecografía sin asustar a nadie.',
    categoryType: 'paciente',
    categoryValue: 'evidencia-dolor',
    categoryLabel: '¿Qué dice la evidencia sobre mi dolor?',
    audience: 'ambos',
    date: '5 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 8,
    summary: 'Los cambios en el manguito rotador, el cartílago y el menisco aumentan con la edad y son muy frecuentes en personas que no sienten nada. La imagen describe cómo está la estructura; no dice cuánto te va a doler ni qué puedes hacer.',
    pullQuote: 'Si un cambio aparece en muchas personas sin dolor, no alcanza por sí solo para explicar el dolor de una persona en particular.',
    paraHoy: {
      decir: 'Lo que dice tu informe lo tiene mucha gente de tu edad que no siente nada. Por eso no asumimos que eso es lo que te duele.',
      hacer: 'Mirar cómo empezó el dolor, qué movimientos cuestan y cómo responde a la carga, y partir con ejercicio.',
      evitar: 'Explicar el informe con palabras como \'roto\' o \'gastado\'.',
    },
    content: `Imagina a alguien de 55 años que lleva un par de meses con dolor en el hombro al levantar el brazo. Se hace una ecografía y el informe dice "rotura parcial del supraespinoso". Desde ese día deja de levantar el brazo sobre la cabeza, duerme pendiente del hombro y se pregunta si va a necesitar una cirugía.

Es una reacción muy comprensible. La palabra "rotura" suena a algo que se rompió y que hay que cuidar. Lo que casi nadie le cuenta es que muchas personas de su edad, sin ningún dolor, tendrían un informe parecido.

En la [paradoja de la imagenología lumbar](#/articulo/paradoja-imagenologia-lumbar) vimos esto en la columna. Acá junté lo que se sabe del hombro y la rodilla.

### El hombro: el manguito rotador

**Los cambios aumentan con la edad, con o sin dolor.** Teunis y colaboradores (2014) reunieron 30 estudios con 6.112 hombros. Los cambios en el manguito rotador iban desde cerca del **10% en personas de 20 años o menos hasta el 62% en personas de 80 años o más**. Y el aumento con la edad fue parecido en personas con y sin síntomas.

[[figura:manguito-edad]]

**La mayoría de las roturas completas no duele.** Minagawa y colaboradores (2013) hicieron una ecografía de ambos hombros a 664 habitantes de un pueblo de Japón, tuvieran o no molestias. El 22% tenía una rotura completa del manguito. Ninguna persona entre los 20 y los 49 años la tenía, pero desde los 50 años las roturas aumentaban década a década. Lo más llamativo: **dos de cada tres roturas no daban ningún síntoma**.

[[figura:manguito-roturas-decada]]

Esto cambia cómo leo un informe de hombro. Si alguien de 60 años tiene dolor y una rotura en la ecografía, la rotura puede tener que ver, o puede ser un hallazgo que esa persona ya tenía antes de que empezara el dolor. La imagen sola no lo distingue. Lo que sí ayuda es la evaluación: cómo empezó, qué movimientos le cuestan, cuánta fuerza tiene y cómo responde a la carga.

Y la buena noticia es que el ejercicio sigue siendo la base del tratamiento, como vimos en el artículo sobre [dolor de hombro en atención primaria](#/articulo/dolor-hombro-atencion-primaria-haas-2026) y en el de [cuándo considerar la cirugía del manguito](#/articulo/decision-cirugia-hombro-manguito-rotador-malliaras-2021).

### La rodilla: cartílago y menisco

**Cambios frecuentes en rodillas sin dolor ni lesiones.** Culvenor y colaboradores (2019) hicieron un metaanálisis de 63 estudios con 5.397 rodillas de adultos **sin dolor y sin lesiones previas**:

[[figura:imagen-rodilla-hombro-sin-dolor]]

- **Cartílago:** cambios en el 11% de los menores de 40 años y en el 43% de las personas de 40 o más.
- **Menisco:** roturas en el 4% de los menores de 40 y en el 19% de las personas de 40 o más.
- **Edema en el hueso:** 18% en general.
- **Osteofitos** (pequeños bordes de hueso): 25% en general, más frecuentes con la edad.

**Con resonancias más precisas, aparecen todavía más cambios.** Horga y colaboradores (2020) usaron una resonancia de alta resolución en 230 rodillas de 115 adultos sedentarios, sin lesiones y sin molestias, con una edad promedio de 44 años. **El 97% de las rodillas tenía al menos un cambio**, y el 30% tenía una rotura de menisco.

**El menisco, con y sin dolor.** Englund y colaboradores (2008) estudiaron 991 personas de 50 a 90 años elegidas al azar, sin importar si tenían molestias. Entre quienes tenían una rotura de menisco, **el 61% no había tenido dolor, molestia ni rigidez en el último mes**. Y entre las personas con artrosis en la radiografía, la rotura aparecía casi igual de seguido en quienes tenían síntomas (63%) que en quienes no (60%).

[[figura:menisco-sin-sintomas]]

En la práctica, esto significa que una rotura de menisco en una persona de 55 años con dolor de rodilla no explica por sí sola ese dolor. Puede que esté relacionada; puede que no. Algo parecido conté en el artículo sobre [los mitos del cartílago de rodilla](#/articulo/mitos-cartilago-rodilla-neumaticos).

### Entonces, ¿por qué duele?

Si los cambios en la imagen no lo explican todo, es lógico preguntarse de dónde viene el dolor. La respuesta corta es que el dolor depende de cuánto peligro percibe el sistema nervioso, y eso se ve influido por muchas cosas además de la estructura: cuánta carga ha tenido la zona en las últimas semanas, cómo está durmiendo la persona, el estrés, lo que cree que le pasa y el miedo a moverse. Lo explico con más calma en la serie [Explicar el dolor](#/articulo/explicar-el-dolor-1-el-dolor-protege).

Un tejido puede estar más sensible sin estar dañado, y puede tener cambios sin doler. Por eso dos personas con el mismo informe pueden estar muy distintas.

### Cuándo la imagen sí ayuda

Nada de esto significa que la imagen no sirva. Hay situaciones en que aporta información importante para decidir:

- Después de una caída o un golpe con **pérdida importante de fuerza** en el hombro, por ejemplo no poder levantar el brazo.
- Después de una torcedura de rodilla con **hinchazón rápida**, sensación de inestabilidad o una rodilla que **se bloquea y no se puede estirar**.
- Cuando el dolor no mejora pese a un tratamiento bien hecho y se está **evaluando una cirugía**.
- Cuando hay señales que hacen pensar en algo distinto a un problema musculoesquelético, como fiebre, baja de peso sin explicación o dolor que no cambia con nada.

Fuera de esas situaciones, la pregunta que me hago antes de pedir o leer una imagen es: ¿qué decisión va a cambiar con esto?

### Cómo lo converso en la consulta

Algo así me ha funcionado, ajustándolo a cada persona:

> "Lo que dice tu informe es real, pero es algo que tiene mucha gente de tu edad que no siente nada. Así que no podemos asumir que eso es lo que te duele. Lo que sí sabemos es que tu hombro está más sensible ahora, y que responde bien cuando lo cargamos de a poco. Vamos a ver cómo responde, y eso nos va a decir mucho más que la imagen."

Para mostrarlo, en la [Pizarra](#/pizarra) están los gráficos "Personas sin dolor" de columna, hombro y rodilla, y el traductor del informe, que pone al lado de cada palabra que asusta lo que significa en simple.

**Si eres paciente:** tu informe describe cómo se ve tu hombro o tu rodilla, no cuánto te va a doler ni qué puedes hacer. Pregúntale a tu kinesiólogo qué significa cada palabra y si ese cambio calza con lo que te pasa. Lo que más ayuda casi siempre es lo mismo: entender, moverte y subir la carga de a poco.

**Si eres clínico:** cuida las palabras. Decir "tienes el manguito roto" o "la rodilla gastada" puede hacer que alguien se mueva con miedo durante meses. Explicar que es un cambio frecuente con la edad, y que el plan no depende solo de la imagen, puede bajar esa amenaza y abrir la puerta al ejercicio.

### Lo que me llevo

Me quedo con que la pregunta útil no es "¿qué muestra la imagen?", sino "¿calza lo que muestra la imagen con lo que le pasa a esta persona?". Si un cambio aparece en muchas personas sin dolor, no alcanza por sí solo para explicar el dolor de alguien en particular. La imagen es una pieza más, junto con la historia, la evaluación y cómo responde la persona a la carga.

### Límites

- En el estudio de Teunis, el dato por edad incluye personas con y sin síntomas juntas.
- El estudio de Minagawa se hizo con ecografía en un solo pueblo de Japón, y solo contó roturas completas.
- En el metaanálisis de Culvenor, las cifras variaron bastante entre estudios según la resonancia usada, la actividad física de las personas y el riesgo de sesgo.
- El estudio de Horga incluyó pocas personas, todas sedentarias, y una resonancia más sensible que la habitual.
- Ninguno de estos estudios dice que estos cambios nunca se relacionen con dolor. Dicen que son frecuentes sin dolor, y que hay que interpretarlos junto con la evaluación clínica.`,
    references: [
      {
        author: 'Teunis T, Lubberts B, Reilly BT, Ring D.',
        year: '2014',
        journal: 'Journal of Shoulder and Elbow Surgery, 23(12):1913-1921',
        doi: '10.1016/j.jse.2014.08.001',
        title: 'A systematic review and pooled analysis of the prevalence of rotator cuff disease with increasing age'
      },
      {
        author: 'Minagawa H, Yamamoto N, Abe H, et al.',
        year: '2013',
        journal: 'Journal of Orthopaedics, 10(1):8-12',
        doi: '10.1016/j.jor.2013.01.008',
        title: 'Prevalence of symptomatic and asymptomatic rotator cuff tears in the general population: from mass-screening in one village'
      },
      {
        author: 'Culvenor AG, Øiestad BE, Hart HF, Stefanik JJ, Guermazi A, Crossley KM.',
        year: '2019',
        journal: 'British Journal of Sports Medicine, 53(20):1268-1278',
        doi: '10.1136/bjsports-2018-099257',
        title: 'Prevalence of knee osteoarthritis features on magnetic resonance imaging in asymptomatic uninjured adults: a systematic review and meta-analysis'
      },
      {
        author: 'Horga LM, Hirschmann AC, Henckel J, et al.',
        year: '2020',
        journal: 'Skeletal Radiology, 49(7):1099-1107',
        doi: '10.1007/s00256-020-03394-z',
        title: 'Prevalence of abnormal findings in 230 knees of asymptomatic adults using 3.0 T MRI'
      },
      {
        author: 'Englund M, Guermazi A, Gale D, et al.',
        year: '2008',
        journal: 'The New England Journal of Medicine, 359(11):1108-1115',
        doi: '10.1056/NEJMoa0800777',
        title: 'Incidental meniscal findings on knee MRI in middle-aged and elderly persons'
      },
      {
        author: 'Brinjikji W, Luetmer PH, Comstock B, et al.',
        year: '2015',
        journal: 'American Journal of Neuroradiology, 36(4):811-816',
        doi: '10.3174/ajnr.A4173',
        title: 'Systematic literature review of imaging features of spinal degeneration in asymptomatic populations'
      }
    ]
  },
  {
    id: '72',
    slug: 'descansar-no-es-desconectarse',
    title: 'Descansar no es lo mismo que desconectarse',
    subtitle: 'Puedes estar en el sillón y seguir trabajando en tu cabeza. Lo que dicen los estudios sobre la desconexión psicológica, y por qué me importa en la consulta.',
    categoryType: 'tematica',
    categoryValue: 'salud-mental',
    categoryLabel: 'Mente, estrés y dolor',
    audience: 'ambos',
    date: '7 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 7,
    summary: 'Recuperarse del día no depende solo de parar, sino de dejar de pensar en lo pendiente. Cuesta más justo cuando hay más estrés, pero se puede entrenar.',
    pullQuote: 'Descansar no es solo parar: es darle a la cabeza un rato para salir de lo pendiente.',
    paraHoy: {
      decir: 'Descansar también es darle a la cabeza un rato libre de lo pendiente.',
      hacer: 'Poner nota del 1 al 10 a las cuatro formas de recuperarse, elegir juntos una o dos acciones y volver a medir en dos o tres semanas.',
      evitar: 'Pedirle a la persona que se relaje sin darle una forma concreta de hacerlo.',
    },
    content: `Imagina a alguien que termina de trabajar a las seis, llega a la casa y se tira en el sillón. Pero mientras ve una serie, revisa el correo "por si acaso", repasa la conversación incómoda que tuvo con su jefa y arma mentalmente la lista de mañana. A las once se acuesta cansado, le cuesta dormirse y al otro día amanece igual de agotado. Paró, pero no descansó.

A esto los investigadores le llaman **falta de desconexión psicológica**. Y es algo que veo mucho en la consulta, sobre todo en personas con dolor que se mantiene en el tiempo.

### Qué es desconectarse

Sabine Sonnentag y Charlotte Fritz (2007) estudiaron cómo se recuperan las personas del trabajo en su tiempo libre. Con más de 900 participantes, describieron cuatro experiencias distintas que ayudan a recuperarse:

[[figura:experiencias-recuperacion]]

- **Desconectar:** dejar de pensar en el trabajo o en los problemas. No basta con estar lejos de la oficina; la mente también tiene que salir.
- **Relajarse:** bajar el ritmo y la activación del cuerpo.
- **Hacer algo distinto:** algo que disfrutes y te saque de la rutina, como aprender un instrumento, cocinar algo nuevo o entrenar. Los investigadores lo llaman *dominio*, porque suele traer un pequeño desafío que se siente bien superar.
- **Decidir:** sentir que tú eliges qué hacer con tu tiempo libre.

Lo interesante es que son cosas diferentes. Alguien puede estar muy relajado viendo el celular y seguir pensando en el trabajo. Y alguien puede estar haciendo algo exigente, como jugar a la pelota, y desconectarse por completo.

### Cuesta más justo cuando más se necesita

El modelo que propone Sonnentag se llama de **estrés y desconexión**: cuando el día tiene más carga, más cuesta desconectarse, y sin desconexión el estrés del día sigue presente hasta la noche.

Un estudio de Sonnentag y Lischetzke (2018) lo muestra bien. Siguieron a 137 personas durante una semana, con encuestas al terminar el trabajo y antes de dormir. Los días con tareas que sentían innecesarias terminaban con peor ánimo y menos confianza en sí mismos. Eso se asoció a menos desconexión en la tarde, y la falta de desconexión empeoró todavía más el ánimo a la hora de acostarse.

Es una trampa: cuando más necesitas recuperarte, más difícil es hacerlo.

### Qué tiene que ver con el dolor

El dolor depende de cuánto peligro percibe el sistema nervioso, y el estrés que no se apaga es una de las cosas que lo mantienen más alerta. Lo explico en la serie [Explicar el dolor](#/articulo/explicar-el-dolor-5-las-amenazas-escondidas), donde hablo de las amenazas que no siempre vemos.

Hay algunos datos que apuntan en esa dirección. En un estudio con 382 personas que trabajaban desde la casa (Cropley y colaboradores, 2023), quienes casi no tomaban pausas durante el día reportaban más dolores de cabeza, más cansancio físico y mental, más problemas para dormir, y les costaba más desconectarse en la tarde.

Quiero ser honesto: la relación directa entre desconexión y dolor musculoesquelético todavía está poco estudiada, y la mayoría de los estudios son de asociación. Pero sí sabemos que el sueño, el cansancio y el estrés influyen en el dolor, y la desconexión está muy ligada a los tres. Por eso me parece que vale la pena preguntarlo.

### Se puede entrenar

La buena noticia es que desconectarse es una habilidad, no un rasgo fijo. Un metaanálisis de 30 estudios con 3.725 personas (Karabinski y colaboradores, 2021) encontró que las intervenciones para mejorar la desconexión funcionan, con un efecto moderado. Tres detalles me parecieron importantes:

- Funcionaron mejor las intervenciones más largas y con más práctica.
- Funcionaron mejor en personas que ya tenían problemas de salud o de recuperación.
- Las que ayudaban a mirar las exigencias del trabajo de otra forma fueron las más efectivas.

Y en un metaanálisis sobre vacaciones (Grant y colaboradores, 2025), las experiencias que más se relacionaron con sentirse mejor fueron desconectarse y hacer actividad física.

### Ideas para probar

Estas son ideas que uso en la consulta, ajustadas a cada persona. No todas tienen un estudio propio detrás, pero apuntan a lo mismo: ayudar a la cabeza a salir del trabajo.

- **Un cierre del día.** Antes de terminar, anotar lo pendiente para mañana. Lo que queda escrito no necesita quedarse dando vueltas.
- **Una transición.** Caminar, cambiarse de ropa o ducharse al llegar. Algo que marque que el día de trabajo terminó.
- **Límites con el celular.** Silenciar el correo y los grupos del trabajo a cierta hora, si el trabajo lo permite.
- **Algo que disfrutes.** Entrenar, tocar música, cocinar, jugar con tus hijos. Cuando estás concentrado en algo que te gusta, queda menos espacio para lo pendiente.
- **Moverse.** La actividad física aparece una y otra vez en estos estudios, y además es parte del tratamiento del dolor.

### Cómo lo uso en la consulta

Cuando alguien me cuenta que duerme mal, que siempre está cansado o que el dolor empeora en semanas de mucha carga, le pregunto por su descanso. No solo cuántas horas, sino qué hace y dónde está su cabeza en ese rato.

### Un plan en conjunto, y ver cómo cambia

Lo que mejor me ha funcionado es convertir esto en algo concreto y medible, en tres pasos:

1. **Poner nota.** Del 1 al 10, ¿qué tanto logras cada una de las cuatro formas de recuperarte en una semana normal? Casi siempre aparece una más baja que las demás, y por ahí partimos.
2. **Elegir juntos qué probar.** Una o dos acciones, no más, que calcen con la vida de la persona. Definimos cuándo las va a hacer y cómo vamos a saber si ayudan: dormirse más rápido, amanecer menos cansado o pensar menos en el trabajo en la tarde.
3. **Volver a medir.** A las dos o tres semanas ponemos nota otra vez. Si subió, seguimos. Si no, ajustamos el plan sin culpas.

En la [Pizarra](#/pizarra) está todo esto en el tema "Estrés y descanso": una hoja para poner nota, con espacio para las mediciones siguientes y el cambio, y otra para el plan. Así la persona ve en una sola imagen dónde partió y cómo va.

Si lo que más cuesta es la noche, sigue en [Cuando la cabeza no para de noche](#/articulo/cabeza-que-no-para-sueno-dolor).

**Si eres paciente:** si sientes que nunca terminas de descansar, puede que no sea falta de tiempo libre, sino de desconexión. Prueba una sola idea de la lista durante dos semanas y fíjate cómo duermes y cómo amaneces.

**Si eres clínico:** preguntar por el descanso es parte de entender el dolor, igual que preguntar por la carga de entrenamiento o el sueño. Y conviene saber cuándo derivar: si la preocupación no deja dormir durante semanas, si el ánimo está bajo casi todos los días o si la persona siente que no puede más, lo indicado es sumar a un psicólogo o a un médico.

### Lo que me llevo

Me quedo con que descansar no es solo parar: es darle a la cabeza un rato para salir de lo pendiente. Y que eso no es un lujo, sino parte de recuperarse, también del dolor. No se trata de exigirle a nadie que "se relaje", sino de ayudar a encontrar una forma concreta de desconectarse que calce con su vida.

### Límites

- La mayoría de los estudios sobre desconexión son con trabajadores y miden el bienestar, el cansancio o el sueño, no el dolor directamente.
- El efecto de las intervenciones es moderado y los estudios usan formatos muy distintos.
- Muchos datos vienen de encuestas en que las personas reportan cómo se sienten, lo que tiene sus limitaciones.`,
    references: [
      {
        author: 'Sonnentag S, Fritz C.',
        year: '2007',
        journal: 'Journal of Occupational Health Psychology, 12(3):204-221',
        doi: '10.1037/1076-8998.12.3.204',
        title: 'The Recovery Experience Questionnaire: development and validation of a measure for assessing recuperation and unwinding from work'
      },
      {
        author: 'Sonnentag S, Lischetzke T.',
        year: '2018',
        journal: 'Journal of Occupational Health Psychology, 23(2):248-261',
        doi: '10.1037/ocp0000077',
        title: 'Illegitimate tasks reach into afterwork hours: a multilevel study'
      },
      {
        author: 'Karabinski T, Haun VC, Nübold A, Wendsche J, Wegge J.',
        year: '2021',
        journal: 'Journal of Occupational Health Psychology, 26(3):224-242',
        doi: '10.1037/ocp0000280',
        title: 'Interventions for improving psychological detachment from work: a meta-analysis'
      },
      {
        author: 'Grant RS, Buchanan BE, Shockley KM.',
        year: '2025',
        journal: 'Journal of Applied Psychology, 110(7):887-905',
        doi: '10.1037/apl0001262',
        title: 'I need a vacation: a meta-analysis of vacation and employee well-being'
      },
      {
        author: 'Cropley M, Weidenstedt L, Leick B, Sütterlin S.',
        year: '2023',
        journal: 'Ergonomics, 66(4):443-453',
        doi: '10.1080/00140139.2022.2095038',
        title: 'Working from home during lockdown: the association between rest breaks and well-being'
      }
    ]
  },
  {
    id: '73',
    slug: 'cabeza-que-no-para-sueno-dolor',
    title: 'Cuando la cabeza no para de noche: preocupación, sueño y dolor',
    subtitle: 'Acostarse cansado y quedarse dando vueltas a lo pendiente es muy común. Qué dicen los estudios sobre la preocupación antes de dormir, por qué importa para el dolor y qué se puede probar.',
    categoryType: 'tematica',
    categoryValue: 'salud-mental',
    categoryLabel: 'Mente, estrés y dolor',
    audience: 'ambos',
    date: '7 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 7,
    summary: 'Dormir mal se asocia a más riesgo de desarrollar dolor, y la preocupación antes de dormir es una de las cosas que más cuesta apagar. Hay herramientas simples para probar y una terapia específica cuando el problema se instala.',
    pullQuote: 'La cabeza no se apaga a la fuerza. Se le ayuda a soltar lo pendiente.',
    paraHoy: {
      decir: 'Cuando cuesta dormir, el dolor suele estar más alto. Cuidar las noches es parte del tratamiento.',
      hacer: 'Probar una lista de pendientes bien específica, de 5 minutos, antes de acostarse, y anotar durante dos semanas cómo fueron las noches.',
      evitar: 'Obligarse a dormir o quedarse mucho rato en la cama dando vueltas.',
    },
    content: `Imagina a alguien que se acuesta a las once, cansado después de un día largo. Apaga la luz y su cabeza empieza: lo que no alcanzó a hacer, la reunión de mañana, una cuenta por pagar, si el dolor de espalda va a estar peor al despertar. Mira la hora a la una, después a las dos. Al otro día amanece cansado y con más dolor, y esa noche le cuesta más dormirse porque ya teme no poder hacerlo.

Esto sigue muy de cerca lo que conté en [Descansar no es lo mismo que desconectarse](#/articulo/descansar-no-es-desconectarse): cuando la cabeza no sale de lo pendiente durante la tarde, muchas veces lo sigue haciendo en la cama.

### Preocuparse y rumiar

Los investigadores agrupan estas formas de pensar bajo el nombre de **pensamiento negativo repetitivo**. Incluye dos cosas parecidas:

- **Preocuparse:** pensar una y otra vez en lo que podría pasar. "¿Y si mañana me duele más?"
- **Rumiar:** darle vueltas a lo que ya pasó. "¿Por qué le dije eso?", "¿por qué me lesioné?"

Pensar en los problemas no es malo en sí: a veces sirve para resolverlos. El problema es cuando el pensamiento da vueltas sin llegar a ninguna parte, y sobre todo cuando lo hace a la hora de dormir.

### Por qué importa para el dolor

Una revisión de estudios longitudinales con más de 61.000 personas (Afolalu y colaboradores, 2018) encontró que **cuando el sueño empeora, el riesgo de desarrollar una condición dolorosa se multiplica por dos o tres**. También se asoció a peor función física. Y al revés: cuando el sueño mejoraba, la función física también mejoraba un poco.

No significa que dormir mal sea la causa de todo dolor, pero sí que el sueño es una pieza que vale la pena cuidar. Algo de esto conté en la infografía [Sueño y dolor](#/infografias/sueno-y-dolor).

### Lo que se puede probar

**Escribir una lista de mañana, bien específica.** En un estudio en laboratorio de sueño (Scullin y colaboradores, 2018), 57 adultos jóvenes escribieron durante 5 minutos antes de acostarse. A unos les tocó escribir lo que tenían pendiente para los próximos días; a otros, lo que ya habían hecho. **Los que escribieron la lista de pendientes se durmieron más rápido**, y mientras más específica era la lista, más rápido se dormían. Es un estudio pequeño y con personas sanas, pero la idea es simple y no cuesta nada: lo que queda escrito no necesita quedarse dando vueltas.

**Separar la cama de la preocupación.** Una idea de la terapia para el insomnio es que la cama vuelva a asociarse con dormir, no con pensar. Si después de un rato no te duermes y la cabeza no para, puede ayudar levantarse, hacer algo tranquilo con poca luz y volver cuando aparezca el sueño.

**Darle un horario a la preocupación.** Algunos proponen dejar un rato fijo en la tarde para preocuparse, y postergar las preocupaciones hasta ese momento. Quiero ser honesto: la evidencia es mixta. Un ensayo con casi mil personas que lo hicieron por internet (Versluis y colaboradores, 2016) no encontró beneficios, y a muchos les costaba postergar. Puede servirle a algunas personas, pero no lo pondría como primera opción.

**Una rutina para bajar el ritmo.** Dejar el celular fuera de la pieza, bajar las luces y mantener horarios parecidos todos los días son medidas simples que ayudan a que el cuerpo entienda que el día terminó.

### Cuándo hace falta algo más

Si cuesta dormir **tres o más noches por semana durante varios meses** y eso afecta el día, probablemente se trate de insomnio, y ahí lo indicado es la **terapia cognitivo conductual para el insomnio**, con un profesional formado en ella. Un metaanálisis de 15 ensayos (Ballesio y colaboradores, 2021) encontró que esta terapia, además de mejorar el sueño, reduce la preocupación con un efecto moderado a grande; sobre la rumiación el efecto fue pequeño.

Y si la preocupación aparece todo el día, si el ánimo está bajo casi siempre o la persona siente que no puede más, conviene sumar a un psicólogo o a un médico.

### Un plan en conjunto, y ver cómo cambia

En la consulta lo trabajo igual que la desconexión:

1. **Conversar cómo son las noches.** Cuánto demora en dormirse, en qué piensa, cómo amanece.
2. **Armar juntos una rutina corta.** Dos o tres pasos con hora, que calcen con su vida. Por ejemplo: 22:30 escribir la lista de mañana; 22:40 celular fuera de la pieza.
3. **Registrar dos semanas.** Cada mañana marcar si se durmió sin dar tantas vueltas y si amaneció más descansado. Al final miramos juntos cuántas noches fueron mejores.

En la [Pizarra](#/pizarra), dentro de "Estrés y descanso", está la herramienta "Apagar la cabeza antes de dormir", con la rutina arriba y el registro de 14 noches abajo.

**Si eres paciente:** no intentes obligarte a dormir; casi siempre empeora las cosas. Prueba una lista de mañana bien específica durante dos semanas y fíjate cómo cambian tus noches.

**Si eres clínico:** preguntar cómo duerme la persona, y en qué piensa cuando no duerme, abre una conversación muy útil sobre el dolor. Y conviene conocer a quién derivar para terapia del insomnio.

### Lo que me llevo

Me quedo con que la cabeza no se apaga a la fuerza: se le ayuda a soltar lo pendiente. Y que cuidar las noches no es un detalle aparte del tratamiento del dolor, sino parte de él.

### Límites

- La relación entre sueño y dolor viene de estudios observacionales: muestra asociación, no prueba que una cosa cause la otra.
- El estudio de la lista de pendientes es pequeño, de una sola noche y con adultos jóvenes sanos.
- La evidencia sobre darle un horario a la preocupación es mixta.`,
    references: [
      {
        author: 'Afolalu EF, Ramlee F, Tang NKY.',
        year: '2018',
        journal: 'Sleep Medicine Reviews, 39:82-97',
        doi: '10.1016/j.smrv.2017.08.001',
        title: 'Effects of sleep changes on pain-related health outcomes in the general population: a systematic review of longitudinal studies with exploratory meta-analysis'
      },
      {
        author: 'Scullin MK, Krueger ML, Ballard HK, Pruett N, Bliwise DL.',
        year: '2018',
        journal: 'Journal of Experimental Psychology: General, 147(1):139-146',
        doi: '10.1037/xge0000374',
        title: 'The effects of bedtime writing on difficulty falling asleep: a polysomnographic study comparing to-do lists and completed activity lists'
      },
      {
        author: 'Ballesio A, Bacaro V, Vacca M, et al.',
        year: '2021',
        journal: 'Sleep Medicine Reviews, 55:101378',
        doi: '10.1016/j.smrv.2020.101378',
        title: 'Does cognitive behaviour therapy for insomnia reduce repetitive negative thinking and sleep-related worry beliefs? A systematic review and meta-analysis'
      },
      {
        author: 'Versluis A, Verkuil B, Brosschot JF.',
        year: '2016',
        journal: 'British Journal of Health Psychology, 21(2):318-335',
        doi: '10.1111/bjhp.12170',
        title: 'Reducing worry and subjective health complaints: a randomized trial of an internet-delivered worry postponement intervention'
      }
    ]
  },
  {
    id: '74',
    slug: 'ejercicio-hipoalgesia-una-sesion-y-regular-vaegter-2020',
    title: 'El ejercicio baja el dolor, pero no igual en todos',
    subtitle: 'Una revisión de Vaegter y Jones sobre lo que pasa con el dolor después de una sesión de ejercicio y después de semanas de entrenamiento, en personas con y sin dolor persistente.',
    categoryType: 'tematica',
    categoryValue: 'dolor-persistente',
    categoryLabel: 'Dolor persistente y neurociencia',
    audience: 'ambos',
    date: '8 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 7,
    summary: 'Una sola sesión de ejercicio suele bajar la sensibilidad al dolor en personas sin dolor, pero en dolor persistente la respuesta es más variable. Empezar suave, por zonas que no duelen, y conversar lo que la persona espera del ejercicio puede marcar la diferencia.',
    pullQuote: 'Si después de entrenar a alguien le duele más, no siempre es que el ejercicio no le sirva. A veces es que la dosis o la zona no eran las de partida.',
    paraHoy: {
      decir: 'Moverse suele bajar el dolor, pero cada cuerpo responde distinto. Vamos a encontrar juntos por dónde partir.',
      hacer: 'Antes de indicar ejercicio, preguntar qué espera la persona que pase con su dolor y qué tipo de ejercicio prefiere.',
      evitar: 'Partir con alta intensidad justo en la zona que más duele en alguien muy sensibilizado.',
    },
    content: `Casi todos los que trabajamos con dolor lo hemos visto: una persona termina la sesión diciendo que se siente mejor, y otra, con un ejercicio parecido, llega a la siguiente diciendo que quedó peor. Esta revisión de Henrik Vaegter y Matthew Jones (2020) ayuda a entender por qué.

### Qué es la hipoalgesia inducida por ejercicio

Así se llama a la baja en la sensibilidad al dolor que aparece después de hacer ejercicio. Se describió por primera vez hace unos 40 años y se estudia casi siempre en laboratorio: se mide cuánta presión aguanta la persona antes de sentir dolor, antes y después de moverse.

Sirve separar dos cosas que la revisión distingue bien:

- **El umbral:** el punto en que algo empieza a doler.
- **La tolerancia:** cuánto dolor la persona puede aguantar una vez que aparece.

[[figura:eih-una-sesion-vs-regular]]

### Una sola sesión, en personas sin dolor

En personas sin dolor, el ejercicio aeróbico, el de fuerza y el isométrico (por ejemplo, una sentadilla contra la pared) **suelen subir el umbral de dolor entre un 15 y un 20%** comparado con quedarse en reposo. El efecto es mayor cerca de los músculos que trabajaron y **dura poco: desde unos 5 hasta unos 30 minutos**.

No hace falta mucho. En un estudio con 35 personas sin dolor, una contracción isométrica de 3 minutos de rodilla y una caminata de 6 minutos subieron cerca de un 20% la tolerancia al dolor.

También influye lo que la persona espera. En un ensayo, explicar antes del ejercicio que este puede bajar el dolor aumentó un poco el efecto.

Y algo importante: la respuesta no es igual en todos, ni en la misma persona de un día a otro.

### Entrenar durante semanas

Con el entrenamiento regular, en personas sin dolor, lo que más cambia es la **tolerancia** más que el umbral. Los deportistas, por ejemplo, toleran más dolor que personas menos activas. La revisión cita además un metaanálisis según el cual **hacer ejercicio 2 a 3 veces por semana reduce en un 33% el riesgo de dolor lumbar**.

En tratamiento, las mejoras clínicamente relevantes del dolor suelen aparecer **entre las 8 y 12 semanas**. Una sesión no reemplaza eso, pero puede ser una buena puerta de entrada.

### Qué pasa en dolor persistente

Aquí la respuesta es menos predecible. En algunos cuadros, como dolor musculoesquelético crónico, dolor de hombro, dolor patelofemoral o artrosis de rodilla, se ha visto hipoalgesia después de una sesión. En otros, como fibromialgia, latigazo cervical o dolor generalizado, el efecto es menor y a veces el dolor incluso sube un rato.

Los autores proponen algunas razones:

- **Un sistema nervioso más sensibilizado**, con menos capacidad de frenar el dolor desde arriba (lo conté en [Modulación descendente y ejercicio](#/articulo/neurociencia-dolor-practica-parte-6-modulacion-descendente-ejercicio-eih-hoegh-2024)).
- **La dosis.** En fibromialgia, 20 minutos de ejercicio aeróbico a una intensidad elegida por la persona (cerca del 45% de la frecuencia cardíaca máxima) bajaron más el dolor que una intensidad indicada más alta. En epicondilalgia, el isométrico por sobre el umbral de dolor aumentó el dolor; por debajo, no.
- **La zona.** Ejercitar la parte que duele a veces da menos efecto, o más dolor, que ejercitar una zona que no duele.
- **Las expectativas.** Muchas personas con dolor persistente esperan que el ejercicio les aumente el dolor, y esas creencias pesan.

### Lo que proponen para la práctica

1. **Partir por zonas que no duelan y con ejercicio de baja intensidad**, como caminar, puede ser un buen primer paso.
2. **Preguntar antes** qué cree la persona que le hará el ejercicio, qué espera y qué tipo de ejercicio prefiere.
3. **Trabajar esas creencias con educación.** Hay algo de evidencia de que combinar ejercicio y educación funciona mejor que cada uno por separado.

Esto calza con lo que conté en [Entrenar sin que suene la alarma](#/articulo/explicar-el-dolor-8-entrenar-sin-que-suene-la-alarma) y en [Fisiología de la analgesia inducida por ejercicio](#/articulo/fisiologia-ejercicio-analgesia-inducida).

**Si eres paciente:** si un ejercicio te dejó con más dolor, no significa que moverte te haga daño ni que el ejercicio no sea para ti. Muchas veces hay que ajustar cuánto, cómo y por dónde empezar.

**Si eres clínico:** antes de pensar que la persona "no responde", revisa la dosis, la zona y lo que espera. Y explícale qué puede sentir durante y después.

### Lo que me llevo

Me quedo con que el efecto del ejercicio sobre el dolor no es un interruptor que funciona igual en todos. En dolor persistente, partir suave y en conjunto con la persona no es ir lento: es darle al sistema nervioso la oportunidad de responder bien.

### Límites

- La mayoría de los estudios sobre este efecto son pequeños (50 personas o menos) y sin grupo control, por lo que probablemente sobreestiman el efecto.
- Casi todo se mide en laboratorio con estímulos de presión, calor o frío; no es lo mismo que el dolor clínico del día a día.
- Los métodos varían mucho entre estudios, y el tamaño real del efecto de una sola sesión todavía no se conoce.`,
    references: [
      {
        author: 'Vaegter HB, Jones MD.',
        year: '2020',
        journal: 'PAIN Reports, 5(5):e823',
        doi: '10.1097/PR9.0000000000000823',
        title: 'Exercise-induced hypoalgesia after acute and regular exercise: experimental and clinical manifestations and possible mechanisms in individuals with and without pain'
      }
    ]
  },
  {
    id: '75',
    slug: 'dolor-persistente-fisiologia-no-anatomia',
    title: 'Cuando el dolor persiste, el problema es más de cómo funcionas que de cómo estás hecho',
    subtitle: 'Si el dolor lleva meses, mirar solo la estructura deja la mitad de la historia afuera. Qué cambia en el sistema nervioso cuando el dolor se queda, y por qué eso abre caminos para tratarlo.',
    categoryType: 'tematica',
    categoryValue: 'dolor-persistente',
    categoryLabel: 'Dolor persistente y neurociencia',
    audience: 'ambos',
    date: '9 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 7,
    summary: 'Cuando el dolor dura meses, lo que mejor lo explica no suele ser una estructura dañada, sino un sistema nervioso que cambió su forma de procesar las señales. La buena noticia: la fisiología cambia, y se puede entrenar.',
    pullQuote: 'Tu anatomía cuenta una parte. Cuando el dolor persiste, tu fisiología cuenta el resto.',
    paraHoy: {
      decir: 'Tu dolor es real. Que dure tanto tiene más que ver con cómo está funcionando tu sistema nervioso que con algo que se haya quebrado.',
      hacer: 'Preguntar por sueño, estrés, ánimo y miedo a moverse con la misma atención que se le da a la imagen.',
      evitar: 'Explicar un dolor de meses solo con un hallazgo de la resonancia.',
    },
    content: `Muchas personas llegan a la consulta con la misma pregunta: "si ya pasó tanto tiempo, ¿qué tengo dañado que no se mejora?". Detrás suele haber una idea razonable: si duele, algo tiene que estar mal en la estructura. Y si el dolor sigue, es porque eso no se ha reparado.

Cuando el dolor es reciente, esa idea muchas veces calza. Cuando lleva meses, casi nunca alcanza.

### El dolor no es un medidor de daño

La Asociación Internacional para el Estudio del Dolor (IASP) actualizó su definición en 2020 (Raja y colaboradores). Hoy describe el dolor como una experiencia sensorial y emocional asociada a un daño real o potencial de los tejidos, **o parecida a la que se asocia a ese daño**. Ese último agregado importa: reconoce que puede haber dolor real sin un daño que lo explique.

Y entre las notas que acompañan a la definición aparece otra idea clave: dolor y nocicepción (la señal de peligro que viaja desde los tejidos) no son lo mismo. El dolor no se puede deducir solo de la actividad de los nervios que llevan esa señal. Y el mismo grupo reconoce que, en el dolor crónico, la relación entre el dolor y el estado de los tejidos es menos predecible.

### Lo que la estructura no logra explicar

Una revisión de Brinjikji y colaboradores (2015), con más de 3.000 personas **sin dolor**, encontró cambios en los discos de la columna en el 37% de las personas de 20 años y en el 96% de las de 80. Los abombamientos del disco iban del 30% al 84%. Los autores concluyen que muchos de estos hallazgos son parte del envejecimiento normal. Lo mismo pasa en el hombro y la rodilla, como conté en [Hombro y rodilla en personas sin dolor](#/articulo/hombro-rodilla-imagen-personas-sin-dolor) y en la [paradoja de la imagen lumbar](#/articulo/paradoja-imagenologia-lumbar).

Si esos hallazgos están en tanta gente sin dolor, difícilmente explican por sí solos un dolor que dura años.

[[figura:dolor-persistente-fisiologia]]

### Qué cambia cuando el dolor se queda

**El cerebro procesa el mismo dolor de otra forma.** Un grupo de la Universidad de Northwestern (Hashmi y colaboradores, 2013) comparó con resonancia funcional a 94 personas con dolor lumbar de unos 2 meses y a 59 con dolor lumbar de más de 10 años. En el dolor reciente, la actividad aparecía en las zonas que procesan el dolor agudo. En el dolor de años, se concentraba en circuitos ligados a las emociones. A un grupo lo siguieron durante un año: en quienes el dolor persistió se vio ese mismo cambio; en quienes se recuperaron, la actividad fue bajando.

Ojo con cómo se lee esto: que participen circuitos emocionales **no significa que el dolor sea inventado o "psicológico"**. Significa que el sistema nervioso reorganizó la forma de producirlo.

**Hay señales tempranas de quién va a seguir con dolor.** En otro estudio del mismo grupo (Baliki y colaboradores, 2012), la conexión entre dos zonas del cerebro (el núcleo accumbens y la corteza prefrontal), medida al inicio, ayudaba a predecir qué personas con dolor lumbar subagudo seguirían con dolor un año después. Lo que pesaba no era la espalda: era cómo estaba funcionando el cerebro.

**El sistema se vuelve más sensible.** En 2021, una revisión en The Lancet (Fitzcharles y colaboradores) describió el **dolor nociplástico**: un dolor que se explica por un procesamiento aumentado del dolor en el sistema nervioso central y por cambios en cómo se modula. Suele ser más extendido o más intenso de lo que se esperaría por el tejido, y viene acompañado de cansancio, problemas de sueño, de memoria o de ánimo. Puede aparecer solo, como en la fibromialgia, o mezclado con dolor de los tejidos, como pasa a menudo en el dolor lumbar crónico. Lo expliqué con más detalle en la [Parte 8 de la serie de neurociencia del dolor](#/articulo/neurociencia-dolor-practica-parte-8-dolor-nociceptivo-neuropatico-nociplastico-hoegh-2025).

### Por qué esto es una buena noticia

Si el problema fuera solo una estructura que no tiene vuelta, habría poco que hacer. Pero la fisiología se mueve. El sistema nervioso que aprendió a proteger de más también puede volver a calibrarse.

Esa misma revisión de The Lancet advierte que este tipo de dolor **responde peor a los tratamientos dirigidos al tejido**: antiinflamatorios, opioides, cirugías o infiltraciones. Y responde mejor a lo que actúa sobre todo el sistema:

- **Moverse y entrenar** de forma progresiva, partiendo donde el cuerpo tolera (lo conté en [El ejercicio baja el dolor, pero no igual en todos](#/articulo/ejercicio-hipoalgesia-una-sesion-y-regular-vaegter-2020)).
- **Entender el dolor**, porque las creencias de daño mantienen al sistema en alerta.
- **Dormir mejor y bajar la carga de estrés**, que suben la sensibilidad ([Cuando la cabeza no para de noche](#/articulo/cabeza-que-no-para-sueno-dolor)).
- **Volver a lo que importa**, aunque sea de a poco.

En la [Pizarra](#/pizarra), dentro de "Confianza y aceptación", está la herramienta **"Lo que influye hoy en tu dolor"**: la persona pone nota a su sueño, estrés, miedo, creencias y ánimo, y en unas semanas vuelven a mirarlo juntos.

Y si quieres algo para mandarle a la persona, está la infografía [para pacientes](#/infografias/por-que-sigue-doliendo).

**Si eres paciente:** que tu dolor tenga más que ver con tu fisiología no quiere decir que sea menos real ni que esté en tu cabeza. Quiere decir que hay más cosas que se pueden cambiar de las que creías.

**Si eres clínico:** la imagen sirve para descartar lo que hay que descartar. Pero en un dolor de meses, preguntar cómo duerme, qué cree que tiene, qué ha dejado de hacer y cómo está su estrés suele explicar más que el informe.

### Lo que me llevo

Me quedo con que la pregunta cambia con el tiempo. Al principio vale preguntar qué le pasó al tejido. Cuando el dolor persiste, la pregunta más útil es cómo está funcionando el sistema que lo produce. Y esa pregunta abre puertas en vez de cerrarlas.

### Límites

- Que el dolor persistente sea sobre todo un tema de funcionamiento no significa que el tejido nunca importe: muchas veces conviven ambas cosas, y hay que descartar causas que sí necesitan otro manejo.
- Los estudios de resonancia funcional muestran asociaciones en grupos; no sirven para diagnosticar a una persona en particular.
- El dolor nociplástico es un concepto relativamente nuevo y sus mecanismos todavía no se entienden del todo.`,
    references: [
      {
        author: 'Raja SN, Carr DB, Cohen M, et al.',
        year: '2020',
        journal: 'Pain, 161(9):1976-1982',
        doi: '10.1097/j.pain.0000000000001939',
        title: 'The revised International Association for the Study of Pain definition of pain: concepts, challenges, and compromises'
      },
      {
        author: 'Brinjikji W, Luetmer PH, Comstock B, et al.',
        year: '2015',
        journal: 'American Journal of Neuroradiology, 36(4):811-816',
        doi: '10.3174/ajnr.A4173',
        title: 'Systematic literature review of imaging features of spinal degeneration in asymptomatic populations'
      },
      {
        author: 'Hashmi JA, Baliki MN, Huang L, et al.',
        year: '2013',
        journal: 'Brain, 136(Pt 9):2751-2768',
        doi: '10.1093/brain/awt211',
        title: 'Shape shifting pain: chronification of back pain shifts brain representation from nociceptive to emotional circuits'
      },
      {
        author: 'Baliki MN, Petre B, Torbey S, et al.',
        year: '2012',
        journal: 'Nature Neuroscience, 15(8):1117-1119',
        doi: '10.1038/nn.3153',
        title: 'Corticostriatal functional connectivity predicts transition to chronic back pain'
      },
      {
        author: 'Fitzcharles MA, Cohen SP, Clauw DJ, et al.',
        year: '2021',
        journal: 'The Lancet, 397(10289):2098-2110',
        doi: '10.1016/S0140-6736(21)00392-5',
        title: 'Nociplastic pain: towards an understanding of prevalent pain conditions'
      }
    ]
  },
  {
    id: '76',
    slug: 'autoeficacia-sentirse-capaz-dolor',
    title: 'Sentirte capaz también es parte de la recuperación',
    subtitle: 'Qué es la autoeficacia, por qué se asocia a una mejor evolución del dolor y cómo se puede construir en la consulta, paso a paso.',
    categoryType: 'tematica',
    categoryValue: 'salud-mental',
    categoryLabel: 'Mente, estrés y dolor',
    audience: 'ambos',
    date: '10 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 6,
    summary: 'Sentirse capaz de hacer cosas a pesar del dolor se asocia a mejor función, más actividad y menos discapacidad. No se logra convenciendo a nadie: se construye haciendo, con logros pequeños y medidos.',
    pullQuote: 'La confianza no se da con palabras. Se construye con pruebas que salen bien.',
    paraHoy: {
      decir: 'Vamos a elegir algo que hoy te cuesta y lo vamos a probar en una versión que sí puedas hacer.',
      hacer: 'Preguntar del 1 al 10 qué tan capaz se siente la persona de hacer 3 o 4 cosas que le importan, y volver a preguntarlo en unas semanas.',
      evitar: 'Asumir que alguien no quiere hacer los ejercicios cuando quizás no se siente capaz.',
    },
    content: `Dos personas con un dolor parecido pueden evolucionar muy distinto. Una de las diferencias que más se repite en los estudios no está en la imagen ni en la fuerza, sino en algo más simple: **qué tan capaz se siente cada una de hacer cosas a pesar del dolor**.

### Qué es la autoeficacia

El psicólogo Albert Bandura (1977) llamó **autoeficacia** a la confianza que tiene una persona en su propia capacidad de hacer algo. No es lo mismo que la autoestima ni que el optimismo: es una confianza concreta, sobre tareas concretas. Alguien puede sentirse muy capaz de caminar 30 minutos y muy poco capaz de agacharse a recoger algo del suelo.

### Qué dicen los estudios en dolor

Una revisión sistemática de Martinez-Calderon y colaboradores (2018) reunió **27 estudios longitudinales** en personas con dolor musculoesquelético crónico. Encontró que más autoeficacia se asociaba a **mejor función física, más actividad física, mejor estado de salud y mejor situación laboral**, y a **menos intensidad de dolor, menos discapacidad, menos síntomas depresivos y menos cansancio**.

[[figura:autoeficacia-pronostico]]

Los autores son prudentes: la calidad de los estudios era baja, así que hay que tomarlo con cautela. Aun así, recomiendan identificar a las personas con baja autoeficacia **antes** de indicar un tratamiento, porque cambia cómo conviene plantearlo.

### Cómo se construye

La autoeficacia no sube porque alguien nos diga "tú puedes". Sube cuando la persona **hace algo y le sale**. Por eso, en la consulta, me sirve pensar así:

1. **Elegir tareas que importen.** No ejercicios sueltos, sino cosas de su vida: agacharse, caminar, trabajar, entrenar.
2. **Medir la confianza.** Del 1 al 10, qué tan capaz se siente de hacer cada una, aunque haya algo de dolor.
3. **Bajar la dificultad hasta que salga.** Si agacharse a recoger algo del suelo es un 3, quizás agacharse a una silla es un 7. Partimos ahí.
4. **Hacer visible el logro.** Anotarlo, mostrarlo, volver a medir en unas semanas.

Esto se conecta mucho con [Entrenar sin que suene la alarma](#/articulo/explicar-el-dolor-8-entrenar-sin-que-suene-la-alarma) y con la herramienta "Lo que creo / lo que pasó" de la Pizarra: cuando una prueba sale bien, el miedo baja y la confianza sube.

En la [Pizarra](#/pizarra), dentro de "Confianza y aceptación", está la herramienta **"¿Qué tan capaz te sientes?"**, con notas del 1 al 10 en el tiempo.

Y si quieres algo para mandarle a la persona, está la infografía [para pacientes](#/infografias/la-confianza-tambien-se-entrena).

**Si eres paciente:** si algo te cuesta, no significa que no puedas. Significa que hay que encontrar la versión que hoy sí puedes hacer, y subir desde ahí.

**Si eres clínico:** cuando alguien "no hace los ejercicios", vale la pena preguntar qué tan capaz se siente de hacerlos antes de pensar en falta de motivación.

### Lo que me llevo

Me quedo con que la confianza no se entrega con palabras: se construye con pruebas que salen bien. Y que medirla es tan simple como preguntar.

### Límites

- La revisión reunió estudios de baja calidad; muestran asociación, no prueban que subir la autoeficacia cause la mejoría.
- Los estudios usaron distintas formas de medir la autoeficacia.
- La escala del 1 al 10 de la Pizarra es una herramienta de conversación, no un cuestionario validado.`,
    references: [
      {
        author: 'Bandura A.',
        year: '1977',
        journal: 'Psychological Review, 84(2):191-215',
        doi: '10.1037//0033-295x.84.2.191',
        title: 'Self-efficacy: toward a unifying theory of behavioral change'
      },
      {
        author: 'Martinez-Calderon J, Zamora-Campos C, Navarro-Ledesma S, Luque-Suarez A.',
        year: '2018',
        journal: 'The Journal of Pain, 19(1):10-34',
        doi: '10.1016/j.jpain.2017.08.008',
        title: 'The role of self-efficacy on the prognosis of chronic musculoskeletal pain: a systematic review'
      }
    ]
  },
  {
    id: '77',
    slug: 'expectativas-lo-que-esperas-tambien-cuenta',
    title: 'Lo que esperas también cuenta',
    subtitle: 'Las expectativas de recuperación se asocian a cómo le va a la persona. Por qué conviene preguntarlas al inicio y cómo ponerse de acuerdo sin prometer de más.',
    categoryType: 'tematica',
    categoryValue: 'salud-mental',
    categoryLabel: 'Mente, estrés y dolor',
    audience: 'ambos',
    date: '10 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 6,
    summary: 'Esperar mejorar se asocia a mejores resultados, y las personas llegan con expectativas concretas que muchas veces nadie les pregunta. Conversarlas al inicio ayuda a ponerse de acuerdo en algo realista.',
    pullQuote: 'No se trata de prometer que todo va a salir bien. Se trata de saber qué espera la persona y llegar a algo realista juntos.',
    paraHoy: {
      decir: 'Antes de empezar, cuéntame qué esperas que pase y en cuánto tiempo.',
      hacer: 'Escribir con la persona lo que espera, lo más probable, lo que hará ella y lo que harás tú.',
      evitar: 'Prometer plazos o resultados que no dependen de nosotros.',
    },
    content: `Todos llegamos a una consulta con una idea de lo que va a pasar. "Me van a hacer masajes", "en dos semanas estoy bien", "esto no se me va a quitar nunca". Esas ideas pesan más de lo que parece, y muchas veces nadie las pregunta.

### Lo que dicen los estudios

Una revisión sistemática de Mondloch, Cole y Frank (2001) buscó si lo que las personas esperan de su recuperación se relaciona con cómo les va después. De 45 artículos, 16 tenían calidad moderada, y **15 de esos 16 encontraron que esperar mejorar se asociaba a mejores resultados de salud**. La fuerza de la relación cambiaba según la condición y cómo se medía. Los autores concluyen que conviene **aclarar las expectativas de cada persona y ayudarle a tener expectativas adecuadas**.

[[figura:expectativas-cifras]]

¿Y qué esperan las personas? Subialka y colaboradores (2022) entrevistaron a **25 personas antes de su primera sesión de kinesiología** por un problema musculoesquelético. Querían entender qué les pasaba, cómo podían mejorar, qué iba a hacer el kinesiólogo y cuánto tiempo iban a tener que ir. Muchas no tenían claro qué lugar ocupaba la kinesiología en su tratamiento.

En el artículo sobre [el ejercicio y el dolor](#/articulo/ejercicio-hipoalgesia-una-sesion-y-regular-vaegter-2020) vimos algo parecido: explicar antes que el ejercicio puede bajar el dolor aumentó un poco su efecto.

### Expectativas no es pensamiento positivo

Ojo con una trampa: esto no significa prometer que todo va a salir bien. Una expectativa poco realista ("en dos semanas se me quita") puede terminar en frustración cuando no se cumple. Lo que buscamos es una expectativa **ajustada**: que la persona espere mejorar, sepa cómo suele ser el camino y entienda qué parte depende de ella.

### Cómo lo trabajo en la consulta

1. **Preguntar.** ¿Qué esperas que pase? ¿En cuánto tiempo? ¿Qué crees que vamos a hacer?
2. **Contar lo más probable.** Con honestidad: que se mejora de a poco, con días mejores y peores.
3. **Repartir el trabajo.** Qué hará la persona y qué haré yo.
4. **Volver a mirarlo.** Las expectativas cambian a medida que la persona avanza.

En la [Pizarra](#/pizarra), dentro de "Confianza y aceptación", está la herramienta **"Lo que esperas"**, con estas cuatro partes en una sola hoja.

Y si quieres algo para mandarle a la persona, está la infografía [para pacientes](#/infografias/lo-que-esperas-tambien-cuenta).

**Si eres paciente:** cuéntale a tu kinesiólogo qué esperas, aunque te parezca obvio. Es parte del tratamiento.

**Si eres clínico:** muchas veces lo que se vive como "falta de adherencia" es una expectativa distinta que nunca se conversó.

### Lo que me llevo

Me quedo con que preguntar qué espera la persona toma un par de minutos y cambia toda la conversación que viene después.

### Límites

- La revisión de Mondloch es de 2001 y mezcla muchas condiciones; muestra asociación, no causa.
- El estudio de Subialka es cualitativo, con 25 personas en un solo lugar.
- No sabemos cuánto cambia el resultado cuando se trabajan las expectativas de forma explícita.`,
    references: [
      {
        author: 'Mondloch MV, Cole DC, Frank JW.',
        year: '2001',
        journal: 'CMAJ, 165(2):174-179',
        title: "Does how you do depend on how you think you'll do? A systematic review of the evidence for a relation between patients' recovery expectations and health outcomes"
      },
      {
        author: 'Subialka JA, Smith K, Signorino JA, Young JL, Rhon DI, Rentmeester C.',
        year: '2022',
        journal: 'Musculoskeletal Science and Practice, 59:102543',
        doi: '10.1016/j.msksp.2022.102543',
        title: 'What do patients referred to physical therapy for a musculoskeletal condition expect? A qualitative assessment'
      }
    ]
  },
  {
    id: '78',
    slug: 'aceptacion-dolor-no-es-resignarse',
    title: 'Aceptar el dolor no es resignarse',
    subtitle: 'Qué propone la terapia de aceptación y compromiso, qué mejora y qué no según los estudios, y cómo llevar la idea a la consulta kinésica.',
    categoryType: 'tematica',
    categoryValue: 'salud-mental',
    categoryLabel: 'Mente, estrés y dolor',
    audience: 'ambos',
    date: '10 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 6,
    summary: 'Aceptar no es rendirse: es dejar de poner la vida en pausa hasta que el dolor se vaya. La terapia de aceptación y compromiso mejora la función, la ansiedad y el ánimo, aunque no necesariamente la intensidad del dolor.',
    pullQuote: 'A veces la pregunta no es cómo hago para que no me duela, sino qué quiero hacer con mi vida aunque me duela un poco.',
    paraHoy: {
      decir: 'No tenemos que esperar a que el dolor se vaya para que vuelvas a hacer lo que te importa.',
      hacer: 'Preguntar qué le importa a la persona, qué ha dejado de hacer por el dolor y acordar un paso pequeño para esta semana.',
      evitar: 'Decir "tienes que aprender a vivir con esto" como si fuera el final de la conversación.',
    },
    content: `"Tienes que aprender a vivir con el dolor." Pocas frases caen tan mal en una consulta. Suena a que ya no hay nada que hacer. Y sin embargo, bien entendida, la idea de aceptación es una de las herramientas con más respaldo en dolor persistente.

### Aceptar no es rendirse

En este contexto, aceptar **no es resignarse ni dejar de tratar el dolor**. Es dejar de poner la vida en pausa hasta que el dolor desaparezca. Es pasar de "cuando no me duela, vuelvo a jugar con mis hijos" a "voy a jugar 10 minutos el sábado, aunque me moleste un poco".

La **terapia de aceptación y compromiso** (ACT, por su sigla en inglés) busca justamente eso: aumentar las acciones que la persona valora, aun con dolor presente.

### Lo que dicen los estudios

Una revisión con metaanálisis de Hughes y colaboradores (2017) reunió **11 ensayos** de esta terapia en adultos con dolor crónico. Comparada con no recibir otra intervención o con el tratamiento habitual:

- Mejoró la **aceptación del dolor y la flexibilidad psicológica**, con efectos medianos a grandes.
- Mejoró la **función en el día a día, la ansiedad y el ánimo**, con efectos pequeños a medianos.
- **No cambió de forma clara la intensidad del dolor ni la calidad de vida.**
- Los efectos fueron menores en el seguimiento.

[[figura:act-resultados]]

Me parece un resultado honesto y útil: esta terapia no promete bajar el dolor, pero ayuda a que la persona funcione y viva mejor. Los autores advierten que algunos problemas de método pueden haber inflado los efectos, y que hay pocos ensayos que la comparen con otros tratamientos activos. McCracken y Vowles (2014) la describen como una evolución dentro de las terapias cognitivo conductuales para el dolor crónico.

### Cómo llevarlo a la consulta kinésica

La terapia la aplica un psicólogo formado en ella. Pero la idea de fondo calza muy bien con lo que hacemos:

1. **Preguntar qué le importa a la persona.** No solo qué le duele.
2. **Ver qué ha dejado de hacer por el dolor.**
3. **Acordar un paso pequeño**, posible esta semana, aunque haya algo de dolor.
4. **Revisar cómo fue** y elegir el siguiente.

Esto se lleva muy bien con [entender por qué el dolor persiste](#/articulo/dolor-persistente-fisiologia-no-anatomia) y con [sentirse capaz](#/articulo/autoeficacia-sentirse-capaz-dolor).

En la [Pizarra](#/pizarra), dentro de "Confianza y aceptación", están **"Lo que te importa"** y **"¿Cuánto estás viviendo lo que te importa?"**, para hacer seguimiento en el tiempo.

Y si quieres algo para mandarle a la persona, está la infografía [para pacientes](#/infografias/aceptar-no-es-resignarse).

**Si eres paciente:** aceptar no es rendirse. Es recuperar terreno en tu vida mientras el dolor también va cambiando.

**Si eres clínico:** si la persona está muy atrapada en el dolor o en el ánimo bajo, conviene sumar a un psicólogo. La aceptación funciona mejor como trabajo en equipo.

### Lo que me llevo

Me quedo con que a veces la pregunta más útil no es "¿cómo hago para que no me duela?", sino "¿qué quiero hacer con mi vida, aunque me duela un poco?".

### Límites

- La revisión reunió solo 11 ensayos, con limitaciones de método que pueden sobrestimar los efectos.
- Hay pocos ensayos que comparen esta terapia con otros tratamientos activos.
- Las herramientas de la Pizarra toman la idea central; no reemplazan la terapia hecha por un psicólogo.`,
    references: [
      {
        author: 'Hughes LS, Clark J, Colclough JA, Dale E, McMillan D.',
        year: '2017',
        journal: 'The Clinical Journal of Pain, 33(6):552-568',
        doi: '10.1097/AJP.0000000000000425',
        title: 'Acceptance and Commitment Therapy (ACT) for chronic pain: a systematic review and meta-analyses'
      },
      {
        author: 'McCracken LM, Vowles KE.',
        year: '2014',
        journal: 'American Psychologist, 69(2):178-187',
        doi: '10.1037/a0035623',
        title: 'Acceptance and commitment therapy and mindfulness for chronic pain: model, process, and progress'
      }
    ]
  },
  {
    id: '79',
    slug: 'como-saber-si-recibes-una-buena-atencion',
    title: '¿Cómo saber si estás recibiendo una buena atención de salud?',
    subtitle: 'Seis señales que sirven para cualquier profesional de la salud, y lo que dicen los estudios sobre por qué la relación con quien te atiende también cambia tus resultados.',
    categoryType: 'paciente',
    categoryValue: 'preguntas-kinesiologo',
    categoryLabel: 'Preguntas para tu kinesiólogo',
    audience: 'ambos',
    date: '13 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 7,
    summary: 'Una buena atención se nota en cómo te escuchan, te examinan, te explican y deciden contigo, más que en la cantidad de técnicas. Sirve para elegir a quién consultar y, si eres profesional, para saber qué reforzar.',
    pullQuote: 'Una buena consulta no se mide por cuántas cosas te hicieron, sino por lo que te llevas: entender qué tienes, qué hacer y cómo saber si vas bien.',
    paraHoy: {
      decir: 'Antes de decidir nada, cuéntame qué te pasa, qué te preocupa y qué te gustaría poder hacer.',
      hacer: 'Terminar cada consulta con tres cosas claras: qué tiene la persona, qué va a hacer ella y cómo vamos a saber si avanza.',
      evitar: 'Llenar la sesión de técnicas sin explicar para qué sirven ni cómo se va a medir el avance.',
    },
    content: `Cuando vamos a un profesional de la salud, casi nunca sabemos cómo evaluar si nos atendieron bien. Solemos fijarnos en si fue amable, en si la consulta fue larga o en cuántas cosas nos hicieron. Pero hay señales más útiles, y sirven igual para una consulta de kinesiología, de medicina, de nutrición o de psicología.

Las escribí pensando en dos personas: quien busca ayuda y quiere saber si va por buen camino, y el profesional que quiere saber qué reforzar en su consulta.

### Las seis señales

[[figura:buena-atencion-senales]]

**1. Te escucha antes de decidir.** Te pregunta por tu historia, qué te preocupa y qué quieres volver a hacer. Las guías clínicas de mejor calidad para dolor musculoesquelético ponen esto primero: una atención centrada en la persona (Lin y colaboradores, 2020).

**2. Te examina y descarta lo grave.** Antes de ponerle nombre a lo que te pasa, revisa que no haya algo que necesite otro manejo. Esas mismas guías recomiendan buscar señales de alarma y hacer un examen físico.

**3. Te explica con palabras que entiendes.** Qué tienes, qué no tienes y qué se espera. Puedes preguntar sin sentirte apurado. La educación es otra de las recomendaciones que se repiten en las guías.

**4. Decide contigo.** Te muestra las opciones, lo que se sabe y lo que no, y toma en cuenta lo que tú prefieres.

**5. Te deja algo que tú puedes hacer.** Un ejercicio, un cambio, una estrategia. Las guías recomiendan que la actividad física y el ejercicio sean parte del tratamiento, y que las terapias pasivas, como la terapia manual, sean un complemento y no el centro.

**6. Mide tu avance y ajusta.** Hay una forma clara de saber si vas mejorando y, si no es así, se cambia el plan o te derivan. Las guías también recomiendan monitorear el progreso y usar los exámenes de imagen solo cuando cambian una decisión.

Escribí más sobre estas recomendaciones en [Qué deberías encontrar en una buena atención por dolor](#/articulo/once-recomendaciones-buena-atencion-dolor-lin-2020).

### La relación con quien te atiende también cuenta

Esto no es solo una cuestión de buen trato. Hay estudios que lo relacionan con los resultados:

- En **182 personas con dolor lumbar crónico**, una mejor alianza con su kinesiólogo, medida en la segunda sesión, predijo mejores resultados en función, dolor, discapacidad y percepción de mejoría (Ferreira y colaboradores, 2013).
- Una revisión de **13 ensayos clínicos** encontró que mejorar la relación entre el profesional y el paciente tuvo un efecto **pequeño, pero real**, sobre resultados de salud como el dolor o la presión arterial (Kelley y colaboradores, 2014).
- Una revisión de **15 estudios** sobre satisfacción con la kinesiología encontró que lo que más pesaba eran el trato del profesional y cómo se organizaba la atención. Y algo inesperado: la satisfacción casi no se relacionaba con el resultado del tratamiento (Hush y colaboradores, 2011).

Este último punto me parece importante. **Sentirse bien atendido no es lo mismo que recibir una buena atención.** Por eso las seis señales combinan las dos cosas: cómo te tratan y qué tan bien se hace el trabajo clínico.

Y la confianza que se construye en esa relación se conecta con otras cosas que ya vimos: [lo que esperas](#/articulo/expectativas-lo-que-esperas-tambien-cuenta) y [qué tan capaz te sientes](#/articulo/autoeficacia-sentirse-capaz-dolor).

### Señales para hacer preguntas

No significa que la atención sea mala, pero sí que vale la pena preguntar:

- Te prometen resultados rápidos y seguros.
- Te piden exámenes o tratamientos sin explicarte para qué.
- Solo te hacen cosas, y nunca te enseñan algo que tú puedas hacer.
- No hay forma de saber si estás avanzando.

Una buena pregunta para cerrar cualquier consulta: **"¿Cómo vamos a saber si esto está funcionando?"**

**Si eres paciente:** puedes usar estas señales con cualquier profesional. Preguntar no es desconfiar; es parte de cuidarte.

**Si eres clínico:** revisa tu última semana de consultas con estas seis señales. ¿Cuál se te pierde primero cuando la agenda está apretada?

### Lo que me llevo

Me quedo con que una buena consulta no se mide por cuántas cosas te hicieron, sino por lo que te llevas: entender qué tienes, qué hacer y cómo saber si vas bien.

### Límites

- Las recomendaciones de las guías vienen de dolor musculoesquelético; las seis señales las adapté para que sirvan en otras áreas, pero esa adaptación es mía.
- La relación entre la alianza y los resultados viene de estudios que muestran asociación (Ferreira) o efectos pequeños (Kelley); no reemplaza hacer bien el trabajo clínico.
- La revisión de satisfacción incluyó estudios de países con sistemas de salud distintos al chileno.`,
    references: [
      {
        author: 'Lin I, Wiles L, Waller R, et al.',
        year: '2020',
        journal: 'British Journal of Sports Medicine, 54(2):79-86',
        doi: '10.1136/bjsports-2018-099878',
        title: 'What does best practice care for musculoskeletal pain look like? Eleven consistent recommendations from high-quality clinical practice guidelines: systematic review'
      },
      {
        author: 'Ferreira PH, Ferreira ML, Maher CG, Refshauge KM, Latimer J, Adams RD.',
        year: '2013',
        journal: 'Physical Therapy, 93(4):470-478',
        doi: '10.2522/ptj.20120137',
        title: 'The therapeutic alliance between clinicians and patients predicts outcome in chronic low back pain'
      },
      {
        author: 'Kelley JM, Kraft-Todd G, Schapira L, Kossowsky J, Riess H.',
        year: '2014',
        journal: 'PLoS One, 9(4):e94207',
        doi: '10.1371/journal.pone.0094207',
        title: 'The influence of the patient-clinician relationship on healthcare outcomes: a systematic review and meta-analysis of randomized controlled trials'
      },
      {
        author: 'Hush JM, Cameron K, Mackey M.',
        year: '2011',
        journal: 'Physical Therapy, 91(1):25-36',
        doi: '10.2522/ptj.20100061',
        title: 'Patient satisfaction with musculoskeletal physical therapy care: a systematic review'
      }
    ]
  },
  {
    id: '80',
    slug: 'dolor-de-cuello-que-ayuda',
    title: 'Dolor de cuello: lo que muestra la imagen y lo que de verdad ayuda',
    subtitle: 'Casi 9 de cada 10 personas sin dolor tienen algún disco del cuello abombado. Qué significa eso y qué ejercicios tienen mejor respaldo cuando el dolor se alarga.',
    categoryType: 'tematica',
    categoryValue: 'columna-cervical',
    categoryLabel: 'Columna cervical',
    audience: 'ambos',
    date: '14 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 6,
    summary: 'Los cambios en los discos del cuello son muy frecuentes en personas sin dolor, incluso a los 20 años. Cuando el dolor de cuello se alarga, el ejercicio de fuerza para cuello, escápulas y brazos es lo que tiene mejor respaldo; estirar solo, no tanto.',
    pullQuote: 'Un disco abombado en la resonancia es lo más común del mundo. Lo que cambia tu dolor es lo que haces con tu cuello, no la foto.',
    paraHoy: {
      decir: 'Lo que salió en tu resonancia también aparece en la mayoría de las personas sin dolor. Vamos a fortalecer tu cuello y tu espalda alta para que tolere más.',
      hacer: 'Incluir ejercicios de fuerza para cuello, escápulas y brazos, y no quedarse solo en estirar.',
      evitar: 'Explicar el dolor de cuello con el abombamiento de un disco, o pedir reposo con collar.',
    },
    content: `El dolor de cuello es una de las consultas más frecuentes. Muchas veces llega acompañado de una resonancia con palabras como "protrusión" o "abombamiento discal", y la persona sale convencida de que su cuello está dañado.

### Lo que muestra la imagen en personas sin dolor

Un estudio japonés (Nakashima y colaboradores, 2015) hizo resonancia de cuello a **1.211 personas sin ningún síntoma**, de 20 a 70 años. El **87,6% tenía algún disco abombado**. Y no era cosa de la edad: entre los 20 y los 29 años ya lo tenía el 73,3% de los hombres y el 78% de las mujeres.

Hallazgos más importantes, como que el disco presione la médula, fueron poco frecuentes (5,3%) y aumentaban después de los 50 años.

[[figura:cuello-resonancia-sin-dolor]]

Esto no quiere decir que la imagen nunca sirva. Si hay pérdida de fuerza que avanza, torpeza en las manos, problemas para caminar u otras señales de alarma, hay que estudiar más. Pero un abombamiento por sí solo, en alguien con dolor de cuello, dice poco.

Lo conté también para la [espalda baja](#/articulo/paradoja-imagenologia-lumbar) y para el [hombro y la rodilla](#/articulo/hombro-rodilla-imagen-personas-sin-dolor): pasa lo mismo.

### Qué ayuda cuando el dolor se alarga

Una revisión Cochrane (Gross y colaboradores, 2015) reunió **27 ensayos** sobre ejercicio en dolor de cuello. Lo que encontró:

- En el **dolor de cuello crónico**, los ejercicios de **fuerza para cuello, escápulas y brazos** mejoraron el dolor de forma moderada a grande al terminar el tratamiento y en el corto plazo (evidencia de calidad moderada).
- Combinar **fuerza y estiramiento** también mejoró el dolor y la función.
- **Estirar solo**, hacer ejercicios de respiración o acondicionamiento general **podrían no cambiar** el dolor ni la función (evidencia de baja calidad).
- En la **cefalea que viene del cuello**, los ejercicios de fuerza y resistencia de cuello y escápulas también ayudaron.
- En el **dolor de cuello agudo**, no encontraron estudios suficientes.

Los autores son honestos: no hay evidencia de alta calidad todavía. Pero la dirección es clara: **fortalecer funciona mejor que solo estirar**.

### Cómo lo bajo a la consulta

1. **Explicar la imagen** en contexto, sin alarmar.
2. **Descartar señales de alarma**: pérdida de fuerza que avanza, alteraciones al caminar, síntomas que no calzan.
3. **Fortalecer de a poco**: cuello, escápulas y brazos, con una carga que la persona tolere.
4. **Seguir moviéndose**: el cuello necesita movimiento, no un collar.

Y si quieres algo para mandarle a la persona, está la infografía [Tu cuello es más fuerte de lo que crees](#/infografias/dolor-de-cuello).

**Si eres paciente:** que tu resonancia diga "abombamiento" no significa que tu cuello esté dañado. Es uno de los hallazgos más comunes que existen.

**Si eres clínico:** si tu plan para el dolor de cuello crónico es solo estirar y masajear, vale la pena sumar fuerza.

### Lo que me llevo

Me quedo con que el cuello es mucho más fuerte de lo que la gente cree, y que una imagen mal explicada puede asustar más que el dolor mismo.

### Límites

- El estudio de resonancias se hizo en población japonesa; las cifras pueden variar en otros grupos.
- La revisión Cochrane no encontró evidencia de alta calidad y los ensayos usaron ejercicios y dosis muy distintos.
- La guía clínica de la APTA (Blanpied y colaboradores, 2017) entrega recomendaciones más detalladas que no resumí aquí.`,
    references: [
      {
        author: 'Nakashima H, Yukawa Y, Suda K, Yamagata M, Ueta T, Kato F.',
        year: '2015',
        journal: 'Spine, 40(6):392-398',
        doi: '10.1097/BRS.0000000000000775',
        title: 'Abnormal findings on magnetic resonance images of the cervical spines in 1211 asymptomatic subjects'
      },
      {
        author: 'Gross A, Kay TM, Paquin JP, et al.',
        year: '2015',
        journal: 'Cochrane Database of Systematic Reviews, 1:CD004250',
        doi: '10.1002/14651858.CD004250.pub5',
        title: 'Exercises for mechanical neck disorders'
      },
      {
        author: 'Blanpied PR, Gross AR, Elliott JM, et al.',
        year: '2017',
        journal: 'Journal of Orthopaedic & Sports Physical Therapy, 47(7):A1-A83',
        doi: '10.2519/jospt.2017.0302',
        title: 'Neck Pain: Revision 2017'
      }
    ]
  },
  {
    id: '81',
    slug: 'ciatica-dolor-que-baja-por-la-pierna',
    title: 'Ciática: qué pasa con el dolor que baja por la pierna',
    subtitle: 'Un estudio siguió durante un año a 609 personas con dolor de espalda y pierna. Cómo suele evolucionar, y por qué lo que crees sobre tu recuperación pesa tanto.',
    categoryType: 'tematica',
    categoryValue: 'columna-lumbar',
    categoryLabel: 'Columna lumbar',
    audience: 'ambos',
    date: '14 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 6,
    summary: 'Más de la mitad de las personas con dolor de espalda y pierna mejora en un año. Pensar que el problema va a durar mucho fue uno de los factores que más se asoció a no mejorar.',
    pullQuote: 'Lo que crees sobre cuánto va a durar tu dolor también forma parte del pronóstico.',
    paraHoy: {
      decir: 'La mayoría de las personas con este dolor mejora con el tiempo. Vamos a acompañar ese proceso y a revisar juntos cualquier señal que haya que mirar más de cerca.',
      hacer: 'Preguntar cuánto cree la persona que va a durar su dolor, y conversar las señales de alarma que justifican consultar de urgencia.',
      evitar: 'Hablar de "nervio pinzado" o "aplastado" como algo que no tiene vuelta.',
    },
    content: `"Me baja el dolor por la pierna" es una frase que asusta. Muchas personas lo asocian a una hernia, a un nervio "pinzado" y, de ahí, a una cirugía. Pero lo que sabemos sobre cómo evoluciona es bastante más tranquilizador.

### Qué es la ciática

Se le dice ciática al dolor que va desde la espalda baja hacia la pierna, muchas veces por debajo de la rodilla, porque hay una raíz nerviosa irritada. No todo dolor de espalda que se extiende a la pierna es ciática, pero se parecen y se manejan de forma parecida al inicio.

### Cómo evoluciona

El estudio ATLAS, en el Reino Unido, siguió durante un año a **609 personas** que consultaron a su médico de cabecera por dolor de espalda y pierna (Konstantinou y colaboradores, 2018). A los 12 meses, **el 55% había mejorado** de forma importante, tanto en el grupo total como en quienes tenían ciática.

Otro análisis del mismo grupo (Ogollah y colaboradores, 2018) mostró que no todas las personas siguen el mismo camino:

[[figura:ciatica-trayectorias]]

La mayoría (58%) tenía un dolor leve que fue mejorando. Un grupo menor se mantuvo con dolor moderado o fuerte, y un 3% partió con dolor fuerte y mejoró mucho.

### Lo que se asoció a no mejorar

En el estudio ATLAS, tres factores se relacionaron con peor evolución:

- **Llevar más tiempo con dolor en la pierna.**
- **Atribuir muchos otros síntomas al dolor.**
- **Creer que el problema va a durar mucho.** Este fue de los más fuertes.

Ese último punto me parece clave. Lo que la persona cree sobre su recuperación no es un detalle: se asocia a cómo le va. Y esa creencia muchas veces se forma con lo que escucha en la consulta (lo conté en [Las palabras también tratan](#/articulo/lenguaje-confianza-en-la-consulta)).

### Cuándo consultar de urgencia

Hay señales que no se pueden esperar: pérdida de fuerza que avanza en la pierna, adormecimiento en la zona genital o entre las piernas, o cambios nuevos para orinar o controlar el intestino. Ante eso, hay que consultar de inmediato.

### Qué ayuda

Mantenerse activo dentro de lo que el dolor permite, entender qué está pasando y moverse de forma progresiva. Lo conté con más detalle en el artículo sobre [dolor lumbar inespecífico](#/articulo/revision-dolor-lumbar-jama-2026).

Y si quieres algo para mandarle a la persona, está la infografía [Cuando el dolor baja por la pierna](#/infografias/ciatica).

**Si eres paciente:** que te baje dolor por la pierna no significa que tu nervio esté dañado para siempre. La mayoría mejora.

**Si eres clínico:** pregunta cuánto cree la persona que va a durar su dolor. Es un dato pronóstico, y además es algo que podemos trabajar.

### Lo que me llevo

Me quedo con que el pronóstico no está solo en la columna: también está en lo que la persona espera y en cómo se lo explicamos.

### Límites

- El estudio ATLAS es de atención primaria en el Reino Unido; en personas derivadas a especialistas el panorama puede ser distinto.
- "Mejorar" se definió como reducir al menos un 30% la discapacidad; algunas personas mejoraron, pero siguieron con síntomas.
- Son estudios de pronóstico: muestran asociaciones, no causas.`,
    references: [
      {
        author: 'Konstantinou K, Dunn KM, Ogollah R, et al.',
        year: '2018',
        journal: 'The Spine Journal, 18(6):1030-1040',
        doi: '10.1016/j.spinee.2017.10.071',
        title: 'Prognosis of sciatica and back-related leg pain in primary care: the ATLAS cohort'
      },
      {
        author: 'Ogollah RO, Konstantinou K, Stynes S, Dunn KM.',
        year: '2018',
        journal: 'Arthritis Care & Research, 70(12):1840-1848',
        doi: '10.1002/acr.23556',
        title: 'Determining one-year trajectories of low-back-related leg pain in primary care patients: growth mixture modeling of a prospective cohort study'
      }
    ]
  },
  {
    id: '82',
    slug: 'esguince-de-tobillo-que-hacer',
    title: 'Esguince de tobillo: qué hacer y qué no, según la guía',
    subtitle: 'El esguince es una de las lesiones más frecuentes y una de las que más se repite. Lo que recomienda la guía clínica sobre evaluarlo, tratarlo y evitar que vuelva.',
    categoryType: 'tematica',
    categoryValue: 'tobillo-pie',
    categoryLabel: 'Tobillo y pie',
    audience: 'ambos',
    date: '14 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 5,
    summary: 'Inmovilizar poco tiempo, proteger con venda o tobillera y, sobre todo, hacer ejercicio guiado. Los antiinflamatorios con cuidado, y la cirugía solo si el ejercicio bien hecho no funcionó.',
    pullQuote: 'Un esguince no se "cura" con reposo. Se recupera con ejercicio, y así también se evita que se repita.',
    paraHoy: {
      decir: 'Lo más importante para que tu tobillo quede bien y no se vuelva a doblar es el ejercicio, no el reposo.',
      hacer: 'Reevaluar el tobillo a los 4 o 5 días y armar un plan de ejercicio progresivo con equilibrio, fuerza y vuelta al deporte.',
      evitar: 'Dejar el tobillo inmovilizado por semanas o darlo por recuperado cuando deja de doler.',
    },
    content: `"Es solo un esguince" es una frase que se escucha mucho. El problema es que, mal manejado, un esguince puede repetirse una y otra vez. Una actualización de la guía clínica holandesa (Vuurberg y colaboradores, 2018) resume qué sí y qué no.

[[figura:esguince-que-hacer]]

### Evaluar en el momento justo

La guía dice que la gravedad del daño en los ligamentos se evalúa mejor con un **examen físico a los 4 o 5 días** de la lesión. En las primeras horas, el dolor y la hinchazón hacen que el examen sea menos confiable.

### Tratar: menos reposo, más ejercicio

- **Inmovilizar por poco tiempo** puede ayudar a bajar el dolor y la hinchazón.
- Después, lo que más beneficia es **usar venda funcional o tobillera combinada con un programa de ejercicio**.
- La guía prefiere el **ejercicio supervisado** por sobre las terapias pasivas, porque ayuda a recuperar la estabilidad del tobillo.

### Los antiinflamatorios, con cuidado

Pueden usarse para bajar el dolor y la hinchazón, pero la guía advierte que no están libres de complicaciones y que **podrían frenar el proceso natural de recuperación**.

### La cirugía, al final

Queda reservada para quienes no responden a un tratamiento con ejercicio completo y bien hecho.

### Evitar que se repita

Para prevenir un nuevo esguince, la guía recomienda considerar el **uso de tobillera**. Y el ejercicio que se hace en la recuperación es también la mejor forma de llegar preparado al regreso.

Y si quieres algo para mandarle a la persona, está la infografía [Esguince de tobillo: qué hacer](#/infografias/esguince-de-tobillo).

**Si eres paciente:** que ya no te duela no significa que tu tobillo esté listo. Termina el plan de ejercicios, sobre todo si vuelves a un deporte.

**Si eres clínico:** el esguince merece el mismo plan de carga progresiva que cualquier otra lesión: equilibrio, fuerza, saltos y gestos del deporte.

### Lo que me llevo

Me quedo con que el esguince es una lesión "común" que se trata mal justamente por eso. Tomárselo en serio es lo que evita que se repita.

### Límites

- La guía es holandesa y algunas recomendaciones dependen del sistema de salud.
- Lo que resumo viene del resumen de la guía; el texto completo trae más detalle sobre pruebas, tiempos y tipos de ejercicio.`,
    references: [
      {
        author: 'Vuurberg G, Hoorntje A, Wink LM, et al.',
        year: '2018',
        journal: 'British Journal of Sports Medicine, 52(15):956',
        doi: '10.1136/bjsports-2017-098106',
        title: 'Diagnosis, treatment and prevention of ankle sprains: update of an evidence-based clinical guideline'
      }
    ]
  },
  {
    id: '83',
    slug: 'fascitis-plantar-dolor-de-talon-fuerza',
    title: 'Fascitis plantar: por qué la fuerza puede ayudar más que estirar',
    subtitle: 'Un ensayo comparó estirar todos los días con un ejercicio de fuerza con carga alta día por medio. Qué encontró y cómo usarlo en la consulta.',
    categoryType: 'tematica',
    categoryValue: 'tobillo-pie',
    categoryLabel: 'Tobillo y pie',
    audience: 'ambos',
    date: '14 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 5,
    summary: 'Un ejercicio simple de fuerza, la elevación de talón en una pierna con una toalla bajo los dedos, mejoró la función del pie más rápido que estirar. Al año, ambos grupos quedaron parecidos.',
    pullQuote: 'La fascia también se adapta a la carga. A veces lo que necesita no es estirarla, sino cargarla bien.',
    paraHoy: {
      decir: 'Este dolor suele mejorar. Un ejercicio de fuerza simple, hecho día por medio, puede ayudarte a mejorar más rápido.',
      hacer: 'Enseñar la elevación de talón en una pierna con una toalla bajo los dedos e ir subiendo la carga.',
      evitar: 'Quedarse solo con estiramientos y reposo cuando el dolor de talón no mejora.',
    },
    content: `El dolor en la planta del pie, cerca del talón, sobre todo en los primeros pasos de la mañana, es muy frecuente. La recomendación clásica ha sido estirar. Pero hay evidencia de que cargar puede servir más.

### El estudio

Rathleff y colaboradores (2015) reclutaron a **48 personas con fascitis plantar confirmada por ecografía**. Todas usaron plantillas. Un grupo hizo **estiramiento específico de la fascia todos los días**. El otro hizo un **ejercicio de fuerza con carga alta día por medio**: elevación de talón en una pierna, con una toalla enrollada bajo los dedos, subiendo la carga de forma progresiva.

[[figura:fascitis-fuerza-vs-estiramiento]]

### Qué encontraron

- A los **3 meses**, el grupo de fuerza tenía una función del pie **29 puntos mejor** que el grupo de estiramiento, en un cuestionario de función del pie.
- Al mes, a los 6 meses y al año, **no hubo diferencias** entre los grupos.

Es decir: la fuerza ayudó a **mejorar más rápido**, y al final ambos grupos llegaron a un punto parecido.

### Por qué esto importa

Tres meses de diferencia es mucho para alguien que cojea cada mañana. Y el ejercicio es simple, barato y se hace en la casa, día por medio. Además calza con lo que sabemos de los tendones y otros tejidos: **se adaptan a la carga** (lo conté en el artículo sobre [tendinopatía rotuliana](#/articulo/tendinopatia-rotuliana-carga-progresiva-breda-2021)).

Y si quieres algo para mandarle a la persona, está la infografía [Dolor de talón: cargar ayuda](#/infografias/dolor-de-talon).

**Si eres paciente:** el dolor de talón suele mejorar. Moverte y cargar el pie de forma progresiva puede ayudarte más que el reposo.

**Si eres clínico:** si tu plan es solo estirar, considera sumar fuerza con carga alta. Ajusta la dificultad para que el dolor durante el ejercicio sea tolerable.

### Lo que me llevo

Me quedo con que no hace falta elegir entre estirar o cargar para siempre. Pero si la persona quiere mejorar antes, la fuerza tiene a su favor este ensayo.

### Límites

- Es un ensayo con solo 48 personas.
- Ambos grupos usaron plantillas, así que no sabemos qué pasa con la fuerza sola.
- Al año no hubo diferencias: la ventaja fue en la velocidad de mejoría.`,
    references: [
      {
        author: 'Rathleff MS, Mølgaard CM, Fredberg U, et al.',
        year: '2015',
        journal: 'Scandinavian Journal of Medicine & Science in Sports, 25(3):e292-e300',
        doi: '10.1111/sms.12313',
        title: 'High-load strength training improves outcome in patients with plantar fasciitis: a randomized controlled trial with 12-month follow-up'
      }
    ]
  },
  {
    id: '84',
    slug: 'epicondilalgia-codo-de-tenista',
    title: 'Codo de tenista: lo que muestra un ensayo sobre la infiltración',
    subtitle: 'La infiltración de corticoide alivia rápido, pero un ensayo en JAMA mostró que al año a las personas les iba peor y el dolor volvía más. Qué significa para decidir.',
    categoryType: 'tematica',
    categoryValue: 'codo-muneca',
    categoryLabel: 'Codo y muñeca',
    audience: 'ambos',
    date: '14 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 5,
    summary: 'En 165 personas con codo de tenista, quienes recibieron infiltración de corticoide estaban peor al año que con placebo, y el dolor les volvió mucho más. La mayoría mejora con el tiempo.',
    pullQuote: 'Lo que alivia rápido no siempre es lo que ayuda a largo plazo.',
    paraHoy: {
      decir: 'El codo de tenista suele mejorar con el tiempo. Hay opciones que alivian rápido, pero conviene saber qué pasa con ellas a largo plazo antes de decidir.',
      hacer: 'Contar los resultados a corto y largo plazo de la infiltración cuando la persona la está considerando, y ajustar la carga de las actividades que provocan el dolor.',
      evitar: 'Presentar la infiltración como una solución sin mencionar lo que pasa después.',
    },
    content: `El dolor en la parte externa del codo, el famoso "codo de tenista", aparece en muchas personas que no juegan tenis: basta con usar mucho la mano y la muñeca. Una opción común es la infiltración de corticoide. Alivia, pero un ensayo cambió la forma en que la miramos.

### El estudio

Coombes y colaboradores (2013), en Australia, incluyeron a **165 personas** con dolor en un codo por más de 6 semanas. Las dividieron en cuatro grupos: infiltración de corticoide, infiltración de placebo, y cada una con o sin kinesiología.

### Qué encontraron

[[figura:epicondilalgia-infiltracion]]

- **Al año**, quienes recibieron corticoide estaban **recuperados o mucho mejor en un 83%**, frente a un **96% con placebo**.
- **El dolor volvió en el 54%** de quienes recibieron corticoide, frente al **12% con placebo**.
- A las 26 semanas la diferencia también fue a favor del placebo (55% frente a 85%).
- La kinesiología **no cambió los resultados al año**. A las 4 semanas, en quienes recibieron placebo, sumar kinesiología ayudó a más personas a sentirse mucho mejor (39% frente a 10%).

### Qué significa

Dos cosas. La primera: **la mayoría de las personas mejora con el tiempo**, incluso con una infiltración de placebo. La segunda: la infiltración de corticoide puede **aliviar al principio, pero se asoció a peores resultados y más recaídas a largo plazo**.

No significa que nunca se use. Significa que la persona merece conocer los dos lados antes de decidir.

Y si quieres algo para mandarle a la persona, está la infografía [Codo de tenista: decide con información](#/infografias/codo-de-tenista).

**Si eres paciente:** si te ofrecen una infiltración para el codo, pregunta qué pasa a los meses y al año, no solo en la primera semana.

**Si eres clínico:** el codo de tenista es una buena oportunidad para decidir con la persona, mostrando el corto y el largo plazo. Y para ajustar la carga de lo que le provoca dolor.

### Lo que me llevo

Me quedo con que lo que alivia rápido no siempre es lo que más ayuda. Y que el tiempo, bien acompañado, hace mucho.

### Límites

- Es un solo ensayo, en Australia, con 165 personas.
- La kinesiología del estudio fue un programa específico; otros enfoques podrían dar resultados distintos.
- El seguimiento fue de un año.`,
    references: [
      {
        author: 'Coombes BK, Bisset L, Brooks P, Khan A, Vicenzino B.',
        year: '2013',
        journal: 'JAMA, 309(5):461-469',
        doi: '10.1001/jama.2013.129',
        title: 'Effect of corticosteroid injection, physiotherapy, or both on clinical outcomes in patients with unilateral lateral epicondylalgia: a randomized controlled trial'
      }
    ]
  },
  {
    id: '85',
    slug: 'personas-mayores-ejercicio-caidas',
    title: 'Personas mayores: el ejercicio que reduce las caídas',
    subtitle: 'Una de cada tres personas mayores de 65 se cae cada año. Una revisión Cochrane con más de 23 mil personas muestra qué tipo de ejercicio las reduce.',
    categoryType: 'tematica',
    categoryValue: 'etapas-vida',
    categoryLabel: 'Etapas de la vida',
    audience: 'ambos',
    date: '14 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 6,
    summary: 'El ejercicio reduce las caídas en personas mayores en un 23%. Los programas que combinan equilibrio, ejercicios funcionales y fuerza llegan a un 34%. Nunca es tarde para empezar.',
    pullQuote: 'Cuidar a una persona mayor no es pedirle que se mueva menos. Es entrenarla para que se mueva con más seguridad.',
    paraHoy: {
      decir: 'El ejercicio es una de las mejores formas de evitar caídas. Vamos a entrenar tu equilibrio y tu fuerza para que te sientas más seguro.',
      hacer: 'Incluir ejercicios de equilibrio y funcionales (pararse de la silla, subir un escalón, girar) junto con fuerza, y progresarlos.',
      evitar: 'Recomendar "cuidarse y moverse menos" por miedo a una caída.',
    },
    content: `Cuando una persona mayor se cae, lo más frecuente es que la familia le pida que se mueva menos. Es comprensible, pero va en contra de lo que más la protege.

### Lo que dice la evidencia

Una revisión Cochrane (Sherrington y colaboradores, 2019) reunió **108 ensayos con 23.407 personas de 60 años o más** que vivían en sus casas, en 25 países. La edad promedio fue 76 años.

Parte recordando algo importante: **al menos una de cada tres personas mayores de 65 que viven en su casa se cae cada año**.

[[figura:caidas-ejercicio]]

Lo que encontró, con evidencia de alta certeza:

- **Cualquier ejercicio** redujo la cantidad de caídas en un **23%**. Eso equivale a unas **195 caídas menos por cada 1.000 personas en un año**.
- También redujo en un **15%** el número de personas que se caían.
- Los ejercicios de **equilibrio y funcionales** (pararse, caminar, girar, subir escalones) redujeron las caídas en un **24%**.

Y con menos certeza:

- Los programas que **combinan varios tipos**, sobre todo equilibrio y funcionales más fuerza, probablemente las reducen en un **34%**.
- El **Tai Chi** podría reducirlas en un 19%.
- El ejercicio también podría reducir las fracturas por caídas.

Los efectos adversos fueron, en su mayoría, leves. Un detalle útil: con la evidencia disponible, **no está claro** que la fuerza sola, el baile o caminar reduzcan las caídas. Lo que marca la diferencia es incluir **equilibrio y tareas funcionales**.

### Cómo lo llevo a la consulta

1. **Equilibrio en serio**: ejercicios que desafíen, con seguridad, como pararse en un pie, cambiar de dirección o reducir el apoyo.
2. **Tareas de la vida diaria**: levantarse de la silla, subir escalones, agacharse.
3. **Fuerza progresiva**, sobre todo de piernas.
4. **Constancia**: es un hábito, no un tratamiento de pocas semanas.

Esto se conecta con lo que conté sobre [potencia y pliometría en personas mayores](#/articulo/pliometria-potencia-personas-mayores) y con [sentirse capaz](#/articulo/autoeficacia-sentirse-capaz-dolor): el miedo a caer también se trabaja entrenando.

Y si quieres algo para mandarle a la persona, está la infografía [Moverse para no caerse](#/infografias/moverse-para-no-caerse).

**Si eres paciente o familiar:** moverse menos no protege. Entrenar equilibrio y fuerza sí.

**Si eres clínico:** si el programa de una persona mayor no incluye equilibrio desafiante, le falta la parte que más protege de las caídas.

### Lo que me llevo

Me quedo con que la mejor forma de cuidar a una persona mayor no es inmovilizarla, sino entrenarla.

### Límites

- La mayoría de los ensayos tenía riesgo de sesgo poco claro o alto en algún aspecto.
- El efecto sobre fracturas y hospitalizaciones es menos seguro que sobre las caídas.
- Los resultados son para personas que viven en su casa, no para quienes viven en residencias.`,
    references: [
      {
        author: 'Sherrington C, Fairhall NJ, Wallbank GK, et al.',
        year: '2019',
        journal: 'Cochrane Database of Systematic Reviews, 1:CD012424',
        doi: '10.1002/14651858.CD012424.pub2',
        title: 'Exercise for preventing falls in older people living in the community'
      }
    ]
  },
  {
    id: '86',
    slug: 'lenguaje-confianza-en-la-consulta',
    title: 'Las palabras también tratan: confianza y lenguaje en la consulta',
    subtitle: 'Lo que decimos en una consulta puede quedarse años en la cabeza de una persona. Por qué el lenguaje cambia las expectativas, el miedo y la forma de moverse.',
    categoryType: 'tematica',
    categoryValue: 'rehabilitacion-razonamiento',
    categoryLabel: 'Razonamiento clínico',
    audience: 'ambos',
    date: '14 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 6,
    summary: 'Las personas con dolor recuerdan por años lo que les dijo un profesional. Esas palabras pueden generar miedo y vigilancia, o confianza para volver a moverse. El lenguaje es parte del tratamiento.',
    pullQuote: 'No hay palabras neutras en una consulta. Cada frase empuja hacia el miedo o hacia la confianza.',
    paraHoy: {
      decir: 'Tu cuerpo es fuerte y se adapta. Lo que sientes es real, y hay mucho que podemos hacer.',
      hacer: 'Revisar las palabras que usas para explicar imágenes y diagnósticos, y reemplazar las que asustan por otras igual de honestas.',
      evitar: 'Frases como "tienes la columna de alguien de 80" o etiquetas que asustan sin explicar.',
    },
    content: `Muchas personas que llegan con dolor recuerdan, palabra por palabra, algo que les dijo un profesional hace años. "Tienes la columna torcida." "No levantes peso nunca más." Y siguen viviendo con esas frases.

### Lo que encontraron al preguntarles

Darlow y colaboradores (2013), en Nueva Zelanda, entrevistaron a **23 personas con dolor lumbar**: 12 con dolor reciente y 11 con dolor de más de 3 meses. Querían entender de dónde venían sus creencias sobre la espalda.

Encontraron que, aunque buscaban información en internet, en la familia y en los amigos, **los profesionales de la salud eran la influencia más fuerte**. Lo que les decían cambiaba cómo entendían su dolor y qué esperaban del futuro. Y esos mensajes **podían seguir influyendo por años**.

Muchos mensajes se entendían como "hay que proteger la espalda". Eso traía más vigilancia, preocupación, culpa cuando no se seguían las indicaciones y frustración cuando protegerse no funcionaba. Pero también vieron lo contrario: cuando el profesional **tranquilizaba**, aumentaba la confianza, y los **buenos consejos** ayudaban a volver a moverse.

### Las palabras sanan y dañan

Stewart y Loftus (2018) lo plantean en un artículo de opinión en JOSPT: las palabras que usamos en rehabilitación tienen un impacto real en el resultado, y muchas veces no nos damos cuenta.

[[figura:lenguaje-frases]]

### Lenguaje, expectativas y confianza

Esto se conecta con varias cosas que ya vimos:

- **Las expectativas cuentan.** Lo que una persona espera se asocia a cómo le va ([Lo que esperas también cuenta](#/articulo/expectativas-lo-que-esperas-tambien-cuenta)). En la ciática, creer que el problema va a durar mucho fue de los factores más asociados a no mejorar ([Ciática](#/articulo/ciatica-dolor-que-baja-por-la-pierna)).
- **La relación cuenta.** Una mejor alianza con el profesional se asoció a mejores resultados ([¿Cómo saber si recibes una buena atención?](#/articulo/como-saber-si-recibes-una-buena-atencion)).
- **La confianza se construye.** Sentirse capaz se asocia a una mejor evolución ([Sentirte capaz](#/articulo/autoeficacia-sentirse-capaz-dolor)).

### Cómo lo cuido en la práctica

1. **Explico la imagen en contexto.** "Esto aparece en la mayoría de las personas de tu edad sin dolor."
2. **Hablo de capacidad, no de fragilidad.** "Tu espalda es fuerte y se adapta."
3. **Evito las etiquetas que asustan** sin necesidad, y si tengo que usar un término técnico, lo explico.
4. **Soy honesto sin alarmar.** No se trata de prometer lo que no sé, sino de elegir palabras que no agreguen miedo.
5. **Pregunto qué entendió.** Lo que yo dije y lo que la persona escuchó no siempre es lo mismo.

Y si quieres algo para compartir con colegas, está la infografía [Las palabras también tratan](#/infografias/las-palabras-tambien-tratan).

**Si eres paciente:** si un profesional usa una palabra que te asusta, pregunta qué significa y qué tan frecuente es. Muchas veces la respuesta tranquiliza.

**Si eres clínico:** revisa las frases que más repites en la consulta. Algunas pueden estar haciendo más daño del que crees.

### Lo que me llevo

Me quedo con que la confianza que transmitimos no es un adorno de la consulta. Es parte del tratamiento.

### Límites

- El estudio de Darlow es cualitativo, con 23 personas en Nueva Zelanda: muestra cómo se forman las creencias, no mide cuánto cambian los resultados.
- El artículo de Stewart y Loftus es de opinión, no un estudio con datos.
- Las frases de la figura son ejemplos míos, basados en lo que describen estos trabajos.`,
    references: [
      {
        author: 'Darlow B, Dowell A, Baxter GD, Mathieson F, Perry M, Dean S.',
        year: '2013',
        journal: 'Annals of Family Medicine, 11(6):527-534',
        doi: '10.1370/afm.1518',
        title: 'The enduring impact of what clinicians say to people with low back pain'
      },
      {
        author: 'Stewart M, Loftus S.',
        year: '2018',
        journal: 'Journal of Orthopaedic & Sports Physical Therapy, 48(7):519-522',
        doi: '10.2519/jospt.2018.0610',
        title: 'Sticks and stones: the impact of language in musculoskeletal rehabilitation'
      },
      {
        author: 'Konstantinou K, Dunn KM, Ogollah R, et al.',
        year: '2018',
        journal: 'The Spine Journal, 18(6):1030-1040',
        doi: '10.1016/j.spinee.2017.10.071',
        title: 'Prognosis of sciatica and back-related leg pain in primary care: the ATLAS cohort'
      }
    ]
  },
  {
    id: '87',
    slug: 'hipopresivos-que-son-y-que-dice-la-evidencia',
    title: 'Hipopresivos: qué son y qué dice la evidencia',
    subtitle: 'Se promocionan para reducir la cintura, fortalecer el suelo pélvico y aliviar el dolor lumbar. Revisé cinco revisiones sistemáticas para ver qué se sabe de verdad.',
    categoryType: 'tematica',
    categoryValue: 'entrenamiento-fuerza',
    categoryLabel: 'Fuerza como intervención',
    audience: 'ambos',
    date: '14 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 6,
    summary: 'Los hipopresivos son ejercicios de postura y respiración con el abdomen hacia adentro. Los estudios son pocos y de baja calidad. Para el suelo pélvico rinden menos que el entrenamiento específico, y no hay base sólida para recomendarlos para el abdomen o el dolor lumbar.',
    pullQuote: 'Que un ejercicio sea popular no significa que esté probado. En los hipopresivos, la evidencia todavía no acompaña la promesa.',
    paraHoy: {
      decir: 'Si te gustan y te hacen sentir bien, puedes seguir. Pero si quieres fortalecer el suelo pélvico o mejorar tu dolor lumbar, hay opciones con mejor respaldo.',
      hacer: 'Para el suelo pélvico, ofrecer entrenamiento específico de esos músculos; para el dolor lumbar, ejercicio progresivo que la persona disfrute.',
      evitar: 'Prometer una cintura más chica o un abdomen más fuerte con hipopresivos.',
    },
    content: `Cada vez más personas me preguntan por los hipopresivos. Se dice que sirven para "meter el abdomen", reducir la cintura, fortalecer el suelo pélvico y aliviar el dolor lumbar. Antes de responder, revisé qué dice la evidencia.

### Qué son

Los ejercicios hipopresivos combinan **posturas y una técnica de respiración**: se bota el aire y, sin volver a tomarlo, se "abre" la caja torácica, de modo que el abdomen se va hacia adentro. Se plantea que eso activa la musculatura profunda del abdomen y del suelo pélvico.

### Lo que dicen las revisiones

[[figura:hipopresivos-evidencia]]

**Suelo pélvico.** Es donde más se han estudiado.

- Ruiz de Viñaspre (2018) revisó **4 ensayos** y concluyó que los hipopresivos son **menos efectivos que el entrenamiento específico del suelo pélvico** para activarlo y aumentar su fuerza. No respaldó recomendarlos para fortalecerlo, ni después del parto ni fuera de ese período.
- Jacomo y colaboradores (2020), con **7 estudios**, concluyeron que los hipopresivos, el Pilates y el método Paula **por sí solos no aumentan la fuerza del suelo pélvico**.
- Katz y Barbosa (2024) encontraron que pueden mejorar algo la fuerza y los síntomas, pero **en menor o igual medida** que el entrenamiento específico, y que **sumarlos a ese entrenamiento no agregó beneficio**.

**Abdomen y cintura.** Una revisión en mujeres sanas (Martins Rodrigues y colaboradores, 2024) encontró solo **5 estudios**. Vieron una baja en el contorno de cintura, pero los autores concluyeron que **no se pueden recomendar** por los serios problemas de método de esos estudios.

**Dolor lumbar y musculatura profunda.** La revisión más reciente (Hernandez-Lucas y colaboradores, 2025) reunió **13 ensayos** y vio posibles efectos en el suelo pélvico, el transverso del abdomen, la zona lumbar y el diafragma. Pero **12 de los 13 tenían alto riesgo de sesgo**, así que hacen falta mejores estudios para confirmarlo.

### Entonces, ¿sirven o no?

Lo honesto es decir que **todavía no lo sabemos bien**. No hay base sólida para recomendarlos como tratamiento. Para el suelo pélvico, el **entrenamiento específico de esos músculos** sigue siendo la primera opción. Y para el dolor lumbar, lo que mejor respaldo tiene es el **ejercicio progresivo que la persona disfrute** (lo conté en el artículo sobre [dolor lumbar](#/articulo/revision-dolor-lumbar-jama-2026)).

Y si quieres algo para mandarle a la persona, está la infografía [Hipopresivos: lo que se sabe](#/infografias/hipopresivos).

**Si eres paciente:** si te gustan los hipopresivos y te hacen sentir bien, no tienes por qué dejarlos. Solo ten claro que no reemplazan un entrenamiento del suelo pélvico ni un programa de ejercicio para la espalda.

**Si eres clínico:** si alguien llega haciendo hipopresivos, vale la pena preguntar qué busca con ellos, y ofrecer la opción con mejor respaldo para ese objetivo.

### Lo que me llevo

Me quedo con que la popularidad de un método no reemplaza a la evidencia. Y que decir "todavía no sabemos" también es una respuesta honesta.

### Límites

- Casi todos los estudios son en mujeres, con muestras pequeñas y métodos distintos.
- No encontré estudios de buena calidad que comparen hipopresivos con otros ejercicios para el dolor lumbar.
- Lo que resumo viene de los resúmenes de las revisiones.`,
    references: [
      {
        author: 'Ruiz de Viñaspre Hernández R.',
        year: '2018',
        journal: 'Actas Urológicas Españolas, 42(9):557-566',
        doi: '10.1016/j.acuro.2017.10.004',
        title: 'Efficacy of hypopressive abdominal gymnastics in rehabilitating the pelvic floor of women: a systematic review'
      },
      {
        author: 'Jacomo RH, Nascimento TR, Lucena da Siva M, et al.',
        year: '2020',
        journal: 'Journal of Bodywork and Movement Therapies, 24(4):568-574',
        doi: '10.1016/j.jbmt.2020.08.005',
        title: 'Exercise regimens other than pelvic floor muscle training cannot increase pelvic muscle strength: a systematic review'
      },
      {
        author: 'Katz CMS, Barbosa CP.',
        year: '2024',
        journal: 'Journal of Bodywork and Movement Therapies, 37:38-45',
        doi: '10.1016/j.jbmt.2023.03.003',
        title: 'Effects of hypopressive exercises on pelvic floor and abdominal muscles in adult women: a systematic review of randomized clinical trials'
      },
      {
        author: 'Martins Rodrigues I, de Castro Lopes AL, Piaia Silvatti A, Jacon Sarro K.',
        year: '2024',
        journal: 'Journal of Bodywork and Movement Therapies, 38:143-149',
        doi: '10.1016/j.jbmt.2024.01.012',
        title: 'Current evidence for hypopressive exercises in healthy women: a systematic review'
      },
      {
        author: 'Hernandez-Lucas P, Escobio-Prieto I, Moro López-Menchero P.',
        year: '2025',
        journal: 'Healthcare, 13(12):1443',
        doi: '10.3390/healthcare13121443',
        title: 'Effects of hypopressive techniques on the CORE complex: a systematic review'
      }
    ]
  },
  {
    id: '88',
    slug: 'embarazo-ejercicio-y-dolor',
    title: 'Embarazo: moverse es seguro y trae beneficios',
    subtitle: 'Qué dicen las revisiones sobre el ejercicio durante el embarazo: menos diabetes gestacional y preeclampsia, menos dolor lumbar y pélvico, y ningún daño para el bebé.',
    categoryType: 'tematica',
    categoryValue: 'etapas-vida',
    categoryLabel: 'Etapas de la vida',
    audience: 'ambos',
    date: '14 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 6,
    summary: 'En embarazos sin contraindicaciones, el ejercicio redujo la probabilidad de diabetes gestacional, hipertensión y preeclampsia, y ayudó con el dolor lumbar y pélvico. No se asoció a más partos prematuros ni a bebés de bajo peso.',
    pullQuote: 'Durante el embarazo, moverse no es un riesgo que hay que tolerar. Es parte del cuidado.',
    paraHoy: {
      decir: 'Si tu embarazo no tiene una indicación médica de reposo, moverte es seguro y te ayuda a ti y a tu bebé.',
      hacer: 'Proponer actividad moderada regular (caminar rápido, bicicleta estática, agua o fuerza) y adaptarla según cómo se sienta la persona.',
      evitar: 'Recomendar reposo "por si acaso" o asustar con el ejercicio sin una razón médica.',
    },
    content: `Durante mucho tiempo, a las embarazadas se les recomendó "cuidarse" moviéndose menos. Hoy la evidencia apunta en la dirección contraria.

### Qué dice la evidencia

En 2018 se publicó la guía canadiense de actividad física durante el embarazo (Mottola y colaboradores), acompañada de varias revisiones. La guía concluyó que los **beneficios del ejercicio son moderados y no se identificaron daños**. Y en 2020, la Organización Mundial de la Salud incluyó por primera vez recomendaciones específicas para el embarazo y el posparto (Bull y colaboradores).

[[figura:embarazo-ejercicio-cifras]]

**Para la mamá.** Una revisión con **106 estudios y más de 270 mil personas** (Davenport y colaboradores, 2018) encontró que el ejercicio redujo la probabilidad de:

- **Diabetes gestacional**, alrededor de un 38% menos.
- **Hipertensión del embarazo**, alrededor de un 39% menos.
- **Preeclampsia**, alrededor de un 41% menos.

Para lograr al menos un 25% menos de riesgo, se necesitaron unos **600 MET-minutos de ejercicio moderado a la semana**, lo que equivale, por ejemplo, a **140 minutos de caminata rápida**, aquagym, bicicleta estática o ejercicios de fuerza.

**Para el bebé.** Otra revisión con **135 estudios** (Davenport y colaboradores, 2018) mostró que el ejercicio redujo en un 39% la probabilidad de tener un bebé de más de 4 kilos, **sin aumentar** la probabilidad de parto prematuro, bajo peso o restricción del crecimiento. Los autores concluyen que el ejercicio prenatal es **seguro y beneficioso para el feto**.

### El dolor lumbar y pélvico en el embarazo

Es muy frecuente: **más de dos tercios** de las embarazadas tienen dolor lumbar y casi una de cada cinco, dolor pélvico (Liddle y Pennick, 2015). En esa revisión Cochrane, con **34 ensayos**:

- El **ejercicio** redujo el dolor lumbar (evidencia de baja calidad).
- Un programa de **8 a 12 semanas** redujo el número de mujeres con dolor lumbar y pélvico (evidencia moderada).
- El ejercicio también redujo las **licencias médicas** por este dolor.
- Los efectos adversos fueron menores y pasajeros.

### Cómo lo llevo a la consulta

1. **Confirmar que no haya una indicación médica de reposo** o una complicación que requiera ajustes.
2. **Elegir algo que la persona disfrute y pueda sostener**: caminar, agua, bicicleta estática, fuerza.
3. **Ajustar según cómo se siente**, semana a semana.
4. **Explicar que el dolor lumbar y pélvico es frecuente** y que moverse suele ayudar.

**Si estás embarazada:** salvo que tu equipo de salud te haya indicado lo contrario, moverte es una de las mejores cosas que puedes hacer por ti y por tu bebé.

Y si quieres algo para mandarle a la persona, está la infografía [Moverte en el embarazo](#/infografias/embarazo-y-ejercicio).

**Si eres clínico:** el embarazo no es una razón para dejar de entrenar, sino para adaptar el entrenamiento.

### Lo que me llevo

Me quedo con que durante el embarazo el ejercicio no es un riesgo que hay que tolerar, sino parte del cuidado.

### Límites

- Las revisiones incluyeron embarazos sin contraindicaciones para el ejercicio. Ante cualquier complicación, la indicación la da el equipo que controla el embarazo.
- Parte de la evidencia sobre dolor lumbar y pélvico es de baja calidad.
- Las recomendaciones específicas de la guía canadiense (cuánto, cómo y cuándo detenerse) están en el texto completo y no las detallé aquí.`,
    references: [
      {
        author: 'Mottola MF, Davenport MH, Ruchat SM, et al.',
        year: '2018',
        journal: 'British Journal of Sports Medicine, 52(21):1339-1346',
        doi: '10.1136/bjsports-2018-100056',
        title: '2019 Canadian guideline for physical activity throughout pregnancy'
      },
      {
        author: 'Davenport MH, Ruchat SM, Poitras VJ, et al.',
        year: '2018',
        journal: 'British Journal of Sports Medicine, 52(21):1367-1375',
        doi: '10.1136/bjsports-2018-099355',
        title: 'Prenatal exercise for the prevention of gestational diabetes mellitus and hypertensive disorders of pregnancy: a systematic review and meta-analysis'
      },
      {
        author: 'Davenport MH, Meah VL, Ruchat SM, et al.',
        year: '2018',
        journal: 'British Journal of Sports Medicine, 52(21):1386-1396',
        doi: '10.1136/bjsports-2018-099836',
        title: 'Impact of prenatal exercise on neonatal and childhood outcomes: a systematic review and meta-analysis'
      },
      {
        author: 'Liddle SD, Pennick V.',
        year: '2015',
        journal: 'Cochrane Database of Systematic Reviews, 9:CD001139',
        doi: '10.1002/14651858.CD001139.pub4',
        title: 'Interventions for preventing and treating low-back and pelvic pain during pregnancy'
      },
      {
        author: 'Bull FC, Al-Ansari SS, Biddle S, et al.',
        year: '2020',
        journal: 'British Journal of Sports Medicine, 54(24):1451-1462',
        doi: '10.1136/bjsports-2020-102955',
        title: 'World Health Organization 2020 guidelines on physical activity and sedentary behaviour'
      }
    ]
  },
  {
    id: '89',
    slug: 'fibromialgia-que-es-y-que-ayuda',
    title: 'Fibromialgia: qué es y qué ayuda de verdad',
    subtitle: 'Un dolor real que no viene de un daño en los músculos, sino de un sistema nervioso más sensible. Qué dicen la guía europea y las revisiones Cochrane sobre el ejercicio.',
    categoryType: 'tematica',
    categoryValue: 'dolor-persistente',
    categoryLabel: 'Dolor persistente y neurociencia',
    audience: 'ambos',
    date: '17 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 7,
    summary: 'La fibromialgia es un dolor generalizado que se explica por un procesamiento del dolor más sensible, no por daño en los tejidos. En la guía europea, el ejercicio fue la única terapia con recomendación fuerte, y las revisiones Cochrane muestran mejoras en dolor, función y calidad de vida.',
    pullQuote: 'Que no aparezca en los exámenes no significa que no exista. Significa que hay que buscarlo en otro lugar.',
    paraHoy: {
      decir: 'Tu dolor es real. No viene de un daño en tus músculos, sino de un sistema nervioso que está más sensible, y eso se puede trabajar.',
      hacer: 'Partir con ejercicio de baja dosis que la persona pueda repetir, sumar fuerza de a poco y ajustar según cómo responde al día siguiente.',
      evitar: 'Decir que "no tiene nada", recomendar reposo o empezar con una carga que la deje varios días peor.',
    },
    content: `Muchas personas con fibromialgia llegan a la consulta después de años de exámenes "normales" y de escuchar que no tienen nada. Pero el dolor está. Entender de dónde viene cambia lo que conviene hacer.

### Qué es la fibromialgia

Es un cuadro de **dolor generalizado**, que suele acompañarse de **cansancio, mal sueño y problemas de memoria o concentración**. Se estima que puede afectar a entre un **2% y un 8% de la población** (Clauw, 2014).

El diagnóstico es clínico. Los criterios actuales (Wolfe y colaboradores, 2016) se basan en cuántas zonas duelen, la intensidad de los otros síntomas y que esto dure al menos tres meses. No depende de un examen de sangre ni de una imagen.

### Por qué duele si no hay daño

En 2021, una revisión en The Lancet (Fitzcharles y colaboradores) describió el **dolor nociplástico**: un dolor que se explica por un procesamiento del dolor **más sensible** en el sistema nervioso, y no por una inflamación, una lesión o un nervio dañado. La fibromialgia es el ejemplo más conocido.

Los autores destacan algo importante para la consulta: este tipo de dolor **responde menos** a los tratamientos dirigidos a los tejidos, como antiinflamatorios, opioides, cirugías o infiltraciones. Por eso tantas personas pasan por muchos tratamientos sin mejorar.

### Qué dice la evidencia sobre qué hacer

En 2017 se publicaron las recomendaciones revisadas de la Liga Europea contra el Reumatismo (EULAR), basadas en **107 revisiones** (Macfarlane y colaboradores). La conclusión más clara: el **ejercicio fue la única terapia con recomendación fuerte**. Los autores proponen empezar por educación y tratamientos sin fármacos, y sumar psicología, medicamentos o rehabilitación multidisciplinaria según lo que necesite cada persona.

[[figura:fibromialgia-ejercicio]]

**Ejercicio aeróbico.** Una revisión Cochrane con **13 ensayos y 839 personas** (Bidonde y colaboradores, 2017) encontró que, comparado con no hacer ejercicio, el aeróbico mejoró la calidad de vida y probablemente bajó el dolor en unos **11 puntos en una escala de 0 a 100**, con mejor función física. Fue bien tolerado.

**Ejercicio de fuerza.** Otra revisión Cochrane (Busch y colaboradores, 2013), con **5 estudios en mujeres**, mostró que el entrenamiento de fuerza de intensidad moderada a alta **mejoró la función, el dolor y la fuerza**, y que se pudo hacer de forma segura.

### Cómo lo llevo a la consulta

1. **Validar.** El dolor es real. Explicarlo como un sistema más sensible, no como un cuerpo dañado.
2. **Empezar con poco.** Una dosis que la persona pueda repetir, aunque parezca muy fácil.
3. **Sumar fuerza de a poco**, junto con algo aeróbico que disfrute: caminar, agua, bicicleta.
4. **Ajustar según el día siguiente.** Un día con más dolor no significa daño: es información para ajustar la dosis.
5. **Evitar el "todo o nada".** Mejor poco y seguido que mucho un día y nada los tres siguientes.

**Si tienes fibromialgia:** moverte no te va a dañar. Empieza con algo pequeño que puedas sostener y súbelo de a poco.

Y si quieres algo para mandarle a la persona, está la infografía [Fibromialgia: el dolor es real](#/infografias/fibromialgia).

**Si eres clínico:** el ejercicio aquí no es un complemento. Es el tratamiento con mejor respaldo, y la dosis inicial importa más que el tipo.

### Lo que me llevo

Me quedo con que en fibromialgia el mayor aporte no es encontrar el tejido que duele, sino ayudar a la persona a volver a moverse sin miedo.

### Límites

- Los efectos de la mayoría de los tratamientos, incluido el ejercicio, son **modestos**. Ayudan, pero no son una solución rápida.
- La evidencia de las revisiones Cochrane es de calidad baja a moderada, y la de fuerza incluyó solo mujeres.
- Sobre fármacos, psicología y otras terapias resumí solo lo que plantea la guía europea; no revisé cada tratamiento en detalle.`,
    references: [
      {
        author: 'Macfarlane GJ, Kronisch C, Dean LE, et al.',
        year: '2017',
        journal: 'Annals of the Rheumatic Diseases, 76(2):318-328',
        doi: '10.1136/annrheumdis-2016-209724',
        title: 'EULAR revised recommendations for the management of fibromyalgia'
      },
      {
        author: 'Bidonde J, Busch AJ, Schachter CL, et al.',
        year: '2017',
        journal: 'Cochrane Database of Systematic Reviews, 6:CD012700',
        doi: '10.1002/14651858.CD012700',
        title: 'Aerobic exercise training for adults with fibromyalgia'
      },
      {
        author: 'Busch AJ, Webber SC, Richards RS, et al.',
        year: '2013',
        journal: 'Cochrane Database of Systematic Reviews, 12:CD010884',
        doi: '10.1002/14651858.CD010884',
        title: 'Resistance exercise training for fibromyalgia'
      },
      {
        author: 'Fitzcharles MA, Cohen SP, Clauw DJ, et al.',
        year: '2021',
        journal: 'The Lancet, 397(10289):2098-2110',
        doi: '10.1016/S0140-6736(21)00392-5',
        title: 'Nociplastic pain: towards an understanding of prevalent pain conditions'
      },
      {
        author: 'Wolfe F, Clauw DJ, Fitzcharles MA, et al.',
        year: '2016',
        journal: 'Seminars in Arthritis and Rheumatism, 46(3):319-329',
        doi: '10.1016/j.semarthrit.2016.08.012',
        title: '2016 Revisions to the 2010/2011 fibromyalgia diagnostic criteria'
      },
      {
        author: 'Clauw DJ.',
        year: '2014',
        journal: 'JAMA, 311(15):1547-1555',
        doi: '10.1001/jama.2014.3266',
        title: 'Fibromyalgia: a clinical review'
      }
    ]
  },
  {
    id: '90',
    slug: 'migrana-ejercicio-y-que-ayuda',
    title: 'Migraña: el ejercicio también previene',
    subtitle: 'La migraña es una de las principales causas de discapacidad en el mundo. Qué muestran los ensayos sobre el ejercicio aeróbico y de fuerza para reducir las crisis, y cuándo un dolor de cabeza necesita otra mirada.',
    categoryType: 'tematica',
    categoryValue: 'dolor-persistente',
    categoryLabel: 'Dolor persistente y neurociencia',
    audience: 'ambos',
    date: '17 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 7,
    summary: 'En ensayos clínicos, el entrenamiento de fuerza y el ejercicio aeróbico redujeron los días de migraña al mes. En un estudio, hacer ejercicio 3 veces por semana redujo las crisis de forma similar a un fármaco preventivo.',
    pullQuote: 'Muchas personas con migraña dejan de moverse por miedo a una crisis. La evidencia sugiere que moverse con regularidad puede ser parte de prevenirlas.',
    paraHoy: {
      decir: 'Moverte con regularidad puede reducir tus días con migraña. Empezamos suave y subimos de a poco.',
      hacer: 'Descartar señales de alarma, proponer ejercicio regular (fuerza o aeróbico) con progresión gradual y registrar los días con migraña.',
      evitar: 'Recomendar reposo o evitar el ejercicio por miedo, o pasar por alto un dolor de cabeza nuevo, súbito o distinto.',
    },
    content: `Muchas personas con migraña aprenden a "cuidarse" moviéndose menos, por miedo a que el esfuerzo gatille una crisis. Los ensayos clínicos muestran que el ejercicio regular puede hacer lo contrario: reducir las crisis.

### Por qué importa

La migraña no es "un dolor de cabeza fuerte". Según el estudio de Carga Global de Enfermedad 2019, es la **segunda causa de discapacidad en el mundo, y la primera en mujeres jóvenes** (Steiner y colaboradores, 2020). Afecta el trabajo, el estudio y la vida social, muchas veces en los años más activos.

### Qué dice la evidencia sobre el ejercicio

[[figura:migrana-ejercicio]]

**Ejercicio frente a un fármaco preventivo.** En un ensayo sueco con **91 personas** (Varkey y colaboradores, 2011), hacer ejercicio **40 minutos, 3 veces por semana** durante 3 meses redujo las crisis de forma similar a la relajación y al topiramato, un fármaco preventivo. Los autores concluyen que el ejercicio puede ser una opción para quienes no se benefician de un medicamento diario o no quieren tomarlo.

**Ejercicio aeróbico.** Una revisión con **6 estudios** (Lemmens y colaboradores, 2019) encontró, con evidencia de calidad moderada, que el ejercicio aeróbico **reduce los días con migraña**, en promedio en unos 0,6 días al mes. El efecto en la intensidad y la duración de las crisis fue menos claro.

**Fuerza y aeróbico intenso.** Un metaanálisis en red con **21 ensayos y 1.195 personas** (Woldeamanuel y Oliveira, 2022) comparó distintos tipos de ejercicio. Frente a los grupos control, los días de migraña al mes bajaron:

- **Unos 3,5 días** con entrenamiento de fuerza.
- **Unos 3,1 días** con ejercicio aeróbico de alta intensidad.
- **Unos 2,2 días** con ejercicio aeróbico moderado.

### Antes de empezar: cuándo un dolor de cabeza necesita otra mirada

La gran mayoría de los dolores de cabeza no se deben a algo grave. Pero hay señales que justifican una evaluación médica pronto (Do y colaboradores, 2019):

- Dolor de cabeza **súbito**, muy intenso desde el inicio.
- **Fiebre** u otros síntomas generales.
- **Pérdida de fuerza, alteración del habla, de la visión o de la conciencia.**
- Un dolor de cabeza **nuevo o distinto**, sobre todo si empieza después de los 65 años.
- Dolor que **empeora progresivamente**, o que aparece después de un **golpe en la cabeza**.
- Dolor que empeora al toser, estornudar o hacer fuerza, o que cambia con la posición.
- Uso de **analgésicos muchos días al mes**.

### Cómo lo llevo a la consulta

1. **Revisar las señales de alarma** y coordinar con el médico cuando corresponda.
2. **Elegir un ejercicio que la persona pueda sostener**: fuerza, aeróbico o ambos.
3. **Empezar suave y subir de a poco**, con un buen calentamiento.
4. **Registrar los días con migraña** para ver si el plan está funcionando.
5. **Si el ejercicio intenso parece gatillar crisis**, bajar la intensidad en vez de dejarlo.

**Si tienes migraña:** moverte con regularidad puede ser parte de tu tratamiento, junto con lo que te indique tu médico.

Y si quieres algo para mandarle a la persona, está la infografía [Migraña: moverse también previene](#/infografias/migrana).

**Si eres clínico:** en migraña, el ejercicio regular tiene evidencia como tratamiento preventivo. Vale la pena proponerlo con la misma seriedad que cualquier otro.

### Lo que me llevo

Me quedo con que en migraña el ejercicio no es algo que hay que evitar, sino una herramienta para prevenir las crisis.

### Límites

- Los estudios son pequeños y usaron protocolos muy distintos, así que no hay una "dosis ideal" definida.
- El ensayo sueco no tuvo un grupo sin tratamiento, y la diferencia entre los grupos no fue significativa.
- El ejercicio no reemplaza la evaluación médica ni el tratamiento farmacológico cuando está indicado.`,
    references: [
      {
        author: 'Steiner TJ, Stovner LJ, Jensen R, et al.',
        year: '2020',
        journal: 'The Journal of Headache and Pain, 21(1):137',
        doi: '10.1186/s10194-020-01208-0',
        title: "Migraine remains second among the world's causes of disability, and first among young women: findings from GBD2019"
      },
      {
        author: 'Varkey E, Cider A, Carlsson J, Linde M.',
        year: '2011',
        journal: 'Cephalalgia, 31(14):1428-1438',
        doi: '10.1177/0333102411419681',
        title: 'Exercise as migraine prophylaxis: a randomized study using relaxation and topiramate as controls'
      },
      {
        author: 'Lemmens J, De Pauw J, Van Soom T, et al.',
        year: '2019',
        journal: 'The Journal of Headache and Pain, 20(1):16',
        doi: '10.1186/s10194-019-0961-8',
        title: 'The effect of aerobic exercise on the number of migraine days, duration and pain intensity in migraine: a systematic literature review and meta-analysis'
      },
      {
        author: 'Woldeamanuel YW, Oliveira ABD.',
        year: '2022',
        journal: 'The Journal of Headache and Pain, 23(1):134',
        doi: '10.1186/s10194-022-01503-y',
        title: 'What is the efficacy of aerobic exercise versus strength training in the treatment of migraine? A systematic review and network meta-analysis of clinical trials'
      },
      {
        author: 'Do TP, Remmers A, Schytz HW, et al.',
        year: '2019',
        journal: 'Neurology, 92(3):134-144',
        doi: '10.1212/WNL.0000000000006697',
        title: 'Red and orange flags for secondary headaches in clinical practice: SNNOOP10 list'
      }
    ]
  },
  {
    id: '91',
    slug: 'chequeo-cardiovascular-antes-de-entrenar',
    title: 'Ejercicio y corazón: cuándo hacerte un chequeo antes de entrenar',
    subtitle: 'El ejercicio es seguro para la mayoría, pero hay casos de muerte súbita durante el esfuerzo. Qué dicen los estudios y cómo saber si conviene ver a un cardiólogo o médico del deporte antes de empezar.',
    categoryType: 'tematica',
    categoryValue: 'fisiologia-clinica',
    categoryLabel: 'Fisiología clínica del ejercicio',
    audience: 'ambos',
    date: '27 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 9,
    summary: 'El riesgo de un evento cardíaco durante el ejercicio es muy bajo, y menor en quienes entrenan seguido. Tres preguntas ayudan a decidir quién necesita un chequeo médico antes: si ya haces ejercicio, si tienes una enfermedad del corazón, metabólica o renal, y si tienes síntomas.',
    pullQuote: 'El ejercicio protege el corazón. El chequeo sirve para que lo haga sin sorpresas en quienes tienen más riesgo.',
    paraHoy: {
      decir: 'El ejercicio es seguro para la mayoría. Antes de subir la intensidad, revisemos tres cosas: cuánto te mueves hoy, si tienes alguna enfermedad y si has sentido algún síntoma.',
      hacer: 'Preguntar por actividad actual, enfermedad cardiovascular, metabólica o renal conocida y síntomas al esfuerzo antes de prescribir ejercicio intenso, y derivar cuando corresponda.',
      evitar: 'Pedir exámenes a todos por rutina, o al revés, pasar por alto un dolor en el pecho o un desmayo durante el ejercicio.',
    },
    content: `Cada cierto tiempo aparece la noticia de alguien que murió corriendo una maratón o jugando una pichanga. Es comprensible que asuste. Pero si esa noticia hace que alguien deje de moverse, el daño es mayor: la inactividad es mucho más peligrosa para el corazón que el ejercicio.

La pregunta útil no es "¿el ejercicio es peligroso?", sino **"¿quién necesita un chequeo antes de empezar o de subir la intensidad?"**

### El riesgo existe, pero es muy bajo

En un estudio que siguió por 12 años a **21.481 hombres** sin enfermedad cardiovascular conocida, el riesgo de muerte súbita aumentó durante y justo después del ejercicio intenso. Pero el riesgo absoluto fue muy bajo: **una muerte súbita por cada 1,51 millones de sesiones** de ejercicio intenso. Y en quienes entrenaban de forma habitual, ese aumento durante el esfuerzo fue menor (Albert y colaboradores, 2000).

[[figura:corazon-ejercicio-riesgo]]

En carreras largas pasa algo parecido. Entre **10,9 millones de corredores** de maratón y media maratón en Estados Unidos, hubo un paro cardíaco en **0,54 de cada 100.000**. Fue más frecuente en hombres y en la maratón completa, y la mayoría tenía una enfermedad del corazón de base, sobre todo miocardiopatía hipertrófica o enfermedad de las arterias coronarias. Que alguien cercano empezara la reanimación (RCP) fue de lo que más ayudó a sobrevivir (Kim y colaboradores, 2012).

### Tres preguntas para decidir

En 2015, el Colegio Americano de Medicina del Deporte (ACSM) cambió su forma de decidir quién necesita un chequeo médico antes de hacer ejercicio. Antes se contaban factores de riesgo, y eso llevaba a enviar al médico a demasiadas personas, lo que terminaba siendo una barrera para moverse. Ahora se basa en tres preguntas (Riebe y colaboradores, 2015):

1. **¿Haces ejercicio hoy de forma regular?**
2. **¿Tienes una enfermedad del corazón, metabólica (como diabetes) o de los riñones?**
3. **¿Tienes síntomas que podrían venir del corazón?**

Y se considera **la intensidad que quieres hacer**: caminar no es lo mismo que una carrera o un entrenamiento intenso. Una forma simple de ubicarte es hablar mientras te mueves: en intensidad **leve** puedes conversar e incluso cantar; en **moderada** puedes conversar, pero no cantar; en **vigorosa** solo dices unas pocas palabras antes de tener que respirar.

Con esas tres respuestas, la decisión queda así (Riebe y colaboradores, 2015):

| | Sin enfermedad ni síntomas | Con enfermedad conocida, sin síntomas | Con síntomas |
|---|---|---|---|
| **No hace ejercicio regular** | Puede empezar suave a moderado y progresar | Evaluación médica antes de empezar | Evaluación médica antes de empezar |
| **Ya hace ejercicio regular** | Puede seguir y subir a intenso | Puede seguir en moderado; evaluación antes de pasar a intenso | Suspender y consultar antes de volver |

"Ejercicio regular" significa al menos 30 minutos de intensidad moderada, 3 o más días a la semana, en los últimos 3 meses. Y la presión alta, el colesterol alto o fumar son **factores de riesgo**, no una enfermedad del corazón: por sí solos no exigen un chequeo antes de empezar, pero sí hay que tratarlos.

### Tu riesgo cardiovascular calculado no es un permiso

Quizás te han calculado tu riesgo cardiovascular en el consultorio. En Chile se usa una tabla adaptada de la función de Framingham para personas de 35 a 74 años (Icaza y colaboradores, 2009). Ese número estima qué tan probable es que tengas un problema coronario en los próximos 10 años, y sirve para decidir cuánto tratar la presión o el colesterol.

**Pero no dice si puedes o no hacer ejercicio.** Por eso el ACSM dejó de usar el conteo de factores de riesgo para decidir quién necesita un chequeo: los factores de riesgo son muy frecuentes, los eventos durante el ejercicio son muy raros, y contar factores terminaba frenando a mucha gente sin necesidad (Riebe y colaboradores, 2015).

Lo contrario también importa. Imagina a una persona que corre en cerros cuatro veces por semana, sin enfermedades, con presión y colesterol normales. Su riesgo calculado es bajísimo. Pero hace dos meses siente presión en el pecho en las subidas, que se le pasa al detenerse. **En ese caso los síntomas mandan:** debe suspender el ejercicio intenso y consultar antes de volver, aunque el número diga riesgo bajo.

### Cuándo conviene ver a un cardiólogo o médico del deporte

- **Tienes una enfermedad del corazón, diabetes o una enfermedad de los riñones y no haces ejercicio:** consulta antes de empezar.
- **Ya entrenas con una de esas enfermedades y quieres pasar a ejercicio intenso:** consulta antes de subir la intensidad.
- **Sientes alguna señal al hacer esfuerzo o en reposo:** detente y consulta antes de seguir. Por ejemplo, dolor o presión en el pecho, falta de aire que no calza con el esfuerzo, mareo o desmayo, o palpitaciones.
- **Un familiar cercano murió de forma súbita siendo joven,** o te dijeron que tienes un soplo o una enfermedad del corazón hereditaria: vale la pena conversarlo con un médico antes de entrenar o competir.

Si **no haces ejercicio, no tienes esas enfermedades ni síntomas,** puedes empezar con ejercicio suave a moderado y subir de a poco, sin un chequeo previo.

Y si quieres algo para mandarle a la persona, está la infografía [¿Necesitas un chequeo antes de entrenar?](#/infografias/corazon-y-ejercicio).

**Si eres clínico:** antes de indicar ejercicio intenso, haz estas preguntas y deja registro. Derivar a todos frena a quienes más necesitan moverse; no preguntar deja pasar a quienes necesitan una evaluación. Si quieres ver qué incluye una evaluación médica previa y cómo se lee el electrocardiograma de un deportista, lo explico en [Evaluación preparticipativa y ECG del deportista](#/articulo/evaluacion-preparticipativa-ecg-deportista).

### Lo que me llevo

Me quedo con que el chequeo no es para dar permiso a moverse, sino para que quienes tienen más riesgo lo hagan con seguridad. Para la gran mayoría, el riesgo real es quedarse quieto.

### Límites

- El estudio de Albert incluyó solo hombres médicos de Estados Unidos, y el de Kim solo carreras de larga distancia.
- El algoritmo del ACSM es para adultos que quieren empezar o progresar en ejercicio. La evaluación de deportistas jóvenes que compiten tiene sus propias recomendaciones, que pueden incluir un electrocardiograma.
- Esto no reemplaza la evaluación de un médico cuando hay síntomas. **Si tienes dolor en el pecho que no pasa, mucha falta de aire o te desmayas, ve a urgencias de inmediato.**`,
    references: [
      {
        author: 'Riebe D, Franklin BA, Thompson PD, et al.',
        year: '2015',
        journal: 'Medicine & Science in Sports & Exercise, 47(11):2473-2479',
        doi: '10.1249/MSS.0000000000000664',
        title: "Updating ACSM's recommendations for exercise preparticipation health screening"
      },
      {
        author: 'Albert CM, Mittleman MA, Chae CU, et al.',
        year: '2000',
        journal: 'New England Journal of Medicine, 343(19):1355-1361',
        doi: '10.1056/NEJM200011093431902',
        title: 'Triggering of sudden death from cardiac causes by vigorous exertion'
      },
      {
        author: 'Kim JH, Malhotra R, Chiampas G, et al.',
        year: '2012',
        journal: 'New England Journal of Medicine, 366(2):130-140',
        doi: '10.1056/NEJMoa1106468',
        title: 'Cardiac arrest during long-distance running races'
      }
,
      {
        author: 'Icaza G, Núñez L, Marrugat J, et al.',
        year: '2009',
        journal: 'Revista Médica de Chile, 137(10):1273-1282',
        title: 'Estimación de riesgo de enfermedad coronaria mediante la función de Framingham adaptada para la población chilena'
      }
    ]
  },
  {
    id: '92',
    slug: 'evaluacion-preparticipativa-ecg-deportista',
    title: 'Evaluación preparticipativa y ECG del deportista: qué es normal y cuándo derivar',
    subtitle: 'Qué incluye una evaluación antes de entrenar o competir, por qué el corazón del deportista se ve distinto en el electrocardiograma y qué señales obligan a derivar.',
    categoryType: 'tematica',
    categoryValue: 'fisiologia-clinica',
    categoryLabel: 'Fisiología clínica del ejercicio',
    audience: 'clinico',
    date: '27 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 9,
    summary: 'La evaluación preparticipativa combina historia, examen físico y exámenes según lo que aparezca. El ECG del deportista tiene cambios normales por el entrenamiento, y los criterios internacionales ayudan a separarlos de los que sí necesitan estudio.',
    pullQuote: 'Un corazón entrenado se ve distinto en el ECG. El desafío es no confundir adaptación con enfermedad, ni enfermedad con adaptación.',
    paraHoy: {
      decir: 'Antes de subir la carga, revisemos cómo has estado, si alguien en tu familia tuvo problemas del corazón joven y si has sentido algo raro al entrenar.',
      hacer: 'Preguntar en cada control por desmayo, dolor en el pecho, palpitaciones o falta de aire al esfuerzo, y por muerte súbita o enfermedad cardíaca hereditaria en la familia.',
      evitar: 'Interpretar un ECG fuera de tu competencia, o tranquilizar a alguien con síntomas porque "es joven y está entrenado".',
    },
    content: `Cuando un deportista se desmaya en una cancha, la pregunta que todos se hacen es si se pudo prever. A veces sí. Para eso existe la **evaluación preparticipativa**: una revisión antes de empezar a entrenar, de subir la intensidad o de competir, que busca a las pocas personas con riesgo de un evento grave sin frenar a todas las demás.

Este artículo es para clínicos. Si quieres la versión para pacientes, está en [Ejercicio y corazón: cuándo hacerte un chequeo antes de entrenar](#/articulo/chequeo-cardiovascular-antes-de-entrenar).

### Por qué evaluar, y por qué no a todos igual

El ejercicio protege la salud a largo plazo, pero el mismo esfuerzo puede gatillar un evento cardíaco en una persona vulnerable. Y hay un tercer riesgo que a veces se olvida: **las lesiones**, mucho más frecuentes y menos graves.

Una guía alemana de 2025, hecha por consenso de 16 sociedades médicas y deportivas, propone ofrecer esta evaluación a adultos que hacen deporte o quieren empezar, y hacerla al iniciar un programa intenso. Reconoce que **no hay datos suficientes para ofrecerla a todos los adultos**, sobre todo en actividad leve a moderada, y que la mayoría de las recomendaciones existentes se basan en consenso de expertos y en deportistas de competencia (Joisten y colaboradores, 2025).

Sugiere repetirla **cada 1 a 5 años según el perfil de riesgo**, el nivel, el tipo de deporte y la intensidad. Hacerla todos los años no le pareció sensato ni prioritario.

### Qué incluye

**1. Historia médica, familiar y deportiva.** Enfermedades, medicamentos, lesiones previas y, en lo deportivo, frecuencia, intensidad, tiempo y tipo de ejercicio, metas, condiciones del entorno (calor, frío, altura) y síntomas en reposo y al esfuerzo. La lesión previa es uno de los principales factores de riesgo de una nueva lesión (Joisten y colaboradores, 2025).

**2. Examen físico.** Medidas corporales, frecuencia cardíaca y presión en ambos brazos, corazón y pulmones, pulsos, abdomen, sistema musculoesquelético (rango, estabilidad, columna, fuerza), sistema nervioso, visión, piel y boca.

**3. Riesgo cardiovascular.** Desde los 35 años, la guía recomienda usar una escala validada para estimar el riesgo. Ojo: ese número ayuda a decidir si pedir más estudios, pero por sí solo no decide si la persona puede entrenar.

**4. Exámenes complementarios, según lo que aparezca.** Laboratorio, ecocardiograma o prueba de esfuerzo no van para todos: se piden cuando la historia o el examen lo justifican. La guía alemana sugiere un **electrocardiograma (ECG) de reposo de 12 derivaciones** si no hay uno reciente o si la historia o el examen lo indican (Joisten y colaboradores, 2025).

### El ECG: útil, pero con letra chica

El ECG detecta mejor que la historia o el examen muchas de las causas de muerte súbita en deportistas jóvenes, sobre todo las del músculo cardíaco y las de la "electricidad" del corazón. Pero como esas enfermedades son raras, **por cada caso real aparecen varios cientos de hallazgos que terminan siendo inofensivos** (Joisten y colaboradores, 2025). Por eso importa tanto saber leerlo en deportistas: un falso positivo significa exámenes, ansiedad y, a veces, dejar el deporte sin razón.

### El corazón del deportista se ve distinto

Quien entrena de forma intensa, en general desde unas 4 horas por semana, tiene un corazón más grande y con más "freno" del sistema nervioso en reposo. Eso deja huellas normales en el ECG. Los criterios internacionales de 2017 ordenan los hallazgos en tres grupos (Drezner y colaboradores, 2017):

[[figura:ecg-deportista]]

| Grupo | Ejemplos | Qué hacer |
|---|---|---|
| **Normales por el entrenamiento** | Voltaje alto aislado, bloqueo incompleto de rama derecha, repolarización precoz, frecuencia cardíaca baja, arritmia sinusal, bloqueo AV de primer grado | Nada más, si no hay síntomas ni antecedentes familiares |
| **Limítrofes** | Desviación del eje, crecimiento auricular, bloqueo completo de rama derecha | Uno aislado: nada más. Dos o más: estudiar |
| **Anormales** | Onda T invertida, depresión del ST, ondas Q patológicas, preexcitación, QT prolongado, dos o más extrasístoles ventriculares, entre otros | Siempre requieren evaluación |

La **onda T invertida** es la alteración que más se asocia a enfermedades del músculo cardíaco. Se considera anormal cuando mide 1 mm o más en dos o más derivaciones vecinas (sin contar aVR, III y V1). Hay dos excepciones: en menores de 16 años es normal en V1 a V3, y en deportistas de raza negra puede ser normal en V1 a V4 cuando va precedida de una elevación del ST con forma característica (Drezner y colaboradores, 2017).

### Señales que obligan a derivar

Cualquier profesional del equipo puede detectarlas, y deben llevar a una evaluación médica antes de seguir entrenando fuerte:

- Desmayo o casi desmayo durante o justo después del ejercicio.
- Dolor o presión en el pecho con el esfuerzo.
- Palpitaciones durante el ejercicio.
- Falta de aire o cansancio que no calzan con el esfuerzo.
- Un familiar cercano con muerte súbita joven o con una enfermedad cardíaca hereditaria.

### Qué le toca al kinesiólogo

No nos toca interpretar el ECG ni pedir estudios cardiológicos. Sí nos toca **preguntar por síntomas en cada control**, observar cómo responde la persona al esfuerzo, registrar antecedentes familiares y derivar cuando aparece una señal. Somos, muchas veces, quienes más ven a la persona entrenar.

Y la evaluación no es solo el corazón: la historia de lesiones, el examen musculoesquelético y la conversación sobre metas también son parte de ella, y ahí tenemos mucho que aportar.

### Lo que me llevo

Me quedo con que la evaluación preparticipativa no es un trámite para firmar un "apto", sino una conversación que termina en una conducta: puede entrenar, necesita estudio o hay algo que vigilar. Y con que la pregunta más simple, "¿has sentido algo raro al entrenar?", sigue siendo una de las más valiosas.

### Límites

- La guía alemana es para adultos aparentemente sanos y se basa sobre todo en consenso; sus autores piden estudiar si realmente previene eventos graves.
- Si se debe hacer un ECG a todos los deportistas sigue en discusión, y las sociedades de distintos países no recomiendan lo mismo.
- Los criterios de ECG de 2017 se pensaron para deportistas de 12 a 35 años; en niños y en mayores de 35 hay que interpretarlos con más cuidado.
- Esto no reemplaza la evaluación médica. **Si alguien se desmaya o tiene dolor en el pecho que no pasa, hay que ir a urgencias de inmediato.**`,
    references: [
      {
        author: 'Joisten C, Hirschmüller A, Bauer P, et al.',
        year: '2025',
        journal: 'Sports Medicine, 55(8):1827-1851',
        doi: '10.1007/s40279-025-02230-5',
        title: 'Sports preparticipation evaluation for healthy adults: a consensus-based German guideline'
      },
      {
        author: 'Drezner JA, Sharma S, Baggish A, et al.',
        year: '2017',
        journal: 'British Journal of Sports Medicine, 51(9):704-731',
        doi: '10.1136/bjsports-2016-097331',
        title: 'International criteria for electrocardiographic interpretation in athletes: consensus statement'
      },
      {
        author: 'Riebe D, Franklin BA, Thompson PD, et al.',
        year: '2015',
        journal: 'Medicine & Science in Sports & Exercise, 47(11):2473-2479',
        doi: '10.1249/MSS.0000000000000664',
        title: "Updating ACSM's recommendations for exercise preparticipation health screening"
      }
    ]
  },
  {
    id: '93',
    slug: 'nutricion-ejercicio-ninos-adolescentes',
    title: 'Nutrición y ejercicio en niños y adolescentes: comer bien antes de comer "de deportista"',
    subtitle: 'Cómo planificar la alimentación de un niño o adolescente que hace deporte, y qué hacer antes, durante y después de una competencia.',
    categoryType: 'tematica',
    categoryValue: 'fisiologia-clinica',
    categoryLabel: 'Fisiología clínica del ejercicio',
    audience: 'ambos',
    date: '27 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 6,
    summary: 'En niños, la alimentación deportiva se construye sobre la alimentación normal para la edad y el sexo. Proporciones de macronutrientes, rutina de competencia y por qué no se recomiendan suplementos bajo los 18 años.',
    pullQuote: 'Un niño que entrena no necesita la dieta de un deportista. Necesita, primero, comer bien para su edad.',
    paraHoy: {
      decir: 'Antes de pensar en suplementos, revisemos cómo come en un día normal: desayuno, colaciones y agua.',
      hacer: 'Preguntar por el desayuno, la hidratación y la comida previa a entrenar o competir, y derivar a nutricionista si la base es pobre.',
      evitar: 'Recomendar suplementos o ayudas ergogénicas a menores de 18 años.',
    },
    content: `Un niño que entrena fútbol tres veces por semana no necesita "la dieta de un deportista". Necesita, primero, comer bien para su edad. Sobre esa base se suma lo que pide el ejercicio.

### El contexto en Chile

En un estudio con **1.235 niños de 4 a 14 años** de Santiago, Antofagasta y Concepción, la proporción de sobrepeso y obesidad fue alta y **más de 78 % tenía déficit de vitamina D** en las tres ciudades. El sobrepeso y la obesidad fueron más frecuentes en quienes no tomaban desayuno y en los niveles socioeconómicos más bajos (Castillo-Valenzuela y colaboradores, 2023).

La Organización Mundial de la Salud define la obesidad como una acumulación anormal o excesiva de grasa que puede ser perjudicial para la salud. En niños, la prevención y el tratamiento se apoyan en lo mismo: alimentación sana, actividad física, vida en familia y al aire libre.

### Cómo alimentar al niño que hace ejercicio

La regla práctica: **partir de la alimentación normal según edad y sexo, y sumar lo que exige el ejercicio.**

| Nutriente | Proporción | Lo importante |
|---|---|---|
| **Carbohidratos** | 55–60 % | Preferir complejos; si son simples, que vengan de frutas, verduras o leche |
| **Grasas** | 25–30 % | Preferir insaturadas; saturadas bajo 10 % |
| **Proteínas** | 12–15 % | Repartidas en el día |
| **Micronutrientes y agua** | — | Cubrir con alimentación variada y buena hidratación |

Las **ayudas ergogénicas** no se recomiendan bajo los 18 años (Academia Americana de Pediatría). Los suplementos tienen pocos datos en esta edad y pueden venir contaminados con sustancias prohibidas.

### Competencia: antes, durante y después

| Momento | Qué hacer |
|---|---|
| **Semana previa** | Menos tiempo de entrenamiento y más proporción de carbohidratos |
| **Cena previa** | Rica en carbohidratos |
| **Día de la competencia** | Comida importante 3 horas antes y líquidos 2–3 horas antes, bajas en grasa y proteína. En la última hora, no dar carbohidratos |
| **Durante, menos de 60 min** | Agua. Una bebida con 6–10 % de carbohidratos podría ayudar a cuidar el glucógeno |
| **Durante, más de 60 min** | Carbohidratos (polímeros de glucosa y fructosa); en maratón o ciclismo, incluso sólidos |
| **Después** | Rehidratar y reponer glucógeno: los depósitos se recuperan en 24–48 horas, a un ritmo proporcional al aporte |

### Lo que me llevo

Me quedo con que en niños lo deportivo se construye sobre lo cotidiano. Si el desayuno no existe o la alimentación base es pobre, ningún ajuste para la competencia va a compensarlo.

### Límites

- Las proporciones y la rutina de competencia vienen del capítulo de Bueno (*Nutrición en Pediatría*, 2012) y de la posición de la ADA, Dietitians of Canada y el ACSM de 2009. No las pude revisar en el original.
- Son orientaciones generales: un niño con una enfermedad, un trastorno de la conducta alimentaria o un deporte de muy alto volumen necesita un plan individual con nutricionista.`,
    references: [
      {
        author: 'Castillo-Valenzuela O, Duarte L, Arredondo M, et al.',
        year: '2023',
        journal: 'Nutrients, 15(7):1707',
        doi: '10.3390/nu15071707',
        title: 'Childhood obesity and plasma micronutrient deficit of Chilean children between 4 and 14 years old'
      }
    ]
  },
  {
    id: '94',
    slug: 'ejercicio-ninos-adolescentes-diabetes',
    title: 'Ejercicio en niños y adolescentes con diabetes: anticipar la hipoglicemia',
    subtitle: 'Qué dice la guía ISPAD 2022 sobre el ejercicio en niños con diabetes: los cinco pasos de la consulta, la glicemia antes y durante, los ajustes de insulina y cuándo no entrenar.',
    categoryType: 'tematica',
    categoryValue: 'fisiologia-clinica',
    categoryLabel: 'Fisiología clínica del ejercicio',
    audience: 'clinico',
    date: '27 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 9,
    summary: 'El ejercicio baja la HbA1c y mejora la salud de niños con diabetes, pero aumenta el riesgo de hipoglicemia hasta 24 horas después. ISPAD 2022 propone una consulta en cinco pasos y tablas de glicemia y carbohidratos para hacerlo con seguridad.',
    pullQuote: 'El objetivo no es evitar el ejercicio para evitar la hipoglicemia, sino anticiparla.',
    paraHoy: {
      decir: 'Antes de empezar, cuéntame tu última glicemia, cuándo pusiste insulina y si tuviste alguna hipoglicemia ayer.',
      hacer: 'Preguntar por glicemia, insulina activa e hipoglicemias en las últimas 24 horas antes de cada sesión, y tener carbohidratos de rescate a mano.',
      evitar: 'Hacer la sesión con cetonas de 1,5 mmol/L o más, o después de una hipoglicemia severa en las 24 horas previas.',
    },
    content: `El miedo a la hipoglicemia es una de las razones más comunes por las que un niño con diabetes deja el deporte. Y es comprensible: el riesgo de hipoglicemia sigue alto durante el ejercicio y hasta 24 horas después. Pero el ejercicio le da mucho a ese niño, y la guía de la Sociedad Internacional de Diabetes Pediátrica y Adolescente (ISPAD) de 2022 entrega un camino para hacerlo con seguridad.

**Importante:** esto es para profesionales que trabajan junto al equipo de diabetes. Los ajustes de insulina los define el equipo tratante con cada familia.

### Lo que gana un niño con diabetes al moverse

Según ISPAD, el ejercicio regular **baja la HbA1c alrededor de 0,3–0,5 %** (según la HbA1c inicial y cuánta actividad se haga), mejora la condición cardiorrespiratoria, la masa y la fuerza muscular, la densidad ósea, la sensibilidad a la insulina y el perfil cardiovascular (Adolfsson y colaboradores, 2022).

Aun así, **menos del 10 %** de los jóvenes del mundo cumple las pautas de movimiento de 24 horas. A las barreras de cualquier niño se suman las propias de la diabetes: hipoglicemias repetidas y miedo a ellas, hiperglicemia, imagen corporal, la planificación que exige y las dudas de los padres.

### Una consulta en cinco pasos

1. **Metas:** qué quiere la persona (estar en forma, jugar con amigos, competir, disfrutar).
2. **Tipo de ejercicio:** el aeróbico baja la glicemia de forma predecible; el de muy alta intensidad puede subirla; el prolongado pide ajustes progresivos.
3. **Horario e insulina activa:** la insulina rápida alcanza su máximo a los 60–100 minutos y dura hasta unas 5 horas. Lo ideal es moverse con poca insulina rápida circulando.
4. **Contexto de riesgo:** una hipoglicemia en las 24 horas previas aumenta el riesgo; una **hipoglicemia severa en las 24 horas previas contraindica el ejercicio**.
5. **Revisión y ajuste:** mirar los datos del sensor o la bomba y adaptar el plan a lo que va pasando.

### Por qué cada tipo de ejercicio se comporta distinto

En el ejercicio **aeróbico**, el músculo capta glucosa incluso con muy poca insulina, porque la contracción mueve los transportadores GLUT4 a la membrana. La glicemia cae.

En el **anaeróbico** (sprints, pesas), la energía viene de la fosfocreatina y la glucólisis, y las hormonas de estrés pueden **atenuar la caída o subir la glicemia**. El **mixto** (deportes de equipo, intervalos) queda entre ambos: cae menos que en el aeróbico continuo y puede no requerir ajustes de insulina.

### Glicemia antes y durante el ejercicio

El rango objetivo durante el ejercicio es **126–180 mg/dL**. Con glucómetro se controla cada 30 minutos (ISPAD, tabla 4):

| Glicemia (mg/dL) | Qué hacer |
|---|---|
| **Más de 270, con cetonas** | Cetonas de 1,5 o más: no hacer ejercicio. 1,1–1,4: medio bolo de corrección y esperar 60 min. 0,6–1,0: medio bolo y esperar 15 min |
| **181–270** | Sin carbohidratos |
| **126–180** | 0,2–0,5 g/kg cada 30 min si se espera que baje; nada si se mantiene o sube |
| **90–125** | 0,5 g/kg si se espera que baje; 0,2 si se mantiene |
| **70–89** | Pausar 20 min y dar 0,3 g/kg |
| **54–70** | Tratar la hipoglicemia y esperar hasta que supere 89 |
| **Menos de 54** | Tratar y no volver al ejercicio ese día |

Si el riesgo de hipoglicemia es medio o alto, el objetivo sube a 145–198 o 162–216 mg/dL. Para calcular los gramos no se usan más de 60 kg, porque el músculo no aprovecha más de 1,0–1,2 g de carbohidrato por minuto.

### Ajustes de insulina con bomba (ejercicio aeróbico)

Son **planes de inicio** con evidencia de nivel D, para ajustar después según la experiencia de cada niño (ISPAD, tabla 2):

| Glicemia antes | Bolo de la comida previa | Basal 90 min antes | Noche (ejercicio después de las 16:00 y más de 30 min) |
|---|---|---|---|
| **Más de 270** | −25 % | −25 % | Dosis habitual |
| **Plan de inicio** | −50 % | −50 % | −20 % por 6 horas |
| **Menos de 90** | −75 % | −80 % | −40 % por 6 horas |

En el ejercicio mixto y el anaeróbico las reducciones son menores, y en el anaeróbico con glicemia alta puede usarse un pequeño bolo 15 minutos antes.

### Riesgos que hay que conversar

- **Hipoglicemia previa:** una hipoglicemia en las 24–48 horas previas atenúa la respuesta contrarreguladora, sobre todo de noche. El frío y la obesidad también la atenúan.
- **Glicemia y rendimiento:** una hiperglicemia leve a moderada no afecta mucho el rendimiento; una hipoglicemia, aunque sea leve, sí.
- **Alcohol:** inhibe la gluconeogénesis del hígado (no la glucogenólisis) y aumenta el riesgo de hipoglicemia durante y después. Evitarlo antes y durante el ejercicio.
- **Dietas bajas en carbohidratos:** ISPAD aconseja en contra. En DM1 la insulina periférica es unas 2,5 veces mayor que en personas sin diabetes y no hay ensayos en esta población.
- **Suplementos y proteína extra:** sin beneficio claro bajo los 18 años y con riesgo de contaminación.

### Cuándo no hacer ejercicio

- Hipoglicemia severa en las 24 horas previas.
- Cetonas en sangre de 1,5 mmol/L o más, o cetonas en orina 2+ (4,0 mmol/L), infección o lesión aguda.
- El ejercicio vigoroso está contraindicado con diabetes inestable, complicaciones crónicas avanzadas o retinopatía proliferativa avanzada.

### Lo que me llevo

Me quedo con que el objetivo no es evitar el ejercicio para evitar la hipoglicemia, sino anticiparla: saber qué tipo de ejercicio viene, cuánta insulina hay circulando y qué hacer con cada número. Como kinesiólogos, preguntar por la última glicemia y por hipoglicemias recientes antes de la sesión ya cambia mucho.

### Límites

- Muchas recomendaciones vienen de adultos con DM1 y de estudios hechos sobre todo en hombres. La variabilidad entre personas es grande.
- Las tablas son planes de inicio con evidencia de nivel D, no reglas fijas.`,
    references: [
      {
        author: 'Adolfsson P, Taplin CE, Zaharieva DP, et al.',
        year: '2022',
        journal: 'Pediatric Diabetes, 23(8):1341-1372',
        doi: '10.1111/pedi.13452',
        title: 'ISPAD Clinical Practice Consensus Guidelines 2022: Exercise in children and adolescents with diabetes'
      }
    ]
  },
  {
    id: '95',
    slug: 'obesidad-cirugia-bariatrica-ejercicio',
    title: 'Obesidad y cirugía bariátrica: nutrición y ejercicio más allá de la balanza',
    subtitle: 'Cómo se diagnostica y estadifica la obesidad, cómo estimar energía y proteína, cuándo se indica la cirugía bariátrica y cómo progresar el ejercicio después.',
    categoryType: 'tematica',
    categoryValue: 'fisiologia-clinica',
    categoryLabel: 'Fisiología clínica del ejercicio',
    audience: 'ambos',
    date: '27 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 11,
    summary: 'La obesidad se diagnostica con adiposidad y evaluación clínica, no solo con el IMC. Energía y proteína con un peso explícito, ejercicio progresivo, indicaciones de cirugía bariátrica en Chile y señales de alerta después de operarse.',
    pullQuote: 'Bajar de peso y perder fuerza no es una mejoría completa. El kinesiólogo mide lo que la balanza no ve.',
    paraHoy: {
      decir: '¿Te parece si hablamos de tu peso? Más que el número, me interesa cómo te sientes y qué puedes hacer en el día.',
      hacer: 'Medir fuerza y función (dinamometría, levantarse de la silla) además del peso, y preguntar por vómitos, líquidos y síntomas en personas operadas.',
      evitar: 'Atribuir la fatiga de alguien recién operado a "falta de entrenamiento" sin evaluar ingesta, vómitos y posibles déficits.',
    },
    content: `Una persona baja 8 kilos en tres meses, pero ahora se cansa al subir una escalera. ¿Mejoró? La respuesta corta es: depende de qué mires.

### Diagnosticar no es solo pesar

El IMC sirve para pesquisar, pero puede subestimar o sobrestimar la grasa corporal y dice poco de la salud de cada persona. La Comisión de *The Lancet Diabetes & Endocrinology* de 2025 define la **obesidad clínica** como una enfermedad crónica en que el exceso de grasa altera la función de órganos, tejidos o de la persona completa, y la distingue de la **obesidad preclínica**, en que hay exceso de grasa sin esa alteración (Rubino y colaboradores, 2025).

En la práctica se ordena en cuatro pasos: pesquisa con el IMC y la trayectoria de peso, confirmación con una medida de grasa, evaluación de la función de los órganos y de las actividades diarias, y decisión del tratamiento.

El **Sistema de Estadificación de la Obesidad de Edmonton (EOSS)** responde otra pregunta: qué tan grave es el impacto clínico (Sharma y Kushner, 2009).

| Etapa EOSS | En simple |
|---|---|
| **0** | Sin problemas de salud aparentes por la obesidad |
| **1** | Factores de riesgo o molestias leves |
| **2** | Enfermedad establecida (por ejemplo diabetes o hipertensión) o limitación moderada |
| **3** | Daño de órganos o limitaciones importantes |
| **4** | Enfermedad o discapacidad muy grave |

### Evaluar sin juicio y en más de una dimensión

- **Sin estigma:** pedir permiso antes de hablar del peso o medir, y centrar las metas en salud y función.
- **Masa libre de grasa no es músculo:** la DXA y la bioimpedancia estiman compartimentos; la función se mide con dinamometría o la prueba de levantarse de la silla.
- **Varias dimensiones:** adiposidad (peso, cintura), metabolismo, función y vida cotidiana, siempre con el mismo protocolo.
- **Encuesta alimentaria:** el recordatorio de 24 horas da detalle de un día; la frecuencia de consumo muestra patrones. Preguntar también por el horario de entrenamiento y quién compra y cocina.

### Energía: una estimación que se pone a prueba

La ecuación de **Mifflin-St Jeor** estima el gasto en reposo (Mifflin y colaboradores, 1990):

- Mujer: 10 × peso (kg) + 6,25 × talla (cm) − 5 × edad − 161
- Hombre: 10 × peso (kg) + 6,25 × talla (cm) − 5 × edad + 5

**Ejemplo:** mujer de 99 kg, 165 cm y 45 años → 10 × 99 + 6,25 × 165 − 5 × 45 − 161 = **1.635 kcal/día** en reposo. Con un factor de actividad de 1,3, el gasto total estimado es **≈2.126 kcal/día**.

Ese número inicia una prueba clínica, no una sentencia: se acuerda una ingesta (por ejemplo, con un déficit de 400–425 kcal) y se revisan hambre, síntomas, rendimiento e ingesta en 2–4 semanas antes de reducir más. El déficit cambia con el tiempo, porque baja el gasto junto con la masa corporal y aparecen adaptaciones.

Las dietas de **baja energía** (800–1.200 kcal/día) y **muy baja energía** (menos de 800) deben ser completas, supervisadas y por un máximo de 12 semanas, según NICE.

Cuando hay que usar un peso de referencia, el **peso ajustado** es (peso real − peso ideal) × 0,25 + peso ideal. Lo importante es dejar escrito qué peso se usó.

### Proteína y patrón alimentario

Durante la pérdida de peso se ha propuesto un rango de **1,2–1,6 g/kg/día** de proteína (Mozaffarian y colaboradores, 2025). No se aplica de forma automática en enfermedad renal, y en obesidad de mayor grado hay que decidir el peso de referencia.

El patrón (mediterráneo, basado en plantas, con menos grasa o menos carbohidratos) se elige con la persona. Y el volumen importa: mucha ensalada puede ayudar a una persona con obesidad sin cirugía, pero desplazar la proteína en alguien que come poco o está recién operado.

### Ejercicio

| Componente | Orientación | Adaptación |
|---|---|---|
| **Aeróbico** | Progresar hacia 150 min/semana o más, moderado | Partir de la capacidad y los síntomas |
| **Fuerza** | Al menos 2 días/semana, grandes grupos | Técnica y progresión |
| **Movimiento diario** | Reducir el sedentarismo | Pausas y tareas posibles |

El consenso del ACSM de 2024 agrega que los beneficios siguen una relación dosis-respuesta, que el HIIT no parece superior a la actividad moderada a vigorosa para regular el peso, y apoya incluir actividad física junto a los fármacos y la cirugía (Jakicic y colaboradores, 2024).

Con los fármacos incretínicos (los "GLP-1"), el apetito baja y el peso cambia rápido. Por eso hay que revisar que la alimentación alcance y vigilar la fuerza y la función, no solo la balanza (Mozaffarian y colaboradores, 2025).

### Cirugía bariátrica: cuándo

| IMC | Guía chilena 2022 | ASMBS/IFSO 2022 |
|---|---|---|
| **40 o más** | Con o sin enfermedades asociadas | Recomienda cirugía |
| **35 o más** | Con al menos una enfermedad relacionada | Recomienda cirugía, con o sin enfermedades |
| **30–34,9** | DM2 mal controlada pese a tratamiento óptimo, u otros casos | Con enfermedad metabólica o respuesta insuficiente al tratamiento no quirúrgico |

En Fonasa, el bono PAD tiene sus propios criterios para personas de los tramos B, C y D, de 18 a 65 años.

### La técnica cambia el riesgo

- **Manga gástrica:** menos reservorio y cambios hormonales; afecta la ingesta, la tolerancia y los micronutrientes.
- **Bypass en Y de Roux:** cambia el tránsito y la absorción; más riesgo de déficits e hipoglicemia.
- **Técnicas hipoabsortivas:** mayor exigencia de proteína y de control.

La alimentación avanza de líquida a papilla, blanda y sólida, según tolerancia.

### Después de la cirugía

- **Proteína:** mínimo 60 g/día y hasta 1,5 g/kg de peso ideal, verificando el consumo real.
- **Líquidos:** en tomas pequeñas y frecuentes, 1,5–2 L/día, separados de las comidas según los síntomas.
- **Suplementos:** hierro, calcio, vitamina D, B12 y un multivitamínico bariátrico que incluya tiamina, según las guías de micronutrientes de la ASMBS (Parrott y colaboradores, 2017).
- **Seguimiento de por vida.**

**Ejemplo:** mujer de 38 años con bypass hace 6 semanas, 40 g de proteína al día, vómitos hace 4 días y debilidad. **Primero seguridad**: evaluar vómitos, hidratación y la causa de la baja ingesta, y sospechar un **déficit de tiamina**, que se deriva y trata sin esperar el laboratorio. Después, ajustar textura, proteína y suplementos.

### Ejercicio después de la cirugía, por etapas

| Etapa | Actividad | Para avanzar |
|---|---|---|
| **Inmediata** | Caminatas breves si procede | Estabilidad clínica |
| **Primer mes** | Más movimiento cotidiano | Tolerancia, líquidos y recuperación |
| **4–6 semanas** | Fuerza progresiva | Autorización y cicatrización |
| **8–12 semanas o más** | Valorar alta intensidad y abdomen | Evaluación del equipo |

No son fechas de alta automática. En cada sesión conviene revisar ingesta y líquidos, síntomas y carga reciente, y **detenerse y evaluar** ante síncope, dolor torácico, falta de aire desproporcionada, sangrado o dolor abdominal intenso, vómitos repetidos, confusión o alteraciones de la marcha o de la vista.

**Dumping o hipoglicemia:** el dumping precoz aparece a los minutos de comer (menos de una hora), con síntomas digestivos y vasomotores. La hipoglicemia posbariátrica suele aparecer **2–4 horas después de comer**, con glucosa bajo 54 mg/dL.

### Lo que me llevo

Me quedo con la pregunta del inicio. Bajar de peso y perder fuerza no es una mejoría completa, y caminar mejor sin bajar mucho de peso sí puede serlo. En obesidad, el kinesiólogo mide lo que la balanza no ve.

### Límites

- Los criterios chilenos (guía 2022 y bono PAD), las cifras de NICE y las etapas del ejercicio posbariátrico no los revisé en el documento original.
- Las dosis de suplementos y los tiempos posoperatorios se definen con el equipo tratante para cada persona.`,
    references: [
      {
        author: 'Rubino F, Cummings DE, Eckel RH, et al.',
        year: '2025',
        journal: 'Lancet Diabetes & Endocrinology, 13(3):221-262',
        doi: '10.1016/S2213-8587(24)00316-4',
        title: 'Definition and diagnostic criteria of clinical obesity'
      },
      {
        author: 'Sharma AM, Kushner RF',
        year: '2009',
        journal: 'International Journal of Obesity, 33(3):289-295',
        doi: '10.1038/ijo.2009.2',
        title: 'A proposed clinical staging system for obesity'
      },
      {
        author: 'Mifflin MD, St Jeor ST, Hill LA, et al.',
        year: '1990',
        journal: 'American Journal of Clinical Nutrition, 51(2):241-247',
        doi: '10.1093/ajcn/51.2.241',
        title: 'A new predictive equation for resting energy expenditure in healthy individuals'
      },
      {
        author: 'Mozaffarian D, Agarwal M, Aggarwal M, et al.',
        year: '2025',
        journal: 'American Journal of Clinical Nutrition, 122(1):344-367',
        doi: '10.1016/j.ajcnut.2025.04.023',
        title: 'Nutritional priorities to support GLP-1 therapy for obesity: a joint Advisory'
      },
      {
        author: 'Jakicic JM, Apovian CM, Barr-Anderson DJ, et al.',
        year: '2024',
        journal: 'Medicine & Science in Sports & Exercise, 56(10):2076-2091',
        doi: '10.1249/MSS.0000000000003520',
        title: 'Physical activity and excess body weight and adiposity for adults. ACSM consensus statement'
      },
      {
        author: 'Eisenberg D, Shikora SA, Aarts E, et al.',
        year: '2022',
        journal: 'Surgery for Obesity and Related Diseases, 18(12):1345-1356',
        doi: '10.1016/j.soard.2022.08.013',
        title: '2022 ASMBS and IFSO: Indications for metabolic and bariatric surgery'
      },
      {
        author: 'Parrott J, Frank L, Rabena R, et al.',
        year: '2017',
        journal: 'Surgery for Obesity and Related Diseases, 13(5):727-741',
        doi: '10.1016/j.soard.2016.12.018',
        title: 'ASMBS Integrated Health Nutritional Guidelines for the Surgical Weight Loss Patient 2016 Update: Micronutrients'
      }
    ]
  },
  {
    id: '96',
    slug: 'nutricion-persona-mayor',
    title: 'Nutrición en la persona mayor: comer para mantener la función',
    subtitle: 'Cómo pesquisar la desnutrición, medir el cuerpo y la fuerza, diagnosticar sarcopenia y cuánta proteína, energía y líquido necesita una persona mayor.',
    categoryType: 'tematica',
    categoryValue: 'fisiologia-clinica',
    categoryLabel: 'Fisiología clínica del ejercicio',
    audience: 'ambos',
    date: '27 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 10,
    summary: 'En la persona mayor el objetivo es mantener la funcionalidad. Pesquisa con MNA, pantorrilla y fuerza de agarre, sarcopenia según EWGSOP2, disfagia, y requerimientos de proteína repartida en las comidas junto con ejercicio.',
    pullQuote: 'En la persona mayor, la nutrición y el ejercicio son la misma intervención.',
    paraHoy: {
      decir: '¿Ha bajado de peso sin querer o le cuesta más levantarse de la silla? Eso nos importa más que el número de la pesa.',
      hacer: 'Medir fuerza de agarre y circunferencia de pantorrilla, preguntar por baja de peso involuntaria, y revisar que la proteína se reparta en las tres comidas.',
      evitar: 'Fijarse solo en el IMC o indicar dietas restrictivas sin evaluar fuerza, función y riesgo de desnutrición.',
    },
    content: `En la persona mayor, el objetivo no es un número en la balanza: es **mantener la funcionalidad**. Comer bien, con suficiente proteína y moviéndose, es una de las pocas cosas que protegen a la vez el músculo, la autonomía y la independencia.

### Chile envejece

Según las proyecciones del INE con base en el Censo 2024, las personas de 60 años y más pasarían del 21 % en 2026 al 36,5 % en 2050. Y entre los años que se viven y los que se viven con salud hay una brecha de unos 11 años: ahí se concentran la dependencia, los cuidados y la desnutrición.

### Cambios del envejecimiento que afectan la nutrición

- **Sentidos:** menos gusto, olfato, vista y audición; comer se vuelve menos atractivo.
- **Digestión:** procesos más lentos, problemas dentales, y en la gastritis atrófica menor absorción de **B12**, ácido fólico, hierro, calcio y vitamina D.
- **Riñón:** menos nefronas y menor función renal.
- **Metabolismo:** más resistencia a la insulina.
- **Hueso:** menos masa ósea y menos vitamina D (menos sol, menos ingesta y peor síntesis en la piel).
- **Fármacos:** muchos alteran el apetito, el gusto o la absorción (diuréticos, antiácidos, AINE, metotrexato, fenitoína, entre otros).

### Pesquisa: buscar la desnutrición antes de que se vea

La guía ESPEN de 2022 recomienda **tamizar a todas las personas mayores de forma rutinaria** para detectar el riesgo de desnutrición a tiempo (Volkert y colaboradores, 2022).

| Herramienta | Qué es | Puntajes |
|---|---|---|
| **MNA** | 18 preguntas: antropometría, valoración global, alimentación y autopercepción | Más de 23,5: bien nutrido · 17–23,5: riesgo · menos de 17: desnutrición |
| **MNA-SF** | 6 preguntas, con IMC o con circunferencia de pantorrilla | 12 o más: bien nutrido · 8–11: riesgo · 7 o menos: desnutrición |
| **Evaluación Global Subjetiva** | Historia clínica y examen físico; considera la capacidad funcional | Detecta mejor la desnutrición ya establecida |

El MNA-SF, en sus dos versiones, se validó en **5.722 personas mayores de cinco ciudades de Latinoamérica** (incluida Santiago), con buena precisión (0,88). El corte de **31 cm de circunferencia de pantorrilla** mostró buena sensibilidad y especificidad para reemplazar al IMC (Lera y colaboradores, 2016).

Frecuencia sugerida: semanal en hospitalizados, mensual en institucionalizados y al menos anual en la comunidad.

### Medir el cuerpo cuando cambia con la edad

- **Pérdida de peso involuntaria:** importa más que el peso. Una pérdida de 5–10 % ya altera la función de muchos órganos, y sobre 10 % se considera desnutrición.
- **Talla por altura de rodilla (Chumlea):** la altura de rodilla casi no cambia con la edad, y sirve en personas postradas. Hombre: 2,02 × altura de rodilla − 0,04 × edad + 64,19. Mujer: 1,83 × altura de rodilla − 0,24 × edad + 84,88.
- **IMC:** en personas mayores se relaciona mal con la grasa y el músculo; por eso se miden compartimentos.
- **Circunferencia de pantorrilla:** refleja la reserva muscular; el corte es **31 cm**.
- **Circunferencia de brazo:** bajo 23,5 cm sugiere un IMC bajo 20.
- **Composición corporal:** la DXA es la técnica de elección para la osteoporosis y también estima compartimentos; la bioimpedancia es otra opción.

### Pruebas funcionales

- **Dinamometría:** fuerza de agarre, barata y no invasiva. El dinamómetro Jamar es el más usado. La mano dominante tiene alrededor de 10 % más de fuerza.
- **SPPB:** marcha de 3 metros, equilibrio y 5 sentadillas desde una silla; de 0 a 12 puntos. Un puntaje de 8 o menos indica bajo rendimiento físico (EWGSOP2).
- **Timed Up and Go (TUG):** levantarse, caminar 3 metros, volver y sentarse. Una clasificación usada en clínica: 10 segundos o menos es normal, 11–20 es riesgo leve de caídas y más de 20 es riesgo alto.

### Sarcopenia y fragilidad

La **fragilidad** combina pérdida de peso, cansancio, baja actividad física, lentitud y debilidad; se asocia a eventos adversos, pero se puede prevenir y tratar. Se ha descrito que la fatiga aparece primero y la baja de peso al final.

La **sarcopenia** es una enfermedad del músculo. El consenso europeo de 2019 (EWGSOP2) cambió el orden respecto de 2010: **ahora la clave es la fuerza baja** (Cruz-Jentoft y colaboradores, 2019).

| Paso | Qué se mide | Corte EWGSOP2 |
|---|---|---|
| **1. Sarcopenia probable** | Fuerza baja | Agarre menos de 27 kg (hombres) o 16 kg (mujeres), o 5 sentadillas en más de 15 s |
| **2. Confirmación** | Masa muscular baja (DXA, bioimpedancia) | Según el método |
| **3. Gravedad** | Rendimiento físico bajo | Marcha de 0,8 m/s o menos, SPPB de 8 o menos, TUG de 20 s o más |

Para buscar casos, el consenso sugiere el cuestionario **SARC-F**. En Chile se usan cortes de agarre del estudio SABE de **menos de 27 kg en hombres y 15 kg en mujeres**.

En la cohorte chilena Alexandros (2.311 personas de 60 años o más), la **sarcopenia** se encontró en el **20,2 %** y la pre-sarcopenia en el 20,4 %. Ambas se asociaron a mayor mortalidad, con una relación dosis-respuesta (Lera y colaboradores, 2021).

La **obesidad sarcopénica** junta exceso de grasa y poca masa y función muscular, y tiene más riesgo que cada condición por separado. El IMC alto la esconde. El objetivo es **perder grasa, no peso**, con pérdida gradual, controlando la fuerza, y siempre con ejercicio.

### Disfagia

Es más frecuente en personas con enfermedades neurológicas o institucionalizadas, y puede llevar a desnutrición, deshidratación y neumonía por aspiración. El cuestionario **EAT-10** se validó en personas mayores chilenas: con un **corte de 7 puntos** tuvo 75 % de sensibilidad y 86 % de especificidad (Fernández-Rosati y colaboradores, 2018). Si sale positivo, se deriva a fonoaudiología.

### Cuánto necesita comer una persona mayor

Una forma de resumirlo, a partir de la guía ESPEN 2022 (Volkert y colaboradores, 2022):

| Nutriente | Recomendación | Situación |
|---|---|---|
| **Energía** | 30 kcal/kg/día | Valor orientador; ajustar a estado nutricional, actividad y enfermedad |
| **Proteína** | 1,0–1,2 g/kg/día | Persona mayor sana |
| **Proteína** | 1,2–1,5 g/kg/día | Enfermedad aguda o crónica, desnutrición |
| **Proteína por comida** | 25–35 g (2,5–3 g de leucina) | Repartida en 3 comidas |
| **Líquidos** | 1,6 L mujeres · 2,0 L hombres | Salvo restricción por enfermedad renal o cardíaca |
| **Fibra** | 30 g/día | Tránsito intestinal |

**Resistencia anabólica:** el músculo envejecido necesita más estímulo para fabricar proteína. Un adulto joven responde con unos 20 g de proteína de buena calidad (1,5–2 g de leucina); una persona mayor necesita 25–35 g por comida (2,5–3 g de leucina). La inflamación crónica y el sedentarismo empeoran esta resistencia, y **el ejercicio la mejora**: la nutrición sola no alcanza.

Micronutrientes críticos: **vitamina D**, B12, ácido fólico, calcio, hierro y zinc. Se suele indicar calcio (1.200 mg/día) y vitamina D para reducir la pérdida ósea y las fracturas.

### Patrones alimentarios

Las dietas **mediterránea**, **DASH** y **MIND** (que combina ambas) se asocian a mejor salud cardiovascular y cognitiva. Se elige con la persona y su contexto.

### Lo que me llevo

Me quedo con que en la persona mayor la nutrición y el ejercicio son la misma intervención. Medir la fuerza de agarre y la pantorrilla toma dos minutos, y puede detectar a tiempo lo que el peso esconde.

### Límites

- Los cortes del MNA y del TUG, la tabla de requerimientos y los datos de envejecimiento en Chile no los pude revisar todos en el documento original.
- La tabla de proteína no aplica igual en enfermedad renal: se ajusta con el equipo según la etapa.`,
    references: [
      {
        author: 'Volkert D, Beck AM, Cederholm T, et al.',
        year: '2022',
        journal: 'Clinical Nutrition, 41(4):958-989',
        doi: '10.1016/j.clnu.2022.01.024',
        title: 'ESPEN practical guideline: Clinical nutrition and hydration in geriatrics'
      },
      {
        author: 'Cruz-Jentoft AJ, Bahat G, Bauer J, et al.',
        year: '2019',
        journal: 'Age and Ageing, 48(1):16-31',
        doi: '10.1093/ageing/afy169',
        title: 'Sarcopenia: revised European consensus on definition and diagnosis'
      },
      {
        author: 'Lera L, Sánchez H, Ángel B, Albala C.',
        year: '2016',
        journal: 'Journal of Nutrition, Health & Aging, 20(8):797-805',
        doi: '10.1007/s12603-016-0696-z',
        title: 'Mini Nutritional Assessment Short-Form: validation in five Latin American cities. SABE Study'
      },
      {
        author: 'Lera L, Angel B, Marquez C, et al.',
        year: '2021',
        journal: 'Clinical Interventions in Aging, 16:611-619',
        doi: '10.2147/CIA.S289769',
        title: 'Besides sarcopenia, pre-sarcopenia also predicts all-cause mortality in older Chileans'
      },
      {
        author: 'Fernández-Rosati J, Lera L, Fuentes-López E, Albala C.',
        year: '2018',
        journal: 'Revista Médica de Chile, 146(9):1008-1015',
        doi: '10.4067/s0034-98872018000901008',
        title: 'Validación del EAT-10 para detectar disfagia en adultos mayores'
      }
    ]
  },
  {
    id: '97',
    slug: 'cuando-preocuparte-senales-de-alarma',
    title: 'Cuándo preocuparte por un dolor: señales de alarma por zona',
    subtitle: 'La mayoría de los dolores no son graves. Estas son las pocas señales que indican que conviene consultar pronto o ir a urgencias, en la espalda, el cuello, la cabeza, el hombro y el tobillo.',
    categoryType: 'paciente',
    categoryValue: 'evidencia-dolor',
    categoryLabel: '¿Qué dice la evidencia sobre mi dolor?',
    audience: 'ambos',
    date: '28 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 6,
    summary: 'La mayoría de los dolores mejoran solos. Pero hay señales que indican consultar pronto o ir a urgencias: cambios al orinar, dolor de cabeza repentino, síntomas neurológicos, fiebre o baja de peso sin explicación.',
    pullQuote: 'Conocer las señales de alarma no es para asustarse, sino para quedarse tranquilo con fundamento.',
    paraHoy: {
      decir: 'La mayoría de los dolores no son graves. Te voy a preguntar por algunas señales para confirmar que el tuyo es de los que mejoran.',
      hacer: 'Preguntar en la primera consulta por cambios al orinar o en las deposiciones, fiebre, baja de peso, antecedente de cáncer, síntomas neurológicos y dolor nocturno que no cambia, y dejar registro.',
      evitar: 'Pedir una imagen a todos por miedo, o no preguntar por estas señales porque "seguro no es nada".',
    },
    content: `La mayoría de los dolores de espalda, cuello, hombro o rodilla **no son graves** y mejoran con el tiempo, información y movimiento. Pero hay pocas situaciones en que conviene consultar pronto, y algunas en que hay que ir a urgencias. Saber cuáles son tranquiliza: si no tienes ninguna de estas señales, lo más probable es que tu dolor no sea peligroso.

Una aclaración honesta: estas señales **no son un diagnóstico**. Son pistas para consultar. La evidencia sobre qué tan bien predice cada una es limitada, por eso se usan junto con la historia y el examen de un profesional (Finucane y colaboradores, 2020).

### Ve a urgencias si…

- **Te cuesta orinar, no controlas la orina o las deposiciones, o sientes adormecida la zona entre las piernas** (la que tocaría un asiento de bicicleta), sobre todo si además duele la espalda o ambas piernas. Puede ser una compresión de los nervios al final de la columna, que necesita atención el mismo día.
- **Tienes un dolor de cabeza repentino y muy intenso**, el peor de tu vida, que llega a su máximo en segundos o minutos.
- **Junto al dolor de cuello o cabeza aparece** mareo intenso, visión doble, dificultad para hablar o tragar, o adormecimiento o debilidad de un lado del cuerpo.
- **Después de un golpe fuerte o una caída** hay deformidad, no puedes mover la zona o no puedes apoyar el peso.
- **Tienes dolor en el pecho, falta de aire o te desmayas**, sobre todo durante un esfuerzo.

### Consulta pronto (en días, no semanas) si…

- **Tienes fiebre** junto al dolor, o una articulación está roja, caliente e hinchada.
- **Bajaste de peso sin querer** o tienes antecedentes de cáncer, y el dolor es nuevo.
- **El dolor no cambia con nada**: no mejora con el reposo ni con cambios de posición, y te despierta todas las noches.
- **Pierdes fuerza** en un brazo o una pierna, o el adormecimiento se extiende.
- **Usas corticoides por mucho tiempo, tienes osteoporosis** o el sistema inmune debilitado, y apareció un dolor fuerte en la espalda.

[[figura:senales-alarma]]

### Por zona

**Espalda baja.** El marco internacional de señales de alarma de la columna agrupa cuatro situaciones graves y poco frecuentes: compresión de los nervios al final de la columna (cambios al orinar o en las deposiciones, adormecimiento entre las piernas, dolor o debilidad en ambas piernas), cáncer (antecedente de cáncer, baja de peso, dolor nocturno), fractura (osteoporosis, golpe fuerte, dolor muy intenso o que empeora) e infección (fiebre, sistema inmune debilitado, uso de corticoides) (Finucane y colaboradores, 2020).

**Cuello.** Los problemas de las arterias del cuello son raros, pero pueden empezar como dolor de cuello o de cabeza. Lo que los distingue es que el dolor es distinto a lo habitual y viene con síntomas neurológicos, como mareo, visión doble o dificultad para hablar (Rushton y colaboradores, 2023).

**Cabeza.** La lista SNNOOP10 resume las señales de que un dolor de cabeza podría tener otra causa: fiebre u otros síntomas generales, antecedente de cáncer, síntomas neurológicos, inicio repentino, inicio después de los 65 años, un dolor nuevo o que cambió de patrón, que cambia con la posición o aparece al toser o hacer fuerza, que va empeorando, en el embarazo o después de un golpe (Do y colaboradores, 2019). Si tu dolor de cabeza es el de siempre, sin estas señales, lo más probable es que sea una migraña o una cefalea tensional.

**Hombro.** En la mayoría de los casos el dolor viene de los tejidos que rodean la articulación y no es grave. Conviene mirar con más cuidado si hay fiebre, baja de peso, antecedentes de cáncer, un golpe con posible fractura o luxación, pérdida importante de fuerza, o si el dolor podría venir del cuello o del corazón (Haas y colaboradores, 2026).

**Tobillo y pie, después de una torcedura.** Las reglas de Ottawa ayudan a decidir quién necesita una radiografía: si puedes apoyar el pie y dar unos pasos, y no duele al presionar ciertos puntos del hueso, una fractura es muy poco probable. Usarlas permite evitar entre 30 % y 40 % de las radiografías innecesarias (Bachmann y colaboradores, 2003).

**Corazón y ejercicio.** Si quieres saber cuándo hacerte un chequeo antes de entrenar, lo explico en [Ejercicio y corazón](#/articulo/chequeo-cardiovascular-antes-de-entrenar).

### Si no tienes ninguna de estas señales

Lo más probable es que tu dolor sea de los que mejoran. No necesitas una resonancia para empezar, y moverte dentro de lo que toleras suele ayudar más que el reposo. Si quieres entender por qué puede doler sin que haya daño, empieza por [Explicar el dolor (1)](#/articulo/explicar-el-dolor-1-el-dolor-protege).

**Si eres clínico:** pregunta por estas señales en la primera consulta y vuelve a preguntar si el cuadro cambia. Deja registro de que las preguntaste, y explícale al paciente por qué lo haces, para que no lo viva como una amenaza.

### Lo que me llevo

Me quedo con que conocer las señales de alarma no es para asustarse, sino para quedarse tranquilo con fundamento. Saber cuándo sí hay que consultar es lo que permite, el resto del tiempo, moverse con confianza.

### Límites

- La mayoría de las señales de alarma tiene poca evidencia sobre qué tan bien predice una enfermedad grave por sí sola; se interpretan en conjunto.
- Esta guía no reemplaza la evaluación de un profesional. **Ante una emergencia, ve a urgencias.**`,
    references: [
      {
        author: 'Finucane LM, Downie A, Mercer C, et al.',
        year: '2020',
        journal: 'Journal of Orthopaedic & Sports Physical Therapy, 50(7):350-372',
        doi: '10.2519/jospt.2020.9971',
        title: 'International framework for red flags for potential serious spinal pathologies'
      },
      {
        author: 'Rushton A, Carlesso LC, Flynn T, et al.',
        year: '2023',
        journal: 'Journal of Orthopaedic & Sports Physical Therapy, 53(1):7-22',
        doi: '10.2519/jospt.2022.11147',
        title: 'International framework for examination of the cervical region for potential of vascular pathologies of the neck prior to musculoskeletal intervention'
      },
      {
        author: 'Do TP, Remmers A, Schytz HW, et al.',
        year: '2019',
        journal: 'Neurology, 92(3):134-144',
        doi: '10.1212/WNL.0000000000006697',
        title: 'Red and orange flags for secondary headaches in clinical practice: SNNOOP10 list'
      },
      {
        author: 'Bachmann LM, Kolb E, Koller MT, et al.',
        year: '2003',
        journal: 'BMJ, 326(7386):417',
        doi: '10.1136/bmj.326.7386.417',
        title: 'Accuracy of Ottawa ankle rules to exclude fractures of the ankle and mid-foot: systematic review'
      },
      {
        author: 'Haas R, Ibounig T, Buchbinder R.',
        year: '2026',
        journal: 'JAMA Internal Medicine, 186(10):1256-1268',
        doi: '10.1001/jamainternmed.2026.3135',
        title: 'Management of shoulder pain in primary care: a review'
      }
    ]
  },
  {
    id: '98',
    slug: 'nocicepcion-necesaria-para-el-dolor-weisman-2026',
    title: '¿Puede haber dolor sin nocicepción? La propuesta de cambiar un aforismo clásico',
    subtitle: 'Tres autores revisaron de dónde viene la frase "la nocicepción no es necesaria ni suficiente para el dolor" y proponen reemplazarla por "es necesaria, pero no suficiente". Qué argumentan, qué cambia en la consulta y qué queda en discusión.',
    categoryType: 'tematica',
    categoryValue: 'dolor-persistente',
    categoryLabel: 'Dolor persistente y neurociencia',
    audience: 'clinico',
    date: '30 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 8,
    summary: 'Weisman, Quintner y Cohen (Brain, 2026) revisan la evidencia citada para decir que puede haber dolor sin nocicepción (dolor fantasma, ilusiones, nocebo, estimulación cerebral) y concluyen que no se sostiene. Proponen que la nocicepción es necesaria pero no suficiente, sin restarle peso a lo psicológico y lo social.',
    pullQuote: 'Que la nocicepción sea necesaria no significa que el dolor mida el daño. Significa que el dolor de tu paciente tiene una base biológica, aunque la imagen salga normal.',
    paraHoy: {
      decir: 'Tu dolor es real y tiene una explicación en cómo está funcionando tu sistema nervioso, aunque la resonancia no muestre una lesión.',
      hacer: 'Evaluar la parte somática del dolor (qué lo provoca, qué lo alivia, signos de sensibilización) con el mismo cuidado que el sueño, el estrés y el contexto.',
      evitar: 'Decirle a un paciente que su dolor "está en la cabeza" o que "no hay nada", y usar el aforismo antiguo como si fuera un hecho demostrado.',
    },
    content: `En cursos y libros de dolor se repite mucho una frase: **"la nocicepción no es necesaria ni suficiente para el dolor"**. Asaf Weisman, John Quintner y Milton Cohen publicaron en *Brain* (2026) una revisión crítica que cuestiona la primera mitad de esa frase. Proponen cambiarla por **"la nocicepción es necesaria, pero no suficiente"**.

La segunda mitad nadie la discute: hay daño en los tejidos sin dolor, como en los soldados heridos que describió Beecher o en personas con neuropatía diabética. Lo que está en juego es si puede existir dolor sin ninguna forma de nocicepción.

### Primero, los términos

La IASP define la **nocicepción** como el proceso neural de codificar estímulos nocivos, es decir, la señal de que hay o puede haber daño. El **dolor** es la experiencia: sensorial y emocional, desagradable, asociada o parecida a la asociada con daño real o potencial.

Los autores parten de un argumento lógico. Si la definición de dolor lo conecta con el daño, y la señal de daño es la nocicepción, entonces cuando hay dolor tiene que haber ocurrido algún tipo de nocicepción. Quien diga lo contrario tendría que demostrar que, en un caso concreto, no la hubo.

### De dónde salió la frase

Buscaron publicaciones que afirmaran que puede haber dolor sin nocicepción y encontraron 21. **Solo 8 citaban alguna fuente**, y varias de esas fuentes no respaldaban claramente la idea. La primera mención que rastrearon es de John Loeser, en 1980, cuando ponía como ejemplo el dolor del miembro fantasma. En ese momento no se conocía bien su fisiopatología y ni siquiera existía una definición formal de nocicepción.

### La evidencia que revisaron

**Dolor del miembro fantasma.** Hoy se sabe que después de una amputación hay actividad anormal en los nervios del muñón, neuromas, actividad espontánea en los ganglios de la raíz dorsal y cambios en la médula. Ensayos aleatorizados muestran que bloquear los nervios periféricos puede disminuir el dolor fantasma. En personas que nacieron sin una extremidad, los autores no encontraron ningún caso bien documentado de dolor fantasma espontáneo.

**Ilusiones en el laboratorio.** En la ilusión de la mano de goma, los estudios no han controlado bien las "características de la demanda": las señales sutiles que llevan a los participantes a responder lo que creen que el investigador espera. En la ilusión de la parrilla térmica (barras tibias y frías intercaladas que pueden producir una sensación de quemazón), el efecto aparece solo en el 20 % al 60 % de las personas, y un estudio reciente sugiere que sí activa nociceptores y puede producir sensibilización central.

**Dolor por nocebo y condicionamiento.** En dos experimentos les dijeron a los participantes que recibirían corriente en las sienes, pero no se aplicó ninguna, en un ambiente diseñado para ser estresante. Algunos reportaron dolor de cabeza. Los autores señalan dos problemas: no se controlaron las características de la demanda, y el estrés por sí mismo puede liberar sustancias que activan nociceptores. Sobre el dolor "condicionado", plantean que la respuesta aprendida ante un estímulo que parece dañino es el miedo, no el dolor.

**Alodinia.** Que duela un roce en una zona sensibilizada no es dolor sin nocicepción. Lo que hay detrás es la sensibilización de neuronas nociceptivas periféricas o centrales.

**Estimulación cerebral e imágenes.** Estimular eléctricamente el cerebro durante una cirugía puede producir dolor, pero eso puede ser la activación artificial del mismo sistema nociceptivo. Y ni la resonancia de la columna ni la resonancia funcional del cerebro pueden mostrar si hubo nocicepción o no.

**El clavo en la bota.** Es el caso más citado: un obrero con un clavo que atravesó su bota, con un dolor tan fuerte que recibió analgésicos, y el clavo había pasado entre los dedos sin tocarlo. Para los autores fue una experiencia que se *parecía* a la de un daño potencial, pero no sirve como modelo del dolor persistente de un paciente.

Su conclusión: **no hay evidencia clínica ni experimental que muestre con confianza dolor sin activación de alguna forma de nocicepción**.

### Qué cambiaría en la consulta

Los autores sacan tres consecuencias:

1. **Todo dolor tiene, en principio, una explicación biológica.** Según ellos, los factores psicológicos y sociales no causan el dolor por sí solos, pero sí lo modulan, y hay que evaluarlos con el mismo peso que lo biológico dentro del modelo biopsicosocial.
2. **Hay que distinguir dolor de sufrimiento.** No todo dolor viene con sufrimiento, y no todo el sufrimiento de una persona con dolor se explica por la nocicepción. Saber de dónde viene cada cosa cambia lo que se trata.
3. **El dolor nociplástico encaja en esta idea.** No es un diagnóstico "por descarte" ni un dolor sin base: describe una nocicepción que está funcionando de forma alterada. Para quienes reciben la etiqueta de "síntomas médicamente no explicados", eso es una validación importante.

Para profundizar en los mecanismos, la [serie de neurociencia del dolor en la práctica](#/articulo/neurociencia-dolor-practica-parte-1-transduccion-transmision-percepcion-hoegh-2022) explica la sensibilización periférica y central, y la [parte 8](#/articulo/neurociencia-dolor-practica-parte-8-dolor-nociceptivo-neuropatico-nociplastico-hoegh-2025) los tres tipos de dolor.

### ¿Contradice la educación en dolor?

No necesariamente. Que la nocicepción sea necesaria no quiere decir que el dolor mida el daño, ni que haya una lesión que buscar en la imagen. Un sistema nociceptivo sensibilizado puede mantener el dolor con muy poco daño, o sin daño visible. Lo que propone este artículo es dejar de decir que "el dolor puede existir sin nada en el cuerpo", porque esa frase puede sonarle al paciente a que su dolor es imaginario.

### Lo que queda en discusión

- Es una **revisión crítica de tres autores**, no un consenso. La búsqueda la hizo un solo revisor y no siguió un protocolo de revisión sistemática.
- La propia IASP aclara que dolor y nocicepción son fenómenos distintos y que el dolor no se puede inferir solo de la actividad de las neuronas sensitivas.
- Para que su idea funcione, los autores proponen **ampliar el concepto de nocicepción** a un "aparato nociceptivo" que incluye la interacción con el sistema inmune. Hay quienes podrían ver en eso un cambio de definición más que un hallazgo nuevo.
- Varios de los fenómenos que discuten, como el nocebo o el dolor aprendido, siguen investigándose con diseños mejores.

### Lo que me llevo

Me quedo con la parte práctica: el dolor persistente de un paciente siempre merece una explicación biológica, aunque la imagen salga normal. Y eso no compite con mirar el sueño, el miedo o el estrés. Los suma.`,
    references: [
      {
        author: 'Weisman A, Quintner J, Cohen M.',
        year: '2026',
        journal: 'Brain, 149(2):422-431',
        doi: '10.1093/brain/awaf387',
        title: 'Adieu to an aphorism: why nociception is necessary for pain'
      }
    ]
  },
  {
    id: '99',
    slug: 'curvas-dolor-a-lo-largo-de-la-vida-118-paises-2026',
    title: 'El dolor a lo largo de la vida: lo que muestran 6 millones de personas en 118 países',
    subtitle: 'Un estudio en Nature Medicine juntó encuestas de dolor de todo el mundo y armó curvas de referencia por edad, sexo y zona del cuerpo. La espalda es la zona más frecuente, las mujeres reportan más dolor en todas las zonas y la mayor parte aparece antes de los 55 años.',
    categoryType: 'paciente',
    categoryValue: 'evidencia-dolor',
    categoryLabel: '¿Qué dice la evidencia sobre mi dolor?',
    audience: 'ambos',
    date: '30 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 7,
    summary: 'Fillingim y colaboradores (Nature Medicine, 2026) analizaron el dolor reportado por 6.125.459 personas de 118 países. El dolor de espalda llegó al 40 %, las mujeres reportaron más dolor en las 11 zonas estudiadas y la mayor parte aparece antes de los 55 años. En países con menor desarrollo, el dolor en la vejez fue mucho más frecuente.',
    pullQuote: 'Tener dolor de espalda en algún momento es de lo más común que hay. Saberlo no le quita importancia a tu dolor, pero sí le quita una parte del miedo.',
    paraHoy: {
      decir: 'El dolor de espalda es lo más frecuente que existe: cerca de 4 de cada 10 personas lo reportan. No eres un caso raro y hay mucho que se puede hacer.',
      hacer: 'Preguntar por dolor en otras zonas del cuerpo, no solo en la que consulta, y considerar el peso corporal, el tabaco y la situación económica como parte del cuadro.',
      evitar: 'Asumir que el dolor siempre aumenta con la edad o que es "normal" tener dolor por ser mayor.',
    },
    content: `¿Qué tan común es tener dolor? ¿A qué edad aparece? ¿Es igual en todo el mundo? Hasta ahora, las cifras variaban muchísimo entre estudios, de 8 % a 64 %, en parte porque cada encuesta preguntaba distinto. Un equipo internacional publicó en *Nature Medicine* (2026) el intento más grande hasta ahora de ordenarlas.

### Qué hicieron

Juntaron los datos individuales de **6.125.459 personas** de **118 países**, de 902 encuestas y cohortes hechas entre 1990 y 2025. Las edades iban de los 5 a más de 100 años. Igualaron las preguntas de cada estudio para comparar el dolor en **11 zonas del cuerpo**: cabeza, cara, cuello u hombro, mano o muñeca, codo, pecho, espalda, abdomen, cadera, rodilla y pie o tobillo.

Todo es **dolor reportado por las personas**, no diagnósticos médicos. Eso permite incluir a quienes nunca llegaron a una consulta.

### Lo que encontraron

**La espalda es la zona más frecuente.** El dolor varió desde un 2 % en la cara hasta un **40 % en la espalda**.

**Las mujeres reportaron más dolor en las 11 zonas.** La diferencia fue mayor en la cara, la cabeza y el abdomen. También reportaron más dolor intenso (7 o más de 10) y más dolor generalizado, cerca de 1,5 veces más que los hombres.

**La mayor parte del dolor aparece antes de los 55 años.** En casi todas las zonas, el aumento más rápido ocurrió en la adultez joven y media. En la espalda, la cadera y la rodilla subió sobre todo entre los 20 y los 55 años.

**No siempre aumenta con la edad.** En 7 de las 11 zonas, el dolor llega a un máximo y después baja. El dolor de cabeza fue más frecuente alrededor de los 34 años, y el de cuello u hombro cerca de los 62. El dolor intenso llegó a su máximo cerca de los 50 años y el dolor generalizado cerca de los 70. Lo que sí sube durante toda la vida es tener dolor en alguna parte del cuerpo: de cerca de 30 % a los 5 años a 70 % pasados los 100.

**El lugar donde vives importa.** Hasta la adultez, las cifras se parecen entre regiones. Después de los 65 se separan: en los países con menor desarrollo humano, a los 80 años o más, el dolor en alguna parte del cuerpo fue **30,6 puntos porcentuales más frecuente** que en los países con mayor desarrollo. El dolor lumbar llegó casi al doble.

### Tres factores que se pueden cambiar

- **Obesidad.** Se asoció a más dolor en las zonas que cargan peso: pie o tobillo (1,9 veces más), rodilla (1,9) y cadera (1,6).
- **Tabaco.** Fumar se asoció a algo más de dolor en todas las zonas hasta los 65 años.
- **Ingresos.** Hubo un gradiente en todas las zonas: menos ingresos, más dolor. En el dolor de pecho, el grupo de menores ingresos tuvo el doble que el de mayores ingresos.

En el mundo, estos tres factores explicaron en conjunto el **18,3 %** del dolor, con diferencias grandes entre regiones: 12,6 % en África subsahariana y 27,1 % en Europa del Este. En las regiones con menos desarrollo, lo que explica la mayor parte del dolor todavía no se conoce bien.

### Qué significa para ti

- Si tienes dolor de espalda, **estás en la situación más común que existe**. Eso no le quita importancia, pero sí debería quitarle parte del miedo.
- El dolor no tiene por qué ir empeorando con los años. Para muchas zonas, lo esperable es que tenga un máximo y después disminuya.
- Moverse, mantener un peso que te acomode y no fumar son cosas que se asocian a menos dolor.

### Si eres clínico

- Las curvas están disponibles en una herramienta abierta, el Global Pain Benchmarking Tool, para comparar una cohorte o un grupo de pacientes con la referencia mundial.
- El dolor en varias zonas aumenta durante la adultez. Vale la pena preguntar por todo el cuerpo y no solo por la zona de consulta.
- La situación económica no es un detalle. Se asocia al dolor en todas las zonas del cuerpo.

### Límites

- Casi todos los datos son **transversales**: muestran cómo cambia el dolor entre grupos de distintas edades, no cómo cambia en una misma persona con los años.
- Las preguntas eran distintas entre estudios (dolor actual, del último mes o del último año), y aunque se ajustaron, puede quedar algo de diferencia.
- Son **asociaciones**: que la obesidad o los ingresos se asocien al dolor no prueba que lo causen.
- El estudio mide si hay dolor en un momento, no si es persistente.`,
    references: [
      {
        author: 'Fillingim M, Tanguay-Sabourin C, Neuert L, et al.',
        year: '2026',
        journal: 'Nature Medicine, 32(11):4298-4306',
        doi: '10.1038/s41591-026-04696-w',
        title: 'Global and regional reference curves for pain across the lifespan in 6.1 million individuals in 118 countries'
      }
    ]
  },
  {
    id: '100',
    slug: 'ejercicio-artrosis-revision-de-revisiones-schleimer-2026',
    title: 'Ejercicio en artrosis: ¿qué tan grande es realmente el efecto?',
    subtitle: 'Una revisión de revisiones en RMD Open (2026) reanalizó la evidencia del ejercicio en artrosis de rodilla, cadera y mano. Los efectos fueron pequeños o mínimos, de corta duración y con certeza baja. Qué significa eso para cómo lo indicamos.',
    categoryType: 'tematica',
    categoryValue: 'rehabilitacion-razonamiento',
    categoryLabel: 'Razonamiento clínico',
    audience: 'clinico',
    date: '30 de Diciembre, 2026',
    author: 'Lukas · MyoKine',
    readingTime: 8,
    summary: 'Schleimer y colaboradores (RMD Open, 2026) reunieron 5 revisiones y 28 ensayos adicionales. Frente a placebo o a no tratar, el ejercicio tuvo efectos pequeños en el dolor de rodilla y mano, y casi nulos en cadera, con certeza baja o muy baja. Fue comparable a otros tratamientos conservadores y menos efectivo que la cirugía en casos seleccionados.',
    pullQuote: 'El ejercicio sigue siendo una buena primera opción en artrosis, pero no por los motivos que solemos repetir. Conviene prometer menos y conversar más.',
    paraHoy: {
      decir: 'El ejercicio puede ayudarte con el dolor y a moverte mejor, aunque el efecto suele ser moderado. Vamos a ver juntos si te sirve a ti y cómo lo mantenemos en el tiempo.',
      hacer: 'Medir el dolor y la función al inicio y a las 6 a 12 semanas, y conversar las opciones (ejercicio, educación, fármacos, cirugía) según las preferencias de la persona.',
      evitar: 'Presentar el ejercicio como la solución que funciona para todos, o culpar al paciente si no mejora.',
    },
    content: `Todas las guías recomiendan el ejercicio como primera línea en artrosis. Lo repetimos en cursos, en redes y en la consulta. Pero, ¿cuánto ayuda realmente? Tim Schleimer y su equipo publicaron en *RMD Open* (2026) una revisión de revisiones que intenta responderlo con números.

### Qué hicieron

Buscaron revisiones sistemáticas que compararan el ejercicio con placebo, con no tratar o con otros tratamientos, en artrosis de rodilla, cadera, mano, hombro y tobillo. Eligieron las mejores y más actuales, **volvieron a analizar sus datos** y, cuando la evidencia no era concluyente, sumaron ensayos más recientes.

En total: **5 revisiones** (100 ensayos, 8.631 personas) y **28 ensayos adicionales** (4.360 personas). Pasaron el dolor y la función a una escala de 0 a 100 y definieron como mínimo relevante para el paciente **una diferencia de 8 puntos**. Desde ahí: menos de 8, irrelevante; de 8 a 12,5, pequeño; de 12,5 a 20, moderado; 20 o más, grande.

### Lo que encontraron

**Rodilla, frente a placebo.** El ejercicio redujo el dolor en 10,8 puntos, un efecto pequeño, con **certeza muy baja**. Al quedarse solo con los ensayos más grandes y mejor hechos, el efecto se achicó.

**Rodilla, frente a no tratar.** Una reducción de 12,4 puntos en el corto plazo, también con certeza muy baja. En los ensayos más grandes y en los seguimientos más largos, el efecto fue menor.

**Cadera.** Frente a no tratar, 6,7 puntos: un efecto **casi nulo**, con certeza moderada.

**Mano.** Frente a no tratar, 10,0 puntos: un efecto **pequeño**, con certeza moderada.

[[figura:artrosis-ejercicio-efecto]]

**Frente a otros tratamientos.** En rodilla, el ejercicio tuvo resultados parecidos a la educación, la terapia manual, los analgésicos, las infiltraciones y la artroscopía, con certeza variable.

**Frente a la cirugía.** En pacientes seleccionados y a más largo plazo, el ejercicio fue menos efectivo que la osteotomía de rodilla (12,4 puntos de diferencia) y que el reemplazo articular (17,1 en rodilla y 24,2 en cadera).

### Por qué los efectos pueden verse más grandes de lo que son

- Muchos ensayos son **pequeños**, y los ensayos pequeños tienden a exagerar los efectos.
- Comparar con "no hacer nada" no controla las expectativas ni la atención que recibe el paciente.
- Se mezclan ejercicios muy distintos (fuerza, aeróbico, en el agua, en casa) y personas con síntomas muy diferentes.
- La mayoría de los programas están pensados para el corto plazo. Con el tiempo baja la adherencia, y los síntomas de la artrosis van y vienen.

### Qué hago con esto en la consulta

Esto no quiere decir que el ejercicio no sirva. Es barato, seguro y tiene beneficios que van más allá de la articulación: en el corazón, el ánimo, el sueño y la fuerza para el día a día. Lo que cambia es la forma de presentarlo.

1. **Prometer menos.** Un efecto pequeño puede ser suficiente para alguien y no para otro. Mejor decirlo desde el principio.
2. **Medir.** Registra el dolor y la función al inicio y a las 6 a 12 semanas. Si no hay cambio, ajusta la dosis, el tipo de ejercicio o el plan.
3. **Conversar las opciones.** Los autores recomiendan hablar con el paciente sobre si vale la pena el ejercicio frente a otras alternativas, considerando sus preferencias, los riesgos y la experiencia del clínico.
4. **Pensar en el largo plazo.** Si el efecto se pierde cuando se deja de entrenar, el objetivo es que el ejercicio quepa en la vida de la persona.

Si quieres revisar los mitos sobre el cartílago, en [este artículo](#/articulo/mitos-cartilago-rodilla-neumaticos) explico por qué la rodilla no funciona como un neumático.

### Lo que queda en discusión

- Las guías siguen recomendando el ejercicio como primera línea, y los mismos autores lo reconocen como la recomendación actual.
- El umbral de 8 puntos se tomó del dolor musculoesquelético en general. Con otro umbral, algunas conclusiones cambian.
- Hacer un "placebo de ejercicio" creíble es muy difícil, y por eso la comparación con placebo tiene tantas limitaciones.
- En hombro y tobillo casi no hay evidencia.

### Lo que me llevo

Me quedo con que el ejercicio sigue siendo una buena primera opción en artrosis, pero no porque tenga un efecto grande sobre el dolor. Lo es porque es seguro, barato y sirve para mucho más que la articulación. Conviene prometer menos, medir y conversar más.`,
    references: [
      {
        author: 'Schleimer T, Teichert F, Henriksen M, et al.',
        year: '2026',
        journal: 'RMD Open, 12(1)',
        doi: '10.1136/rmdopen-2025-006275',
        title: 'Effectiveness of exercise therapy for osteoarthritis: an overview of systematic reviews and randomised controlled trials'
      }
    ]
  },
  {
    id: '101',
    slug: 'comparacion-social-cambio-de-conducta-hoppen-2025',
    title: 'Compararse con otros para cambiar hábitos: ¿funciona?',
    subtitle: 'Un metaanálisis en Nature Human Behaviour (2025) reunió 79 ensayos sobre la comparación social como técnica para cambiar conductas. El efecto es pequeño, y en salud no se mantuvo en el tiempo. Qué sirve de esto en la consulta.',
    categoryType: 'tematica',
    categoryValue: 'rehabilitacion-razonamiento',
    categoryLabel: 'Razonamiento clínico',
    audience: 'ambos',
    date: '2 de Enero, 2027',
    author: 'Lukas · MyoKine',
    readingTime: 7,
    summary: 'Hoppen y colaboradores (Nature Human Behaviour, 2025) analizaron 79 ensayos aleatorizados con más de 1,3 millones de personas. Mostrar cómo nos va frente a otros cambió la conducta con un efecto pequeño. En salud funcionó a corto plazo, pero a los meses el efecto ya no se distinguía.',
    pullQuote: 'Compararse con otros mueve un poco la aguja. Sirve más cuando la meta está a tu alcance y cuando también puedes verte avanzar a ti mismo.',
    paraHoy: {
      decir: 'Lo que más importa es cómo vas tú respecto de ti mismo hace unas semanas. Si te sirve compararte con alguien, que sea con alguien parecido a ti y que esté un paso más adelante, no en la cima.',
      hacer: 'Registrar la misma medida varias veces (pasos, repeticiones, minutos caminando) y mostrarla en el tiempo. Si usas una referencia externa, que sea alcanzable y enfocada en lo que la persona quiere lograr.',
      evitar: 'Usar rankings o comparaciones con los mejores como única estrategia, o esperar que un mensaje comparativo sostenga un hábito por meses.',
    },
    content: `"Tus vecinos gastan menos luz que tú." "Esta semana caminaste menos que el promedio de tu grupo." Mensajes así se usan para que la gente cambie lo que hace: ahorrar agua, tomar menos alcohol, moverse más, estudiar. Detrás hay una idea simple: nos comparamos todo el tiempo con otros, y eso podría empujarnos a cambiar.

Thole Hoppen y su equipo, de la Universidad de Münster (Alemania), quisieron medir cuánto funciona. Publicaron en *Nature Human Behaviour* (2025) un metaanálisis de ensayos aleatorizados que usaron la comparación social como técnica de cambio de conducta.

### Qué hicieron

Reunieron **79 ensayos** con **1.356.521 personas**. Los estudios buscaban cambiar conductas de cuatro áreas: cuidado del medio ambiente (luz, agua), salud, rendimiento (por ejemplo, notas o trabajo) y participación en servicios. Solo se consideró el cambio en lo que la gente hizo, no en lo que dijo que pensaba hacer.

En casi todos los ensayos la comparación social no iba sola. Lo más común era entregar a la persona, varias veces, su propio resultado junto al de otros. Así podía compararse con los demás y también consigo misma en el tiempo.

### Lo que encontraron

**A corto plazo** (unos 3,7 meses en promedio), compararse con otros cambió la conducta con un **efecto pequeño**: g = 0,17 frente a no recibir nada y g = 0,23 frente a otras intervenciones. La certeza fue baja o muy baja.

**A largo plazo** (unos 6,2 meses), el efecto siguió siendo pequeño (g = 0,10), con certeza moderada.

**En salud** el panorama cambia un poco. A corto plazo hubo un efecto pequeño (g = 0,19 frente a no recibir nada, 13 ensayos). Pero en los 5 ensayos de salud con seguimiento largo, el efecto ya **no se distinguía de cero** (g = 0,02).

[[figura:comparacion-social-efecto]]

### Qué pareció hacerlo funcionar mejor

Son hallazgos preliminares, con pocos ensayos en cada análisis:

- **Más sesiones, más efecto.** Cuantas más veces se entregaba la comparación, mayor fue el cambio (en el análisis frente a otras intervenciones).
- **Apuntar a lo que se quiere lograr.** Funcionó mejor cuando la meta era aumentar algo deseado (por ejemplo, caminar más) que cuando era disminuir algo no deseado.
- **Una meta alcanzable.** Compararse con alguien que está mejor, pero no tan lejos, se asoció a un cambio más duradero que compararse con una meta muy lejana (4 ensayos, certeza moderada).
- **Sumarla a otras técnicas no agregó un efecto claro.** Cuando se añadía la comparación social a un paquete de otras estrategias, la diferencia no fue significativa (8 ensayos, certeza muy baja).

### Por qué me interesa para la consulta

En kinesiología usamos comparaciones todo el tiempo, muchas veces sin darnos cuenta: "a esta altura la mayoría ya está trotando", "las personas de tu edad hacen tantos pasos". Este trabajo sugiere que ese tipo de mensajes puede mover un poco la conducta, pero no sostiene un hábito por sí solo.

Los mismos autores recuerdan que compararse a menudo con quienes están mejor se ha asociado, en otros estudios, a peor salud mental y física. En una persona con dolor persistente, que ya siente que va más lento que los demás, una comparación mal elegida puede pesar. Por eso prefiero usar primero la comparación con uno mismo: cómo estabas hace tres semanas y cómo estás hoy.

Si hablamos de metas y de confianza, en [este artículo sobre autoeficacia](#/articulo/autoeficacia-sentirse-capaz-dolor) profundizo en por qué ver avances propios pesa tanto.

### Límites

- La mayoría de los ensayos se hizo en Estados Unidos y otros países de altos ingresos, y cerca de la mitad en estudiantes.
- Los estudios eran muy distintos entre sí, y muchos tenían riesgo de sesgo en cómo se asignaron los grupos o porque no registraron su plan de análisis antes.
- Frente a otras intervenciones hubo señales de sesgo de publicación: al ajustarlo, el efecto bajó de 0,23 a 0,15.
- Los resultados hablan de promedios de grupo. No dicen quién cambia y quién no, ni por qué.
- Incluyeron solo estudios que nombraban la comparación social de forma explícita. Pudieron quedar fuera otros que la usaban sin llamarla así.

### Lo que me llevo

Compararse con otros es una herramienta barata, y por eso un efecto pequeño puede tener sentido cuando llega a mucha gente. En la consulta, con una persona, me quedo con tres cosas: que la persona pueda verse avanzar, que la referencia sea alcanzable y que la meta esté puesta en lo que quiere lograr. Y no esperar que un mensaje comparativo haga el trabajo de un plan.`,
    references: [
      {
        author: 'Hoppen TH, Cuno RM, Nelson J, Lemmel F, Schlechter P, Morina N.',
        year: '2025',
        journal: 'Nature Human Behaviour, 9(8), 1595-1612',
        doi: '10.1038/s41562-025-02209-2',
        title: 'Meta-analysis of randomized controlled trials examining social comparison as a behaviour change technique across the behavioural sciences'
      }
    ]
  }
];
