import type { CategoryMeta, ToolId, ToolMeta } from '../types';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'pdf',
    title: { es: 'PDF y Documentos', en: 'PDF & Documents' },
    description: {
      es: 'Convierte, une y extrae Word, PowerPoint, Excel, PDF, CSV y texto.',
      en: 'Convert, merge, and extract Word, PowerPoint, Excel, PDF, CSV, and text.',
    },
    accentBg: 'bg-[#FF8066]/14',
    accentText: 'text-[#C9482E]',
    darkAccentBg: 'dark:bg-[#FF8066]/18',
    darkAccentText: 'dark:text-[#FF9E8A]',
    iconName: 'FileText',
  },
  {
    id: 'images',
    title: { es: 'Imágenes', en: 'Images' },
    description: {
      es: 'Comprime, recorta, cambia formato y elimina metadatos EXIF.',
      en: 'Compress, crop, convert formats, and strip EXIF metadata.',
    },
    accentBg: 'bg-[#7652D6]/12',
    accentText: 'text-[#7652D6]',
    darkAccentBg: 'dark:bg-[#A78BFA]/20',
    darkAccentText: 'dark:text-[#A78BFA]',
    iconName: 'Image',
  },
  {
    id: 'text',
    title: { es: 'Texto', en: 'Text' },
    description: {
      es: 'Contadores, limpieza, corrector básico y transformaciones.',
      en: 'Counters, cleanup, basic spell check, and case transforms.',
    },
    accentBg: 'bg-[#43C6B7]/16',
    accentText: 'text-[#0F8C7E]',
    darkAccentBg: 'dark:bg-[#5EEAD4]/16',
    darkAccentText: 'dark:text-[#5EEAD4]',
    iconName: 'Type',
  },
  {
    id: 'calculators',
    title: { es: 'Calculadoras', en: 'Calculators' },
    description: {
      es: 'Básica, científica, porcentajes, descuentos, propinas e IMC.',
      en: 'Basic, scientific, percentages, discounts, tips, and BMI.',
    },
    accentBg: 'bg-[#397BFA]/12',
    accentText: 'text-[#2362DF]',
    darkAccentBg: 'dark:bg-[#60A5FA]/18',
    darkAccentText: 'dark:text-[#60A5FA]',
    iconName: 'Calculator',
  },
  {
    id: 'converters',
    title: { es: 'Conversores', en: 'Converters' },
    description: {
      es: 'Monedas en vivo, temperatura, longitud, peso y datos digitales.',
      en: 'Live currency, temperature, length, weight, and data storage.',
    },
    accentBg: 'bg-[#FFD166]/32',
    accentText: 'text-[#8A5A00]',
    darkAccentBg: 'dark:bg-[#FFD166]/18',
    darkAccentText: 'dark:text-[#FFD166]',
    iconName: 'ArrowLeftRight',
  },
  {
    id: 'digital',
    title: { es: 'Herramientas Digitales', en: 'Digital Tools' },
    description: {
      es: 'Códigos QR, contraseñas seguras, cronómetro, temporizador y calendario.',
      en: 'QR codes, secure passwords, stopwatch, timer, and calendar.',
    },
    accentBg: 'bg-[#EF75B5]/15',
    accentText: 'text-[#B8327A]',
    darkAccentBg: 'dark:bg-[#F472B6]/18',
    darkAccentText: 'dark:text-[#F472B6]',
    iconName: 'QrCode',
  },
  {
    id: 'productivity',
    title: { es: 'Productividad', en: 'Productivity' },
    description: {
      es: 'Tareas, notas rápidas, generador de listas, ideas y Pomodoro.',
      en: 'To-do lists, quick notes, list formatter, ideas, and Pomodoro.',
    },
    accentBg: 'bg-[#43C6B7]/16',
    accentText: 'text-[#0F8C7E]',
    darkAccentBg: 'dark:bg-[#5EEAD4]/16',
    darkAccentText: 'dark:text-[#5EEAD4]',
    iconName: 'CheckSquare',
  },
];

