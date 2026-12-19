import type { CategoryId, Language, LocalizedText, NavTab, ToolId } from '../types';

export interface CategorySeoInfo {
  id: CategoryId;
  slug: LocalizedText;
  title: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
}

export interface ToolSeoInfo {
  id: ToolId;
  category: CategoryId;
  slug: LocalizedText;
  name: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
}

export const CATEGORY_SEO: CategorySeoInfo[] = [
  {
    id: 'pdf',
    slug: { es: 'pdf-y-documentos', en: 'pdf-documents' },
    title: { es: 'PDF y Documentos', en: 'PDF & Documents' },
    seoTitle: {
      es: 'Herramientas de PDF y Documentos Gratis | Zyvoria',
      en: 'Free PDF & Document Tools Online | Zyvoria',
    },
    seoDescription: {
      es: 'Convierte Word, PowerPoint y Excel, une y divide archivos PDF, comprime documentos y extrae páginas gratis en tu dispositivo.',
      en: 'Convert Word, PowerPoint, and Excel, merge and split PDFs, compress files, and extract pages free directly on your device.',
    },
  },
  {
    id: 'images',
    slug: { es: 'imagenes', en: 'images' },
    title: { es: 'Imágenes', en: 'Images' },
    seoTitle: {
      es: 'Herramientas de Imágenes Gratis Online | Zyvoria',
      en: 'Free Online Image Tools | Zyvoria',
    },
    seoDescription: {
      es: 'Comprime fotos, cambia tamaño, recorta imágenes, convierte JPG, PNG y WEBP y elimina metadatos EXIF sin subir archivos.',
      en: 'Compress photos, resize, crop images, convert JPG, PNG, and WEBP formats, and strip EXIF metadata privately in your browser.',
    },
  },
  {
    id: 'text',
    slug: { es: 'texto', en: 'text' },
    title: { es: 'Texto', en: 'Text' },
    seoTitle: {
      es: 'Herramientas de Texto Online Gratis | Zyvoria',
      en: 'Free Online Text Tools | Zyvoria',
    },
    seoDescription: {
      es: 'Cuenta palabras y caracteres, revisa ortografía básica, convierte mayúsculas y minúsculas, limpia espacios y genera texto.',
      en: 'Count words and characters, check spelling, convert text case, remove extra spaces, and generate sample paragraphs online.',
    },
  },
  {
    id: 'calculators',
    slug: { es: 'calculadoras', en: 'calculators' },
    title: { es: 'Calculadoras', en: 'Calculators' },
    seoTitle: {
      es: 'Calculadoras Online Gratis y Rápidas | Zyvoria',
      en: 'Free Online Calculators | Zyvoria',
    },
    seoDescription: {
      es: 'Usa calculadora básica, científica, de porcentajes, descuentos, propinas e IMC informativo al instante y sin registros.',
      en: 'Use basic, scientific, percentage, discount, tip splitting, and informational BMI calculators instantly without sign-ups.',
    },
  },
  {
    id: 'converters',
    slug: { es: 'conversores', en: 'converters' },
    title: { es: 'Conversores', en: 'Converters' },
    seoTitle: {
      es: 'Conversores de Monedas y Unidades Gratis | Zyvoria',
      en: 'Free Currency & Unit Converters | Zyvoria',
    },
    seoDescription: {
      es: 'Convierte divisas con tasas oficiales, temperatura, longitud, peso, almacenamiento digital y magnitudes físicas al instante.',
      en: 'Convert currencies with live ECB rates, temperature, length, weight, digital storage, and physical units instantly.',
    },
  },
  {
    id: 'digital',
    slug: { es: 'herramientas-digitales', en: 'digital-tools' },
    title: { es: 'Herramientas Digitales', en: 'Digital Tools' },
    seoTitle: {
      es: 'Herramientas Digitales: QR, Claves y Tiempo | Zyvoria',
      en: 'Digital Tools: QR, Passwords & Timers | Zyvoria',
    },
    seoDescription: {
      es: 'Genera y lee códigos QR, crea contraseñas seguras, códigos UUID, cronómetro, temporizador y calendario con cálculo de días.',
      en: 'Generate and scan QR codes, create cryptographic passwords, UUIDs, stopwatch, countdown timer, and date calculator.',
    },
  },
  {
    id: 'productivity',
    slug: { es: 'productividad', en: 'productivity' },
    title: { es: 'Productividad', en: 'Productivity' },
    seoTitle: {
      es: 'Herramientas de Productividad Gratis | Zyvoria',
      en: 'Free Productivity Tools Online | Zyvoria',
    },
    seoDescription: {
      es: 'Organiza tareas pendientes, notas rápidas, listas ordenadas, tablero de ideas y ciclos Pomodoro guardados en tu dispositivo.',
      en: 'Organize to-do lists, quick notes, formatted lists, idea boards, and Pomodoro focus timers saved locally on your device.',
    },
  },
];

