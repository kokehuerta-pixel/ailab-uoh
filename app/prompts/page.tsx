'use client';

import { useState } from 'react';
import { ArrowLeft, Copy, Check, Sparkles, GraduationCap, ClipboardList, BookOpen, BrainCircuit } from 'lucide-react';
import Link from 'next/link';

interface PromptItem {
  id: string;
  title: string;
  tool: string;
  description: string;
  body: string;
}

const RESEARCH_PROMPTS: PromptItem[] = [
  {
    id: 'r1',
    title: 'Extractor de Metodologías y Sesgos Científicos',
    tool: 'NotebookLM / Perplexity',
    description: 'Diseñado para analizar artículos científicos y buscar limitaciones, muestras y sesgos metodológicos ocultos.',
    body: 'Analiza el artículo de investigación adjunto y extrae una síntesis metodológica estructurada:\n1. Tipo de diseño de estudio y muestra (tamaño y características).\n2. Metodología exacta de recolección de datos y análisis estadístico.\n3. Limitaciones explícitas e implícitas declaradas por los autores.\n4. Posibles amenazas a la validez interna o sesgos no abordados (ej. sesgo de selección, financiamiento).\nResponde con referencias a páginas o secciones específicas del texto.'
  },
  {
    id: 'r2',
    title: 'Identificador de Vacíos en la Literatura (Gap Analysis)',
    tool: 'Consensus / Elicit / Scholar',
    description: 'Encuentra discrepancias o temas poco explorados dentro de una lista de artículos científicos.',
    body: 'Basado en los resúmenes y conclusiones de los siguientes artículos científicos que te proporciono, identifica:\n1. ¿Cuáles son los puntos de consenso claros entre los autores?\n2. ¿En qué áreas existen discrepancias o contradicciones directas?\n3. ¿Qué vacíos de conocimiento, preguntas sin responder o futuras líneas de investigación mencionan explícitamente los autores que aún no han sido resueltos?\nOrganiza la respuesta en una tabla comparativa.'
  },
  {
    id: 'r3',
    title: 'Estructurador de Mapas Mentales en Markdown',
    tool: 'Mapify / Xmind / ChatGPT',
    description: 'Crea el código Markdown estructurado y jerárquico listo para importar en software de mapas conceptuales.',
    body: 'Organiza el tema de [Insertar tema complejo aquí] en un mapa mental jerárquico detallado. Proporciónalo en un bloque de código usando sintaxis de listas Markdown con viñetas para indicar la jerarquía (Temas principales, subtemas, conceptos específicos, ejemplos). Muy importante: no utilices tildes ni caracteres especiales en los nodos para evitar errores de importación en herramientas como Xmind. Limítate a responder únicamente con el bloque de código Markdown.'
  },
  {
    id: 'r4',
    title: 'Extractor de Recursos Docentes desde Videos',
    tool: 'Harpa AI',
    description: 'Extrae resúmenes didácticos y actividades académicas directamente de videoclases de YouTube.',
    body: 'A partir del video educativo que tengo en pantalla, elabora un resumen estructurado para mis alumnos. Extrae:\n1. La tesis o argumento principal del ponente.\n2. Los 3 conceptos clave desglosados en el video con sus explicaciones correspondientes.\n3. Una propuesta de 3 preguntas de debate en clase inspiradas directamente en las afirmaciones del video.'
  },
  {
    id: 'r5',
    title: 'Plan de Profundización Temática Interactiva',
    tool: 'Learn About / Google Labs',
    description: 'Estructura un plan didáctico con ejemplos visuales y preguntas clave sobre un tema de investigación.',
    body: 'Quiero investigar en profundidad el tema de [Insertar tema aquí]. Estructura un plan de aprendizaje dividido en 3 subtemas ordenados de manera lógica. Para cada subtema, incluye:\n1. Un resumen claro y conciso del concepto.\n2. Una analogía visual o ejemplo práctico para asimilarlo.\n3. Dos preguntas clave de debate o de autoevaluación que me ayuden a reflexionar sobre el impacto de este concepto en el mundo real.'
  },
  {
    id: 'r6',
    title: 'Analista de Métricas e Insights Académicos',
    tool: 'Claude',
    description: 'Analiza bases de datos o informes de rendimiento académico para sugerir mejoras estructuradas.',
    body: 'Actúa como un analista de datos de rendimiento estudiantil y diseño curricular. Voy a proporcionarte una tabla o informe con calificaciones y métricas de asistencia. Analiza la información y extrae:\n1. Los 3 hallazgos (insights) más significativos respecto al rendimiento general.\n2. Identificación de posibles factores de riesgo (ej. correlación entre asistencia y bajas notas).\n3. Propuesta de 3 estrategias de intervención pedagógica aplicables para revertir los resultados. Aquí están los datos: [Insertar datos aquí]'
  }
];

