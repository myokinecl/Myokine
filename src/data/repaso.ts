/** Preguntas de repaso del magíster. Se insertan en un artículo con [[repaso:id]]. */
export type Pregunta = { pregunta: string; opciones: string[]; correcta: number; explicacion: string };
export type RepasoTema = { titulo: string; preguntas: Pregunta[] };

export const REPASOS: Record<string, RepasoTema> = {
  "clase3-nna": {
    titulo: "Repaso: niños, niñas y adolescentes que hacen deporte",
    preguntas: [
      {
        pregunta: "¿Cuál es la forma más simple de planificar la alimentación de un niño que hace deporte?",
        opciones: [
          "Partir de una dieta de deportista adulto y reducirla",
          "Partir de la alimentación normal para su edad y sexo, y sumar lo que pide el ejercicio",
          "Calcular solo las proteínas y dejar libre el resto",
          "Agregar suplementos deportivos desde el inicio",
        ],
        correcta: 1,
        explicacion: "La clase lo planteó como regla práctica: siempre derivar desde la alimentación normal según edad y sexo.",
      },
      {
        pregunta: "Distribución de macronutrientes vista en clase para el NNA que hace ejercicio:",
        opciones: [
          "Carbohidratos 40 %, lípidos 40 %, proteínas 20 %",
          "Carbohidratos 55–60 %, lípidos 25–30 %, proteínas 12–15 %",
          "Carbohidratos 70 %, lípidos 20 %, proteínas 10 %",
          "Carbohidratos 30 %, lípidos 30 %, proteínas 40 %",
        ],
        correcta: 1,
        explicacion: "Carbohidratos de preferencia complejos, grasas de preferencia insaturadas (menos de 10 % saturadas) y proteína fraccionada en el día.",
      },
      {
        pregunta: "El día de la competencia, ¿cuándo va la comida principal?",
        opciones: ["30 minutos antes", "1 hora antes", "3 horas antes", "No se come el día de la competencia"],
        correcta: 2,
        explicacion: "Comida importante 3 horas antes y líquidos 2–3 horas antes, ambas bajas en grasa y proteína. En la última hora no se dan carbohidratos.",
      },
      {
        pregunta: "Durante una competencia de menos de 60 minutos:",
        opciones: [
          "Hay que dar carbohidratos sólidos",
          "Basta con agua, aunque una bebida con 6–10 % de carbohidratos podría ayudar a preservar glucógeno",
          "No se debe beber nada",
          "Se recomienda una bebida con proteína",
        ],
        correcta: 1,
        explicacion: "Sobre 60 minutos sí se dan carbohidratos (polímeros de glucosa y fructosa), y en maratón o ciclismo incluso sólidos.",
      },
      {
        pregunta: "¿En cuánto tiempo se reponen los depósitos de glucógeno después de competir?",
        opciones: ["2–4 horas", "6–8 horas", "24–48 horas", "Una semana"],
        correcta: 2,
        explicacion: "El ritmo de resíntesis es proporcional al aporte. Primero se puede usar una solución de rehidratación y luego comidas sólidas.",
      },
      {
        pregunta: "¿Qué dice la Academia Americana de Pediatría sobre las ayudas ergogénicas en menores de 18 años?",
        opciones: ["Las recomienda en deportistas de competencia", "No recomienda su uso", "Solo recomienda creatina", "No tiene postura"],
        correcta: 1,
        explicacion: "Además, en la clase de diabetes se agregó que los suplementos pueden estar contaminados con sustancias prohibidas.",
      },
    ],
  },

  "clase3-dm": {
    titulo: "Repaso: ejercicio en niños y adolescentes con diabetes",
    preguntas: [
      {
        pregunta: "Según ISPAD 2022, el ejercicio regular en niños con diabetes baja la HbA1c aproximadamente:",
        opciones: ["0,05–0,1 %", "0,3–0,5 %", "1,5–2 %", "No la modifica"],
        correcta: 1,
        explicacion: "Depende de la HbA1c inicial y de cuánta actividad se haga.",
      },
      {
        pregunta: "En DM1, el ejercicio aeróbico continuo suele:",
        opciones: ["Subir la glicemia", "Bajar la glicemia", "No cambiar la glicemia", "Producir cetosis"],
        correcta: 1,
        explicacion: "El anaeróbico y el mixto la bajan menos o incluso la suben, por las hormonas de estrés y el componente intermitente.",
      },
      {
        pregunta: "¿Por qué el músculo puede captar glucosa durante el ejercicio aunque haya muy poca insulina?",
        opciones: [
          "Porque el hígado deja de producir glucosa",
          "Porque la contracción mueve GLUT4 a la membrana",
          "Porque sube el glucagón",
          "Porque el músculo usa solo grasa",
        ],
        correcta: 1,
        explicacion: "La translocación de GLUT4 por contracción usa vías en parte distintas a la de la insulina.",
      },
      {
        pregunta: "¿Cuánto dura la acción de una insulina rápida?",
        opciones: ["Peak a los 10 min y dura 1 h", "Peak a los 60–100 min y dura hasta unas 5 h", "Peak a las 6 h y dura 24 h", "Dura lo mismo que la basal"],
        correcta: 1,
        explicacion: "Lo ideal es ejercitar con poca insulina rápida activa; si la comida fue dentro de las 2 h previas, se ajusta la dosis.",
      },
      {
        pregunta: "Rango de glicemia objetivo durante el ejercicio (ISPAD 2022):",
        opciones: ["70–100 mg/dL", "90–125 mg/dL", "126–180 mg/dL", "200–250 mg/dL"],
        correcta: 2,
        explicacion: "Si el riesgo de hipoglicemia es medio o alto, el objetivo sube a 145–198 o 162–216 mg/dL.",
      },
      {
        pregunta: "Glicemia de 70–89 mg/dL al empezar o durante el ejercicio. ¿Qué se hace?",
        opciones: [
          "Seguir sin cambios",
          "Pausar 20 minutos y dar 0,3 g/kg de carbohidratos",
          "Suspender hasta el día siguiente",
          "Poner insulina rápida",
        ],
        correcta: 1,
        explicacion: "Entre 54 y 70 se trata la hipoglicemia y se pausa hasta superar 89. Bajo 54 se trata y no se reinicia el ejercicio.",
      },
      {
        pregunta: "Glicemia bajo 54 mg/dL. ¿Por qué no se reinicia el ejercicio?",
        opciones: [
          "Porque el niño se cansa",
          "Porque la respuesta contrarreguladora queda alterada",
          "Porque sube la presión",
          "Porque el sensor deja de medir",
        ],
        correcta: 1,
        explicacion: "Se trata la hipoglicemia y la sesión se termina ese día.",
      },
      {
        pregunta: "Con cetonas en sangre de 1,5 mmol/L o más:",
        opciones: ["Se puede hacer ejercicio suave", "Se da medio bolo y se espera 15 min", "No se hace ejercicio", "Se toma agua y se sigue"],
        correcta: 2,
        explicacion: "Con 1,1–1,4: medio bolo de corrección y esperar 60 min. Con 0,6–1,0: medio bolo y esperar 15 min.",
      },
      {
        pregunta: "¿Cuál es una contraindicación general para hacer ejercicio ese día?",
        opciones: [
          "Haber comido 2 horas antes",
          "Una hipoglicemia severa en las 24 horas previas",
          "Una glicemia de 150 mg/dL",
          "Usar bomba de insulina",
        ],
        correcta: 1,
        explicacion: "La hipoglicemia previa atenúa la respuesta contrarreguladora. El frío y la obesidad también pueden atenuarla.",
      },
      {
        pregunta: "Ejercicio después de las 16:00 y de más de 30 minutos, con bomba de insulina. ¿Qué se sugiere de noche?",
        opciones: ["Subir la basal 20 %", "Bajar la basal 20 % por 6 horas", "Suspender la basal toda la noche", "No cambiar nada"],
        correcta: 1,
        explicacion: "Es el plan de inicio de ISPAD (−20 % por 6 h; −40 % si la glicemia estaba bajo 90). También se puede usar una colación antes de dormir.",
      },
      {
        pregunta: "Rango de carbohidratos peri-ejercicio según tipo de ejercicio y glicemia:",
        opciones: ["0,05–0,1 g/kg", "0,2–0,6 g/kg", "1–2 g/kg", "3–4 g/kg"],
        correcta: 1,
        explicacion: "Para el cálculo no se usan más de 60 kg, porque el músculo no oxida más de 1,0–1,2 g/min de carbohidrato exógeno.",
      },
      {
        pregunta: "¿Por qué el alcohol aumenta el riesgo de hipoglicemia después del ejercicio?",
        opciones: [
          "Porque inhibe la glucogenólisis",
          "Porque inhibe la gluconeogénesis hepática",
          "Porque aumenta la insulina",
          "Porque aumenta la absorción de glucosa",
        ],
        correcta: 1,
        explicacion: "Inhibe la gluconeogénesis, no la glucogenólisis. Se recomienda evitarlo antes y durante el ejercicio.",
      },
      {
        pregunta: "¿Qué recomienda ISPAD sobre las dietas bajas en carbohidratos en DM1?",
        opciones: [
          "Las recomienda para mejorar el rendimiento",
          "Aconseja en contra, porque no hay ensayos en DM1 y la insulina periférica es 2,5 veces mayor",
          "Son obligatorias en deportistas",
          "No dice nada",
        ],
        correcta: 1,
        explicacion: "Si la familia insiste, se asesora para ejercitar con seguridad y se ajustan insulina y carbohidratos de forma individual.",
      },
    ],
  },

  "clase3-obesidad": {
    titulo: "Repaso: obesidad y cirugía bariátrica",
    preguntas: [
      {
        pregunta: "La Comisión de Lancet (2025) y el EOSS:",
        opciones: [
          "Son dos nombres para lo mismo",
          "Responden preguntas distintas: si hay enfermedad por adiposidad, y qué tan grave es",
          "Ambos usan solo el IMC",
          "El EOSS reemplazó a la Comisión",
        ],
        correcta: 1,
        explicacion: "Lancet distingue obesidad preclínica y clínica. El EOSS ordena la gravedad en etapas 0 a 4.",
      },
      {
        pregunta: "Etapa 2 del EOSS:",
        opciones: [
          "Sin problemas aparentes",
          "Factores de riesgo o molestias leves",
          "Enfermedad establecida (por ejemplo diabetes o hipertensión) o limitación moderada",
          "Enfermedad o discapacidad muy grave",
        ],
        correcta: 2,
        explicacion: "0: sin problemas; 1: riesgo o molestias leves; 2: enfermedad establecida o limitación moderada; 3: daño de órganos o limitación importante; 4: muy grave.",
      },
      {
        pregunta: "Mifflin-St Jeor, mujer de 99 kg, 165 cm y 45 años. ¿Gasto en reposo?",
        opciones: ["≈1.300 kcal/día", "≈1.635 kcal/día", "≈2.126 kcal/día", "≈2.500 kcal/día"],
        correcta: 1,
        explicacion: "10 × 99 + 6,25 × 165 − 5 × 45 − 161 = 1.635. Con factor 1,3, el gasto total estimado es ≈2.126 kcal/día.",
      },
      {
        pregunta: "Fórmula del peso ajustado:",
        opciones: ["(real − ideal) × 0,25 + ideal", "(real + ideal) / 2", "real × 0,75", "ideal × 1,25"],
        correcta: 0,
        explicacion: "Lo importante es dejar escrito qué peso se usó (real, ideal o ajustado) para calcular energía y proteína.",
      },
      {
        pregunta: "Rango orientador de proteína durante la pérdida de peso (Mozaffarian 2025):",
        opciones: ["0,5–0,8 g/kg/día", "1,2–1,6 g/kg/día", "2,5–3 g/kg/día", "Igual que en mantención, siempre 0,8"],
        correcta: 1,
        explicacion: "No se aplica automáticamente en enfermedad renal, y en obesidad de mayor grado hay que decidir el peso de referencia.",
      },
      {
        pregunta: "Según NICE, una dieta de muy baja energía es:",
        opciones: ["Menos de 800 kcal/día", "800–1.200 kcal/día", "1.200–1.500 kcal/día", "Menos de 1.500 kcal/día"],
        correcta: 0,
        explicacion: "Baja energía: 800–1.200. Ambas deben ser completas, supervisadas y por un máximo de 12 semanas.",
      },
      {
        pregunta: "Indicación de cirugía bariátrica en la guía chilena 2022 con IMC ≥35:",
        opciones: ["Siempre", "Con al menos una enfermedad relacionada", "Solo con DM2", "Nunca"],
        correcta: 1,
        explicacion: "IMC ≥40 con o sin enfermedades; 30–34,9 con DM2 mal controlada pese a tratamiento óptimo. ASMBS/IFSO 2022 recomienda cirugía desde 35 con o sin comorbilidades.",
      },
      {
        pregunta: "¿Qué técnica tiene más riesgo de déficits de absorción e hipoglicemia posbariátrica?",
        opciones: ["Manga gástrica", "Bypass en Y de Roux", "Balón intragástrico", "Ninguna"],
        correcta: 1,
        explicacion: "La manga cambia sobre todo el reservorio y las hormonas; el bypass modifica el tránsito y la absorción.",
      },
      {
        pregunta: "Proteína mínima después de la cirugía:",
        opciones: ["20 g/día", "40 g/día", "60 g/día", "120 g/día"],
        correcta: 2,
        explicacion: "Mínimo 60 g/día y hasta 1,5 g/kg de peso ideal, verificando el consumo real.",
      },
      {
        pregunta: "Mujer con bypass hace 6 semanas, vómitos hace 4 días y debilidad. ¿Qué déficit se sospecha y qué se hace?",
        opciones: [
          "Vitamina C; esperar el laboratorio",
          "Tiamina; derivar y tratar sin esperar el laboratorio",
          "Hierro; aumentar la carne",
          "Ninguno; es falta de entrenamiento",
        ],
        correcta: 1,
        explicacion: "Primero seguridad (vómitos, hidratación, causa de la baja ingesta) y después ajustar textura, proteína y suplementos.",
      },
      {
        pregunta: "La hipoglicemia posbariátrica aparece habitualmente:",
        opciones: ["A los minutos de comer", "2–4 horas después de comer, con glucosa bajo 54 mg/dL", "Solo en ayuno nocturno", "Solo con manga gástrica"],
        correcta: 1,
        explicacion: "El dumping precoz aparece en minutos a menos de 1 hora, con síntomas digestivos y vasomotores.",
      },
      {
        pregunta: "¿Cuándo se suele empezar con fuerza progresiva después de la cirugía?",
        opciones: ["Al día siguiente", "A las 4–6 semanas, con autorización y buena cicatrización", "A los 6 meses", "Nunca"],
        correcta: 1,
        explicacion: "Alta intensidad y trabajo abdominal se valoran desde las 8–12 semanas, por evaluación del equipo y no por fecha fija.",
      },
      {
        pregunta: "Para el control de peso, el consenso ACSM 2024 recomienda progresar a:",
        opciones: ["Al menos 60 min/semana", "Al menos 150 min/semana de actividad moderada", "Solo HIIT", "Solo fuerza"],
        correcta: 1,
        explicacion: "Los beneficios siguen una relación dosis-respuesta, y el HIIT no parece superior a la actividad moderada a vigorosa.",
      },
    ],
  },

  "clase7-riesgo": {
    titulo: "Repaso: riesgo cardiovascular y ejercicio",
    preguntas: [
      {
        pregunta: "¿Qué dice una calculadora de riesgo cardiovascular (Framingham Chile, PCE, SCORE2)?",
        opciones: ["Si la persona puede hacer ejercicio", "Qué tan vulnerable es la persona a un evento en los próximos años", "Qué intensidad usar", "Si necesita un ECG"],
        correcta: 1,
        explicacion: "Ninguna decide si alguien puede entrenar. Para eso están el algoritmo del ACSM (población general) y la AACVPR (enfermedad cardiovascular conocida).",
      },
      {
        pregunta: "¿Cuáles son las tres preguntas del algoritmo ACSM 2015?",
        opciones: [
          "Edad, sexo y colesterol",
          "¿Hace ejercicio regular?, ¿tiene enfermedad cardiovascular, metabólica o renal?, ¿tiene síntomas?",
          "Presión, glicemia y peso",
          "¿Fuma?, ¿tiene antecedentes familiares?, ¿es sedentario?",
        ],
        correcta: 1,
        explicacion: "Además se considera la intensidad que la persona quiere hacer. El riesgo calculado no entra en la decisión.",
      },
      {
        pregunta: "Para el ACSM, la hipertensión es:",
        opciones: ["Enfermedad cardiovascular", "Un factor de riesgo, no enfermedad cardiovascular", "Contraindicación absoluta", "Indicación de ECG"],
        correcta: 1,
        explicacion: "Por eso un hombre de 48 años con HTA tratada y sin síntomas no necesita evaluación médica para empezar suave a moderado.",
      },
      {
        pregunta: "Corredora de 46 años con riesgo calculado de 0,5 % y opresión en el pecho en las subidas:",
        opciones: ["Puede seguir, su riesgo es bajo", "Suspender el ejercicio y consultar antes de volver", "Bajar la intensidad y seguir", "Pedir solo un perfil lipídico"],
        correcta: 1,
        explicacion: "Los síntomas mandan: un riesgo calculado bajo no descarta enfermedad coronaria.",
      },
      {
        pregunta: "En la tabla chilena (Framingham adaptada), riesgo alto es:",
        opciones: ["≥5 %", "≥10 %", "≥20 %", "≥30 %"],
        correcta: 1,
        explicacion: "Bajo <5 %, moderado 5–9 %, alto ≥10 %. HDL <35 multiplica por 1,5 y HDL ≥60 por 0,5.",
      },
      {
        pregunta: "Según AACVPR, una FEVI de 40–50 % corresponde a riesgo:",
        opciones: ["Bajo", "Moderado", "Alto", "No se considera"],
        correcta: 1,
        explicacion: "Bajo riesgo exige FEVI >50 %, ≥7 METs y respuesta normal al esfuerzo. FEVI <40 % es alto riesgo.",
      },
      {
        pregunta: "En el ECG de un deportista, ¿cuál es un hallazgo normal por el entrenamiento?",
        opciones: ["Onda T invertida lateral", "Bloqueo incompleto de rama derecha", "Preexcitación", "QT prolongado"],
        correcta: 1,
        explicacion: "También son normales la bradicardia sinusal, la repolarización precoz, el voltaje alto aislado y el bloqueo AV de primer grado.",
      },
      {
        pregunta: "Hallazgos limítrofes en el ECG del deportista: ¿cuándo se estudian?",
        opciones: ["Siempre", "Uno aislado sí, dos o más no", "Uno aislado no; dos o más sí", "Nunca"],
        correcta: 2,
        explicacion: "Limítrofes: desviación del eje, crecimiento auricular y bloqueo completo de rama derecha (Drezner 2017).",
      },
    ],
  },

  "clase5-mayor": {
    titulo: "Repaso: nutrición en la persona mayor",
    preguntas: [
      {
        pregunta: "Puntaje del MNA-SF que indica riesgo de desnutrición:",
        opciones: ["12–14", "8–11", "0–7", "17–23,5"],
        correcta: 1,
        explicacion: "MNA-SF: 12 o más bien nutrido; 8–11 riesgo; 7 o menos desnutrición. En el MNA completo, el riesgo es 17–23,5.",
      },
      {
        pregunta: "Punto de corte de circunferencia de pantorrilla validado en Latinoamérica (SABE):",
        opciones: ["25 cm", "28 cm", "31 cm", "35 cm"],
        correcta: 2,
        explicacion: "Lera 2016 validó 31 cm como reemplazo del IMC en el MNA-SF, en 5.722 personas mayores de cinco ciudades.",
      },
      {
        pregunta: "¿Por qué se usa la altura de rodilla para estimar la talla?",
        opciones: ["Porque es más rápida", "Porque casi no cambia con la edad y sirve en personas postradas", "Porque mide grasa", "Porque reemplaza al peso"],
        correcta: 1,
        explicacion: "Se usa con las ecuaciones de Chumlea, distintas para hombres y mujeres.",
      },
      {
        pregunta: "Una pérdida de peso involuntaria mayor a 10 % se considera:",
        opciones: ["Normal en la vejez", "Desnutrición", "Obesidad sarcopénica", "Deshidratación"],
        correcta: 1,
        explicacion: "Entre 5 y 10 % ya hay alteraciones funcionales de muchos órganos.",
      },
      {
        pregunta: "Según EWGSOP2 (2019), ¿qué criterio identifica la sarcopenia probable?",
        opciones: ["Masa muscular baja", "Fuerza muscular baja", "Rendimiento físico bajo", "IMC bajo"],
        correcta: 1,
        explicacion: "La masa baja la confirma y el rendimiento bajo indica sarcopenia grave. En el consenso de 2010, la masa muscular era el criterio obligatorio.",
      },
      {
        pregunta: "Cortes de fuerza de agarre del EWGSOP2:",
        opciones: ["<20 kg hombres y <10 kg mujeres", "<27 kg hombres y <16 kg mujeres", "<32 kg hombres y <20 kg mujeres", "<40 kg hombres y <25 kg mujeres"],
        correcta: 1,
        explicacion: "En Chile, el estudio SABE usa <27 kg en hombres y <15 kg en mujeres.",
      },
      {
        pregunta: "¿Qué prueba indica sarcopenia grave con un resultado de 20 segundos o más (EWGSOP2)?",
        opciones: ["Dinamometría", "Timed Up and Go", "SARC-F", "MNA"],
        correcta: 1,
        explicacion: "Otros cortes de rendimiento bajo: marcha de 0,8 m/s o menos y SPPB de 8 o menos.",
      },
      {
        pregunta: "Prevalencia de sarcopenia en la cohorte chilena Alexandros (Lera 2021):",
        opciones: ["Alrededor de 5 %", "Alrededor de 20 %", "Alrededor de 45 %", "Alrededor de 70 %"],
        correcta: 1,
        explicacion: "Sarcopenia 20,2 % y pre-sarcopenia 20,4 %; ambas se asociaron a mayor mortalidad.",
      },
      {
        pregunta: "Punto de corte del EAT-10 validado en Chile para sospechar disfagia:",
        opciones: ["3 o más", "7 o más", "12 o más", "20 o más"],
        correcta: 1,
        explicacion: "Con 7 puntos tuvo 75 % de sensibilidad y 86 % de especificidad frente a la prueba de volumen-viscosidad.",
      },
      {
        pregunta: "Proteína por comida para estimular la síntesis muscular en una persona mayor:",
        opciones: ["10–15 g", "25–35 g (2,5–3 g de leucina)", "50–60 g", "No importa cómo se reparta"],
        correcta: 1,
        explicacion: "Por la resistencia anabólica: un adulto joven responde con unos 20 g (1,5–2 g de leucina).",
      },
      {
        pregunta: "Requerimiento de proteína de una persona mayor con enfermedad aguda o crónica (tabla de clase, ESPEN 2022):",
        opciones: ["0,8 g/kg/día", "1,0–1,2 g/kg/día", "1,2–1,5 g/kg/día", "2,0–2,5 g/kg/día"],
        correcta: 2,
        explicacion: "Persona mayor sana: 1,0–1,2 g/kg/día. En enfermedad renal se ajusta según la etapa.",
      },
      {
        pregunta: "Energía orientadora para una persona mayor (ESPEN 2022):",
        opciones: ["20 kcal/kg/día", "30 kcal/kg/día", "40 kcal/kg/día", "50 kcal/kg/día"],
        correcta: 1,
        explicacion: "Se ajusta al estado nutricional, la actividad y la enfermedad.",
      },
      {
        pregunta: "En la obesidad sarcopénica, el objetivo es:",
        opciones: ["Bajar de peso lo más rápido posible", "Perder grasa, no peso total, con ejercicio y controlando la fuerza", "Subir de peso", "Solo suplementar proteína"],
        correcta: 1,
        explicacion: "Pérdida gradual con restricción moderada; la nutrición sola es insuficiente.",
      },
      {
        pregunta: "La gastritis atrófica disminuye sobre todo la absorción de:",
        opciones: ["Vitamina C", "Vitamina B12", "Vitamina K", "Sodio"],
        correcta: 1,
        explicacion: "También del ácido fólico, el hierro, el calcio y la vitamina D.",
      },
    ],
  },
};