export const TOOL_SEO: ToolSeoInfo[] = [
  // A. PDF & DOCUMENTS
  {
    id: 'doc-scanner',
    category: 'pdf',
    slug: { es: 'escaner-documentos-foto-a-pdf', en: 'document-scanner-photo-to-pdf' },
    name: {
      es: 'Escáner de documentos: Foto a PDF',
      en: 'Document Scanner: Photo to PDF',
    },
    seoTitle: {
      es: 'Escáner de Documentos Online: Foto a PDF y OCR | Zyvoria',
      en: 'Document Scanner Online: Photo to PDF & OCR | Zyvoria',
    },
    seoDescription: {
      es: 'Escanea documentos con tu cámara o fotos, detecta bordes, corrige perspectiva, aplica filtros B/N o color, extrae texto OCR y descarga PDF, JPG, TXT o DOCX.',
      en: 'Scan documents using your camera or photos, auto-detect edges, fix perspective, apply scan filters, run local OCR, and export PDF, JPG, TXT, or DOCX.',
    },
  },
  {
    id: 'doc-convert',
    category: 'pdf',
    slug: { es: 'conversor-de-documentos', en: 'universal-document-converter' },
    name: { es: 'Conversor de documentos', en: 'Universal Document Converter' },
    seoTitle: {
      es: 'Conversor de Documentos Word, PPT, Excel y PDF | Zyvoria',
      en: 'Free Word, PPTX, Excel & PDF Converter | Zyvoria',
    },
    seoDescription: {
      es: 'Convierte archivos Word, PowerPoint, Excel, PDF, CSV, HTML y Markdown gratis desde tu navegador sin subir datos a servidores.',
      en: 'Convert Word, PowerPoint, Excel, PDF, CSV, HTML, and Markdown files free directly in your browser without server uploads.',
    },
  },
  {
    id: 'doc-merge',
    category: 'pdf',
    slug: { es: 'unir-documentos', en: 'merge-any-documents' },
    name: { es: 'Unir todo tipo de documentos', en: 'Merge Any Documents' },
    seoTitle: {
      es: 'Unir Documentos Word, PPT, Excel y PDF Online | Zyvoria',
      en: 'Merge Word, PPTX, Excel & PDF Files Free | Zyvoria',
    },
    seoDescription: {
      es: 'Combina archivos Word, PowerPoint, Excel, PDF, texto e imágenes en un único archivo ordenado directamente en tu dispositivo.',
      en: 'Combine Word, PowerPoint, Excel, PDF, text, and images into a single organized document directly on your device.',
    },
  },
  {
    id: 'doc-extract',
    category: 'pdf',
    slug: { es: 'dividir-y-extraer-documentos', en: 'split-extract-documents' },
    name: { es: 'Dividir y extraer documentos', en: 'Split & Extract Documents' },
    seoTitle: {
      es: 'Dividir y Extraer Word, PowerPoint y Excel | Zyvoria',
      en: 'Split & Extract PPTX, Excel & Word Sections | Zyvoria',
    },
    seoDescription: {
      es: 'Extrae diapositivas de PowerPoint, hojas de Excel, secciones de Word o páginas de PDF en segundos y de forma privada.',
      en: 'Extract PowerPoint slides, Excel sheets, Word sections, or PDF pages in seconds with private local processing.',
    },
  },
  {
    id: 'doc-inspect',
    category: 'pdf',
    slug: { es: 'visor-y-extractor-de-texto', en: 'document-reader-text-extractor' },
    name: { es: 'Visor y extractor de texto', en: 'Document Reader & Text Extractor' },
    seoTitle: {
      es: 'Visor de Word, PPTX, Excel y Extractor de Texto | Zyvoria',
      en: 'Read Word, PPTX, Excel & Extract Text Free | Zyvoria',
    },
    seoDescription: {
      es: 'Abre documentos Word, PowerPoint, Excel o PDF sin instalar Office, busca palabras clave y copia o exporta su texto.',
      en: 'Open Word, PowerPoint, Excel, or PDF files without Office installed, search keywords, and copy or export plain text.',
    },
  },
  {
    id: 'pdf-merge',
    category: 'pdf',
    slug: { es: 'unir-pdf', en: 'merge-pdfs' },
    name: { es: 'Unir archivos PDF', en: 'Merge PDFs' },
    seoTitle: {
      es: 'Unir Archivos PDF Gratis Online y Sin Límites | Zyvoria',
      en: 'Merge PDF Files Online Free & Privately | Zyvoria',
    },
    seoDescription: {
      es: 'Une dos o más archivos PDF en un solo documento ordenado al instante. Procesamiento privado en tu dispositivo sin marcas de agua.',
      en: 'Combine two or more PDF files into one ordered document in seconds. Private browser processing with no watermarks.',
    },
  },
  {
    id: 'pdf-split',
    category: 'pdf',
    slug: { es: 'dividir-pdf', en: 'split-pdf' },
    name: { es: 'Dividir PDF', en: 'Split PDF' },
    seoTitle: {
      es: 'Dividir PDF en Páginas o Partes Gratis | Zyvoria',
      en: 'Split PDF into Pages or Parts Online Free | Zyvoria',
    },
    seoDescription: {
      es: 'Separa un documento PDF por punto de corte o en archivos individuales por página de forma rápida, gratuita y local.',
      en: 'Split a PDF at any page or export every page as an individual file quickly, free, and locally on your device.',
    },
  },
  {
    id: 'pdf-compress',
    category: 'pdf',
    slug: { es: 'comprimir-pdf', en: 'compress-pdf' },
    name: { es: 'Comprimir PDF', en: 'Compress PDF' },
    seoTitle: {
      es: 'Comprimir PDF Gratis Online y Reducir Peso | Zyvoria',
      en: 'Compress PDF Free Online & Reduce Size | Zyvoria',
    },
    seoDescription: {
      es: 'Reduce el tamaño de archivos PDF limpiando su estructura u optimizando calidad visual directamente en tu navegador.',
      en: 'Shrink PDF file sizes through structure optimization or visual compression directly in your browser without uploads.',
    },
  },
  {
    id: 'img-to-pdf',
    category: 'pdf',
    slug: { es: 'imagenes-a-pdf', en: 'images-to-pdf' },
    name: { es: 'Imágenes a PDF', en: 'Images to PDF' },
    seoTitle: {
      es: 'Convertir Imágenes JPG y PNG a PDF Gratis | Zyvoria',
      en: 'Convert JPG, PNG & WEBP Images to PDF Free | Zyvoria',
    },
    seoDescription: {
      es: 'Transforma una o varias fotos JPG, PNG o WEBP en un archivo PDF limpio con márgenes ajustables en segundos.',
      en: 'Turn one or multiple JPG, PNG, or WEBP photos into a clean PDF document with adjustable margins in seconds.',
    },
  },
  {
    id: 'pdf-to-img',
    category: 'pdf',
    slug: { es: 'pdf-a-imagenes', en: 'pdf-to-images' },
    name: { es: 'PDF a Imágenes', en: 'PDF to Images' },
    seoTitle: {
      es: 'Convertir PDF a Imágenes PNG o JPG Gratis | Zyvoria',
      en: 'Convert PDF Pages to PNG or JPG Images Free | Zyvoria',
    },
    seoDescription: {
      es: 'Exporta cada página de cualquier archivo PDF como imagen PNG o JPG de alta nitidez sin subir tus documentos.',
      en: 'Render every page of a PDF file into crisp downloadable PNG or JPG images directly on your own device.',
    },
  },
  {
    id: 'pdf-extract',
    category: 'pdf',
    slug: { es: 'extraer-paginas-pdf', en: 'extract-pdf-pages' },
    name: { es: 'Extraer páginas PDF', en: 'Extract PDF Pages' },
    seoTitle: {
      es: 'Extraer Páginas de un PDF Gratis Online | Zyvoria',
      en: 'Extract Specific Pages from PDF Free | Zyvoria',
    },
    seoDescription: {
      es: 'Crea un nuevo documento PDF seleccionando exactamente las páginas o rangos que necesitas sin instalar programas.',
      en: 'Create a new PDF containing only the exact pages or ranges you select, fast and free without software installs.',
    },
  },
  {
    id: 'pdf-rotate',
    category: 'pdf',
    slug: { es: 'girar-pdf', en: 'rotate-pdf' },
    name: { es: 'Girar PDF', en: 'Rotate PDF' },
    seoTitle: {
      es: 'Girar Páginas de un PDF 90, 180 o 270 Grados | Zyvoria',
      en: 'Rotate PDF Pages 90, 180 or 270 Degrees Free | Zyvoria',
    },
    seoDescription: {
      es: 'Corrige la orientación de todas o determinadas páginas de tu archivo PDF girándolas 90°, 180° o 270° al instante.',
      en: 'Fix upside-down or sideways PDF pages by rotating all or selected pages 90°, 180°, or 270° instantly.',
    },
  },

  // B. IMAGES
  {
    id: 'img-compress',
    category: 'images',
    slug: { es: 'comprimir-imagenes', en: 'compress-images' },
    name: { es: 'Comprimir imágenes', en: 'Compress Images' },
    seoTitle: {
      es: 'Comprimir Imágenes JPG, PNG y WEBP Gratis | Zyvoria',
      en: 'Compress JPG, PNG & WEBP Images Online Free | Zyvoria',
    },
    seoDescription: {
      es: 'Reduce el peso de tus fotos manteniendo gran nitidez, compara el porcentaje de ahorro y descarga al instante.',
      en: 'Reduce photo file size while preserving visual sharpness, compare exact savings, and download locally.',
    },
  },
  {
    id: 'img-resize',
    category: 'images',
    slug: { es: 'cambiar-tamano-imagen', en: 'resize-image' },
    name: { es: 'Cambiar tamaño', en: 'Resize Image' },
    seoTitle: {
      es: 'Cambiar Tamaño de Imágenes en Píxeles Gratis | Zyvoria',
      en: 'Resize Images by Pixels or Percentage Free | Zyvoria',
    },
    seoDescription: {
      es: 'Ajusta el ancho y alto exactos de cualquier imagen manteniendo o liberando la proporción original sin pérdida de privacidad.',
      en: 'Resize any image to exact pixel or percentage dimensions while locking or customizing aspect ratio privately.',
    },
  },
  {
    id: 'img-crop',
    category: 'images',
    slug: { es: 'recortar-imagenes', en: 'crop-image' },
    name: { es: 'Recortar imágenes', en: 'Crop Image' },
    seoTitle: {
      es: 'Recortar Imágenes Online Gratis (1:1, 4:3, 16:9) | Zyvoria',
      en: 'Crop Images Online Free (1:1, 4:3, 16:9) | Zyvoria',
    },
    seoDescription: {
      es: 'Recorta fotos con formato libre o proporciones 1:1, 4:3 y 16:9 desde tu navegador sin marcas de agua.',
      en: 'Crop photos freely or with exact 1:1, 4:3, and 16:9 aspect presets right in your browser with zero watermarks.',
    },
  },
  {
    id: 'img-convert',
    category: 'images',
    slug: { es: 'convertir-jpg-png-webp', en: 'convert-jpg-png-webp' },
    name: { es: 'Convertir JPG, PNG y WEBP', en: 'Convert JPG, PNG & WEBP' },
    seoTitle: {
      es: 'Convertir Imágenes JPG, PNG y WEBP Gratis | Zyvoria',
      en: 'Convert Between JPG, PNG & WEBP Online Free | Zyvoria',
    },
    seoDescription: {
      es: 'Transforma imágenes entre JPG, PNG y WEBP al instante en tu dispositivo sin subir tus fotos a internet.',
      en: 'Convert images seamlessly between JPG, PNG, and WEBP formats directly on your device without uploading.',
    },
  },
  {
    id: 'img-presets',
    category: 'images',
    slug: { es: 'redimensionar-redes-impresion', en: 'resize-presets' },
    name: { es: 'Redimensionar para redes e impresión', en: 'Resize Presets' },
    seoTitle: {
      es: 'Redimensionar Fotos para Redes e Impresión | Zyvoria',
      en: 'Resize Images for Social Media & Print Presets | Zyvoria',
    },
    seoDescription: {
      es: 'Adapta fotos automáticamente a medidas estándar de Instagram, avatares, miniaturas HD y documentos de impresión.',
      en: 'Fit images automatically to standard Instagram, avatar, HD thumbnail, and print document dimensions.',
    },
  },
  {
    id: 'img-strip-exif',
    category: 'images',
    slug: { es: 'eliminar-metadatos-exif', en: 'strip-metadata-exif' },
    name: { es: 'Eliminar metadatos (EXIF)', en: 'Strip Metadata (EXIF)' },
    seoTitle: {
      es: 'Eliminar Metadatos EXIF y GPS de Fotos Gratis | Zyvoria',
      en: 'Remove EXIF & GPS Metadata from Photos Free | Zyvoria',
    },
    seoDescription: {
      es: 'Borra coordenadas GPS, modelo de cámara y etiquetas ocultas de tus fotos antes de compartirlas en línea.',
      en: 'Strip GPS coordinates, camera model, and hidden EXIF tags from your photos before sharing them online.',
    },
  },

  // C. TEXT
  {
    id: 'text-words',
    category: 'text',
    slug: { es: 'contador-de-palabras', en: 'word-counter' },
    name: { es: 'Contador de palabras', en: 'Word Counter' },
    seoTitle: {
      es: 'Contador de Palabras y Tiempo de Lectura | Zyvoria',
      en: 'Free Online Word Counter & Reading Time | Zyvoria',
    },
    seoDescription: {
      es: 'Cuenta palabras, oraciones, párrafos y tiempo estimado de lectura en tiempo real mientras escribes o pegas texto.',
      en: 'Count words, sentences, paragraphs, and estimated reading time in real time as you type or paste text.',
    },
  },
  {
    id: 'text-chars',
    category: 'text',
    slug: { es: 'contador-de-caracteres', en: 'character-counter' },
    name: { es: 'Contador de caracteres', en: 'Character Counter' },
    seoTitle: {
      es: 'Contador de Caracteres Online con y sin Espacios | Zyvoria',
      en: 'Free Character Counter with & without Spaces | Zyvoria',
    },
    seoDescription: {
      es: 'Mide caracteres exactos con y sin espacios y comprueba límites de publicaciones para X, Instagram y meta descripciones.',
      en: 'Measure exact character counts with and without spaces and verify limits for X, Instagram, and SEO snippets.',
    },
  },
  {
    id: 'text-spell',
    category: 'text',
    slug: { es: 'corrector-ortografico-basico', en: 'basic-spell-check' },
    name: { es: 'Corrector ortográfico básico', en: 'Basic Spell & Style Check' },
    seoTitle: {
      es: 'Corrector Ortográfico Básico Español e Inglés | Zyvoria',
      en: 'Free Basic Spell & Style Checker Online | Zyvoria',
    },
    seoDescription: {
      es: 'Detecta errores frecuentes, palabras duplicadas y fallos de puntuación en español e inglés y corrígelos con un clic.',
      en: 'Detect common misspellings, repeated words, and punctuation issues in Spanish and English with one-tap fixes.',
    },
  },
  {
    id: 'text-case',
    category: 'text',
    slug: { es: 'convertidor-mayusculas-minusculas', en: 'case-converter' },
    name: { es: 'Mayúsculas y minúsculas', en: 'Case Converter' },
    seoTitle: {
      es: 'Convertir Mayúsculas y Minúsculas Online | Zyvoria',
      en: 'Online Text Case Converter (UPPER, lower, Title) | Zyvoria',
    },
    seoDescription: {
      es: 'Transforma cualquier texto entre MAYÚSCULAS, minúsculas, Tipo Título y formato oración al instante.',
      en: 'Transform any text between UPPERCASE, lowercase, Title Case, and sentence case in one click.',
    },
  },
  {
    id: 'text-clean',
    category: 'text',
    slug: { es: 'eliminar-espacios-duplicados', en: 'clean-duplicate-spaces' },
    name: { es: 'Eliminar espacios duplicados', en: 'Clean Duplicate Spaces' },
    seoTitle: {
      es: 'Eliminar Espacios Duplicados y Saltos de Línea | Zyvoria',
      en: 'Remove Extra Spaces & Blank Lines Online | Zyvoria',
    },
    seoDescription: {
      es: 'Limpia espacios dobles, tabulaciones y líneas vacías sobrantes de textos copiados desde PDF o sitios web.',
      en: 'Strip duplicate spaces, stray tabs, and extra blank lines from text copied out of PDFs or websites.',
    },
  },
  {
    id: 'text-random',
    category: 'text',
    slug: { es: 'generador-textos-aleatorios', en: 'random-text-generator' },
    name: { es: 'Generador de textos aleatorios', en: 'Random Text Generator' },
    seoTitle: {
      es: 'Generador de Textos Aleatorios y Lorem Ipsum | Zyvoria',
      en: 'Random Sample Text & Lorem Ipsum Generator | Zyvoria',
    },
    seoDescription: {
      es: 'Crea párrafos Lorem Ipsum o textos naturales de relleno en español e inglés para maquetas, diseños y pruebas.',
      en: 'Generate Lorem Ipsum or natural sample paragraphs in Spanish and English for mockups, layouts, and testing.',
    },
  },

  // D. CALCULATORS
  {
    id: 'calc-basic',
    category: 'calculators',
    slug: { es: 'calculadora-basica', en: 'basic-calculator' },
    name: { es: 'Calculadora básica', en: 'Basic Calculator' },
    seoTitle: {
      es: 'Calculadora Básica Online Gratis con Historial | Zyvoria',
      en: 'Free Online Basic Calculator with Tape History | Zyvoria',
    },
    seoDescription: {
      es: 'Realiza sumas, restas, multiplicaciones y divisiones rápidas con historial de operaciones y soporte de teclado.',
      en: 'Perform fast everyday arithmetic with a clear calculation history and full physical keyboard support.',
    },
  },
  {
    id: 'calc-scientific',
    category: 'calculators',
    slug: { es: 'calculadora-cientifica', en: 'scientific-calculator' },
    name: { es: 'Calculadora científica', en: 'Scientific Calculator' },
    seoTitle: {
      es: 'Calculadora Científica Online Gratis (DEG / RAD) | Zyvoria',
      en: 'Free Online Scientific Calculator (DEG & RAD) | Zyvoria',
    },
    seoDescription: {
      es: 'Evalúa funciones trigonométricas, logaritmos, potencias, raíces y constantes en grados o radianes al instante.',
      en: 'Evaluate trigonometry, logarithms, powers, roots, and math constants in degrees or radians directly online.',
    },
  },
  {
    id: 'calc-percent',
    category: 'calculators',
    slug: { es: 'calculadora-de-porcentajes', en: 'percentage-calculator' },
    name: { es: 'Calculadora de porcentajes', en: 'Percentage Calculator' },
    seoTitle: {
      es: 'Calculadora de Porcentajes Online Gratis | Zyvoria',
      en: 'Free Online Percentage Calculator | Zyvoria',
    },
    seoDescription: {
      es: 'Calcula el porcentaje de cualquier cantidad, qué porcentaje representa un número y la variación porcentual exacta.',
      en: 'Calculate X% of Y, percentage ratios, and percentage increase or decrease quickly and accurately.',
    },
  },
  {
    id: 'calc-discount',
    category: 'calculators',
    slug: { es: 'calculadora-de-descuentos', en: 'discount-calculator' },
    name: { es: 'Calculadora de descuentos', en: 'Discount Calculator' },
    seoTitle: {
      es: 'Calculadora de Descuentos y Precio Final | Zyvoria',
      en: 'Discount & Final Sale Price Calculator | Zyvoria',
    },
    seoDescription: {
      es: 'Calcula cuánto ahorras y el precio final de cualquier compra aplicando porcentaje de rebaja e impuestos opcionales.',
      en: 'Find your exact savings and final checkout price after applying discounts and optional sales tax.',
    },
  },
  {
    id: 'calc-tip',
    category: 'calculators',
    slug: { es: 'calculadora-de-propinas', en: 'tip-bill-splitter' },
    name: { es: 'Calculadora de propinas', en: 'Tip & Bill Splitter' },
    seoTitle: {
      es: 'Calculadora de Propinas y Dividir la Cuenta | Zyvoria',
      en: 'Free Tip Calculator & Bill Splitter Online | Zyvoria',
    },
    seoDescription: {
      es: 'Calcula el monto exacto de la propina y reparte el total de la cuenta equitativamente entre varias personas.',
      en: 'Calculate exact tip amounts and split restaurant or group bills evenly across any number of people.',
    },
  },
  {
    id: 'calc-bmi',
    category: 'calculators',
    slug: { es: 'calculadora-de-imc', en: 'bmi-calculator' },
    name: { es: 'Calculadora de IMC', en: 'BMI Calculator' },
    seoTitle: {
      es: 'Calculadora de IMC Informativa (Peso y Talla) | Zyvoria',
      en: 'Informational BMI Calculator (Metric & Imperial) | Zyvoria',
    },
    seoDescription: {
      es: 'Consulta tu Índice de Masa Corporal aproximado en sistema métrico o imperial como referencia informativa no diagnóstica.',
      en: 'Check your approximate Body Mass Index in metric or imperial units as a purely informational reference.',
    },
  },

  // E. CONVERTERS
  {
    id: 'conv-units',
    category: 'converters',
    slug: { es: 'conversor-de-unidades', en: 'unit-converter' },
    name: { es: 'Conversor de unidades', en: 'Unit Converter' },
    seoTitle: {
      es: 'Conversor de Unidades: Área, Volumen y Presión | Zyvoria',
      en: 'Online Unit Converter: Speed, Area & Volume | Zyvoria',
    },
    seoDescription: {
      es: 'Convierte al instante unidades de velocidad, área, volumen, energía y presión con equivalencias precisas.',
      en: 'Convert speed, area, volume, energy, and pressure measurements accurately in one clean interface.',
    },
  },
  {
    id: 'conv-temp',
    category: 'converters',
    slug: { es: 'conversor-de-temperatura', en: 'temperature-converter' },
    name: { es: 'Conversor de temperatura', en: 'Temperature Converter' },
    seoTitle: {
      es: 'Conversor de Temperatura: Celsius, Fahrenheit y K | Zyvoria',
      en: 'Temperature Converter: Celsius, Fahrenheit, Kelvin | Zyvoria',
    },
    seoDescription: {
      es: 'Convierte grados Celsius (°C), Fahrenheit (°F) y Kelvin (K) simultáneamente al escribir en cualquiera de las escalas.',
      en: 'Convert between Celsius (°C), Fahrenheit (°F), and Kelvin (K) simultaneously as you type any value.',
    },
  },
  {
    id: 'conv-length',
    category: 'converters',
    slug: { es: 'conversor-de-longitud', en: 'length-converter' },
    name: { es: 'Conversor de longitud', en: 'Length Converter' },
    seoTitle: {
      es: 'Conversor de Longitud: Metros, Pies y Millas | Zyvoria',
      en: 'Length Converter: Meters, Inches, Feet & Miles | Zyvoria',
    },
    seoDescription: {
      es: 'Transforma distancias entre milímetros, centímetros, metros, kilómetros, pulgadas, pies, yardas y millas.',
      en: 'Convert distances across millimeters, centimeters, meters, kilometers, inches, feet, yards, and miles.',
    },
  },
  {
    id: 'conv-weight',
    category: 'converters',
    slug: { es: 'conversor-de-peso', en: 'weight-mass-converter' },
    name: { es: 'Conversor de peso', en: 'Weight & Mass Converter' },
    seoTitle: {
      es: 'Conversor de Peso: Kilos, Gramos, Libras y Onzas | Zyvoria',
      en: 'Weight & Mass Converter: Kg, Grams, Lbs & Oz | Zyvoria',
    },
    seoDescription: {
      es: 'Convierte fácilmente gramos, kilogramos, toneladas métricas, libras y onzas con resultados simultáneos.',
      en: 'Convert grams, kilograms, metric tons, pounds, and ounces effortlessly with live simultaneous equivalents.',
    },
  },
  {
    id: 'conv-storage',
    category: 'converters',
    slug: { es: 'conversor-almacenamiento-digital', en: 'digital-storage-converter' },
    name: { es: 'Almacenamiento digital', en: 'Digital Storage Converter' },
    seoTitle: {
      es: 'Conversor de Almacenamiento: MB, GB, TB y GiB | Zyvoria',
      en: 'Digital Storage Converter: Bytes, MB, GB & TB | Zyvoria',
    },
    seoDescription: {
      es: 'Calcula equivalencias de tamaño de archivos y discos entre Bytes, KB, MB, GB, TB y unidades binarias KiB, MiB, GiB.',
      en: 'Convert file and disk sizes across Bytes, KB, MB, GB, TB, and binary units KiB, MiB, and GiB accurately.',
    },
  },
  {
    id: 'conv-currency',
    category: 'converters',
    slug: { es: 'conversor-de-monedas', en: 'currency-converter' },
    name: { es: 'Conversor de monedas', en: 'Currency Converter' },
    seoTitle: {
      es: 'Conversor de Monedas y Divisas en Vivo | Zyvoria',
      en: 'Free Live Currency & Exchange Rate Converter | Zyvoria',
    },
    seoDescription: {
      es: 'Convierte dólares, euros, pesos y más de 30 divisas con tasas oficiales del Banco Central Europeo y respaldo offline.',
      en: 'Convert USD, EUR, MXN, GBP, and 30+ global currencies using official ECB rates with cached offline support.',
    },
  },

  // F. DIGITAL TOOLS
  {
    id: 'dig-qr-gen',
    category: 'digital',
    slug: { es: 'generador-de-codigos-qr', en: 'qr-code-generator' },
    name: { es: 'Generador de códigos QR', en: 'QR Code Generator' },
    seoTitle: {
      es: 'Generador de Códigos QR Gratis en PNG y SVG | Zyvoria',
      en: 'Free QR Code Generator Online (PNG & SVG) | Zyvoria',
    },
    seoDescription: {
      es: 'Crea códigos QR personalizados para enlaces, texto o redes Wi-Fi y descárgalos gratis en alta calidad PNG o SVG.',
      en: 'Create custom QR codes for links, text, or Wi-Fi networks and download them free in crisp PNG or SVG.',
    },
  },
  {
    id: 'dig-qr-read',
    category: 'digital',
    slug: { es: 'lector-de-codigos-qr', en: 'qr-code-reader' },
    name: { es: 'Lector de códigos QR', en: 'QR Code Reader' },
    seoTitle: {
      es: 'Lector de Códigos QR Online con Cámara o Imagen | Zyvoria',
      en: 'Online QR Code Scanner via Camera or Image | Zyvoria',
    },
    seoDescription: {
      es: 'Escanea códigos QR directamente con la cámara de tu celular o subiendo una imagen o captura de pantalla.',
      en: 'Scan QR codes live using your device camera or by uploading an image or screenshot directly in your browser.',
    },
  },
  {
    id: 'dig-password',
    category: 'digital',
    slug: { es: 'generador-de-contrasenas', en: 'password-generator' },
    name: { es: 'Generador de contraseñas', en: 'Password Generator' },
    seoTitle: {
      es: 'Generador de Contraseñas Seguras Locales | Zyvoria',
      en: 'Secure Random Password Generator Online | Zyvoria',
    },
    seoDescription: {
      es: 'Genera contraseñas criptográficamente aleatorias en tu dispositivo con control de longitud, símbolos y números.',
      en: 'Create cryptographically random passwords locally on your device with customizable length and character sets.',
    },
  },
  {
    id: 'dig-random',
    category: 'digital',
    slug: { es: 'codigos-aleatorios-uuid', en: 'random-code-uuid' },
    name: { es: 'Códigos aleatorios y UUID', en: 'Random Code & UUID' },
    seoTitle: {
      es: 'Generador de Códigos Aleatorios, PIN y UUID v4 | Zyvoria',
      en: 'Random Code, PIN & UUID v4 Generator Online | Zyvoria',
    },
    seoDescription: {
      es: 'Crea lotes de códigos alfanuméricos, PINs numéricos, UUID v4 o sorteos aleatorios listos para copiar o exportar.',
      en: 'Generate batches of alphanumeric promo codes, numeric PINs, UUID v4 IDs, or random number draws instantly.',
    },
  },
  {
    id: 'dig-stopwatch',
    category: 'digital',
    slug: { es: 'cronometro-online', en: 'online-stopwatch' },
    name: { es: 'Cronómetro', en: 'Stopwatch' },
    seoTitle: {
      es: 'Cronómetro Online de Precisión con Vueltas | Zyvoria',
      en: 'Free Precision Online Stopwatch with Laps | Zyvoria',
    },
    seoDescription: {
      es: 'Mide tiempos con precisión de milisegundos, registra vueltas parciales y funciona incluso sin conexión a internet.',
      en: 'Measure elapsed time down to milliseconds, record split laps, and run smoothly even offline in your browser.',
    },
  },
  {
    id: 'dig-timer',
    category: 'digital',
    slug: { es: 'temporizador-online', en: 'countdown-timer' },
    name: { es: 'Temporizador', en: 'Countdown Timer' },
    seoTitle: {
      es: 'Temporizador Online y Cuenta Regresiva Gratis | Zyvoria',
      en: 'Free Online Countdown Timer with Sound Alert | Zyvoria',
    },
    seoDescription: {
      es: 'Configura cuentas regresivas personalizadas o con accesos rápidos para cocinar, estudiar o entrenar con aviso sonoro.',
      en: 'Set custom countdown timers or quick presets for cooking, study, or workouts with a built-in sound chime.',
    },
  },
  {
    id: 'dig-calendar',
    category: 'digital',
    slug: { es: 'calendario-y-fechas', en: 'calendar-date-calculator' },
    name: { es: 'Calendario y fechas', en: 'Calendar & Date Diff' },
    seoTitle: {
      es: 'Calendario Online y Calculadora de Días entre Fechas | Zyvoria',
      en: 'Online Calendar & Days Between Dates Calculator | Zyvoria',
    },
    seoDescription: {
      es: 'Consulta cualquier mes en el calendario y calcula exactamente cuántos días, semanas y meses hay entre dos fechas.',
      en: 'Browse any month on an interactive calendar and calculate exact days, weeks, and months between two dates.',
    },
  },

  // G. PRODUCTIVITY
  {
    id: 'prod-todo',
    category: 'productivity',
    slug: { es: 'lista-de-tareas', en: 'todo-list' },
    name: { es: 'Lista de tareas', en: 'To-Do List' },
    seoTitle: {
      es: 'Lista de Tareas Online Gratis sin Registro | Zyvoria',
      en: 'Free Online To-Do List with Local Saving | Zyvoria',
    },
    seoDescription: {
      es: 'Organiza tus pendientes diarios por prioridad y estado con guardado automático en tu navegador sin crear cuentas.',
      en: 'Organize daily tasks by priority and status with automatic local browser saving and zero account sign-up.',
    },
  },
  {
    id: 'prod-notes',
    category: 'productivity',
    slug: { es: 'notas-rapidas', en: 'quick-notes' },
    name: { es: 'Notas rápidas', en: 'Quick Notes' },
    seoTitle: {
      es: 'Bloc de Notas Online Rápido y Privado | Zyvoria',
      en: 'Fast Private Online Quick Notes Notepad | Zyvoria',
    },
    seoDescription: {
      es: 'Escribe, busca y guarda múltiples notas en tu dispositivo al instante y expórtalas en TXT o Markdown.',
      en: 'Write, search, and keep multiple notes locally on your device and export them anytime as TXT or Markdown.',
    },
  },
  {
    id: 'prod-listgen',
    category: 'productivity',
    slug: { es: 'generador-de-listas', en: 'list-formatter' },
    name: { es: 'Generador de listas', en: 'List Formatter' },
    seoTitle: {
      es: 'Ordenar, Numerar y Limpiar Listas Online | Zyvoria',
      en: 'Sort, Number & Deduplicate Lists Online | Zyvoria',
    },
    seoDescription: {
      es: 'Ordena alfabéticamente, numera, añade viñetas y elimina duplicados de cualquier lista de texto en un clic.',
      en: 'Alphabetically sort, number, bullet-format, and remove duplicates from any plain-text list in one click.',
    },
  },
  {
    id: 'prod-ideas',
    category: 'productivity',
    slug: { es: 'organizador-de-ideas', en: 'idea-organizer' },
    name: { es: 'Organizador de ideas', en: 'Idea Organizer' },
    seoTitle: {
      es: 'Organizador de Ideas y Tablero Simple Gratis | Zyvoria',
      en: 'Simple Idea Organizer & Project Board Free | Zyvoria',
    },
    seoDescription: {
      es: 'Captura ideas rápidas y clasifícalas por etapas (Nueva, En marcha o Lista) guardadas localmente en tu dispositivo.',
      en: 'Capture quick ideas and organize them across stages (New, Active, Done) saved privately on your device.',
    },
  },
  {
    id: 'prod-pomodoro',
    category: 'productivity',
    slug: { es: 'temporizador-pomodoro', en: 'pomodoro-timer' },
    name: { es: 'Temporizador Pomodoro', en: 'Pomodoro Timer' },
    seoTitle: {
      es: 'Temporizador Pomodoro Online para Estudiar | Zyvoria',
      en: 'Free Online Pomodoro Focus Timer | Zyvoria',
    },
    seoDescription: {
      es: 'Mejora tu concentración con bloques Pomodoro de 25 minutos, descansos cortos y largos y registro de sesiones.',
      en: 'Boost deep focus with 25-minute Pomodoro work sprints, short and long breaks, and daily session tracking.',
    },
  },
];