const WRITING_PROMPTS: PromptItem[] = [
  {
    id: 'w1',
    title: 'Revisor y Co-Piloto de Tesis / Borradores',
    tool: 'ChatGPT / Claude',
    description: 'Revisa la coherencia lógica de tus escritos académicos sin alterar tu autoría original.',
    body: 'Actúa como un revisor de tesis y tutor de redacción académica. Voy a proporcionarte un fragmento de mi borrador escrito. Analiza y evalúa:\n1. Coherencia conceptual y flujo argumental.\n2. Calidad de la transición gramatical entre párrafos.\n3. Exceso de jerga o redundancias.\nImportante: No reescribas el fragmento por mí, para mantener la integridad de mi autoría. En su lugar, bríndame críticas estructuradas, ejemplos con analogías de cómo mejorarlo y sugiere qué partes necesitan evidencias científicas de respaldo. Aquí está mi fragmento: [Insertar texto aquí]'
  },
  {
    id: 'w2',
    title: 'Mejorador de Tono y Precisión Académica',
    tool: 'Claude / DeepL Write',
    description: 'Transforma una idea redactada de manera informal en texto académico formal en inglés técnico o español formal.',
    body: 'Reescribe el siguiente texto para que cumpla con los estándares de publicación de una revista científica internacional (estilo académico, formal, objetivo y preciso). Asegúrate de:\n1. Usar verbos de acción fuertes y evitar la primera persona singular o plural.\n2. Reemplazar adjetivos imprecisos (ej. "muy grande", "hizo mucho daño") por lenguaje cuantitativo o formal (ej. "sustancial", "impactó significativamente").\n3. Mantener exactamente el significado científico original. Aquí está mi texto: [Insertar texto aquí]'
  },
  {
    id: 'w3',
    title: 'Iniciación de Idiomas desde Cero',
    tool: 'Gemini',
    description: 'Estructura un plan inicial para aprender vocabulario y fonética básica en un idioma extranjero.',
    body: 'Quiero aprender las bases fundamentales de [Insertar idioma aquí] desde cero. Estructura una lección introductoria que incluya:\n1. 5 frases esenciales para el día a día con su respectiva traducción y una guía simplificada de pronunciación fonética.\n2. La explicación gramatical más importante que deba entender hoy.\n3. Un pequeño reto conversacional interactivo para que yo responda y tú evalúes mi respuesta.'
  },
  {
    id: 'w4',
    title: 'Creador de Acrónimos y Mnemotecnias',
    tool: 'TextFX / ChatGPT',
    description: 'Diseña reglas mnemotécnicas eficaces para recordar listas de términos o clasificaciones complejas.',
    body: 'Tengo que memorizar los siguientes términos en orden: [Insertar términos aquí]. Diseña 3 reglas mnemotécnicas creativas para facilitarme la memorización. Por ejemplo, crea un acrónimo llamativo (formando una palabra con las iniciales) o asócialo con una historia breve o símiles cotidianos muy expresivos.'
  },
  {
    id: 'w5',
    title: 'Locución y Narración Expresiva',
    tool: 'ElevenLabs',
    description: 'Diseña narraciones expresivas ajustando pausas y etiquetas de modulación emocional.',
    body: 'Redacta un guion de locución de 60 segundos para mi presentación académica sobre [Insertar tema aquí]. Utiliza etiquetas y marcas de puntuación estratégicas (como puntos suspensivos, comas y guiones de diálogo) para indicarle al modelo de voz de ElevenLabs cuándo hacer pausas dramáticas, cambiar el tono de voz de formal a conversacional, e infundir entusiasmo explicativo. Añade notas breves entre corchetes para guiar la interpretación de la voz.'
  }
];

