import type { ToolId } from '../types';
import type { ToolGuideContent } from './seoGuidesPart1';

export const TOOL_GUIDES_PART2: Partial<Record<ToolId, ToolGuideContent>> = {
  // C. TEXT
  'text-words': {
    overview: {
      es: 'Analiza en tiempo real cualquier texto para obtener el número exacto de palabras, oraciones, párrafos y tiempo estimado de lectura según velocidad media de lectura silenciosa y en voz alta.',
      en: 'Analyze any passage in real time to get exact word counts, sentence totals, paragraph counts, and estimated silent or spoken reading times.',
    },
    steps: {
      es: [
        'Escribe directamente o pega tu ensayo, artículo o guion en el cuadro de texto.',
        'Consulta al instante los contadores superiores y el tiempo estimado de lectura.',
        'Usa los botones rápidos para copiar estadísticas o limpiar el área de trabajo.',
      ],
      en: [
        'Type directly or paste your essay, article, or script into the editor.',
        'Check the live counters and reading time estimates right away.',
        'Copy your text or reset the editor with one tap when finished.',
      ],
    },
    tips: {
      es: [
        'Ideal para trabajos escolares con límite estricto de palabras y guiones de presentaciones con tiempo medido.',
      ],
      en: [
        'Great for essays with strict word limits and timed presentation scripts.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Cómo calcula el tiempo de lectura?',
          en: 'How is reading time calculated?',
        },
        a: {
          es: 'Se estima a partir de un ritmo promedio de ~200 palabras por minuto para lectura habitual.',
          en: 'It is estimated using a standard average reading pace of roughly 200 words per minute.',
        },
      },
      {
        q: {
          es: '¿Se guarda lo que escribo en servidores externos?',
          en: 'Is what I type saved on external servers?',
        },
        a: {
          es: 'No, el conteo se realiza íntegramente en la memoria local de tu navegador.',
          en: 'No, counting runs completely inside your browser memory.',
        },
      },
    ],
    relatedIds: ['text-chars', 'text-spell', 'text-clean'],
  },
  'text-chars': {
    overview: {
      es: 'Mide con precisión cuántos caracteres tiene tu texto contando espacios y sin espacios, junto con indicadores prácticos para límites de redes sociales y meta descripciones SEO.',
      en: 'Measure exact character counts both with and without spaces, alongside helpful progress indicators for social media posts and SEO snippets.',
    },
    steps: {
      es: [
        'Pega o redacta tu mensaje, título o descripción.',
        'Observa el conteo con espacios, sin espacios y líneas.',
        'Ajusta el texto hasta encajar dentro del límite de la plataforma que necesites.',
      ],
      en: [
        'Paste or write your post, title, or description.',
        'Inspect characters with spaces, without spaces, and total lines.',
        'Trim or expand your copy to fit your target platform limit.',
      ],
    },
    tips: {
      es: [
        'Mantén las meta descripciones entre 120 y 160 caracteres para que no se recorten en Google.',
      ],
      en: [
        'Keep SEO meta descriptions between 120 and 160 characters to avoid search snippet truncation.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Los saltos de línea cuentan como caracteres?',
          en: 'Do line breaks count toward character totals?',
        },
        a: {
          es: 'Sí en el conteo total con espacios; en el conteo sin espacios se excluyen espacios y saltos.',
          en: 'Yes in the total with-spaces metric; the without-spaces figure strips whitespace and line breaks.',
        },
      },
      {
        q: {
          es: '¿Sirve para revisar límites de X, SMS y anuncios?',
          en: 'Is it useful for X, SMS, and ad copy limits?',
        },
        a: {
          es: 'Sí, puedes ver en tiempo real cuánto falta para alcanzar los límites habituales.',
          en: 'Yes, you can watch common character thresholds update live as you edit.',
        },
      },
    ],
    relatedIds: ['text-words', 'text-case', 'text-spell'],
  },
  'text-spell': {
    overview: {
      es: 'Revisa textos en español e inglés para detectar errores ortográficos comunes, palabras duplicadas seguidas y problemas básicos de espaciado antes de publicar o enviar un correo.',
      en: 'Scan Spanish or English text for frequent misspellings, accidental repeated words, and spacing/punctuation mistakes before sending or publishing.',
    },
    steps: {
      es: [
        'Elige el idioma de revisión (Español o English) y pega tu texto.',
        'Analiza las sugerencias detectadas en la lista inferior.',
        'Aplica cada corrección con un toque o copia el texto revisado.',
      ],
      en: [
        'Choose your checking language (Spanish or English) and paste your copy.',
        'Review the highlighted suggestions listed below the editor.',
        'Apply individual fixes in one tap or copy the polished text.',
      ],
    },
    tips: {
      es: [
        'Funciona también sin internet gracias a su diccionario integrado de errores frecuentes.',
      ],
      en: [
        'Works even offline thanks to its built-in dictionary of common typos and double words.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Detecta palabras repetidas seguidas como "el el"?',
          en: 'Does it catch accidental doubled words like "the the"?',
        },
        a: {
          es: 'Sí, identifica repeticiones consecutivas y permite eliminarlas rápidamente.',
          en: 'Yes, it flags consecutive duplicate words so you can clean them up quickly.',
        },
      },
      {
        q: {
          es: '¿Funciona en ambos idiomas?',
          en: 'Does it support both languages?',
        },
        a: {
          es: 'Sí, incluye reglas básicas independientes para español e inglés.',
          en: 'Yes, it provides dedicated basic checking rules for both Spanish and English.',
        },
      },
    ],
    relatedIds: ['text-clean', 'text-words', 'text-case'],
  },
  'text-case': {
    overview: {
      es: 'Cambia instantáneamente el formato de letras entre MAYÚSCULAS, minúsculas, Tipo Título, Formato Oración o alternado sin tener que volver a escribir nada.',
      en: 'Instantly switch text between UPPERCASE, lowercase, Title Case, Sentence case, and alternating styles without retyping a single word.',
    },
    steps: {
      es: [
        'Pega o escribe el texto que quieres transformar.',
        'Pulsa el botón del estilo de mayúsculas o minúsculas deseado.',
        'Copia el texto convertido al portapapeles con un clic.',
      ],
      en: [
        'Paste or type the text you want to convert.',
        'Tap the desired case transformation button.',
        'Copy the converted output to your clipboard in one tap.',
      ],
    },
    tips: {
      es: [
        'Muy útil cuando escribiste un párrafo con Bloq Mayús activado por accidente.',
      ],
      en: [
        'Lifesaver when you accidentally typed a whole paragraph with Caps Lock enabled.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Respeta tildes y caracteres en español como la ñ?',
          en: 'Does it preserve accented letters and special characters?',
        },
        a: {
          es: 'Sí, convierte correctamente vocales acentuadas y ñ entre mayúsculas y minúsculas.',
          en: 'Yes, accented characters and non-ASCII letters transform cleanly.',
        },
      },
      {
        q: {
          es: '¿Puedo aplicar varias transformaciones seguidas?',
          en: 'Can I preview multiple case styles in a row?',
        },
        a: {
          es: 'Sí, puedes probar cada botón al instante y deshacer o limpiar cuando quieras.',
          en: 'Yes, switch between styles immediately and copy whichever fits best.',
        },
      },
    ],
    relatedIds: ['text-clean', 'text-words', 'prod-listgen'],
  },
  'text-clean': {
    overview: {
      es: 'Depura textos copiados desde PDF, correos o páginas web eliminando espacios múltiples, tabulaciones sobrantes y líneas vacías repetidas.',
      en: 'Clean up messy text copied from PDFs, emails, or web pages by collapsing duplicate spaces, stray tabs, and excessive blank lines.',
    },
    steps: {
      es: [
        'Pega el texto desordenado en el cuadro principal.',
        'Activa las opciones de limpieza (espacios dobles, saltos de línea, bordes).',
        'Copia el resultado limpio listo para usar.',
      ],
      en: [
        'Paste your messy text into the input area.',
        'Apply cleanup actions for extra spaces, line breaks, or leading/trailing whitespace.',
        'Copy the tidy text back to your clipboard.',
      ],
    },
    tips: {
      es: [
        'Excelente complemento tras copiar fragmentos desde el Visor y extractor de texto.',
      ],
      en: [
        'A great companion right after copying passages from the Document Reader tool.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Elimina también espacios al inicio y al final de cada línea?',
          en: 'Does it also trim leading and trailing spaces on each line?',
        },
        a: {
          es: 'Sí, limpia los márgenes invisibles de cada línea para dejar el formato uniforme.',
          en: 'Yes, it trims stray leading and trailing whitespace cleanly.',
        },
      },
      {
        q: {
          es: '¿Puedo juntar todas las líneas en un solo párrafo?',
          en: 'Can I collapse line breaks into a single paragraph?',
        },
        a: {
          es: 'Sí, incluye opción para unificar saltos de línea cuando copias desde columnas de PDF.',
          en: 'Yes, you can normalize line breaks when copying text out of multi-column PDFs.',
        },
      },
    ],
    relatedIds: ['text-spell', 'text-case', 'doc-inspect'],
  },
  'text-random': {
    overview: {
      es: 'Genera párrafos Lorem Ipsum clásicos o texto de muestra natural en español e inglés para maquetas web, presentaciones o pruebas de diseño sin distraer al lector.',
      en: 'Generate classic Lorem Ipsum or natural sample paragraphs in Spanish and English for web mockups, slide templates, and layout testing.',
    },
    steps: {
      es: [
        'Selecciona el estilo (Lorem Ipsum, español o inglés) y la cantidad de párrafos.',
        'Pulsa generar para crear un nuevo bloque de texto.',
        'Copia el resultado con un toque para pegarlo en tu diseño.',
      ],
      en: [
        'Pick your text style (Lorem Ipsum, Spanish, or English) and paragraph count.',
        'Click generate to produce a fresh sample block.',
        'Copy the output in one tap for your mockup or layout.',
      ],
    },
    tips: {
      es: [
        'Probar tus diseños con texto en español real ayuda a prever saltos de línea y longitudes reales.',
      ],
      en: [
        'Testing layouts with realistic natural sentences helps catch wrapping issues early.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Puedo elegir cuántos párrafos generar?',
          en: 'Can I pick how many paragraphs to generate?',
        },
        a: {
          es: 'Sí, puedes ajustar el número de párrafos antes de copiarlos.',
          en: 'Yes, adjust the paragraph count freely before copying.',
        },
      },
      {
        q: {
          es: '¿El texto generado es libre de uso?',
          en: 'Is the generated sample text free to use anywhere?',
        },
        a: {
          es: 'Sí, puedes utilizarlo en cualquier proyecto personal, educativo o comercial.',
          en: 'Yes, use it freely in personal, academic, or commercial prototypes.',
        },
      },
    ],
    relatedIds: ['text-words', 'dig-random', 'prod-notes'],
  },

  // D. CALCULATORS
  'calc-basic': {
    overview: {
      es: 'Calculadora aritmética rápida y clara para operaciones diarias como sumas, restas, multiplicaciones, divisiones y porcentajes, con cinta de historial reciente y soporte de teclado físico.',
      en: 'Fast, clean everyday calculator for addition, subtraction, multiplication, division, and percentages, complete with a recent tape history and keyboard shortcuts.',
    },
    steps: {
      es: [
        'Introduce números y operadores con los botones táctiles o tu teclado.',
        'Pulsa "=" o Enter para evaluar el resultado.',
        'Consulta las últimas operaciones en la lista inferior o reutilízalas.',
      ],
      en: [
        'Enter numbers and operators via the on-screen keypad or your keyboard.',
        'Tap "=" or press Enter to compute the result.',
        'Review recent calculations in the history tape below.',
      ],
    },
    tips: {
      es: [
        'Usa la tecla Backspace para corregir un dígito sin borrar toda la cuenta.',
      ],
      en: [
        'Press Backspace to fix a single digit without clearing your current expression.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Funciona con el teclado numérico de la computadora?',
          en: 'Does it work with a physical keyboard?',
        },
        a: {
          es: 'Sí, puedes teclear números, operadores (+, -, *, /), Enter y Escape directamente.',
          en: 'Yes, numbers, operators (+, -, *, /), Enter, and Escape work natively.',
        },
      },
      {
        q: {
          es: '¿Guarda las operaciones anteriores?',
          en: 'Does it remember recent operations?',
        },
        a: {
          es: 'Sí, muestra una cinta visual con tus cálculos recientes de la sesión.',
          en: 'Yes, it keeps a visible calculation tape during your session.',
        },
      },
    ],
    relatedIds: ['calc-scientific', 'calc-percent', 'calc-discount'],
  },
  'calc-scientific': {
    overview: {
      es: 'Evalúa expresiones matemáticas completas con paréntesis, trigonometría (seno, coseno, tangente), logaritmos, exponentes, raíces cuadradas y constantes pi y e.',
      en: 'Evaluate full mathematical expressions with parentheses, trigonometry (sin, cos, tan), logarithms, exponents, square roots, and constants pi and e.',
    },
    steps: {
      es: [
        'Elige el modo angular adecuado: Grados (DEG) o Radianes (RAD).',
        'Construye tu expresión usando funciones científicas y paréntesis.',
        'Pulsa calcular para ver el resultado exacto con alta precisión.',
      ],
      en: [
        'Select your angle mode: Degrees (DEG) or Radians (RAD).',
        'Build your expression with scientific functions and parentheses.',
        'Evaluate to get an accurate numeric result immediately.',
      ],
    },
    tips: {
      es: [
        'Comprueba siempre si estás en DEG o RAD antes de evaluar funciones trigonométricas.',
      ],
      en: [
        'Always verify whether DEG or RAD is active before evaluating trigonometric functions.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Cómo alterno entre grados y radianes?',
          en: 'How do I switch between degrees and radians?',
        },
        a: {
          es: 'Toca el selector DEG / RAD ubicado en la parte superior de la calculadora.',
          en: 'Tap the DEG / RAD toggle right at the top of the calculator.',
        },
      },
      {
        q: {
          es: '¿Soporta expresiones largas con paréntesis?',
          en: 'Does it handle nested parentheses?',
        },
        a: {
          es: 'Sí, evalúa expresiones completas respetando la jerarquía matemática estándar.',
          en: 'Yes, it parses full expressions following standard operator precedence.',
        },
      },
    ],
    relatedIds: ['calc-basic', 'conv-units', 'calc-percent'],
  },
  'calc-percent': {
    overview: {
      es: 'Resuelve al instante los tres cálculos de porcentaje más habituales: cuánto es el X% de Y, qué porcentaje representa X respecto a Y, y el aumento o caída porcentual entre dos cifras.',
      en: 'Solve the three most common percentage questions instantly: what is X% of Y, what percent X is of Y, and percentage increase or decrease between two values.',
    },
    steps: {
      es: [
        'Selecciona el tipo de cálculo porcentual que necesitas.',
        'Introduce los dos valores numéricos correspondientes.',
        'Lee el resultado actualizado automáticamente sin pulsar botones extra.',
      ],
      en: [
        'Pick the percentage calculation mode you need.',
        'Enter the two numbers.',
        'Read the live result calculated automatically.',
      ],
    },
    tips: {
      es: [
        'Útil para comparar crecimientos de ventas, notas académicas e incrementos de precios.',
      ],
      en: [
        'Handy for tracking sales growth, exam grades, and price changes.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Calcula tanto subidas como bajadas porcentuales?',
          en: 'Does it calculate both percentage increases and decreases?',
        },
        a: {
          es: 'Sí, el modo de variación indica si el cambio fue positivo o negativo y en qué porcentaje.',
          en: 'Yes, the change mode reports both positive increases and negative drops.',
        },
      },
      {
        q: {
          es: '¿Admite decimales?',
          en: 'Does it support decimal numbers?',
        },
        a: {
          es: 'Sí, puedes introducir valores con decimales en cualquier campo.',
          en: 'Yes, decimals are supported in every input.',
        },
      },
    ],
    relatedIds: ['calc-discount', 'calc-tip', 'calc-basic'],
  },
  'calc-discount': {
    overview: {
      es: 'Calcula el precio final de un producto rebajado, el monto exacto que ahorras y, si lo necesitas, suma el porcentaje de impuesto local o IVA en una sola vista.',
      en: 'Compute the final sale price of any discounted item, your exact savings, and optional local sales tax or VAT in one clear view.',
    },
    steps: {
      es: [
        'Ingresa el precio original antes del descuento.',
        'Define el porcentaje de descuento (o usa accesos rápidos comunes).',
        'Añade opcionalmente el porcentaje de impuesto para ver el total a pagar.',
      ],
      en: [
        'Enter the original ticket price.',
        'Set the discount percentage or tap a quick preset.',
        'Optionally add your local tax rate to view the final checkout total.',
      ],
    },
    tips: {
      es: [
        'Revisa cuánto ahorras en dinero real antes de pasar por caja en temporada de ofertas.',
      ],
      en: [
        'Double-check exact dollar savings before heading to checkout during sales.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿El impuesto se aplica sobre el precio ya rebajado?',
          en: 'Is tax applied to the discounted subtotal?',
        },
        a: {
          es: 'Sí, primero descuenta la rebaja y sobre el subtotal resultante suma el impuesto indicado.',
          en: 'Yes, the discount is deducted first and optional tax is applied to the discounted price.',
        },
      },
      {
        q: {
          es: '¿Puedo dejar el impuesto en 0% si ya está incluido?',
          en: 'Can I leave tax at 0% if prices already include VAT?',
        },
        a: {
          es: 'Claro, con el impuesto en 0% obtienes directamente el precio con el descuento aplicado.',
          en: 'Yes, keeping tax at 0% gives you the pure discounted price.',
        },
      },
    ],
    relatedIds: ['calc-percent', 'calc-tip', 'conv-currency'],
  },
  'calc-tip': {
    overview: {
      es: 'Calcula fácilmente la propina según el porcentaje elegido y divide el importe total (cuenta + propina) equitativamente entre cualquier número de comensales.',
      en: 'Quickly calculate tip amounts based on your preferred percentage and split the full total evenly across any number of guests.',
    },
    steps: {
      es: [
        'Escribe el importe total de la cuenta.',
        'Elige un porcentaje de propina (10%, 15%, 18%, 20% o personalizado).',
        'Indica cuántas personas comparten la cuenta para ver cuánto paga cada una.',
      ],
      en: [
        'Enter the bill amount.',
        'Select a tip percentage (10%, 15%, 18%, 20%, or custom).',
        'Set the number of people sharing the bill to see each person’s share.',
      ],
    },
    tips: {
      es: [
        'Muestra desglosado tanto la propina por persona como el total individual.',
      ],
      en: [
        'Displays both tip per person and total per guest clearly.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Puedo escribir un porcentaje distinto a los botones rápidos?',
          en: 'Can I enter a custom tip percentage?',
        },
        a: {
          es: 'Sí, puedes ajustar cualquier porcentaje manualmente.',
          en: 'Yes, you can enter any custom percentage you prefer.',
        },
      },
      {
        q: {
          es: '¿Funciona si solo paga una persona?',
          en: 'Does it work for a single payer too?',
        },
        a: {
          es: 'Sí, dejando 1 persona te muestra la propina y el total único de la cuenta.',
          en: 'Yes, leaving the split at 1 person shows the total tip and bill.',
        },
      },
    ],
    relatedIds: ['calc-percent', 'calc-discount', 'conv-currency'],
  },
  'calc-bmi': {
    overview: {
      es: 'Calcula el Índice de Masa Corporal (IMC) a partir de tu peso y estatura en unidades métricas (kg/cm) o imperiales (lb/ft-in). Se presenta exclusivamente como referencia matemática informativa y no constituye diagnóstico médico.',
      en: 'Compute Body Mass Index (BMI) from weight and height in metric (kg/cm) or imperial (lb/ft-in) units. Provided strictly as an informational formula reference, not medical advice or diagnosis.',
    },
    steps: {
      es: [
        'Elige sistema métrico (kilogramos y centímetros) o imperial (libras y pies/pulgadas).',
        'Introduce tu peso y estatura actuales.',
        'Consulta el valor calculado y la categoría de referencia estándar.',
      ],
      en: [
        'Choose metric (kg and cm) or imperial (lbs and ft/in) units.',
        'Enter weight and height.',
        'View the calculated BMI value and standard reference range.',
      ],
    },
    tips: {
      es: [
        'El IMC no distingue entre masa muscular y grasa corporal; consulta siempre con un profesional de la salud.',
      ],
      en: [
        'BMI does not distinguish muscle mass from body fat; always consult a healthcare professional for personal guidance.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Esta calculadora sustituye una valoración médica?',
          en: 'Does this calculator replace medical evaluation?',
        },
        a: {
          es: 'No. Es únicamente una herramienta informativa basada en la fórmula estándar peso / estatura².',
          en: 'No. It is strictly an informational calculation using the standard weight / height² formula.',
        },
      },
      {
        q: {
          es: '¿Puedo alternar entre kilos y libras?',
          en: 'Can I switch between kilograms and pounds?',
        },
        a: {
          es: 'Sí, admite tanto sistema métrico como imperial.',
          en: 'Yes, both metric and imperial inputs are built in.',
        },
      },
    ],
    relatedIds: ['conv-weight', 'conv-length', 'calc-basic'],
  },

  // E. CONVERTERS
  'conv-units': {
    overview: {
      es: 'Conversor multipropósito para transformar magnitudes físicas de velocidad (km/h, mph, m/s, nudos), área (m², ha, km², acres), volumen (litros, galones, ml), energía y presión.',
      en: 'Multi-purpose physical unit converter covering speed (km/h, mph, m/s, knots), area (m², ha, km², acres), volume (liters, gallons, ml), energy, and pressure.',
    },
    steps: {
      es: [
        'Selecciona la magnitud que deseas convertir (velocidad, área, volumen, energía o presión).',
        'Escribe el valor y elige la unidad de origen.',
        'Compara al instante las equivalencias en todas las unidades de esa categoría.',
      ],
      en: [
        'Select the physical category (speed, area, volume, energy, or pressure).',
        'Enter your value and pick the source unit.',
        'Read exact equivalents across all units in that category simultaneously.',
      ],
    },
    tips: {
      es: [
        'Muy útil en cocina internacional (litros a tazas o galones), ingeniería y viajes.',
      ],
      en: [
        'Handy for international cooking (liters to gallons/ml), engineering, and travel.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Qué magnitudes incluye además de longitud y peso?',
          en: 'Which quantities are included beyond length and weight?',
        },
        a: {
          es: 'Incluye velocidad, área, volumen, energía y presión; longitud, peso y temperatura tienen además sus conversores dedicados.',
          en: 'Speed, area, volume, energy, and pressure; length, weight, and temperature also have dedicated tools.',
        },
      },
      {
        q: {
          es: '¿Necesito conexión para convertir unidades?',
          en: 'Do I need internet access to convert units?',
        },
        a: {
          es: 'No, todos los factores de conversión funcionan sin conexión.',
          en: 'No, all physical conversion factors work completely offline.',
        },
      },
    ],
    relatedIds: ['conv-length', 'conv-weight', 'conv-temp'],
  },
  'conv-temp': {
    overview: {
      es: 'Convierte al instante entre Celsius (°C), Fahrenheit (°F) y Kelvin (K). Al modificar cualquiera de las tres escalas, las otras dos se actualizan en tiempo real.',
      en: 'Convert simultaneously between Celsius (°C), Fahrenheit (°F), and Kelvin (K). Updating any scale instantly calculates the other two.',
    },
    steps: {
      es: [
        'Escribe un valor en Celsius, Fahrenheit o Kelvin.',
        'Lee automáticamente las equivalencias en las otras dos escalas.',
        'Usa los accesos rápidos para temperaturas frecuentes como punto de congelación o ebullición.',
      ],
      en: [
        'Type a value into Celsius, Fahrenheit, or Kelvin.',
        'Read the other two temperature scales update immediately.',
        'Use quick reference presets such as freezing or boiling points.',
      ],
    },
    tips: {
      es: [
        'Práctico para recetas estadounidenses en °F, pronósticos de viaje y ejercicios de física o química en Kelvin.',
      ],
      en: [
        'Great for US oven temperatures in °F, travel forecasts, and chemistry problems in Kelvin.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Acepta temperaturas bajo cero?',
          en: 'Does it handle negative temperatures below zero?',
        },
        a: {
          es: 'Sí, admite números negativos en Celsius y Fahrenheit hasta el cero absoluto.',
          en: 'Yes, negative numbers are supported in Celsius and Fahrenheit down to absolute zero.',
        },
      },
      {
        q: {
          es: '¿Es útil para recetas de horno?',
          en: 'Is it helpful for oven recipes?',
        },
        a: {
          es: 'Sí, convierte por ejemplo 350 °F a ~177 °C al instante.',
          en: 'Yes, convert 350 °F to ~177 °C in an instant.',
        },
      },
    ],
    relatedIds: ['conv-units', 'conv-length', 'conv-weight'],
  },
  'conv-length': {
    overview: {
      es: 'Transforma distancias entre milímetros, centímetros, metros, kilómetros, pulgadas, pies, yardas y millas con precisión inmediata.',
      en: 'Convert distances across millimeters, centimeters, meters, kilometers, inches, feet, yards, and miles with instant accuracy.',
    },
    steps: {
      es: [
        'Introduce la medida numérica.',
        'Elige la unidad de origen (ej. pulgadas o metros).',
        'Consulta la conversión directa y la tabla completa de equivalencias.',
      ],
      en: [
        'Enter your distance measurement.',
        'Choose the source unit (e.g., inches or meters).',
        'View the primary conversion and full equivalents table.',
      ],
    },
    tips: {
      es: [
        'Ideal para convertir tamaños de pantallas en pulgadas a centímetros o rutas en millas a kilómetros.',
      ],
      en: [
        'Ideal for converting screen sizes from inches to centimeters or running distances from miles to km.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Incluye unidades métricas e imperiales?',
          en: 'Does it include both metric and imperial units?',
        },
        a: {
          es: 'Sí, cubre mm, cm, m, km junto con pulgadas, pies, yardas y millas.',
          en: 'Yes, it includes mm, cm, m, km alongside inches, feet, yards, and miles.',
        },
      },
      {
        q: {
          es: '¿Puedo invertir rápidamente origen y destino?',
          en: 'Can I quickly swap source and target units?',
        },
        a: {
          es: 'Sí, usa el botón de intercambio para invertir las unidades con un toque.',
          en: 'Yes, tap the swap button to flip source and target units immediately.',
        },
      },
    ],
    relatedIds: ['conv-weight', 'conv-units', 'calc-bmi'],
  },
  'conv-weight': {
    overview: {
      es: 'Convierte masas y pesos entre miligramos, gramos, kilogramos, toneladas métricas, onzas y libras en tiempo real.',
      en: 'Convert weights and masses between milligrams, grams, kilograms, metric tons, ounces, and pounds in real time.',
    },
    steps: {
      es: [
        'Escribe el peso que deseas convertir.',
        'Selecciona la unidad de partida y la unidad de destino.',
        'Observa también todas las equivalencias secundarias al instante.',
      ],
      en: [
        'Type the weight value you want to convert.',
        'Pick your source and target units.',
        'Review all secondary metric and imperial equivalents at once.',
      ],
    },
    tips: {
      es: [
        'Muy práctico al revisar límites de equipaje en aerolíneas (50 lb ≈ 22,68 kg) o ingredientes en onzas.',
      ],
      en: [
        'Handy for checking airline baggage limits (50 lbs ≈ 22.68 kg) or recipe ingredients in ounces.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Cuántos gramos tiene una libra exacta?',
          en: 'How many grams are in an exact pound?',
        },
        a: {
          es: 'Una libra internacional equivale exactamente a 453,59237 gramos.',
          en: 'One international pound equals exactly 453.59237 grams.',
        },
      },
      {
        q: {
          es: '¿Funciona con decimales pequeños para cocina o laboratorio?',
          en: 'Does it handle small decimals for cooking or lab work?',
        },
        a: {
          es: 'Sí, incluye miligramos y gramos con alta precisión decimal.',
          en: 'Yes, milligrams and grams are calculated with high decimal precision.',
        },
      },
    ],
    relatedIds: ['conv-length', 'conv-units', 'calc-bmi'],
  },
  'conv-storage': {
    overview: {
      es: 'Convierte tamaños de archivos, memorias USB y discos duros entre unidades decimales (Bytes, KB, MB, GB, TB) y unidades binarias IEC (KiB, MiB, GiB, TiB).',
      en: 'Convert file sizes, USB drives, and disk capacities across decimal SI units (Bytes, KB, MB, GB, TB) and binary IEC units (KiB, MiB, GiB, TiB).',
    },
    steps: {
      es: [
        'Introduce el tamaño de archivo o capacidad del disco.',
        'Elige la unidad inicial (por ejemplo GB o MiB).',
        'Compara automáticamente los valores equivalentes tanto en base 1000 como en base 1024.',
      ],
      en: [
        'Enter the file size or storage capacity.',
        'Select the input unit (such as GB or MiB).',
        'Compare decimal base-1000 and binary base-1024 equivalents side by side.',
      ],
    },
    tips: {
      es: [
        'Explica por qué un disco comercial de 1 TB (base 1000) aparece como ~931 GiB (base 1024) en tu sistema operativo.',
      ],
      en: [
        'Shows clearly why a 1 TB retail drive (base 1000) displays as ~931 GiB (base 1024) in your OS.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Cuál es la diferencia entre MB y MiB?',
          en: 'What is the difference between MB and MiB?',
        },
        a: {
          es: '1 MB usa base decimal (1.000 KB), mientras que 1 MiB usa base binaria (1.024 KiB).',
          en: '1 MB uses decimal powers of 1,000, while 1 MiB uses binary powers of 1,024.',
        },
      },
      {
        q: {
          es: '¿Llega hasta Terabytes?',
          en: 'Does it cover Terabytes?',
        },
        a: {
          es: 'Sí, cubre desde Bytes hasta Terabytes (TB) y Tebibytes (TiB).',
          en: 'Yes, it covers everything from Bytes up to Terabytes (TB) and Tebibytes (TiB).',
        },
      },
    ],
    relatedIds: ['conv-units', 'pdf-compress', 'img-compress'],
  },
  'conv-currency': {
    overview: {
      es: 'Convierte dólares (USD), euros (EUR), pesos mexicanos (MXN), libras (GBP) y más de 30 divisas internacionales usando tasas de referencia oficiales del Banco Central Europeo vía Frankfurter, con caché local para seguir calculando si pierdes conexión.',
      en: 'Convert USD, EUR, MXN, GBP, and 30+ global currencies using official European Central Bank reference rates via Frankfurter, with local caching so conversions keep working offline.',
    },
    steps: {
      es: [
        'Introduce el importe en tu moneda de origen.',
        'Selecciona la moneda origen y la moneda destino (puedes invertirlas con un toque).',
        'Consulta la tasa aplicada y la fecha de actualización.',
      ],
      en: [
        'Enter the amount in your source currency.',
        'Choose source and target currencies (or tap swap to reverse them).',
        'Check the live rate applied and its latest reference date.',
      ],
    },
    tips: {
      es: [
        'Las tasas son de referencia interbancaria; bancos y casas de cambio pueden aplicar comisiones propias.',
      ],
      en: [
        'Rates represent official mid-market reference figures; banks or card issuers may add a spread.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿De dónde provienen los tipos de cambio?',
          en: 'Where do the exchange rates come from?',
        },
        a: {
          es: 'Se obtienen directamente de la API pública de Frankfurter basada en los tipos de referencia del Banco Central Europeo.',
          en: 'They are fetched directly from the public Frankfurter API backed by European Central Bank reference rates.',
        },
      },
      {
        q: {
          es: '¿Qué ocurre si no tengo internet de viaje?',
          en: 'What happens if I lose internet connection while traveling?',
        },
        a: {
          es: 'La herramienta conserva en caché local las últimas tasas descargadas para que puedas seguir estimando conversiones.',
          en: 'The converter falls back to the latest locally cached rates so you can keep estimating conversions offline.',
        },
      },
    ],
    relatedIds: ['calc-discount', 'calc-tip', 'calc-percent'],
  },

  // F. DIGITAL TOOLS
  'dig-qr-gen': {
    overview: {
      es: 'Crea códigos QR nítidos para sitios web, texto libre o credenciales de red Wi-Fi con colores personalizables y descarga directa en imagen PNG o vector SVG escalable.',
      en: 'Generate crisp QR codes for URLs, plain text, or Wi-Fi credentials with custom colors and instant PNG or scalable SVG downloads.',
    },
    steps: {
      es: [
        'Elige el contenido del código QR (enlace URL, texto o datos de Wi-Fi).',
        'Personaliza el color del código y del fondo asegurando buen contraste.',
        'Descarga tu QR en PNG para compartir o en SVG para imprimir sin pixelado.',
      ],
      en: [
        'Choose your QR payload (URL link, text, or Wi-Fi network details).',
        'Customize foreground and background colors while keeping high contrast.',
        'Download as PNG for sharing or vector SVG for crisp printing.',
      ],
    },
    tips: {
      es: [
        'Usa siempre un color oscuro sobre fondo claro para garantizar que cualquier cámara móvil lo lea al instante.',
      ],
      en: [
        'Always use a dark foreground on a light background so any phone camera scans it effortlessly.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Los códigos QR generados caducan alguna vez?',
          en: 'Do the generated QR codes ever expire?',
        },
        a: {
          es: 'Nunca. Son códigos QR estáticos directos que contienen tu información sin intermediarios ni redirecciones.',
          en: 'Never. They are static direct QR codes encoding your data without third-party redirects.',
        },
      },
      {
        q: {
          es: '¿Puedo crear un QR para que mis invitados se conecten al Wi-Fi?',
          en: 'Can I generate a QR code for guests to join my Wi-Fi?',
        },
        a: {
          es: 'Sí, incluye modo específico de Wi-Fi para nombre de red, contraseña y tipo de seguridad.',
          en: 'Yes, it includes a dedicated Wi-Fi mode for SSID, password, and encryption type.',
        },
      },
    ],
    relatedIds: ['dig-qr-read', 'dig-password', 'dig-random'],
  },
  'dig-qr-read': {
    overview: {
      es: 'Escanea códigos QR usando directamente la cámara de tu teléfono o computadora, o bien cargando una imagen o captura de pantalla almacenada en tu galería.',
      en: 'Decode QR codes live using your phone or laptop camera, or by uploading an image or screenshot stored on your device.',
    },
    steps: {
      es: [
        'Pulsa para iniciar la cámara y apunta al código QR, o selecciona una imagen de tu galería.',
        'Lee el enlace o texto decodificado al instante en pantalla.',
        'Copia el contenido o abre la URL verificada con un toque.',
      ],
      en: [
        'Tap to launch your camera and point at a QR code, or upload a saved image.',
        'Inspect the decoded text or URL immediately on screen.',
        'Copy the result or open a verified link safely.',
      ],
    },
    tips: {
      es: [
        'Comprueba siempre el dominio del enlace antes de abrir códigos QR encontrados en espacios públicos.',
      ],
      en: [
        'Always inspect the decoded domain before opening links scanned from public posters.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Puedo leer un QR que me enviaron por foto o captura?',
          en: 'Can I scan a QR code from a screenshot or photo?',
        },
        a: {
          es: 'Sí, sube la imagen y la herramienta la decodificará localmente sin necesidad de usar otro teléfono.',
          en: 'Yes, upload the screenshot and it decodes locally without needing a second phone.',
        },
      },
      {
        q: {
          es: '¿Se graban o envían imágenes de mi cámara?',
          en: 'Are camera frames recorded or uploaded?',
        },
        a: {
          es: 'No, los fotogramas se analizan en tiempo real dentro de tu propio navegador.',
          en: 'No, video frames are scanned in real time strictly inside your browser.',
        },
      },
    ],
    relatedIds: ['dig-qr-gen', 'dig-random', 'img-strip-exif'],
  },
  'dig-password': {
    overview: {
      es: 'Crea contraseñas robustas y aleatorias usando la API criptográfica del navegador (crypto.getRandomValues) directamente en tu dispositivo, con control de longitud y tipos de caracteres.',
      en: 'Generate strong random passwords using your browser’s cryptographic API (crypto.getRandomValues) directly on-device, with full length and character controls.',
    },
    steps: {
      es: [
        'Elige la longitud recomendada (12 a 32 caracteres o más).',
        'Activa mayúsculas, minúsculas, números y símbolos según los requisitos del sitio.',
        'Copia la contraseña generada al portapapeles.',
      ],
      en: [
        'Pick a strong length (12 to 32+ characters recommended).',
        'Toggle uppercase, lowercase, numbers, and symbols as needed.',
        'Copy your generated password straight to the clipboard.',
      ],
    },
    tips: {
      es: [
        'Usa una contraseña única por cada servicio importante y evita reutilizar claves.',
      ],
      en: [
        'Use a unique password for every important account and avoid reusing credentials.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Se almacenan o transmiten las contraseñas generadas?',
          en: 'Are generated passwords stored or sent anywhere?',
        },
        a: {
          es: 'No. Se generan en tu memoria local y nunca se guardan ni se envían por red.',
          en: 'No. They are created strictly in local memory and never logged or transmitted.',
        },
      },
      {
        q: {
          es: '¿Qué longitud mínima es recomendable?',
          en: 'What minimum length is recommended?',
        },
        a: {
          es: 'Al menos 14 a 16 caracteres combinando letras, números y símbolos ofrece gran resistencia.',
          en: 'At least 14 to 16 characters combining letters, numbers, and symbols provides strong security.',
        },
      },
    ],
    relatedIds: ['dig-random', 'img-strip-exif', 'dig-qr-gen'],
  },
  'dig-random': {
    overview: {
      es: 'Genera lotes de códigos alfanuméricos, PINs numéricos, identificadores UUID v4 o sorteos numéricos aleatorios para cupones, pruebas de software o rifas.',
      en: 'Generate batches of alphanumeric promo codes, numeric PINs, UUID v4 identifiers, or random number draws for vouchers, software testing, or raffles.',
    },
    steps: {
      es: [
        'Selecciona el tipo de código (alfanumérico, PIN, UUID v4 o rango numérico).',
        'Configura longitud, cantidad de resultados y prefijo opcional.',
        'Genera la lista y cópiala o descárgala al instante.',
      ],
      en: [
        'Choose your code type (alphanumeric, PIN, UUID v4, or number range).',
        'Set length, batch quantity, and optional prefix.',
        'Generate the batch and copy or export it immediately.',
      ],
    },
    tips: {
      es: [
        'Ideal para crear cupones promocionales únicos o identificadores de prueba.',
      ],
      en: [
        'Handy for creating unique voucher codes or test database IDs.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Cumplen los UUID con el estándar v4?',
          en: 'Do generated UUIDs follow the v4 standard?',
        },
        a: {
          es: 'Sí, genera UUID v4 aleatorios conformes al formato estándar.',
          en: 'Yes, it generates standard-compliant random UUID v4 strings.',
        },
      },
      {
        q: {
          es: '¿Puedo generar varios códigos de una vez?',
          en: 'Can I generate multiple codes at once?',
        },
        a: {
          es: 'Sí, puedes especificar cuántos códigos generar en el mismo lote.',
          en: 'Yes, choose how many codes to create in a single batch.',
        },
      },
    ],
    relatedIds: ['dig-password', 'text-random', 'prod-listgen'],
  },
  'dig-stopwatch': {
    overview: {
      es: 'Cronómetro digital preciso basado en reloj de sistema de alta resolución para medir intervalos y registrar tiempos parciales por vuelta sin desfases aunque cambies de pestaña.',
      en: 'Accurate digital stopwatch powered by high-resolution timestamps to time intervals and record split laps without drifting across tab switches.',
    },
    steps: {
      es: [
        'Pulsa Iniciar para comenzar el conteo.',
        'Toca Vuelta en cualquier momento para registrar un parcial y tiempo acumulado.',
        'Pausa, reanuda o reinicia cuando termines.',
      ],
      en: [
        'Tap Start to begin timing.',
        'Tap Lap anytime to record split and total timestamps.',
        'Pause, resume, or reset whenever needed.',
      ],
    },
    tips: {
      es: [
        'Funciona perfectamente en entrenamientos, cocina o pruebas de velocidad incluso sin internet.',
      ],
      en: [
        'Works reliably for workouts, cooking, and speed drills even without internet access.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Se atrasa si minimizo o cambio de ventana?',
          en: 'Does it drift if I switch tabs?',
        },
        a: {
          es: 'No, calcula el tiempo transcurrido comparando marcas de tiempo reales del sistema.',
          en: 'No, elapsed time is computed against real system timestamps so it stays accurate.',
        },
      },
      {
        q: {
          es: '¿Puedo registrar múltiples vueltas?',
          en: 'Can I record multiple laps?',
        },
        a: {
          es: 'Sí, cada toque en Vuelta añade una fila ordenada con el parcial y el tiempo total.',
          en: 'Yes, every Lap tap logs both the split interval and cumulative time.',
        },
      },
    ],
    relatedIds: ['dig-timer', 'prod-pomodoro', 'dig-calendar'],
  },
  'dig-timer': {
    overview: {
      es: 'Temporizador de cuenta regresiva con botones rápidos (1, 5, 10, 15, 30 min) o duración personalizada y aviso sonoro mediante sintetizador web integrado al finalizar.',
      en: 'Countdown timer with quick presets (1, 5, 10, 15, 30 min) or custom durations and an integrated browser audio chime when time runs out.',
    },
    steps: {
      es: [
        'Selecciona un tiempo rápido o ajusta minutos y segundos manualmente.',
        'Pulsa Iniciar para arrancar la cuenta regresiva.',
        'Escucha la alerta sonora al llegar a cero o detén y reinicia en cualquier momento.',
      ],
      en: [
        'Pick a quick preset or set custom minutes and seconds.',
        'Tap Start to begin the countdown.',
        'Hear the chime when the timer reaches zero, or pause and reset anytime.',
      ],
    },
    tips: {
      es: [
        'Asegúrate de tener el volumen del dispositivo activo para escuchar el aviso final.',
      ],
      en: [
        'Make sure your device volume is turned up to hear the completion chime.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Necesita permisos de notificaciones para sonar?',
          en: 'Does the sound alert require special permissions?',
        },
        a: {
          es: 'No, reproduce un tono limpio mediante Web Audio API al completarse mientras la página está abierta.',
          en: 'No, it plays a built-in Web Audio chime automatically while the page is open.',
        },
      },
      {
        q: {
          es: '¿Puedo pausar y continuar la cuenta regresiva?',
          en: 'Can I pause and resume the countdown?',
        },
        a: {
          es: 'Sí, puedes pausar, reanudar o añadir minutos sin perder el progreso.',
          en: 'Yes, pause, resume, or reset anytime.',
        },
      },
    ],
    relatedIds: ['dig-stopwatch', 'prod-pomodoro', 'dig-calendar'],
  },
  'dig-calendar': {
    overview: {
      es: 'Consulta un calendario mensual interactivo limpio para ubicar días de la semana y calcula la diferencia exacta en días, semanas y meses aproximados entre dos fechas cualesquiera.',
      en: 'Browse a clean interactive monthly calendar to check weekdays and compute the exact difference in days, weeks, and months between any two dates.',
    },
    steps: {
      es: [
        'Navega por los meses en el calendario o salta al día actual.',
        'Selecciona una fecha de inicio y una fecha final en la calculadora inferior.',
        'Visualiza el total exacto de días naturales y semanas entre ambas.',
      ],
      en: [
        'Browse months on the calendar or jump back to today.',
        'Pick a start date and end date in the date difference calculator below.',
        'Read the exact number of days and weeks separating them.',
      ],
    },
    tips: {
      es: [
        'Útil para plazos de entrega, planificación de viajes, vencimientos de contratos y días restantes.',
      ],
      en: [
        'Great for project deadlines, trip planning, contract terms, and countdowns.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Tiene en cuenta años bisiestos?',
          en: 'Does it account for leap years?',
        },
        a: {
          es: 'Sí, utiliza el calendario estándar del sistema con años bisiestos exactos.',
          en: 'Yes, it uses standard calendar math including exact leap-year days.',
        },
      },
      {
        q: {
          es: '¿Qué pasa si la fecha final es anterior a la inicial?',
          en: 'What if the end date is earlier than the start date?',
        },
        a: {
          es: 'Calcula la diferencia absoluta en días para que siempre obtengas la distancia exacta.',
          en: 'It computes the absolute day span so you always get the exact distance.',
        },
      },
    ],
    relatedIds: ['dig-timer', 'prod-todo', 'dig-stopwatch'],
  },

  // G. PRODUCTIVITY
  'prod-todo': {
    overview: {
      es: 'Organizador ligero de tareas pendientes con niveles de prioridad, filtros por estado (todas, pendientes, completadas) y guardado automático local en tu navegador.',
      en: 'Lightweight daily to-do manager with priority levels, status filters (all, active, completed), and automatic local browser saving.',
    },
    steps: {
      es: [
        'Escribe una tarea nueva, elige su prioridad y añádela.',
        'Marca la casilla al completarla o filtra por pendientes.',
        'Tus tareas permanecen guardadas en tu dispositivo incluso al cerrar la pestaña.',
      ],
      en: [
        'Type a new task, choose its priority, and add it.',
        'Check items off as you finish or filter by pending status.',
        'Your list persists automatically on your device even after closing the tab.',
      ],
    },
    tips: {
      es: [
        'Exporta tu lista en texto plano cuando quieras compartirla con un compañero o pegarla en un correo.',
      ],
      en: [
        'Export or copy your list anytime to share updates with teammates.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Pierdo mis tareas si recargo la página?',
          en: 'Will my tasks disappear if I refresh?',
        },
        a: {
          es: 'No, se guardan automáticamente en el almacenamiento local de tu dispositivo.',
          en: 'No, tasks persist automatically in your device’s local storage.',
        },
      },
      {
        q: {
          es: '¿Necesito crear cuenta para usarla?',
          en: 'Do I need an account to use it?',
        },
        a: {
          es: 'No, funciona de inmediato sin inicio de sesión.',
          en: 'No, it works straight away with zero sign-up.',
        },
      },
    ],
    relatedIds: ['prod-notes', 'prod-pomodoro', 'prod-ideas'],
  },
  'prod-notes': {
    overview: {
      es: 'Bloc de notas rápido para capturar apuntes, borradores o listas con múltiples notas, buscador instantáneo, guardado local automático y descarga directa en TXT o Markdown.',
      en: 'Fast notepad for capturing drafts, reminders, or meeting notes with multi-note tabs, instant search, auto-saving, and TXT or Markdown export.',
    },
    steps: {
      es: [
        'Crea una nota nueva o selecciona una existente en la lista.',
        'Escribe libremente; cada cambio se guarda al instante en tu dispositivo.',
        'Descarga la nota como .txt o .md si deseas respaldarla o enviarla.',
      ],
      en: [
        'Create a new note or pick an existing one from the list.',
        'Write freely; every edit saves locally in real time.',
        'Download any note as .txt or .md whenever you want a backup file.',
      ],
    },
    tips: {
      es: [
        'Al guardarse localmente, tus notas privadas siguen disponibles incluso cuando no tienes conexión.',
      ],
      en: [
        'Because notes live locally on your device, you can read and edit them offline anytime.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Puedo tener varias notas separadas?',
          en: 'Can I keep multiple separate notes?',
        },
        a: {
          es: 'Sí, puedes crear, renombrar, buscar y eliminar múltiples notas.',
          en: 'Yes, create, search, switch between, and delete multiple notes easily.',
        },
      },
      {
        q: {
          es: '¿Se pueden exportar a otros programas?',
          en: 'Can I export notes for other apps?',
        },
        a: {
          es: 'Sí, puedes copiar el contenido o descargarlo en archivos .txt y .md.',
          en: 'Yes, copy text or download clean .txt and .md files.',
        },
      },
    ],
    relatedIds: ['prod-todo', 'text-words', 'prod-ideas'],
  },
  'prod-listgen': {
    overview: {
      es: 'Toma cualquier lista desordenada línea por línea para ordenarla alfabéticamente (A-Z o Z-A), eliminar elementos duplicados, numerarla o añadir viñetas en segundos.',
      en: 'Take any raw line-by-line list and sort it alphabetically (A-Z or Z-A), strip duplicates, number items, or add clean bullets in seconds.',
    },
    steps: {
      es: [
        'Pega o escribe un elemento por línea.',
        'Aplica las acciones que necesites: ordenar, quitar duplicados, numerar o añadir viñetas.',
        'Copia o descarga la lista ya formateada.',
      ],
      en: [
        'Paste or type one item per line.',
        'Apply formatting actions: sort, deduplicate, number, or add bullets.',
        'Copy or download the formatted list.',
      ],
    },
    tips: {
      es: [
        'Muy útil para limpiar listas de invitados, inventarios, etiquetas o bibliografías.',
      ],
      en: [
        'Great for tidying guest lists, inventory items, tags, or reference lists.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Elimina automáticamente las líneas en blanco?',
          en: 'Does it remove empty lines too?',
        },
        a: {
          es: 'Sí, puedes limpiar líneas vacías y elementos repetidos con un clic.',
          en: 'Yes, blank lines and duplicate entries can be cleaned in one click.',
        },
      },
      {
        q: {
          es: '¿Puedo numerar una lista ya ordenada?',
          en: 'Can I number an already sorted list?',
        },
        a: {
          es: 'Sí, las transformaciones se pueden combinar en el orden que prefieras.',
          en: 'Yes, combine sorting, deduplication, and numbering in any order.',
        },
      },
    ],
    relatedIds: ['text-clean', 'prod-todo', 'text-case'],
  },
  'prod-ideas': {
    overview: {
      es: 'Tablero visual sencillo de tres columnas (Nueva, En marcha, Lista) para capturar ideas de proyectos, contenidos o tareas creativas y seguir su progreso localmente.',
      en: 'Simple three-stage board (New, Active, Done) to capture project ideas, content topics, or creative sparks and track their progress locally.',
    },
    steps: {
      es: [
        'Añade una idea nueva indicando título y nota breve opcional.',
        'Muévela entre columnas conforme avanza de idea inicial a en marcha y completada.',
        'Todo queda guardado automáticamente en tu dispositivo.',
      ],
      en: [
        'Add a new idea with a title and optional brief note.',
        'Move cards across stages as they progress from New to Active and Done.',
        'Everything persists automatically on your device.',
      ],
    },
    tips: {
      es: [
        'Mantén las tarjetas breves y revisa semanalmente qué ideas pasar a En marcha.',
      ],
      en: [
        'Keep cards concise and review weekly which sparks are ready to move into Active.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Puedo mover tarjetas hacia adelante y hacia atrás?',
          en: 'Can I move idea cards forward and backward between stages?',
        },
        a: {
          es: 'Sí, cada tarjeta permite cambiar su estado libremente entre las tres etapas.',
          en: 'Yes, you can move any card freely between New, Active, and Done.',
        },
      },
      {
        q: {
          es: '¿Mis ideas son privadas?',
          en: 'Are my ideas private?',
        },
        a: {
          es: 'Sí, solo se almacenan en el navegador de tu propio dispositivo.',
          en: 'Yes, they are stored strictly inside your own device browser.',
        },
      },
    ],
    relatedIds: ['prod-todo', 'prod-notes', 'prod-pomodoro'],
  },
  'prod-pomodoro': {
    overview: {
      es: 'Temporizador de productividad basado en la técnica Pomodoro: alterna bloques de concentración profunda de 25 minutos con descansos cortos de 5 minutos y descansos largos de 15 minutos con alerta sonora.',
      en: 'Focus timer built around the Pomodoro technique: alternate 25-minute deep-work sprints with 5-minute short breaks and 15-minute long breaks with an audio chime.',
    },
    steps: {
      es: [
        'Elige el modo Enfoque (25 min), Descanso corto (5 min) o Descanso largo (15 min).',
        'Pulsa Iniciar y trabaja sin distracciones hasta escuchar la campana.',
        'Registra automáticamente tus sesiones completadas del día.',
      ],
      en: [
        'Select Focus (25 min), Short Break (5 min), or Long Break (15 min).',
        'Tap Start and work distraction-free until the completion chime.',
        'Track your completed focus sessions automatically throughout the day.',
      ],
    },
    tips: {
      es: [
        'Combínalo con la Lista de tareas para decidir qué pendiente resolver en cada bloque de 25 minutos.',
      ],
      en: [
        'Pair it with the To-Do List to pick one clear target before each 25-minute sprint.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Cómo funciona la técnica Pomodoro?',
          en: 'How does the Pomodoro technique work?',
        },
        a: {
          es: 'Consiste en concentrarse en una sola tarea durante 25 minutos seguidos y tomar luego 5 minutos de pausa para mantener la mente fresca.',
          en: 'Focus on a single task for 25 uninterrupted minutes, then take a 5-minute break to keep mental energy high.',
        },
      },
      {
        q: {
          es: '¿Se contabilizan mis sesiones completadas?',
          en: 'Does it track how many sessions I finish?',
        },
        a: {
          es: 'Sí, muestra un contador de pomodoros completados durante la jornada.',
          en: 'Yes, it displays a running counter of completed Pomodoro sessions.',
        },
      },
    ],
    relatedIds: ['dig-timer', 'prod-todo', 'dig-stopwatch'],
  },
};