export const HOME_SEO = {
  seoTitle: {
    es: 'Zyvoria — Herramientas digitales gratuitas',
    en: 'Zyvoria — Free digital tools',
  },
  seoDescription: {
    es: 'Plataforma de herramientas digitales gratuitas para convertir, editar, organizar, crear y optimizar archivos y documentos desde un solo lugar.',
    en: 'Free digital tools platform to convert, edit, organize, create, and optimize files, PDFs, images, and documents from one place.',
  },
  categoriesIndexTitle: {
    es: 'Categorías de Herramientas Gratis | Zyvoria',
    en: 'All Free Digital Tool Categories | Zyvoria',
  },
  categoriesIndexDescription: {
    es: 'Explora las 7 categorías de Zyvoria: PDF y documentos, imágenes, texto, calculadoras, conversores, QR y productividad.',
    en: 'Explore all 7 Zyvoria categories: PDF & documents, images, text, calculators, converters, QR, and productivity.',
  },
};

export interface ParsedRoute {
  lang: Language;
  tab: NavTab;
  category: CategoryId | 'all';
  toolId: ToolId | null;
  isPublicIndexable: boolean;
  isMatched: boolean;
}

export function getHomePath(lang: Language): string {
  return lang === 'en' ? '/en/' : '/';
}

