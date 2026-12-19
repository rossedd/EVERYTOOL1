import type { ToolId } from '../types';
import type { ToolGuideContent } from './seoGuidesPart1';

export const TOOL_GUIDES_PART2: Partial<Record<ToolId, ToolGuideContent>> = {
  // C. TEXT
  'text-words': {
    overview: {
      es: 'Analiza en tiempo real cualquier texto para obtener el número exacto de palabras, oraciones, párrafos y tiempo estimado de lectura según velocidad media de lectura silenciosa y en voz alta.',
      en: 'Analyze any passage in real time to get exact word counts, sentence totals, paragraph counts, and estimated silent or spoken reading times.',
    },
    formats: {
      es: 'Entrada: texto pegado o escrito directamente en navegador. Salida: estadísticas en pantalla de palabras, oraciones, párrafos y minutos estimados de lectura.',
      en: 'Input: plain text typed or pasted in the browser. Output: live on-screen counts for words, sentences, paragraphs, and reading time.',
    },
    limitations: {
      es: 'No abre archivos binarios (.docx/.pdf) directamente; para contar texto de documentos usa primero "Visor y extractor de texto" y pega aquí el contenido.',
      en: 'Does not open binary files (.docx/.pdf) directly; extract text via "Document Reader & Extractor" first if needed.',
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
    formats: {
      es: 'Entrada: texto libre, titulares, SMS o meta descripciones en UTF-8. Salida: conteo con espacios, sin espacios, líneas y barras de referencia por plataforma.',
      en: 'Input: freeform UTF-8 text, headlines, SMS, or meta snippets. Output: totals with/without spaces, line count, and platform limit indicators.',
    },
    limitations: {
      es: 'Los emojis compuestos o ligaduras Unicode pueden contarse por unidades UTF-16 de JavaScript; algunas redes sociales aplican ponderaciones distintas para enlaces acortados.',
      en: 'Composite emojis or Unicode sequences are measured as JavaScript UTF-16 code units; specific social networks may count shortened URLs slightly differently.',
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
    formats: {
      es: 'Entrada: texto en español o inglés directamente en el editor. Salida: lista interactiva de coincidencias con botón de corrección y texto copiable.',
      en: 'Input: Spanish or English text pasted in the editor. Output: interactive suggestion list with one-click fixes and copyable output.',
    },
    limitations: {
      es: 'Utiliza un diccionario local offline de faltas frecuentes, tildes comunes y palabras repetidas; no sustituye un analizador gramatical avanzado de sintaxis o estilo literario.',
      en: 'Uses a compact offline dictionary of frequent typos and repeated words; it does not perform deep contextual grammar or full style-level proofreading.',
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
    formats: {
      es: 'Entrada: texto Unicode (español, inglés y caracteres latinos con tildes o ñ). Salida: texto transformado listo para copiar al portapapeles.',
      en: 'Input: Unicode text (accented characters supported). Output: transformed text ready for one-tap clipboard copy.',
    },
    limitations: {
      es: 'El modo Tipo Título capitaliza cada palabra por igual sin omitir preposiciones o siglas específicas (como "PDF" o "API"), que puedes ajustar manualmente tras copiar.',
      en: 'Title Case capitalizes every word uniformly without preserving custom acronyms (like "PDF" or "API"), which you may want to adjust afterward.',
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
    formats: {
      es: 'Entrada: texto plano desordenado pegado en navegador. Salida: texto normalizado para copiar o descargar en TXT.',
      en: 'Input: messy plain text pasted in the browser. Output: normalized clean text ready to copy.',
    },
    limitations: {
      es: 'Trabaja sobre texto plano (no conserva negritas, colores ni tablas HTML); eliminar todos los saltos de línea unirá listas o encabezados en un solo bloque.',
      en: 'Operates on plain text only (rich formatting, colors, or HTML tables are not preserved); collapsing all line breaks merges list lines into one block.',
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
    formats: {
      es: 'Entrada: selección de estilo (Lorem Ipsum, español o inglés) y número de párrafos. Salida: bloque de texto copiable o descargable.',
      en: 'Input: language/style selector (Lorem Ipsum, Spanish, or English) and paragraph count. Output: copyable placeholder text block.',
    },
    limitations: {
      es: 'Genera texto de relleno predefinido para maquetación y prototipos; no redacta artículos originales por temática ni funciona como generador de contenido con IA.',
      en: 'Generates fixed-pool sample text for layout mockups; it is not an AI article writer or topic-based content generator.',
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
    formats: {
      es: 'Entrada: teclado táctil en pantalla o teclado físico (números, +, -, *, /, paréntesis, Enter, Backspace, Escape). Salida: resultado decimal de hasta 10 cifras y cinta de sesión.',
      en: 'Input: on-screen keypad or physical keyboard (digits, +, -, *, /, parentheses, Enter, Backspace, Escape). Output: decimal result up to 10 fractional digits and session tape.',
    },
    limitations: {
      es: 'Utiliza aritmética IEEE 754 de coma flotante con redondeo a 10 decimales; no es una calculadora simbólica algebraica y la cinta de historial no se conserva al recargar la página.',
      en: 'Uses standard floating-point math rounded to 10 decimals; does not perform symbolic algebra, and the local session tape resets when closing or reloading.',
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
    formats: {
      es: 'Entrada: botones científicos o teclado físico, selector DEG/RAD, funciones sin, cos, tan, sqrt, log, ln, potencias y paréntesis. Salida: valor numérico y cinta de sesión.',
      en: 'Input: scientific keypad or keyboard, DEG/RAD mode, sin, cos, tan, sqrt, log, ln, powers, and parentheses. Output: evaluated numeric value and tape.',
    },
    limitations: {
      es: 'Evalúa expresiones numéricas reales (no admite números complejos ni cálculo simbólico de derivadas/integrales o matrices); verifica siempre DEG frente a RAD antes de evaluar trigonometría.',
      en: 'Evaluates real-valued numerical expressions only (no complex numbers, matrices, or symbolic calculus); double-check DEG vs RAD mode before trigonometry.',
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
    formats: {
      es: 'Entrada: dos valores numéricos enteros o decimales en cualquiera de los 3 modos. Salida: resultado exacto actualizado en vivo.',
      en: 'Input: two integer or decimal numeric inputs across 3 calculation modes. Output: live updated percentage or value.',
    },
    limitations: {
      es: 'Para calcular variación porcentual o proporción cuando el valor base es 0, el resultado queda indefinido (división entre cero) y la calculadora evita errores mostrando 0.',
      en: 'When the base value is 0 in proportion or percentage-change modes, ratio math is undefined and safely falls back to 0.',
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
    formats: {
      es: 'Entrada: precio original, % de descuento y % de impuesto opcional. Salida: ahorro total, subtotal rebajado y precio final.',
      en: 'Input: original price, discount %, and optional tax %. Output: total savings, discounted subtotal, and final price.',
    },
    limitations: {
      es: 'Aplica un único descuento porcentual directo y suma el impuesto sobre el subtotal rebajado; no modela reglas especiales de cupones fijos ni impuestos escalonados.',
      en: 'Applies a single percentage discount before optional tax; does not model stacked fixed-amount coupons or multi-tier tax brackets.',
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
    formats: {
      es: 'Entrada: importe de la cuenta, porcentaje de propina y número de personas. Salida: propina total, total final e importe por persona.',
      en: 'Input: bill subtotal, tip %, and guest count. Output: total tip, grand total, and per-person split.',
    },
    limitations: {
      es: 'Realiza un reparto equitativo en partes iguales; no asigna platos individuales por comensal ni diferencia impuestos previos frente a total bruto.',
      en: 'Splits the bill evenly among all guests; it does not support itemized per-person dish assignment.',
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
    formats: {
      es: 'Entrada: peso (kg o lb) y estatura (cm o pies/pulgadas). Salida: índice numérico de IMC y rango orientativo general para adultos.',
      en: 'Input: weight (kg or lb) and height (cm or ft/in). Output: computed BMI score and standard adult reference category.',
    },
    limitations: {
      es: 'No ofrece diagnóstico médico, ni aplica tablas específicas para menores de edad, embarazo, deportistas de alta masa muscular o composición corporal real.',
      en: 'Not a medical diagnostic tool and does not use pediatric percentiles, pregnancy adjustments, or muscle/body-fat composition metrics.',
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
    formats: {
      es: 'Entrada: magnitud física + valor numérico + unidad de origen. Salida: conversión directa y tabla simultánea de equivalencias.',
      en: 'Input: physical quantity category + numeric value + source unit. Output: direct target value plus full equivalents table.',
    },
    limitations: {
      es: 'Utiliza factores fijos estándar (galón estadounidense líquido, kilocaloría termoquímica, etc.); para conversiones muy específicas de laboratorio o galón imperial revisa el factor de unidad.',
      en: 'Uses standard conversion factors (e.g. US liquid gallon); double-check regional definitions such as imperial vs US liquid gallons for specialized engineering.',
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
    formats: {
      es: 'Entrada: cualquier número en °C, °F o K. Salida: las tres escalas sincronizadas y botones de temperaturas de referencia.',
      en: 'Input: numeric value in °C, °F, or K. Output: all three scales synchronized live with reference presets.',
    },
    limitations: {
      es: 'Cubre las tres escalas científicas y cotidianas principales (°C, °F, K); no incluye escalas históricas como Rankine o Réaumur.',
      en: 'Covers °C, °F, and K; uncommon historical scales such as Rankine or Réaumur are not included.',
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
    formats: {
      es: 'Entrada: medida en mm, cm, m, km, pulgadas (in), pies (ft), yardas (yd) o millas (mi). Salida: valor convertido y equivalencias métricas/imperiales.',
      en: 'Input: value in mm, cm, m, km, in, ft, yd, or mi. Output: direct conversion and metric/imperial equivalents.',
    },
    limitations: {
      es: 'Opera con unidad única decimal (por ejemplo 5,75 pies); no acepta notación compuesta como "5 ft 9 in" en un mismo campo ni millas náuticas (disponibles en Velocidad/Unidades).',
      en: 'Uses single decimal inputs (e.g., 5.75 ft) rather than compound feet-and-inches notation in one box.',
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
    formats: {
      es: 'Entrada: cantidad en mg, g, kg, toneladas métricas (t), onzas (oz) o libras (lb). Salida: equivalencias directas en todas las escalas.',
      en: 'Input: weight in mg, g, kg, metric tons (t), oz, or lb. Output: direct conversion and full scale breakdown.',
    },
    limitations: {
      es: 'Utiliza la libra internacional avoirdupois (453,59237 g) y tonelada métrica (1.000 kg), no onza troy de metales preciosos ni tonelada corta estadounidense.',
      en: 'Uses standard international avoirdupois pounds (453.59237 g) and metric tonnes rather than troy ounces or US short tons.',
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
    formats: {
      es: 'Entrada: número en Bytes, KB, MB, GB, TB o KiB, MiB, GiB, TiB. Salida: equivalencias en base decimal 1000 y binaria 1024.',
      en: 'Input: numeric capacity in Bytes, KB–TB or KiB–TiB. Output: side-by-side decimal (base 1000) and binary (base 1024) values.',
    },
    limitations: {
      es: 'Mide almacenamiento en Bytes (B) y múltiplos; no calcula tasas de transferencia de red en bits por segundo (Mbps/Gbps).',
      en: 'Converts storage bytes (B) rather than network bandwidth bitrates (Mbps/Gbps).',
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
    formats: {
      es: 'Entrada: monto numérico y par de divisas entre más de 30 monedas fiat soportadas por Frankfurter/BCE. Salida: conversión directa, tasa unitaria y fecha de referencia.',
      en: 'Input: amount and currency pair across 30+ fiat currencies from Frankfurter/ECB. Output: converted total, unit rate, and reference date.',
    },
    limitations: {
      es: 'Consulta tipos de cambio de referencia publicados en días hábiles del BCE (no incluye criptomonedas ni cotización en tiempo real por segundo). Si estás sin conexión usa la última tasa guardada en caché local; bancos y casas de cambio pueden aplicar comisiones propias.',
      en: 'Uses official ECB business-day reference rates (no cryptocurrencies or second-by-second forex ticks). Falls back to cached rates offline; banks may apply their own fees.',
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
      es: 'Crea códigos QR nítidos para enlaces web, texto libre o cadenas con formato estándar (como vCard o WIFI:) con colores personalizables y descarga directa en imagen PNG o vector SVG escalable.',
      en: 'Generate crisp QR codes for web links, plain text, or standard formatted payloads (such as vCard or WIFI:) with custom colors and instant PNG or scalable SVG downloads.',
    },
    formats: {
      es: 'Entrada: texto, URL o cadena estándar (hasta ~2.000 caracteres recomendados) + selección de color oscuro. Salida: vista previa instantánea y descarga en PNG o SVG.',
      en: 'Input: URL, text, or formatted payload (up to ~2,000 characters recommended) plus foreground color. Output: instant preview and PNG or vector SVG download.',
    },
    limitations: {
      es: 'Genera códigos QR estáticos directos (sin estadísticas de clics ni redirección dinámica ni incrustación de logotipo central). Textos demasiado largos vuelven muy denso el patrón y dificultan la lectura con cámaras sencillas.',
      en: 'Generates static direct QR codes (no scan analytics, dynamic link editing, or center logo overlay). Very long strings create dense matrices that smaller cameras struggle to scan.',
    },
    steps: {
      es: [
        'Escribe o pega tu enlace URL, texto o cadena de datos en el campo principal.',
        'Personaliza el color del código asegurando alto contraste frente al fondo blanco.',
        'Descarga tu QR en PNG para compartir o en SVG para imprimir sin pixelado.',
      ],
      en: [
        'Type or paste your URL, text, or data payload into the input box.',
        'Pick a high-contrast foreground color against the light background.',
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
          es: '¿Para qué sirve descargar el QR en SVG además de PNG?',
          en: 'Why download SVG in addition to PNG?',
        },
        a: {
          es: 'SVG es un formato vectorial escalable a cualquier tamaño para carteles o impresión profesional sin perder nitidez.',
          en: 'SVG is a lossless vector format that scales cleanly to any poster or print size without pixelation.',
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
    formats: {
      es: 'Entrada: cámara web en tiempo real o archivo de imagen (JPG, PNG, WEBP, GIF). Salida: texto decodificado copiable y enlace HTTP/HTTPS seguro si procede.',
      en: 'Input: live camera video feed or saved image file (JPG, PNG, WEBP, GIF). Output: decoded plain text and safe clickable HTTP/HTTPS link.',
    },
    limitations: {
      es: 'Lee códigos QR bidimensionales estándar (no códigos de barras lineales 1D como EAN/UPC). El escaneo en vivo requiere HTTPS y permiso de cámara en tu navegador; fotos muy borrosas o reflejos pueden impedir la lectura.',
      en: 'Decodes 2D QR codes only (not 1D linear EAN/UPC barcodes). Live scanning requires HTTPS camera permission; strong glare or blurry images may fail to decode.',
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
    formats: {
      es: 'Entrada: longitud (8 a 64 caracteres) y casillas de mayúsculas, minúsculas, números y símbolos. Salida: contraseña aleatoria copiable con indicador de fortaleza.',
      en: 'Input: length (8 to 64 chars) and character class toggles. Output: random password with strength meter and copy button.',
    },
    limitations: {
      es: 'No almacena tus contraseñas ni funciona como gestor de claves ni verifica si una contraseña aparece en filtraciones previas; recuerda guardarla en un lugar seguro.',
      en: 'Does not act as a saved password vault or check external breach databases; make sure to store your generated password safely.',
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
    formats: {
      es: 'Entrada: modo (alfanumérico, PIN, UUID v4 o rango numérico), longitud, prefijo opcional y cantidad por lote. Salida: lista numerada lista para copiar.',
      en: 'Input: mode (alphanumeric, PIN, UUID v4, or range), length, prefix, and batch quantity. Output: formatted list ready to copy.',
    },
    limitations: {
      es: 'Los códigos generados son aleatorios locales de sesión; no comprueba unicidad contra bases de datos externas ni sustituye tokens criptográficos firmados por servidor.',
      en: 'Codes are generated randomly on-device without checking uniqueness against an external database or replacing server-signed auth tokens.',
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
    formats: {
      es: 'Entrada: controles Iniciar, Pausar, Vuelta y Reiniciar. Salida: lectura en milisegundos/centésimas y tabla de vueltas parciales de la sesión.',
      en: 'Input: Start, Pause, Lap, and Reset controls. Output: live elapsed readout and recorded session lap table.',
    },
    limitations: {
      es: 'El cronómetro funciona mientras la pestaña siga abierta; si cierras la pestaña o recargas la página, el tiempo en curso y la tabla de vueltas se reinician.',
      en: 'Runs while the browser tab stays open; closing or refreshing the page resets the active timer and session lap log.',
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
    formats: {
      es: 'Entrada: accesos rápidos o minutos/segundos personalizados. Salida: cuenta regresiva en vivo y tono sonoro Web Audio al llegar a 00:00.',
      en: 'Input: quick presets or custom minutes/seconds. Output: live countdown and Web Audio completion chime at 00:00.',
    },
    limitations: {
      es: 'Requiere mantener abierta la pestaña del navegador y volumen activado; si el teléfono entra en suspensión profunda o silencio, la alerta sonora puede quedar restringida por el sistema.',
      en: 'Requires the browser tab to remain open with audio unmuted; deep mobile sleep or silent mode may restrict playback.',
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
    formats: {
      es: 'Entrada: navegación mensual + fecha inicial y final. Salida: cuadrícula mensual interactiva, total de días naturales y semanas exactas.',
      en: 'Input: month navigation plus start and end dates. Output: interactive calendar grid with exact day and week span.',
    },
    limitations: {
      es: 'Es una herramienta de consulta y cálculo de fechas; no guarda eventos personales ni se sincroniza con calendarios externos (Google Calendar/Apple), y cuenta días naturales (sin excluir festivos laborales).',
      en: 'Provides calendar browsing and total calendar-day math only; it does not save events, sync external calendars, or exclude local public holidays.',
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
    formats: {
      es: 'Entrada: descripción de tarea, nivel de prioridad (alta, media, baja) y estado completado. Salida: lista filtrable persistida en almacenamiento local.',
      en: 'Input: task description, priority level (high, medium, low), and completion state. Output: filterable list persisted in browser storage.',
    },
    limitations: {
      es: 'Las tareas se guardan únicamente en el navegador y dispositivo actual mediante localStorage; no existe sincronización en la nube entre dispositivos ni colaboración multiusuario.',
      en: 'Tasks persist strictly inside your current browser via localStorage; there is no cloud cross-device sync or team sharing.',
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
    formats: {
      es: 'Entrada: título y cuerpo en texto plano o Markdown. Salida: autoguardado local, copia al portapapeles y descarga en archivo .txt o .md.',
      en: 'Input: plain text or Markdown title and body. Output: local auto-save, clipboard copy, and .txt or .md file export.',
    },
    limitations: {
      es: 'Almacena tus notas en localStorage sin cifrado adicional ni copia en servidor; si borras los datos del navegador puedes perder las notas no exportadas a .txt/.md.',
      en: 'Stores notes in browser localStorage without cloud backup; clearing browser site data deletes notes that were not exported to .txt/.md.',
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
    formats: {
      es: 'Entrada: elementos separados por salto de línea. Salida: lista ordenada, filtrada, numerada o con viñetas lista para copiar o descargar en TXT.',
      en: 'Input: newline-separated items. Output: sorted, deduplicated, numbered, or bulleted list ready to copy or download as TXT.',
    },
    limitations: {
      es: 'Procesa una entrada por línea sin subniveles anidados ni columnas tipo hoja de cálculo; si buscas tablas o filtros complejos conviene exportar a CSV/XLSX.',
      en: 'Works on flat one-item-per-line text without nested sublists or multi-column table sorting.',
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
    formats: {
      es: 'Entrada: tarjetas de texto clasificadas en Nueva, En marcha y Lista. Salida: tablero interactivo persistido localmente en tu dispositivo.',
      en: 'Input: idea cards organized into New, Active, and Done stages. Output: interactive local board saved in browser storage.',
    },
    limitations: {
      es: 'Mantiene tres columnas fijas sin adjuntos de imagen, fechas límite ni sincronización entre dispositivos distintos.',
      en: 'Uses three fixed columns without file attachments, due-date reminders, or multi-device cloud sync.',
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
    formats: {
      es: 'Entrada: modo Enfoque (25 min), Descanso corto (5 min) o Descanso largo (15 min) con controles Iniciar/Pausar/Reiniciar. Salida: contador regresivo, campana sonora y registro local de sesiones.',
      en: 'Input: Focus (25 min), Short Break (5 min), or Long Break (15 min) controls. Output: countdown display, audio chime, and local session counter.',
    },
    limitations: {
      es: 'Usa los bloques clásicos fijos de 25/5/15 minutos; si necesitas duraciones libres de estudio o cocina usa "Temporizador". Requiere mantener la pestaña abierta para el sonido final.',
      en: 'Uses fixed classic 25/5/15 minute presets; for arbitrary durations use "Countdown Timer". Requires the browser tab to stay open for the chime.',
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