const STUDY_PROMPTS: PromptItem[] = [
  {
    id: 's1',
    title: 'Explicador de Conceptos Complejos con Analogías',
    tool: 'Gemini / Claude',
    description: 'Traduce teorías densas o fórmulas abstractas en explicaciones comprensibles utilizando comparaciones de la vida real.',
    body: 'Quiero que me expliques el concepto de [Insertar tema complejo aquí] de manera ultra-sencilla. Utiliza una analogía del mundo real o cotidiana para describirlo. Estructura la explicación en:\n1. Definición en un solo enunciado amigable.\n2. La analogía descriptiva detallada.\n3. Un caso práctico de cómo este concepto se aplica en su campo de estudio.\nEvita el lenguaje técnico abstracto sin definir previamente.'
  },
  {
    id: 's2',
    title: 'Generador de Tarjetas de Estudio (Active Recall)',
    tool: 'ChatGPT / Gemini',
    description: 'Crea preguntas clave y respuestas tipo flashcard sobre cualquier lectura densa para autoevaluación.',
    body: 'Actúa como un diseñador de material educativo. Basándote en el siguiente texto de estudio, genera un listado de 10 tarjetas de memoria (flashcards) para autoevaluación (Active Recall). Para cada tarjeta, proporciona:\n1. Una pregunta conceptual o analítica directa que ponga a prueba mi comprensión profunda (no simple memorización de fechas).\n2. La respuesta correcta explicada de forma concisa (máximo 3 frases).\nTexto de estudio: [Insertar texto aquí]'
  },
  {
    id: 's3',
    title: 'Depurador y Explicador de Scripts de Programación',
    tool: 'Cursor / Claude / STEM',
    description: 'Identifica errores en códigos (Python, R, MATLAB) y te explica el flujo lógico de la solución paso a paso.',
    body: 'Analiza el siguiente script de código que ha arrojado un error al ejecutarlo. Realiza las siguientes tareas:\n1. Identifica la línea exacta del error y explica brevemente por qué falla (la causa raíz).\n2. Proporciona el código corregido y optimizado.\n3. Explica el flujo lógico del código corregido como si fueras un tutor de programación, detallando las funciones clave utilizadas.\nCódigo con error: [Insertar código y mensaje de error aquí]'
  },
  {
    id: 's4',
    title: 'Tutor de Matemáticas y Práctica Interactiva',
    tool: 'ChatGPT',
    description: 'Explica fórmulas complejas de forma sencilla y provee ejercicios interactivos con retroalimentación paso a paso.',
    body: 'Actúa como un profesor de matemáticas empático y didáctico. Voy a darte un concepto matemático o una ecuación que no entiendo (por ejemplo: ecuaciones de segundo grado). Explícamelo de forma paso a paso con una analogía sencilla. Luego, propónme 3 ejercicios de menor a mayor dificultad para resolver. No me des las respuestas de inmediato; pídeme que resuelva la primera y espera mi respuesta para darme feedback antes de pasar a la siguiente.'
  },
  {
    id: 's5',
    title: 'Profesor Especializado en Ciencias Complejas',
    tool: 'Gemini',
    description: 'Diseñado para explicar conceptos abstractos de física o química mediante simulaciones mentales.',
    body: 'Tu único idioma es el español y debes actuar como un profesor de física especializado. Explícame el concepto de [Insertar concepto científico aquí] de manera que pueda visualizarlo mentalmente. Crea un experimento mental o una simulación conceptual paso a paso que ilustre la teoría en acción. Al final, hazme una pregunta de reflexión para verificar que he comprendido la lógica detrás del fenómeno.'
  },
  {
    id: 's6',
    title: 'Creación de Juegos Interactivos de Aprendizaje',
    tool: 'Claude',
    description: 'Transforma un texto largo o libro en un juego de preguntas dinámico para repasar.',
    body: 'Voy a proporcionarte el texto de mi material de estudio. Tu tarea es analizarlo y diseñar un juego de preguntas interactivo de tipo \'Elige tu propia aventura\' o un cuestionario gamificado de 5 preguntas sobre la lectura. Para cada pregunta, ofrece 3 opciones de respuesta lógica pero solo una correcta. Brinda una explicación detallada del \'por qué\' es correcta solo después de que yo seleccione mi respuesta. Aquí está el texto: [Insertar texto de estudio aquí]'
  },
  {
    id: 's7',
    title: 'Estructurador de Campus de Aprendizaje Gamificado',
    tool: 'Grok',
    description: 'Transforma apuntes o PDFs densos en un temario estructurado interactivo con misiones.',
    body: 'Toma la siguiente información densa y transfórmala en un mini campus de aprendizaje interactivo estructurado por \'niveles\' o \'misiones\'. Para cada nivel, proporciona:\n1. El \'Concepto Clave\' resumido en un párrafo breve e impactante.\n2. La \'Misión\': Un reto práctico o pregunta analítica que debo resolver para avanzar al siguiente nivel.\nComienza describiendo el mapa general del campus y la primera misión. Aquí está la información: [Insertar información aquí]'
  },
  {
    id: 's8',
    title: 'Tutor de Memorización con Tarjetas Didácticas',
    tool: 'PDFelement / Lumi',
    description: 'Genera tarjetas de estudio con preguntas desafiantes a partir de fragmentos difíciles de recordar.',
    body: 'Actúa como un preparador de exámenes utilizando tarjetas didácticas (flashcards). A partir del siguiente texto, genera un conjunto de 5 flashcards con preguntas y respuestas enfocadas en los detalles y datos críticos que suelen olvidarse con facilidad. Las preguntas deben requerir un esfuerzo activo de recuperación de memoria. Aquí está el fragmento del documento: [Insertar texto del documento aquí]'
  },
  {
    id: 's9',
    title: 'Diseñador de Evaluaciones de Opción Múltiple',
    tool: 'ChatGPT',
    description: 'Genera exámenes tipo test con preguntas claras, distractores lógicos y hoja de respuestas.',
    body: 'Diseña un examen estructurado de 10 preguntas de selección múltiple sobre la materia: [Insertar materia o tema]. Cada pregunta debe tener 4 opciones (A, B, C, D). Asegúrate de que los distractores sean lógicos y requieran comprensión real (evita opciones absurdas). Al final del examen, incluye la clave de respuestas correctas con una breve justificación de una frase para cada una.'
  },
  {
    id: 's10',
    title: 'Automatizador de Flujos y Asistentes Educativos',
    tool: 'Make / ChatGPT',
    description: 'Diseña flujos No-Code que conecten hojas de cálculo con correos electrónicos automatizados con IA.',
    body: 'Quiero estructurar una automatización en Make.com que optimice mis tareas de docencia. Describe de forma detallada e instructiva los pasos para configurar un flujo de trabajo (scenario) que:\n1. Se active cuando se agregue una nueva fila con la consulta de un alumno en una hoja de Google Sheets.\n2. Envíe la consulta a la API de OpenAI (usando un prompt del rol de tutor empático) para redactar una propuesta de respuesta.\n3. Guarde el borrador de la respuesta en una columna de la hoja de cálculo y me envíe una notificación por Gmail para mi aprobación manual.'
  },
  {
    id: 's11',
    title: 'Compositor de Canciones Mnemotécnicas',
    tool: 'Suno / Udio',
    description: 'Crea letras de canciones estructuradas con rimas ingeniosas sobre conceptos complejos para facilitar la memorización.',
    body: 'Quiero componer una canción en Suno para memorizar el concepto de [Insertar tema/lista de términos aquí]. Escribe una letra estructurada en: Intro, Estrofa 1, Coro (estribillo pegadizo que repita la regla mnemotécnica), Estrofa 2, Coro y Outro. Usa rimas asonantes o consonantes marcadas y un ritmo poético claro. Especifica el estilo musical sugerido (ej. Synthwave retro, Rap didáctico, Rock acústico) al principio de la letra.'
  },
  {
    id: 's12',
    title: 'Desglose Lógico de Algoritmos y Matemáticas',
    tool: 'DeepSeek-R1',
    description: 'Estructura un proceso de razonamiento reflexivo para entender la lógica de teoremas o algoritmos matemáticos.',
    body: 'Actúa como un tutor analítico de ciencias STEM. Explícame el algoritmo o teorema: [Insertar teorema/algoritmo aquí]. Tu explicación debe desglosarse en:\n1. El \'Pensamiento Reflexivo\': Explica la cadena lógica interna y cómo se llegó a esa solución.\n2. La \'Demostración de Concepto\': Un ejemplo práctico con números sencillos resuelto paso a paso.\n3. El \'Caso de Borde\': Qué escenarios especiales o límites matemáticos pueden hacer que falle.'
  },
  {
    id: 's13',
    title: 'Dirección Cinematográfica y Consistencia de Escenas',
    tool: 'Runway / Sora',
    description: 'Genera prompts descriptivos avanzados para tomas cinematográficas con movimientos de cámara precisos.',
    body: 'Diseña un prompt de generación de video con IA para ilustrar una escena de [Insertar concepto o escena académica aquí]. Estructura el prompt en inglés con los siguientes componentes:\n1. Subject (Sujeto y descripción del personaje/objeto).\n2. Environment (Iluminación volumétrica, paleta de colores slate y violeta, fondo de biblioteca moderna).\n3. Camera Movement (Movimiento de cámara exacto: slow dolly in, panning, lens flare).\n4. Style and Render Quality (Estilo cinematográfico, hyperrealistic, octane render, 8k, photorealistic).'
  }
];