export function getCategoriesPath(lang: Language, category: CategoryId | 'all' = 'all'): string {
  const base = lang === 'en' ? '/en/categories' : '/categorias';
  if (category === 'all') return base;
  const cat = CATEGORY_SEO.find((c) => c.id === category);
  return cat ? `${base}/${cat.slug[lang]}` : base;
}

export function getToolPath(toolId: ToolId, lang: Language): string {
  const tool = TOOL_SEO.find((t) => t.id === toolId);
  if (!tool) return getHomePath(lang);
  return lang === 'en' ? `/en/tools/${tool.slug.en}` : `/herramientas/${tool.slug.es}`;
}

export function getTabPath(tab: NavTab, lang: Language, category: CategoryId | 'all' = 'all'): string {
  if (tab === 'home') return getHomePath(lang);
  if (tab === 'categories') return getCategoriesPath(lang, category);
  if (tab === 'favorites') return lang === 'en' ? '/en/favorites' : '/favoritos';
  if (tab === 'history') return lang === 'en' ? '/en/history' : '/historial';
  if (tab === 'settings') return lang === 'en' ? '/en/settings' : '/ajustes';
  if (tab === 'privacy') return lang === 'en' ? '/en/privacy' : '/privacidad';
  if (tab === 'cookies') return lang === 'en' ? '/en/cookies' : '/cookies';
  if (tab === 'terms') return lang === 'en' ? '/en/terms' : '/condiciones';
  if (tab === 'about') return lang === 'en' ? '/en/about' : '/acerca-de';
  if (tab === 'contact') return lang === 'en' ? '/en/contact' : '/contacto';
  return getHomePath(lang);
}