export const TOOLS: ToolMeta[] = [
  // A. PDF Y DOCUMENTOS (UNIVERSAL + PDF)
  {
    id: 'doc-scanner',
    category: 'pdf',
    name: {
      es: 'Escáner de documentos: Foto a PDF',
      en: 'Document Scanner: Photo to PDF',
    },
    shortDesc: {
      es: 'Escanea hojas con cámara o fotos, corrige perspectiva, aplica filtros y extrae texto OCR.',
      en: 'Scan pages via camera or photos, fix perspective, apply filters, and extract OCR text.',
    },
    instructions: {
      es: 'Abre la cámara o sube fotografías de tus hojas, ajusta las 4 esquinas si es necesario, elige filtro, ejecuta OCR opcional y descarga en PDF, JPG, TXT o DOCX.',
      en: 'Open your camera or upload photos of pages, fine-tune the 4 corners, choose a filter, run optional local OCR, and export to PDF, JPG, TXT, or DOCX.',
    },
    keywords: [
      'escaner',
      'escanear',
      'escaner de documentos',
      'foto a pdf',
      'camara a pdf',
      'ocr',
      'extraer texto de foto',
      'imagen a texto',
      'recortar hoja',
      'perspectiva',
      'blanco y negro',
      'varias paginas pdf',
      'scanner',
      'document scanner',
      'photo to pdf',
      'scan to pdf',
      'camera scanner',
      'word ocr',
      'docx',
    ],
    popular: true,
    isNew: true,
    iconName: 'ScanLine',
  },
  {
    id: 'doc-convert',
    category: 'pdf',
    name: { es: 'Conversor de documentos', en: 'Universal Document Converter' },
    shortDesc: {
      es: 'Convierte Word, PowerPoint, Excel, PDF, CSV, HTML y Markdown.',
      en: 'Convert between Word, PowerPoint, Excel, PDF, CSV, HTML & Markdown.',
    },
    instructions: {
      es: 'Selecciona un documento (.docx, .pptx, .xlsx, .pdf, .csv, .md, .html, .txt) y elige el formato de salida.',
      en: 'Select a document (.docx, .pptx, .xlsx, .pdf, .csv, .md, .html, .txt) and choose the output format.',
    },
    keywords: [
      'word a pdf',
      'pdf a word',
      'docx a pdf',
      'pptx a pdf',
      'powerpoint a pdf',
      'pdf a powerpoint',
      'excel a pdf',
      'xlsx a csv',
      'convertir word',
      'convertir ppt',
      'convertir documentos',
      'convert word',
      'ppt to pdf',
      'pdf to pptx',
    ],
    popular: true,
    isNew: true,
    iconName: 'ArrowRightLeft',
  },
  {
    id: 'doc-merge',
    category: 'pdf',
    name: { es: 'Unir todo tipo de documentos', en: 'Merge Any Documents' },
    shortDesc: {
      es: 'Combina Word, PowerPoint, Excel, PDF, texto y fotos en un archivo.',
      en: 'Combine Word, PowerPoint, Excel, PDF, text, and images into one file.',
    },
    instructions: {
      es: 'Añade varios documentos de cualquier formato compatible, ordénalos y únelos en PDF, Word o PowerPoint.',
      en: 'Add multiple files of any supported format, reorder them, and merge into PDF, Word, or PowerPoint.',
    },
    keywords: [
      'unir word',
      'unir documentos varios',
      'combinar word y pdf',
      'juntar powerpoint y pdf',
      'merge docx',
      'combine documents',
    ],
    isNew: true,
    iconName: 'Layers',
  },
  {
    id: 'doc-extract',
    category: 'pdf',
    name: { es: 'Dividir y extraer documentos', en: 'Split & Extract Documents' },
    shortDesc: {
      es: 'Extrae diapositivas PPTX, hojas Excel, secciones Word o páginas PDF.',
      en: 'Extract PPTX slides, Excel sheets, Word sections, or PDF pages.',
    },
    instructions: {
      es: 'Sube un documento, revisa sus secciones/diapositivas y extrae solo las que necesites.',
      en: 'Upload a document, review its slides/sheets/pages, and export only what you need.',
    },
    keywords: [
      'extraer diapositivas ppt',
      'dividir word',
      'extraer hojas excel',
      'split pptx',
      'extract docx',
    ],
    isNew: true,
    iconName: 'BookOpenCheck',
  },
  {
    id: 'doc-inspect',
    category: 'pdf',
    name: { es: 'Visor y extractor de texto', en: 'Document Reader & Text Extractor' },
    shortDesc: {
      es: 'Abre Word, PPTX, Excel o PDF sin Office y copia o busca su texto.',
      en: 'Read Word, PPTX, Excel, or PDF without Office and copy or search text.',
    },
    instructions: {
      es: 'Abre cualquier documento para leer su contenido, buscar palabras clave y exportar el texto.',
      en: 'Open any document to read its content, search keywords, and copy or export text.',
    },
    keywords: [
      'abrir word sin app',
      'leer pptx',
      'ver excel',
      'extraer texto documento',
      'read docx',
      'view pptx',
    ],
    isNew: true,
    iconName: 'FileSearch',
  },
  {
    id: 'pdf-merge',
    category: 'pdf',
    name: { es: 'Unir archivos PDF', en: 'Merge PDFs' },
    shortDesc: {
      es: 'Combina dos o más documentos PDF en un único archivo.',
      en: 'Combine two or more PDF documents into a single file.',
    },
    instructions: {
      es: 'Selecciona al menos 2 archivos PDF, ordénalos y pulsa Unir PDFs.',
      en: 'Select at least 2 PDF files, arrange their order, and tap Merge PDFs.',
    },
    keywords: ['unir documentos', 'juntar pdf', 'combinar pdf', 'merge pdf', 'join documents', 'combine'],
    popular: true,
    iconName: 'Files',
  },
  {
    id: 'pdf-split',
    category: 'pdf',
    name: { es: 'Dividir PDF', en: 'Split PDF' },
    shortDesc: {
      es: 'Separa un PDF en archivos individuales o en dos partes.',
      en: 'Split a PDF into individual pages or two separate parts.',
    },
    instructions: {
      es: 'Carga un archivo PDF y elige dividir por rango o en páginas sueltas.',
      en: 'Upload a PDF file and choose to split at a page or into individual pages.',
    },
    keywords: ['dividir pdf', 'separar paginas', 'cortar pdf', 'split pdf', 'separate pages'],
    iconName: 'Scissors',
  },
  {
    id: 'pdf-compress',
    category: 'pdf',
    name: { es: 'Comprimir PDF', en: 'Compress PDF' },
    shortDesc: {
      es: 'Reduce el peso de tu PDF optimizando estructura o calidad.',
      en: 'Reduce PDF file size via structure cleanup or page optimization.',
    },
    instructions: {
      es: 'Elige tu PDF y selecciona optimización estándar o compresión visual.',
      en: 'Pick a PDF and choose standard structure cleanup or visual compression.',
    },
    keywords: ['comprimir pdf', 'reducir peso pdf', 'bajar tamaño pdf', 'shrink pdf', 'compress document'],
    popular: true,
    iconName: 'FileDown',
  },
  {
    id: 'img-to-pdf',
    category: 'pdf',
    name: { es: 'Imágenes a PDF', en: 'Images to PDF' },
    shortDesc: {
      es: 'Convierte fotos JPG, PNG o WEBP en un documento PDF.',
      en: 'Convert JPG, PNG, or WEBP photos into a clean PDF document.',
    },
    instructions: {
      es: 'Sube una o varias imágenes, ajusta el margen y genera tu PDF.',
      en: 'Upload one or more images, adjust page margin, and create your PDF.',
    },
    keywords: ['fotos a pdf', 'imagenes a pdf', 'jpg a pdf', 'escanear a pdf', 'images to pdf', 'photo to pdf'],
    popular: true,
    iconName: 'FilePlus2',
  },
  {
    id: 'pdf-to-img',
    category: 'pdf',
    name: { es: 'PDF a Imágenes', en: 'PDF to Images' },
    shortDesc: {
      es: 'Exporta cada página de un PDF como imagen PNG o JPG.',
      en: 'Render each page of a PDF into downloadable PNG or JPG images.',
    },
    instructions: {
      es: 'Carga un PDF para convertir sus páginas en imágenes listas para compartir.',
      en: 'Load a PDF to render its pages into shareable PNG or JPG images.',
    },
    keywords: ['pdf a imagen', 'pdf a png', 'pdf a jpg', 'exportar paginas', 'pdf to image'],
    isNew: true,
    iconName: 'FileImage',
  },
  {
    id: 'pdf-extract',
    category: 'pdf',
    name: { es: 'Extraer páginas PDF', en: 'Extract PDF Pages' },
    shortDesc: {
      es: 'Crea un nuevo PDF solo con las páginas que elijas.',
      en: 'Create a new PDF containing only the specific pages you pick.',
    },
    instructions: {
      es: 'Sube el PDF e indica páginas o rangos (ej. 1, 3-5).',
      en: 'Upload the PDF and specify pages or ranges (e.g., 1, 3-5).',
    },
    keywords: ['extraer paginas', 'sacar hojas pdf', 'extract pages', 'select pdf pages'],
    iconName: 'FileOutput',
  },
  {
    id: 'pdf-rotate',
    category: 'pdf',
    name: { es: 'Girar PDF', en: 'Rotate PDF' },
    shortDesc: {
      es: 'Rota todas o algunas páginas 90°, 180° o 270°.',
      en: 'Rotate all or selected pages by 90°, 180°, or 270°.',
    },
    instructions: {
      es: 'Carga un PDF, elige el ángulo de rotación y descarga el archivo corregido.',
      en: 'Load a PDF, pick the rotation angle, and download the corrected file.',
    },
    keywords: ['girar pdf', 'rotar pdf', 'voltear documento', 'rotate pdf', 'orientation'],
    iconName: 'RotateCw',
  },

  // B. IMÁGENES
  {
    id: 'img-compress',
    category: 'images',
    name: { es: 'Comprimir imágenes', en: 'Compress Images' },
    shortDesc: {
      es: 'Reduce el peso de tus fotos manteniendo buena nitidez.',
      en: 'Shrink photo file size while preserving crisp visual quality.',
    },
    instructions: {
      es: 'Elige una foto, ajusta el deslizador de calidad y compara el ahorro.',
      en: 'Select a photo, tune the quality slider, and compare file savings.',
    },
    keywords: ['reducir el peso de una foto', 'comprimir imagen', 'bajar peso foto', 'optimizar foto', 'compress photo', 'shrink image', 'reduce photo size'],
    popular: true,
    iconName: 'Shrink',
  },
  {
    id: 'img-resize',
    category: 'images',
    name: { es: 'Cambiar tamaño', en: 'Resize Image' },
    shortDesc: {
      es: 'Ajusta el ancho y alto exactos en píxeles o porcentaje.',
      en: 'Resize width and height precisely by pixels or percentage.',
    },
    instructions: {
      es: 'Sube una imagen, define el ancho/alto y mantén o libera la proporción.',
      en: 'Upload an image, enter target width/height, and lock or unlock aspect ratio.',
    },
    keywords: ['cambiar tamaño', 'achicar foto', 'escala', 'pixeles', 'resize image', 'dimensions'],
    iconName: 'Scaling',
  },
  {
    id: 'img-crop',
    category: 'images',
    name: { es: 'Recortar imágenes', en: 'Crop Image' },
    shortDesc: {
      es: 'Recorta fotos en formato libre, 1:1, 4:3 o 16:9.',
      en: 'Crop photos freely or with 1:1, 4:3, and 16:9 aspect presets.',
    },
    instructions: {
      es: 'Selecciona una foto, ajusta el área de recorte y guarda el resultado.',
      en: 'Choose a photo, adjust the crop area sliders or preset, and save.',
    },
    keywords: ['recortar imagen', 'cortar foto', 'encuadrar', 'crop photo', 'trim image'],
    iconName: 'Crop',
  },
  {
    id: 'img-convert',
    category: 'images',
    name: { es: 'Convertir JPG, PNG y WEBP', en: 'Convert JPG, PNG & WEBP' },
    shortDesc: {
      es: 'Transforma imágenes entre formatos JPG, PNG y WEBP al instante.',
      en: 'Convert images seamlessly between JPG, PNG, and WEBP formats.',
    },
    instructions: {
      es: 'Sube una imagen, elige el formato de destino y descárgala sin subirla a servidores.',
      en: 'Upload an image, choose the output format, and download locally.',
    },
    keywords: ['convertir imagen', 'png a jpg', 'jpg a webp', 'webp a png', 'convert image format'],
    popular: true,
    iconName: 'Repeat',
  },
  {
    id: 'img-presets',
    category: 'images',
    name: { es: 'Redimensionar para redes e impresión', en: 'Resize Presets' },
    shortDesc: {
      es: 'Adapta tus fotos a tamaños estándar de web, avatar o documento.',
      en: 'Fit images to standard web, avatar, story, or print dimensions.',
    },
    instructions: {
      es: 'Elige una plantilla de tamaño y selecciona modo Ajustar o Rellenar.',
      en: 'Pick a target dimension preset and choose Fit or Cover mode.',
    },
    keywords: ['redimensionar imagenes', 'tamaño instagram', 'avatar', 'foto documento', 'resize preset'],
    isNew: true,
    iconName: 'LayoutGrid',
  },
  {
    id: 'img-strip-exif',
    category: 'images',
    name: { es: 'Eliminar metadatos (EXIF)', en: 'Strip Metadata (EXIF)' },
    shortDesc: {
      es: 'Borra ubicación GPS, modelo de cámara y datos ocultos de fotos.',
      en: 'Remove GPS coordinates, camera model, and hidden EXIF tags.',
    },
    instructions: {
      es: 'Carga cualquier foto para re-codificarla limpia sin metadatos privados.',
      en: 'Load any photo to re-encode a clean copy stripped of private metadata.',
    },
    keywords: ['eliminar metadatos', 'quitar exif', 'borrar gps foto', 'privacidad foto', 'strip exif', 'remove metadata'],
    isNew: true,
    iconName: 'ShieldCheck',
  },

  // C. TEXTO
  {
    id: 'text-words',
    category: 'text',
    name: { es: 'Contador de palabras', en: 'Word Counter' },
    shortDesc: {
      es: 'Cuenta palabras, oraciones, párrafos y tiempo de lectura.',
      en: 'Count words, sentences, paragraphs, and estimated reading time.',
    },
    instructions: {
      es: 'Escribe o pega tu texto para ver estadísticas en tiempo real.',
      en: 'Type or paste your text to see real-time word and reading stats.',
    },
    keywords: ['contar palabras', 'cuantas palabras', 'estadisticas texto', 'word count', 'reading time'],
    popular: true,
    iconName: 'AlignLeft',
  },
  {
    id: 'text-chars',
    category: 'text',
    name: { es: 'Contador de caracteres', en: 'Character Counter' },
    shortDesc: {
      es: 'Mide caracteres con y sin espacios y límites para redes.',
      en: 'Measure characters with/without spaces and social platform limits.',
    },
    instructions: {
      es: 'Pega tu texto para comprobar longitud exacta y límites de publicación.',
      en: 'Paste your text to inspect exact length and social character limits.',
    },
    keywords: ['contar caracteres', 'longitud texto', 'limite caracteres', 'character count'],
    iconName: 'Hash',
  },
  {
    id: 'text-spell',
    category: 'text',
    name: { es: 'Corrector ortográfico básico', en: 'Basic Spell & Style Check' },
    shortDesc: {
      es: 'Detecta errores comunes, palabras repetidas y puntuación en ES/EN.',
      en: 'Detect common misspellings, repeated words, and punctuation issues.',
    },
    instructions: {
      es: 'Pega un texto en español o inglés y aplica las sugerencias con un toque.',
      en: 'Paste Spanish or English text and apply suggestions with one tap.',
    },
    keywords: ['corrector ortografico', 'revisar ortografia', 'corregir texto', 'spell check', 'grammar'],
    iconName: 'SpellCheck',
  },
  {
    id: 'text-case',
    category: 'text',
    name: { es: 'Mayúsculas y minúsculas', en: 'Case Converter' },
    shortDesc: {
      es: 'Cambia entre MAYÚSCULAS, minúsculas, Tipo Título y más.',
      en: 'Convert text between UPPERCASE, lowercase, Title Case, and more.',
    },
    instructions: {
      es: 'Introduce tu texto y elige el estilo de transformación.',
      en: 'Enter your text and tap your desired case transformation.',
    },
    keywords: ['mayusculas', 'minusculas', 'convertir texto', 'uppercase', 'lowercase', 'title case'],
    iconName: 'CaseSensitive',
  },
  {
    id: 'text-clean',
    category: 'text',
    name: { es: 'Eliminar espacios duplicados', en: 'Clean Duplicate Spaces' },
    shortDesc: {
      es: 'Limpia espacios dobles, saltos de línea extra y tabulaciones.',
      en: 'Strip extra spaces, blank lines, and stray tabs from copied text.',
    },
    instructions: {
      es: 'Pega texto desordenado para normalizar espacios y saltos de línea.',
      en: 'Paste messy text to normalize spaces and extra line breaks cleanly.',
    },
    keywords: ['espacios duplicados', 'limpiar texto', 'quitar espacios', 'remove extra spaces', 'clean text'],
    iconName: 'Eraser',
  },
  {
    id: 'text-random',
    category: 'text',
    name: { es: 'Generador de textos aleatorios', en: 'Random Text Generator' },
    shortDesc: {
      es: 'Genera párrafos Lorem Ipsum o textos de prueba en español/inglés.',
      en: 'Generate Lorem Ipsum or natural sample paragraphs in ES/EN.',
    },
    instructions: {
      es: 'Elige idioma, número de párrafos y copia el texto generado.',
      en: 'Choose language, paragraph count, and copy the generated sample text.',
    },
    keywords: ['texto aleatorio', 'lorem ipsum', 'texto de relleno', 'random text', 'dummy text'],
    iconName: 'TextQuote',
  },

  // D. CALCULADORAS
  {
    id: 'calc-basic',
    category: 'calculators',
    name: { es: 'Calculadora básica', en: 'Basic Calculator' },
    shortDesc: {
      es: 'Operaciones diarias rápidas con historial de cálculos.',
      en: 'Fast everyday arithmetic with a clear calculation tape.',
    },
    instructions: {
      es: 'Usa los botones táctiles o tu teclado para calcular al instante.',
      en: 'Tap the keypad or use your keyboard for instant calculations.',
    },
    keywords: ['calculadora basica', 'sumar', 'restar', 'multiplicar', 'basic calculator'],
    popular: true,
    iconName: 'Calculator',
  },
  {
    id: 'calc-scientific',
    category: 'calculators',
    name: { es: 'Calculadora científica', en: 'Scientific Calculator' },
    shortDesc: {
      es: 'Trigonometría, logaritmos, potencias, raíces y constantes.',
      en: 'Trigonometry, logarithms, exponents, roots, and constants.',
    },
    instructions: {
      es: 'Alterna entre grados (DEG) o radianes (RAD) y evalúa expresiones completas.',
      en: 'Switch between DEG and RAD modes and evaluate full expressions.',
    },
    keywords: ['calculadora cientifica', 'seno', 'coseno', 'logaritmo', 'scientific calculator', 'math'],
    iconName: 'Sigma',
  },
  {
    id: 'calc-percent',
    category: 'calculators',
    name: { es: 'Calculadora de porcentajes', en: 'Percentage Calculator' },
    shortDesc: {
      es: 'Calcula el X% de Y, variación porcentual y proporciones.',
      en: 'Compute X% of Y, percentage increase/decrease, and ratios.',
    },
    instructions: {
      es: 'Elige el modo de cálculo y escribe dos valores para ver el porcentaje.',
      en: 'Pick a calculation mode and type two numbers to see the result.',
    },
    keywords: ['porcentaje', 'calcular por ciento', 'variacion porcentual', 'percentage calculator'],
    iconName: 'Percent',
  },
  {
    id: 'calc-discount',
    category: 'calculators',
    name: { es: 'Calculadora de descuentos', en: 'Discount Calculator' },
    shortDesc: {
      es: 'Descubre el precio final con rebaja e impuestos incluidos.',
      en: 'Calculate final sale price with discount and optional tax.',
    },
    instructions: {
      es: 'Ingresa el precio original, el porcentaje de descuento y el impuesto.',
      en: 'Enter original price, discount percentage, and optional tax rate.',
    },
    keywords: ['descuento', 'rebaja', 'precio final', 'iva', 'discount calculator', 'sale price'],
    iconName: 'BadgePercent',
  },
  {
    id: 'calc-tip',
    category: 'calculators',
    name: { es: 'Calculadora de propinas', en: 'Tip & Bill Splitter' },
    shortDesc: {
      es: 'Calcula la propina y divide la cuenta entre varias personas.',
      en: 'Calculate tip and split the total evenly across guests.',
    },
    instructions: {
      es: 'Escribe el monto de la cuenta, elige el porcentaje y el número de personas.',
      en: 'Enter bill total, select tip percentage, and set number of people.',
    },
    keywords: ['propina', 'dividir cuenta', 'restaurante', 'tip calculator', 'split bill'],
    iconName: 'Receipt',
  },
  {
    id: 'calc-bmi',
    category: 'calculators',
    name: { es: 'Calculadora de IMC', en: 'BMI Calculator' },
    shortDesc: {
      es: 'Referencia informativa de Índice de Masa Corporal (no es diagnóstico).',
      en: 'Informational Body Mass Index reference (not medical diagnosis).',
    },
    instructions: {
      es: 'Ingresa peso y estatura. Herramienta exclusivamente informativa.',
      en: 'Enter weight and height. Strictly for informational reference only.',
    },
    keywords: ['imc', 'indice de masa corporal', 'peso ideal', 'bmi calculator'],
    iconName: 'HeartPulse',
  },

  // E. CONVERSORES
  {
    id: 'conv-units',
    category: 'converters',
    name: { es: 'Conversor de unidades', en: 'Unit Converter' },
    shortDesc: {
      es: 'Convierte velocidad, área, volumen, energía y presión.',
      en: 'Convert speed, area, volume, energy, and pressure units.',
    },
    instructions: {
      es: 'Selecciona la magnitud, escribe un valor y compara unidades.',
      en: 'Pick a physical category, enter a value, and convert instantly.',
    },
    keywords: ['unidades', 'velocidad', 'litros', 'hectareas', 'unit converter', 'volume', 'area'],
    iconName: 'Gauge',
  },
  {
    id: 'conv-temp',
    category: 'converters',
    name: { es: 'Conversor de temperatura', en: 'Temperature Converter' },
    shortDesc: {
      es: 'Convierte entre Celsius (°C), Fahrenheit (°F) y Kelvin (K).',
      en: 'Convert between Celsius (°C), Fahrenheit (°F), and Kelvin (K).',
    },
    instructions: {
      es: 'Modifica cualquier escala para actualizar las otras dos al instante.',
      en: 'Edit any scale to update the other two simultaneously.',
    },
    keywords: ['temperatura', 'celsius', 'fahrenheit', 'kelvin', 'grados', 'temperature converter'],
    iconName: 'Thermometer',
  },
  {
    id: 'conv-length',
    category: 'converters',
    name: { es: 'Conversor de longitud', en: 'Length Converter' },
    shortDesc: {
      es: 'Metros, kilómetros, centímetros, pulgadas, pies y millas.',
      en: 'Meters, kilometers, centimeters, inches, feet, and miles.',
    },
    instructions: {
      es: 'Introduce una distancia y elige las unidades de origen y destino.',
      en: 'Enter a distance and select source and target length units.',
    },
    keywords: ['longitud', 'metros', 'pulgadas', 'pies', 'millas', 'kilometros', 'length converter'],
    iconName: 'Ruler',
  },
  {
    id: 'conv-weight',
    category: 'converters',
    name: { es: 'Conversor de peso', en: 'Weight & Mass Converter' },
    shortDesc: {
      es: 'Gramos, kilogramos, toneladas, libras y onzas.',
      en: 'Grams, kilograms, metric tons, pounds, and ounces.',
    },
    instructions: {
      es: 'Escribe el peso y obtén todas las equivalencias métricas e imperiales.',
      en: 'Type a weight value to view metric and imperial equivalents.',
    },
    keywords: ['peso', 'masa', 'kilos', 'libras', 'onzas', 'weight converter', 'kg to lbs'],
    iconName: 'Scale',
  },
  {
    id: 'conv-storage',
    category: 'converters',
    name: { es: 'Almacenamiento digital', en: 'Digital Storage Converter' },
    shortDesc: {
      es: 'Bytes, KB, MB, GB, TB y unidades binarias KiB, MiB, GiB.',
      en: 'Bytes, KB, MB, GB, TB, and binary units KiB, MiB, GiB.',
    },
    instructions: {
      es: 'Convierte tamaños de archivos y discos entre base decimal y binaria.',
      en: 'Convert file and drive sizes across decimal and binary units.',
    },
    keywords: ['almacenamiento', 'megabytes', 'gigabytes', 'terabytes', 'storage converter', 'mb to gb'],
    iconName: 'HardDrive',
  },
  {
    id: 'conv-currency',
    category: 'converters',
    name: { es: 'Conversor de monedas', en: 'Currency Converter' },
    shortDesc: {
      es: 'Tasas oficiales del Banco Central Europeo con caché offline.',
      en: 'Live European Central Bank rates with offline cached fallback.',
    },
    instructions: {
      es: 'Convierte dólares, euros, pesos y más de 30 divisas internacionales.',
      en: 'Convert USD, EUR, MXN, GBP, and 30+ global currencies.',
    },
    keywords: ['convertir dolares', 'cambio de moneda', 'divisas', 'euros a dolares', 'currency converter', 'exchange rate'],
    popular: true,
    isNew: true,
    iconName: 'CircleDollarSign',
  },

  // F. HERRAMIENTAS DIGITALES
  {
    id: 'dig-qr-gen',
    category: 'digital',
    name: { es: 'Generador de códigos QR', en: 'QR Code Generator' },
    shortDesc: {
      es: 'Crea códigos QR de enlaces, texto o Wi-Fi en PNG o SVG.',
      en: 'Create crisp QR codes for links, text, or Wi-Fi in PNG or SVG.',
    },
    instructions: {
      es: 'Escribe una URL o texto, personaliza el color y descarga o comparte el QR.',
      en: 'Enter a URL or text, customize colors, and download or share the QR.',
    },
    keywords: ['crear un qr', 'generar qr', 'codigo qr', 'qr code generator', 'make qr'],
    popular: true,
    iconName: 'QrCode',
  },
  {
    id: 'dig-qr-read',
    category: 'digital',
    name: { es: 'Lector de códigos QR', en: 'QR Code Reader' },
    shortDesc: {
      es: 'Escanea códigos QR desde tu cámara o desde una imagen.',
      en: 'Scan QR codes live with your camera or from an image file.',
    },
    instructions: {
      es: 'Activa la cámara o sube una captura de pantalla con un código QR.',
      en: 'Start your camera or upload an image/screenshot containing a QR code.',
    },
    keywords: ['leer qr', 'escanear qr', 'camara qr', 'scan qr', 'qr reader'],
    isNew: true,
    iconName: 'ScanLine',
  },
  {
    id: 'dig-password',
    category: 'digital',
    name: { es: 'Generador de contraseñas', en: 'Password Generator' },
    shortDesc: {
      es: 'Claves criptográficas seguras generadas localmente.',
      en: 'Cryptographically random passwords generated locally on-device.',
    },
    instructions: {
      es: 'Ajusta longitud y caracteres permitidos, luego copia tu contraseña segura.',
      en: 'Adjust length and character sets, then copy your secure password.',
    },
    keywords: ['contraseña segura', 'generar clave', 'password generator', 'strong password'],
    popular: true,
    iconName: 'KeyRound',
  },
  {
    id: 'dig-random',
    category: 'digital',
    name: { es: 'Códigos aleatorios y UUID', en: 'Random Code & UUID' },
    shortDesc: {
      es: 'Genera PINs, códigos alfanuméricos, UUID v4 o números al azar.',
      en: 'Generate PINs, promo codes, UUID v4, or random number draws.',
    },
    instructions: {
      es: 'Elige el tipo de código, cantidad y copia o descarga la lista.',
      en: 'Pick code format and quantity, then copy or export the batch.',
    },
    keywords: ['codigo aleatorio', 'uuid', 'pin', 'numero al azar', 'random code', 'sorteo'],
    iconName: 'Shuffle',
  },
  {
    id: 'dig-stopwatch',
    category: 'digital',
    name: { es: 'Cronómetro', en: 'Stopwatch' },
    shortDesc: {
      es: 'Cronómetro de alta precisión con registro de vueltas.',
      en: 'High-precision stopwatch with split and lap recording.',
    },
    instructions: {
      es: 'Pulsa Iniciar para medir tiempo y Vuelta para registrar parciales.',
      en: 'Tap Start to measure elapsed time and Lap to record splits.',
    },
    keywords: ['cronometro', 'medir tiempo', 'vueltas', 'stopwatch', 'lap timer'],
    iconName: 'Timer',
  },
  {
    id: 'dig-timer',
    category: 'digital',
    name: { es: 'Temporizador', en: 'Countdown Timer' },
    shortDesc: {
      es: 'Cuenta regresiva con accesos rápidos y aviso sonoro.',
      en: 'Countdown timer with quick presets and audio chime alert.',
    },
    instructions: {
      es: 'Configura minutos y segundos o elige un preset rápido.',
      en: 'Set minutes and seconds or pick a quick duration preset.',
    },
    keywords: ['temporizador', 'cuenta atras', 'alarma', 'countdown timer'],
    iconName: 'Hourglass',
  },
  {
    id: 'dig-calendar',
    category: 'digital',
    name: { es: 'Calendario y fechas', en: 'Calendar & Date Diff' },
    shortDesc: {
      es: 'Calendario mensual y calculadora de días entre dos fechas.',
      en: 'Interactive monthly calendar and days-between-dates calculator.',
    },
    instructions: {
      es: 'Navega por los meses o calcula exactamente cuántos días faltan.',
      en: 'Browse months or compute the exact day count between two dates.',
    },
    keywords: ['calendario', 'dias entre fechas', 'fecha', 'calendar', 'date calculator'],
    iconName: 'Calendar',
  },

  // G. PRODUCTIVIDAD
  {
    id: 'prod-todo',
    category: 'productivity',
    name: { es: 'Lista de tareas', en: 'To-Do List' },
    shortDesc: {
      es: 'Organiza pendientes con prioridad y guardado automático local.',
      en: 'Organize daily tasks with priorities and automatic local saving.',
    },
    instructions: {
      es: 'Añade tareas, marca las completadas o exporta tu lista.',
      en: 'Add tasks, check them off, filter by status, or export.',
    },
    keywords: ['tareas', 'pendientes', 'checklist', 'to do', 'tasks'],
    popular: true,
    iconName: 'ListTodo',
  },
  {
    id: 'prod-notes',
    category: 'productivity',
    name: { es: 'Notas rápidas', en: 'Quick Notes' },
    shortDesc: {
      es: 'Bloc de notas instantáneo guardado en tu dispositivo.',
      en: 'Instant notepad saved automatically to your device.',
    },
    instructions: {
      es: 'Crea múltiples notas, búscalas y descárgalas en TXT o Markdown.',
      en: 'Create multiple notes, search them, and export to TXT or Markdown.',
    },
    keywords: ['notas rapidas', 'bloc de notas', 'apuntes', 'quick notes', 'notepad'],
    iconName: 'StickyNote',
  },
  {
    id: 'prod-listgen',
    category: 'productivity',
    name: { es: 'Generador de listas', en: 'List Formatter' },
    shortDesc: {
      es: 'Ordena, numera, limpia duplicados y da formato a cualquier lista.',
      en: 'Sort, number, deduplicate, and format any plain text list.',
    },
    instructions: {
      es: 'Escribe un elemento por línea y transforma la lista al instante.',
      en: 'Enter one item per line and format, sort, or deduplicate instantly.',
    },
    keywords: ['generador de listas', 'ordenar lista', 'quitar duplicados', 'list generator', 'sort lines'],
    iconName: 'ListOrdered',
  },
  {
    id: 'prod-ideas',
    category: 'productivity',
    name: { es: 'Organizador de ideas', en: 'Idea Organizer' },
    shortDesc: {
      es: 'Tablero simple para capturar y clasificar ideas por estado.',
      en: 'Simple board to capture and organize ideas by stage.',
    },
    instructions: {
      es: 'Guarda ideas rápidas en columnas: Nueva, En marcha o Lista.',
      en: 'Capture ideas and move them across Idea, Active, or Done stages.',
    },
    keywords: ['organizador de ideas', 'tablero', 'proyectos', 'idea organizer', 'brainstorm'],
    isNew: true,
    iconName: 'Lightbulb',
  },
  {
    id: 'prod-pomodoro',
    category: 'productivity',
    name: { es: 'Temporizador Pomodoro', en: 'Pomodoro Timer' },
    shortDesc: {
      es: 'Ciclos de enfoque de 25 min y descansos con alerta sonora.',
      en: '25-minute focus sprints and breaks with chime notifications.',
    },
    instructions: {
      es: 'Inicia una sesión de enfoque y lleva el conteo de tus pomodoros del día.',
      en: 'Start a focus sprint and track completed sessions today.',
    },
    keywords: ['pomodoro', 'estudiar', 'enfoque', 'concentracion', 'focus timer'],
    iconName: 'Clock',
  },
];