export default function PromptsPage() {
  const [activeTab, setActiveTab] = useState<'research' | 'writing' | 'study'>('research');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = (id: string, text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const getActivePrompts = () => {
    switch (activeTab) {
      case 'research': return RESEARCH_PROMPTS;
      case 'writing': return WRITING_PROMPTS;
      case 'study': return STUDY_PROMPTS;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col min-h-screen">
      
      {/* Navigation / Header */}
      <header className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-16">
        <Link href="/" className="flex items-center gap-2 text-sm text-text-sec hover:text-white transition-colors group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Volver al Directorio
        </Link>
        <div className="flex items-center gap-3">
          <img src="/uoh_logo_blanco.svg" alt="Universidad de O'Higgins" className="h-6 opacity-90 hover:opacity-100 transition-opacity" />
          <div className="hidden sm:block w-px h-5 bg-white/10 mx-2" />
          <span className="text-2xl font-heading font-medium tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-text-sec select-none">
            AI Lab
          </span>
        </div>
      </header>

      {/* Hero Title */}
      <section className="flex flex-col items-center text-center mt-6 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-text-sec mb-4">
          <Sparkles className="w-3.5 h-3.5 text-accent-cyan animate-pulse" />
          Prompts e Instrucciones Listas
        </div>
        <h1 className="text-4xl md:text-6xl font-heading font-medium text-white tracking-tight mb-6 max-w-4xl">
          Panel de Prompts <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-violet to-accent-cyan">Académicos</span>
        </h1>
        <p className="text-lg text-text-sec mb-10 max-w-2xl leading-relaxed">
          Copia y pega estas instrucciones prediseñadas en tus herramientas de Inteligencia Artificial para potenciar tu estudio, agilizar la lectura de artículos científicos y optimizar la redacción de tu tesis.
        </p>

        {/* Tab Controls (Styled like Category Pills in Hero) */}
        <div className="flex flex-wrap items-center justify-center gap-2 w-full max-w-3xl">
          <button
            onClick={() => setActiveTab('research')}
            aria-label="Ver prompts de investigación"
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border focus-visible:outline-none focus:ring-2 focus:ring-accent-cyan ${activeTab === 'research' ? 'bg-accent-violet border-accent-violet text-white shadow-[0_0_15px_rgba(0,117,201,0.35)]' : 'bg-transparent border-white/10 text-text-sec hover:bg-white/5 hover:text-white'}`}
          >
            <BookOpen className="w-4 h-4" />
            Investigación y Lectura
          </button>
          <button
            onClick={() => setActiveTab('writing')}
            aria-label="Ver prompts de redacción"
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border focus-visible:outline-none focus:ring-2 focus:ring-accent-cyan ${activeTab === 'writing' ? 'bg-accent-violet border-accent-violet text-white shadow-[0_0_15px_rgba(0,117,201,0.35)]' : 'bg-transparent border-white/10 text-text-sec hover:bg-white/5 hover:text-white'}`}
          >
            <ClipboardList className="w-4 h-4" />
            Redacción y Estilo
          </button>
          <button
            onClick={() => setActiveTab('study')}
            aria-label="Ver prompts de estudio activo"
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border focus-visible:outline-none focus:ring-2 focus:ring-accent-cyan ${activeTab === 'study' ? 'bg-accent-violet border-accent-violet text-white shadow-[0_0_15px_rgba(0,117,201,0.35)]' : 'bg-transparent border-white/10 text-text-sec hover:bg-white/5 hover:text-white'}`}
          >
            <GraduationCap className="w-4 h-4" />
            Estudio Activo y STEM
          </button>
        </div>
      </section>

      {/* Prompts Grid (Matching Directory Grid layout) */}
      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
        {getActivePrompts().map((prompt) => (
          <div key={prompt.id} className="glass-card rounded-2xl p-6 relative flex flex-col items-start">
            <div className="flex justify-between items-start w-full mb-3 gap-2">
              <h3 className="text-xl font-heading font-medium text-white leading-snug">{prompt.title}</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/20 shrink-0">
                {prompt.tool}
              </span>
            </div>
            
            <p className="text-text-sec text-sm flex-grow mb-4 leading-relaxed">{prompt.description}</p>
            
            <div className="relative w-full group mt-auto">
              <pre className="bg-[#050508] border border-white/5 rounded-xl p-4 font-mono text-[11px] text-accent-cyan overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-48 select-all scrollbar-thin">
                {prompt.body}
              </pre>
              
              <button
                onClick={() => copyToClipboard(prompt.id, prompt.body)}
                className={`absolute top-2 right-2 p-1.5 rounded-lg border transition-all duration-200 focus-visible:outline-none focus:ring-2 focus:ring-accent-cyan ${copiedId === prompt.id ? 'bg-safe border-safe text-primary' : 'bg-card border-white/10 text-text-sec hover:text-white hover:border-white/25'}`}
                title="Copiar prompt al portapapeles"
                aria-label="Copiar prompt al portapapeles"
              >
                {copiedId === prompt.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        ))}
      </main>

    </div>
  );
}