export function parseRoute(pathname: string, fallbackLang: Language = 'es'): ParsedRoute {
  const withoutIndex = pathname.replace(/\/index\.html$/i, '') || '/';
  const clean = withoutIndex.replace(/\/+$/, '') || '/';

  if (clean === '/') {
    return { lang: 'es', tab: 'home', category: 'all', toolId: null, isPublicIndexable: true, isMatched: true };
  }
  if (clean === '/en') {
    return { lang: 'en', tab: 'home', category: 'all', toolId: null, isPublicIndexable: true, isMatched: true };
  }

  // Tool routes ES: /herramientas/<slug>
  if (clean.startsWith('/herramientas/')) {
    const slug = clean.slice('/herramientas/'.length);
    const match = TOOL_SEO.find((t) => t.slug.es === slug || t.slug.en === slug);
    if (match) {
      return { lang: 'es', tab: 'home', category: match.category, toolId: match.id, isPublicIndexable: true, isMatched: true };
    }
  }
  // Tool routes EN: /en/tools/<slug>
  if (clean.startsWith('/en/tools/')) {
    const slug = clean.slice('/en/tools/'.length);
    const match = TOOL_SEO.find((t) => t.slug.en === slug || t.slug.es === slug);
    if (match) {
      return { lang: 'en', tab: 'home', category: match.category, toolId: match.id, isPublicIndexable: true, isMatched: true };
    }
  }

  // Category routes ES
  if (clean === '/categorias' || clean === '/herramientas') {
    return { lang: 'es', tab: 'categories', category: 'all', toolId: null, isPublicIndexable: true, isMatched: true };
  }
  if (clean.startsWith('/categorias/')) {
    const slug = clean.slice('/categorias/'.length);
    const match = CATEGORY_SEO.find((c) => c.slug.es === slug || c.slug.en === slug);
    if (match) {
      return { lang: 'es', tab: 'categories', category: match.id, toolId: null, isPublicIndexable: true, isMatched: true };
    }
  }

  // Category routes EN
  if (clean === '/en/categories' || clean === '/en/tools') {
    return { lang: 'en', tab: 'categories', category: 'all', toolId: null, isPublicIndexable: true, isMatched: true };
  }
  if (clean.startsWith('/en/categories/')) {
    const slug = clean.slice('/en/categories/'.length);
    const match = CATEGORY_SEO.find((c) => c.slug.en === slug || c.slug.es === slug);
    if (match) {
      return { lang: 'en', tab: 'categories', category: match.id, toolId: null, isPublicIndexable: true, isMatched: true };
    }
  }

  // Legal & Informational routes (indexable)
  if (clean === '/privacidad' || clean === '/privacy') {
    return { lang: 'es', tab: 'privacy', category: 'all', toolId: null, isPublicIndexable: true, isMatched: true };
  }
  if (clean === '/en/privacy') {
    return { lang: 'en', tab: 'privacy', category: 'all', toolId: null, isPublicIndexable: true, isMatched: true };
  }
  if (clean === '/cookies') {
    return { lang: 'es', tab: 'cookies', category: 'all', toolId: null, isPublicIndexable: true, isMatched: true };
  }
  if (clean === '/en/cookies') {
    return { lang: 'en', tab: 'cookies', category: 'all', toolId: null, isPublicIndexable: true, isMatched: true };
  }
  if (clean === '/condiciones' || clean === '/terminos' || clean === '/terms') {
    return { lang: 'es', tab: 'terms', category: 'all', toolId: null, isPublicIndexable: true, isMatched: true };
  }
  if (clean === '/en/terms') {
    return { lang: 'en', tab: 'terms', category: 'all', toolId: null, isPublicIndexable: true, isMatched: true };
  }
  if (clean === '/acerca-de' || clean === '/sobre-nosotros' || clean === '/about') {
    return { lang: 'es', tab: 'about', category: 'all', toolId: null, isPublicIndexable: true, isMatched: true };
  }
  if (clean === '/en/about') {
    return { lang: 'en', tab: 'about', category: 'all', toolId: null, isPublicIndexable: true, isMatched: true };
  }
  if (clean === '/contacto' || clean === '/contact') {
    return { lang: 'es', tab: 'contact', category: 'all', toolId: null, isPublicIndexable: true, isMatched: true };
  }
  if (clean === '/en/contact') {
    return { lang: 'en', tab: 'contact', category: 'all', toolId: null, isPublicIndexable: true, isMatched: true };
  }

  // App utility tabs (noindex)
  if (clean === '/favoritos') {
    return { lang: 'es', tab: 'favorites', category: 'all', toolId: null, isPublicIndexable: false, isMatched: true };
  }
  if (clean === '/en/favorites') {
    return { lang: 'en', tab: 'favorites', category: 'all', toolId: null, isPublicIndexable: false, isMatched: true };
  }
  if (clean === '/historial') {
    return { lang: 'es', tab: 'history', category: 'all', toolId: null, isPublicIndexable: false, isMatched: true };
  }
  if (clean === '/en/history') {
    return { lang: 'en', tab: 'history', category: 'all', toolId: null, isPublicIndexable: false, isMatched: true };
  }
  if (clean === '/ajustes') {
    return { lang: 'es', tab: 'settings', category: 'all', toolId: null, isPublicIndexable: false, isMatched: true };
  }
  if (clean === '/en/settings') {
    return { lang: 'en', tab: 'settings', category: 'all', toolId: null, isPublicIndexable: false, isMatched: true };
  }

  const inferredLang: Language = clean.startsWith('/en') ? 'en' : fallbackLang;
  return {
    lang: inferredLang,
    tab: 'not-found',
    category: 'all',
    toolId: null,
    isPublicIndexable: false,
    isMatched: false,
  };
}