export function getToolById(id: ToolId): ToolMeta | undefined {
  return TOOLS.find((t) => t.id === id);
}

export function getCategoryById(id: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function searchTools(query: string): ToolMeta[] {
  const q = normalizeText(query);
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);

  return TOOLS.map((tool) => {
    const cat = getCategoryById(tool.category);
    const haystack = normalizeText(
      [
        tool.name.es,
        tool.name.en,
        tool.shortDesc.es,
        tool.shortDesc.en,
        cat?.title.es ?? '',
        cat?.title.en ?? '',
        ...tool.keywords,
      ].join(' ')
    );

    let score = 0;
    const titleMatchEs = normalizeText(tool.name.es).includes(q);
    const titleMatchEn = normalizeText(tool.name.en).includes(q);
    if (titleMatchEs || titleMatchEn) score += 10;
    if (tool.keywords.some((k) => normalizeText(k).includes(q))) score += 8;

    let matchedAllTerms = true;
    for (const term of terms) {
      if (haystack.includes(term)) {
        score += 3;
      } else if (term.length > 3) {
        // Check prefix match for partial Spanish/English words
        const prefix = term.slice(0, term.length - 1);
        if (haystack.includes(prefix)) {
          score += 1;
        } else {
          matchedAllTerms = false;
        }
      } else {
        matchedAllTerms = false;
      }
    }

    if (!matchedAllTerms && score < 8) return { tool, score: 0 };
    return { tool, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.tool);
}