export interface RouteSeoMeta {
  lang: Language;
  title: string;
  description: string;
  canonicalPath: string;
  esPath: string;
  enPath: string;
  robots: string;
  ogLocale: string;
  ogAlternateLocale: string;
  jsonLd: Record<string, unknown>[];
}

export function getRouteSeoMeta(
  state: {
    lang: Language;
    tab: NavTab;
    category: CategoryId | 'all';
    toolId: ToolId | null;
  },
  origin = ''
): RouteSeoMeta {
  const { lang, tab, category, toolId } = state;
  const ogLocale = lang === 'en' ? 'en_US' : 'es_ES';
  const ogAlternateLocale = lang === 'en' ? 'es_ES' : 'en_US';
  const abs = (p: string) => (origin ? `${origin}${p}` : p);

  if (toolId) {
    const tool = TOOL_SEO.find((t) => t.id === toolId);
    const cat = tool ? CATEGORY_SEO.find((c) => c.id === tool.category) : undefined;
    if (tool && cat) {
      const esPath = getToolPath(tool.id, 'es');
      const enPath = getToolPath(tool.id, 'en');
      const canonicalPath = lang === 'en' ? enPath : esPath;
      return {
        lang,
        title: tool.seoTitle[lang],
        description: tool.seoDescription[lang],
        canonicalPath,
        esPath,
        enPath,
        robots: 'index, follow, max-image-preview:large, max-snippet:-1',
        ogLocale,
        ogAlternateLocale,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: `${tool.name[lang]} — Zyvoria`,
            url: abs(canonicalPath),
            description: tool.seoDescription[lang],
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'All',
            browserRequirements: 'Requires JavaScript. Works as a PWA on mobile and desktop.',
            inLanguage: lang,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: lang === 'en' ? 'Home' : 'Inicio',
                item: abs(getHomePath(lang)),
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: cat.title[lang],
                item: abs(getCategoriesPath(lang, cat.id)),
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: tool.name[lang],
                item: abs(canonicalPath),
              },
            ],
          },
        ],
      };
    }
  }

  if (tab === 'categories') {
    const cat = category !== 'all' ? CATEGORY_SEO.find((c) => c.id === category) : undefined;
    const esPath = getCategoriesPath('es', category);
    const enPath = getCategoriesPath('en', category);
    const canonicalPath = lang === 'en' ? enPath : esPath;
    const title = cat ? cat.seoTitle[lang] : HOME_SEO.categoriesIndexTitle[lang];
    const description = cat ? cat.seoDescription[lang] : HOME_SEO.categoriesIndexDescription[lang];

    const categoryTools = cat ? TOOL_SEO.filter((t) => t.category === cat.id) : TOOL_SEO.slice(0, 12);

    return {
      lang,
      title,
      description,
      canonicalPath,
      esPath,
      enPath,
      robots: 'index, follow, max-image-preview:large, max-snippet:-1',
      ogLocale,
      ogAlternateLocale,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: title,
          url: abs(canonicalPath),
          description,
          inLanguage: lang,
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: categoryTools.map((item, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: item.name[lang],
              url: abs(getToolPath(item.id, lang)),
            })),
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: lang === 'en' ? 'Home' : 'Inicio',
              item: abs(getHomePath(lang)),
            },
            ...(cat
              ? [
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: lang === 'en' ? 'Categories' : 'Categorías',
                    item: abs(getCategoriesPath(lang, 'all')),
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: cat.title[lang],
                    item: abs(canonicalPath),
                  },
                ]
              : [
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: lang === 'en' ? 'Categories' : 'Categorías',
                    item: abs(canonicalPath),
                  },
                ]),
          ],
        },
      ],
    };
  }

  if (tab === 'privacy' || tab === 'cookies' || tab === 'terms' || tab === 'about' || tab === 'contact') {
    const esPath = getTabPath(tab, 'es');
    const enPath = getTabPath(tab, 'en');
    const canonicalPath = lang === 'en' ? enPath : esPath;
    const metaMap: Record<
      'privacy' | 'cookies' | 'terms' | 'about' | 'contact',
      { title: LocalizedText; description: LocalizedText; schemaType: string; name: LocalizedText }
    > = {
      privacy: {
        name: { es: 'Política de Privacidad', en: 'Privacy Policy' },
        title: { es: 'Política de Privacidad | Zyvoria', en: 'Privacy Policy | Zyvoria' },
        description: {
          es: 'Conoce cómo Zyvoria procesa archivos localmente en tu navegador, qué datos guarda en localStorage y cómo interactúa con terceros.',
          en: 'Learn how Zyvoria processes files locally in your browser, what is saved in localStorage, and how third-party scripts work.',
        },
        schemaType: 'WebPage',
      },
      cookies: {
        name: { es: 'Política de Cookies', en: 'Cookie Policy' },
        title: { es: 'Política de Cookies y Almacenamiento Local | Zyvoria', en: 'Cookie & Local Storage Policy | Zyvoria' },
        description: {
          es: 'Información transparente sobre el almacenamiento local de Zyvoria, Google AdSense y tus preferencias de privacidad.',
          en: 'Transparent details about Zyvoria local storage, Google AdSense cookies, and how to manage privacy preferences.',
        },
        schemaType: 'WebPage',
      },
      terms: {
        name: { es: 'Condiciones de Uso', en: 'Terms of Use' },
        title: { es: 'Condiciones de Uso | Zyvoria', en: 'Terms of Use | Zyvoria' },
        description: {
          es: 'Términos de uso responsable, alcance informativo y limitaciones técnicas de las 48 herramientas gratuitas de Zyvoria.',
          en: 'Responsible usage terms, informational disclaimers, and technical scope for all 48 free utilities on Zyvoria.',
        },
        schemaType: 'WebPage',
      },
      about: {
        name: { es: 'Acerca de Zyvoria', en: 'About Zyvoria' },
        title: { es: 'Acerca de Zyvoria — Tus herramientas digitales, todo en un solo lugar', en: 'About Zyvoria — Your digital tools, all in one place' },
        description: {
          es: 'Descubre Zyvoria: 48 herramientas digitales gratuitas en 7 categorías con procesamiento privado directo en tu dispositivo.',
          en: 'Discover Zyvoria: 48 free digital tools across 7 categories with private client-side processing on your device.',
        },
        schemaType: 'AboutPage',
      },
      contact: {
        name: { es: 'Contacto', en: 'Contact' },
        title: { es: 'Contacto y Soporte | Zyvoria', en: 'Contact & Support | Zyvoria' },
        description: {
          es: 'Comunícate con el equipo de Zyvoria a través de rossed.art@gmail.com para soporte, sugerencias o consultas.',
          en: 'Reach Zyvoria support directly at rossed.art@gmail.com for questions, bug reports, or privacy requests.',
        },
        schemaType: 'ContactPage',
      },
    };
    const info = metaMap[tab];
    return {
      lang,
      title: info.title[lang],
      description: info.description[lang],
      canonicalPath,
      esPath,
      enPath,
      robots: 'index, follow',
      ogLocale,
      ogAlternateLocale,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': info.schemaType,
          name: info.title[lang],
          url: abs(canonicalPath),
          description: info.description[lang],
          inLanguage: lang,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: lang === 'en' ? 'Home' : 'Inicio',
              item: abs(getHomePath(lang)),
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: info.name[lang],
              item: abs(canonicalPath),
            },
          ],
        },
      ],
    };
  }

  if (tab === 'not-found') {
    return {
      lang,
      title: lang === 'en' ? 'Page Not Found (404) | Zyvoria' : 'Página no encontrada (404) | Zyvoria',
      description: HOME_SEO.seoDescription[lang],
      canonicalPath: getHomePath(lang),
      esPath: getHomePath('es'),
      enPath: getHomePath('en'),
      robots: 'noindex, follow',
      ogLocale,
      ogAlternateLocale,
      jsonLd: [],
    };
  }

  if (tab === 'favorites' || tab === 'history' || tab === 'settings') {
    const esPath = getTabPath(tab, 'es');
    const enPath = getTabPath(tab, 'en');
    const canonicalPath = lang === 'en' ? enPath : esPath;
    const labels: Record<'favorites' | 'history' | 'settings', LocalizedText> = {
      favorites: { es: 'Favoritos | Zyvoria', en: 'Favorites | Zyvoria' },
      history: { es: 'Historial | Zyvoria', en: 'History | Zyvoria' },
      settings: { es: 'Configuración | Zyvoria', en: 'Settings | Zyvoria' },
    };
    return {
      lang,
      title: labels[tab][lang],
      description: HOME_SEO.seoDescription[lang],
      canonicalPath,
      esPath,
      enPath,
      robots: 'noindex, follow',
      ogLocale,
      ogAlternateLocale,
      jsonLd: [],
    };
  }

  // Home route
  const esPath = getHomePath('es');
  const enPath = getHomePath('en');
  const canonicalPath = lang === 'en' ? enPath : esPath;

  return {
    lang,
    title: HOME_SEO.seoTitle[lang],
    description: HOME_SEO.seoDescription[lang],
    canonicalPath,
    esPath,
    enPath,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    ogLocale,
    ogAlternateLocale,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Zyvoria',
        alternateName: 'EVERYTOOL',
        url: abs(canonicalPath),
        inLanguage: lang,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${abs(canonicalPath)}?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Zyvoria',
        url: abs(canonicalPath),
        description: HOME_SEO.seoDescription[lang],
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        inLanguage: ['es', 'en'],
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
    ],
  };
}

export interface PublicStaticRoute {
  path: string;
  lang: Language;
  tab: NavTab;
  category: CategoryId | 'all';
  toolId: ToolId | null;
}

export function getAllPublicRoutes(): PublicStaticRoute[] {
  const routes: PublicStaticRoute[] = [
    { path: '/', lang: 'es', tab: 'home', category: 'all', toolId: null },
    { path: '/en/', lang: 'en', tab: 'home', category: 'all', toolId: null },
    { path: '/categorias', lang: 'es', tab: 'categories', category: 'all', toolId: null },
    { path: '/en/categories', lang: 'en', tab: 'categories', category: 'all', toolId: null },
  ];

  for (const cat of CATEGORY_SEO) {
    routes.push({
      path: getCategoriesPath('es', cat.id),
      lang: 'es',
      tab: 'categories',
      category: cat.id,
      toolId: null,
    });
    routes.push({
      path: getCategoriesPath('en', cat.id),
      lang: 'en',
      tab: 'categories',
      category: cat.id,
      toolId: null,
    });
  }

  for (const tool of TOOL_SEO) {
    routes.push({
      path: getToolPath(tool.id, 'es'),
      lang: 'es',
      tab: 'home',
      category: tool.category,
      toolId: tool.id,
    });
    routes.push({
      path: getToolPath(tool.id, 'en'),
      lang: 'en',
      tab: 'home',
      category: tool.category,
      toolId: tool.id,
    });
  }

  for (const legalTab of ['privacy', 'cookies', 'terms', 'about', 'contact'] as const) {
    routes.push({
      path: getTabPath(legalTab, 'es'),
      lang: 'es',
      tab: legalTab,
      category: 'all',
      toolId: null,
    });
    routes.push({
      path: getTabPath(legalTab, 'en'),
      lang: 'en',
      tab: legalTab,
      category: 'all',
      toolId: null,
    });
  }

  return routes;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function buildSitemapXml(siteOrigin: string, lastmod = new Date().toISOString().split('T')[0]): string {
  const cleanOrigin = siteOrigin.replace(/\/+$/, '');
  const routes = getAllPublicRoutes();

  const urlEntries = routes.map((route) => {
    const loc = `${cleanOrigin}${route.path}`;
    const priority = route.toolId
      ? '0.8'
      : route.category !== 'all'
      ? '0.85'
      : route.path === '/' || route.path === '/en/'
      ? '1.0'
      : '0.9';

    return [
      '  <url>',
      `    <loc>${escapeXml(loc)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      '    <changefreq>weekly</changefreq>',
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '',
    urlEntries.join('\n\n'),
    '',
    '</urlset>',
    '',
  ].join('\n');
}
