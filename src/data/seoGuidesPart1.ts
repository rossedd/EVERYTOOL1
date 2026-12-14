import type { LocalizedText, ToolId } from '../types';

export interface ToolFaqItem {
  q: LocalizedText;
  a: LocalizedText;
}

export interface ToolGuideContent {
  overview: LocalizedText;
  steps: { es: string[]; en: string[] };
  tips: { es: string[]; en: string[] };
  faqs: ToolFaqItem[];
  relatedIds: ToolId[];
}

export const TOOL_GUIDES_PART1: Partial<Record<ToolId, ToolGuideContent>> = {
  'doc-convert': {
    overview: {
      es: 'Esta herramienta transforma documentos de oficina y texto (Word DOCX, PowerPoint PPTX, Excel XLSX, PDF, CSV, HTML y Markdown) directamente en tu navegador. Analiza la estructura real de párrafos, diapositivas o tablas y genera un archivo descargable limpio sin enviar tus datos a servidores externos.',
      en: 'This converter transforms office and text files (Word DOCX, PowerPoint PPTX, Excel XLSX, PDF, CSV, HTML, and Markdown) directly in your browser. It reads real paragraphs, slides, or spreadsheets and produces a clean download without uploading your files to external servers.',
    },
    steps: {
      es: [
        'Selecciona el archivo de origen desde tu dispositivo (.docx, .pptx, .xlsx, .pdf, .csv, .md, .html o .txt).',
        'Elige el formato de destino compatible según el contenido detectado en tu documento.',
        'Pulsa el botón de conversión y descarga el resultado generado al instante.',
      ],
      en: [
        'Select your source file from your device (.docx, .pptx, .xlsx, .pdf, .csv, .md, .html, or .txt).',
        'Pick a compatible target format based on the structure detected in your file.',
        'Click convert and download the newly generated file immediately.',
      ],
    },
    tips: {
      es: [
        'Ideal para pasar apuntes de Word o presentaciones PowerPoint a PDF portátil antes de enviarlos.',
        'Las hojas de cálculo XLSX y tablas CSV conservan sus columnas ordenadas al exportarse.',
      ],
      en: [
        'Ideal for turning Word notes or PowerPoint decks into portable PDFs before sharing.',
        'XLSX spreadsheets and CSV tables keep structured columns intact when converted.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Mis documentos confidenciales se suben a algún servidor?',
          en: 'Are my confidential documents uploaded to any server?',
        },
        a: {
          es: 'No. Toda la lectura y conversión de Word, Excel, PowerPoint y PDF ocurre localmente en la memoria de tu navegador.',
          en: 'No. All Word, Excel, PowerPoint, and PDF parsing and conversion runs locally inside your browser memory.',
        },
      },
      {
        q: {
          es: '¿Qué formatos puedo usar como origen?',
          en: 'Which source formats are supported?',
        },
        a: {
          es: 'Admite DOCX, PPTX, XLSX, PDF, CSV, HTML, Markdown (.md) y texto plano (.txt).',
          en: 'It supports DOCX, PPTX, XLSX, PDF, CSV, HTML, Markdown (.md), and plain text (.txt).',
        },
      },
    ],
    relatedIds: ['doc-merge', 'doc-inspect', 'pdf-merge'],
  },
  'doc-merge': {
    overview: {
      es: 'Combina en un solo archivo documentos de distintos formatos como Word, PowerPoint, Excel, PDF, texto plano e imágenes JPG o PNG. Resulta especialmente útil para entregar informes completos o carpetas académicas unificadas sin instalar suites de oficina.',
      en: 'Combine multiple formats—including Word, PowerPoint, Excel, PDF, plain text, and JPG or PNG photos—into one unified file. Useful for compiling complete reports or study packets without installing desktop office software.',
    },
    steps: {
      es: [
        'Añade dos o más archivos compatibles desde tu teléfono o computadora.',
        'Organiza el orden en que aparecerán en el documento final usando los controles de lista.',
        'Elige el formato de salida (PDF, Word o PowerPoint) y descarga el archivo combinado.',
      ],
      en: [
        'Add two or more supported files from your phone or computer.',
        'Arrange the exact sequence in the file list before merging.',
        'Choose your preferred output format (PDF, Word, or PowerPoint) and download.',
      ],
    },
    tips: {
      es: [
        'Puedes mezclar facturas en PDF con comprobantes en imagen y notas en Word dentro de un único PDF.',
        'Comprueba el orden de los archivos antes de exportar para evitar reordenar páginas después.',
      ],
      en: [
        'Mix PDF invoices, image receipts, and Word notes inside a single compiled PDF.',
        'Verify the item order before exporting so pages flow naturally.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Puedo unir un PDF con un archivo Word en el mismo documento?',
          en: 'Can I merge a PDF with a Word document in the same file?',
        },
        a: {
          es: 'Sí, la herramienta extrae o incorpora el contenido de cada formato compatible para unirlo en el formato de salida que elijas.',
          en: 'Yes, the tool reads each supported file type and combines them into the unified output format you choose.',
        },
      },
      {
        q: {
          es: '¿Existe un límite fijo de archivos?',
          en: 'Is there a strict file limit?',
        },
        a: {
          es: 'No hay topes artificiales; el único límite práctico es la memoria disponible en tu dispositivo.',
          en: 'There are no artificial caps; the only practical limit is your device memory.',
        },
      },
    ],
    relatedIds: ['doc-convert', 'pdf-merge', 'doc-extract'],
  },
  'doc-extract': {
    overview: {
      es: 'Inspecciona la estructura interna de archivos PowerPoint (diapositivas), Excel (hojas), Word (secciones) o PDF (páginas) para extraer únicamente las partes que te interesan y descargarlas como documentos independientes.',
      en: 'Inspect the internal sections of PowerPoint decks (slides), Excel workbooks (sheets), Word documents (sections), or PDFs (pages) to extract only the parts you need as separate downloads.',
    },
    steps: {
      es: [
        'Carga tu documento PPTX, XLSX, DOCX o PDF.',
        'Revisa el listado de diapositivas, hojas o páginas detectadas automáticamente.',
        'Selecciona los elementos deseados y exporta el nuevo archivo recortado.',
      ],
      en: [
        'Load your PPTX, XLSX, DOCX, or PDF file.',
        'Review the automatically detected list of slides, sheets, or pages.',
        'Select the items you want to keep and export the trimmed file.',
      ],
    },
    tips: {
      es: [
        'Muy práctico cuando solo necesitas enviar una hoja de un libro Excel o tres diapositivas de una presentación larga.',
      ],
      en: [
        'Very practical when you only need to share one sheet from a workbook or three slides from a large deck.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Se modifica mi archivo original al extraer secciones?',
          en: 'Does extracting sections alter my original file?',
        },
        a: {
          es: 'Nunca. Tu archivo original permanece intacto y se genera una copia nueva solo con la selección.',
          en: 'Never. Your original file stays untouched while a fresh copy is generated from your selection.',
        },
      },
      {
        q: {
          es: '¿Funciona con presentaciones PowerPoint que tienen varias diapositivas?',
          en: 'Does it work with multi-slide PowerPoint presentations?',
        },
        a: {
          es: 'Sí, detecta cada diapositiva de archivos .pptx para que puedas revisar y exportar las que necesites.',
          en: 'Yes, it detects individual slides inside .pptx files so you can inspect and export only what you need.',
        },
      },
    ],
    relatedIds: ['pdf-extract', 'doc-inspect', 'doc-convert'],
  },
  'doc-inspect': {
    overview: {
      es: 'Abre y lee documentos Word (.docx), presentaciones PowerPoint (.pptx), hojas de cálculo Excel (.xlsx) y archivos PDF sin tener instalado Microsoft Office. Permite buscar palabras dentro del texto y copiar o guardar el contenido en texto plano.',
      en: 'Open and read Word (.docx), PowerPoint (.pptx), Excel (.xlsx), and PDF files without Microsoft Office installed. Search keywords across the extracted content and copy or save plain text.',
    },
    steps: {
      es: [
        'Selecciona cualquier archivo compatible desde tu dispositivo.',
        'Explora el texto completo organizado por páginas, diapositivas o pestañas.',
        'Usa el buscador integrado para localizar términos o copia el texto con un toque.',
      ],
      en: [
        'Select any supported document from your device.',
        'Browse the full extracted content organized by pages, slides, or sheets.',
        'Use the built-in search bar to find terms or copy the text in one tap.',
      ],
    },
    tips: {
      es: [
        'Útil para revisar rápidamente adjuntos desde el celular cuando no cuentas con visor de Office.',
      ],
      en: [
        'Handy for quickly reading email attachments on mobile when no office suite is installed.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Puedo buscar una palabra dentro de un PDF o Word largo?',
          en: 'Can I search for a keyword inside a long PDF or Word file?',
        },
        a: {
          es: 'Sí, el lector incluye un campo de búsqueda en tiempo real sobre todo el texto extraído.',
          en: 'Yes, the reader includes a live search filter across all extracted text.',
        },
      },
      {
        q: {
          es: '¿Se conservan copias del documento leído?',
          en: 'Are copies of the viewed document stored anywhere?',
        },
        a: {
          es: 'No. Al cerrar o cambiar de archivo, la vista previa se libera de la memoria del navegador.',
          en: 'No. Once you close or switch files, the preview is cleared from browser memory.',
        },
      },
    ],
    relatedIds: ['doc-convert', 'text-words', 'doc-extract'],
  },
  'pdf-merge': {
    overview: {
      es: 'Une dos o más documentos PDF en un único archivo ordenado sin añadir marcas de agua ni subir tus archivos a la nube. Puedes reordenar los PDF antes de fusionarlos para que la paginación quede exactamente como necesitas.',
      en: 'Combine two or more PDF documents into a single ordered file without watermarks or cloud uploads. Reorder your PDFs before merging so pages appear in the exact sequence you want.',
    },
    steps: {
      es: [
        'Elige al menos dos archivos PDF desde tu dispositivo.',
        'Sube o baja cada archivo en la lista para definir el orden final.',
        'Pulsa "Unir PDFs" y descarga el documento consolidado.',
      ],
      en: [
        'Choose at least two PDF files from your device.',
        'Move items up or down in the list to define the final page sequence.',
        'Tap "Merge PDFs" and download the combined document.',
      ],
    },
    tips: {
      es: [
        'Combina contratos, portadas y anexos en segundos antes de enviarlos por correo.',
      ],
      en: [
        'Bundle contracts, cover pages, and appendices in seconds before emailing.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Pierden calidad las páginas al unir varios PDF?',
          en: 'Do pages lose quality when merging multiple PDFs?',
        },
        a: {
          es: 'No, las páginas vectoriales, textos y fuentes originales se copian tal cual sin rasterizar.',
          en: 'No, original vector graphics, text, and fonts are copied losslessly without re-rendering.',
        },
      },
      {
        q: {
          es: '¿Funciona sin conexión a internet?',
          en: 'Does it work offline?',
        },
        a: {
          es: 'Sí, una vez cargada la aplicación PWA puedes unir PDFs incluso sin conexión.',
          en: 'Yes, once the PWA is cached on your device you can merge PDFs even without internet access.',
        },
      },
    ],
    relatedIds: ['pdf-split', 'pdf-extract', 'pdf-compress'],
  },
  'pdf-split': {
    overview: {
      es: 'Divide un PDF extenso en dos bloques a partir de un número de página concreto o separa cada página en archivos individuales empaquetados para descarga rápida.',
      en: 'Split a large PDF into two separate parts at a chosen page number or break every page out into individual downloadable files.',
    },
    steps: {
      es: [
        'Sube el archivo PDF que deseas dividir.',
        'Elige entre dividir por número de página o extraer cada página por separado.',
        'Pulsa dividir y guarda los archivos generados.',
      ],
      en: [
        'Upload the PDF file you want to split.',
        'Choose between splitting at a specific page or exporting every single page individually.',
        'Run the split and save the resulting files.',
      ],
    },
    tips: {
      es: [
        'Si solo necesitas unas páginas específicas sin separar todo el documento, usa también la herramienta Extraer páginas PDF.',
      ],
      en: [
        'If you only want a few pages without exporting everything, try the Extract PDF Pages tool as well.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Cómo se descargan varias páginas sueltas?',
          en: 'How are multiple individual pages downloaded?',
        },
        a: {
          es: 'Cuando divides en páginas individuales, puedes descargarlas cómodamente empaquetadas o de forma directa.',
          en: 'When splitting into individual pages, files are conveniently bundled or ready for instant download.',
        },
      },
      {
        q: {
          es: '¿Puedo ver cuántas páginas tiene mi PDF antes de dividirlo?',
          en: 'Can I see the total page count before splitting?',
        },
        a: {
          es: 'Sí, al cargar el archivo la herramienta muestra el conteo total de páginas detectado.',
          en: 'Yes, loading a file immediately displays the detected total page count.',
        },
      },
    ],
    relatedIds: ['pdf-extract', 'pdf-merge', 'pdf-to-img'],
  },
  'pdf-compress': {
    overview: {
      es: 'Optimiza el peso de archivos PDF para cumplir límites de subida en portales académicos, trámites o correo electrónico. Ofrece limpieza estructural sin pérdida visual y compresión visual configurable para archivos con imágenes pesadas.',
      en: 'Reduce PDF file size to fit portal upload limits or email attachments. Provides lossless structure cleanup as well as configurable visual compression for image-heavy documents.',
    },
    steps: {
      es: [
        'Carga el PDF que quieres aligerar.',
        'Selecciona optimización estándar (mantiene texto vectorial) o compresión visual con nivel de calidad.',
        'Compara el tamaño original frente al nuevo peso y descarga el archivo optimizado.',
      ],
      en: [
        'Load the PDF you want to shrink.',
        'Pick standard cleanup (keeps crisp vector text) or visual compression with a quality slider.',
        'Compare original vs. optimized size and download the smaller PDF.',
      ],
    },
    tips: {
      es: [
        'Para documentos escaneados con muchas fotos, la compresión visual logra el mayor ahorro de megabytes.',
      ],
      en: [
        'For scanned documents filled with photos, visual compression delivers the biggest megabyte savings.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Cuál es la diferencia entre optimización estándar y visual?',
          en: 'What is the difference between standard and visual compression?',
        },
        a: {
          es: 'La estándar limpia objetos redundantes preservando texto seleccionable; la visual recomprime las páginas como imágenes ligeras para reducir drásticamente documentos escaneados.',
          en: 'Standard cleanup removes redundant objects while keeping selectable text; visual compression re-encodes pages to shrink heavy scans dramatically.',
        },
      },
      {
        q: {
          es: '¿Puedo verificar cuánto peso se redujo antes de guardarlo?',
          en: 'Can I check how much size was saved before saving?',
        },
        a: {
          es: 'Sí, la tarjeta de resultados muestra el tamaño original, el tamaño final y el porcentaje exacto de ahorro.',
          en: 'Yes, the result summary shows original size, new size, and exact savings percentage.',
        },
      },
    ],
    relatedIds: ['img-compress', 'pdf-merge', 'pdf-split'],
  },
  'img-to-pdf': {
    overview: {
      es: 'Convierte fotografías, escaneos o capturas JPG, PNG y WEBP en un documento PDF multipágina limpio. Permite ordenar las imágenes y ajustar el margen de página antes de generar el PDF.',
      en: 'Convert JPG, PNG, and WEBP photos, scans, or screenshots into a clean multi-page PDF. Reorder images and adjust page margins before creating the final document.',
    },
    steps: {
      es: [
        'Selecciona una o varias imágenes JPG, PNG o WEBP desde tu galería.',
        'Reordénalas si hace falta y elige el margen de página deseado.',
        'Pulsa generar y descarga tu PDF listo para imprimir o compartir.',
      ],
      en: [
        'Select one or more JPG, PNG, or WEBP images from your gallery.',
        'Reorder images if needed and set your preferred page margin.',
        'Generate and download your print-ready PDF.',
      ],
    },
    tips: {
      es: [
        'Excelente para agrupar apuntes fotografiados o recibos en un único archivo ordenado.',
      ],
      en: [
        'Great for bundling photographed class notes or expense receipts into one tidy file.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Qué formatos de imagen acepta?',
          en: 'Which image formats are accepted?',
        },
        a: {
          es: 'Admite imágenes JPG, JPEG, PNG y WEBP.',
          en: 'It accepts JPG, JPEG, PNG, and WEBP images.',
        },
      },
      {
        q: {
          es: '¿Las fotos se ajustan automáticamente a la página?',
          en: 'Are photos automatically scaled to fit the page?',
        },
        a: {
          es: 'Sí, cada imagen se centra y escala proporcionalmente respetando la orientación y el margen elegido.',
          en: 'Yes, every image is centered and scaled proportionally within the selected page margin.',
        },
      },
    ],
    relatedIds: ['pdf-to-img', 'img-compress', 'pdf-merge'],
  },
  'pdf-to-img': {
    overview: {
      es: 'Renderiza cada página de un documento PDF en imágenes PNG o JPG listas para insertar en presentaciones, publicar en redes o enviar por mensajería.',
      en: 'Render every page of a PDF document into crisp PNG or JPG images ready for slides, social posts, or instant messaging.',
    },
    steps: {
      es: [
        'Carga tu archivo PDF desde el dispositivo.',
        'Elige el formato de imagen de salida (PNG o JPG) y la escala de nitidez.',
        'Convierte las páginas y descárgalas individualmente o en paquete ZIP.',
      ],
      en: [
        'Load your PDF file from your device.',
        'Select the output image format (PNG or JPG) and render scale.',
        'Convert the pages and download them individually or as a ZIP bundle.',
      ],
    },
    tips: {
      es: [
        'Usa PNG cuando el PDF tenga diagramas, texto fino o gráficos; usa JPG para reducir peso cuando haya fotografías.',
      ],
      en: [
        'Pick PNG for crisp diagrams and fine text; pick JPG for smaller file sizes on photo-heavy PDFs.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Puedo descargar todas las páginas juntas?',
          en: 'Can I download all rendered pages at once?',
        },
        a: {
          es: 'Sí, cuando el PDF tiene múltiples páginas puedes bajar un archivo ZIP con todas las imágenes numeradas.',
          en: 'Yes, multi-page PDFs can be downloaded together inside a single numbered ZIP archive.',
        },
      },
      {
        q: {
          es: '¿Se procesa en alta resolución?',
          en: 'Does it render in high resolution?',
        },
        a: {
          es: 'Puedes seleccionar la escala de renderizado para obtener imágenes nítidas y legibles.',
          en: 'You can pick higher render scales to output sharp, readable images.',
        },
      },
    ],
    relatedIds: ['img-to-pdf', 'pdf-extract', 'img-compress'],
  },
  'pdf-extract': {
    overview: {
      es: 'Extrae páginas concretas o intervalos (por ejemplo: 1, 3-6, 9) de cualquier PDF para crear un documento nuevo y ligero sin incluir el resto del archivo.',
      en: 'Extract specific pages or page ranges (such as 1, 3-6, 9) from any PDF to produce a focused new document without the extra pages.',
    },
    steps: {
      es: [
        'Sube el documento PDF original.',
        'Escribe los números de página o rangos separados por comas que deseas conservar.',
        'Genera y descarga el nuevo PDF con únicamente esas páginas.',
      ],
      en: [
        'Upload your source PDF document.',
        'Enter the comma-separated page numbers or ranges you want to keep.',
        'Generate and download the new PDF containing only those pages.',
      ],
    },
    tips: {
      es: [
        'Puedes combinar páginas individuales y rangos en la misma línea, por ejemplo "1-2, 5, 8-10".',
      ],
      en: [
        'Combine single pages and ranges in one query, such as "1-2, 5, 8-10".',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Qué sintaxis debo usar para indicar páginas?',
          en: 'What syntax should I use to specify pages?',
        },
        a: {
          es: 'Escribe números separados por comas y guiones para rangos, por ejemplo: 1, 3-5, 8.',
          en: 'Type numbers separated by commas and hyphens for ranges, for example: 1, 3-5, 8.',
        },
      },
      {
        q: {
          es: '¿Conserva la calidad original de las páginas extraídas?',
          en: 'Does it keep the original quality of extracted pages?',
        },
        a: {
          es: 'Sí, copia las páginas directamente sin pérdida de resolución ni alteración de texto.',
          en: 'Yes, pages are copied directly with zero resolution loss or text rasterization.',
        },
      },
    ],
    relatedIds: ['pdf-split', 'pdf-rotate', 'pdf-merge'],
  },
  'pdf-rotate': {
    overview: {
      es: 'Gira páginas escaneadas al revés o en horizontal 90°, 180° o 270° grados de forma permanente para que se lean correctamente en cualquier visor.',
      en: 'Permanently rotate upside-down or sideways scanned PDF pages by 90°, 180°, or 270° so they read properly in every viewer.',
    },
    steps: {
      es: [
        'Selecciona el archivo PDF que necesita corrección de orientación.',
        'Elige el ángulo de giro (90°, 180° o 270°) y si aplicarlo a todas las páginas o a un rango.',
        'Aplica la rotación y descarga el PDF corregido.',
      ],
      en: [
        'Select the PDF file with incorrect page orientation.',
        'Choose 90°, 180°, or 270° rotation and apply to all pages or a specific selection.',
        'Apply the rotation and download the fixed PDF.',
      ],
    },
    tips: {
      es: [
        'Perfecto para formularios escaneados en horizontal desde un teléfono móvil.',
      ],
      en: [
        'Perfect for forms scanned sideways on a smartphone.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿La rotación queda guardada permanentemente en el archivo?',
          en: 'Is the rotation saved permanently in the downloaded PDF?',
        },
        a: {
          es: 'Sí, el archivo descargado guarda la nueva orientación en sus metadatos de página.',
          en: 'Yes, the exported PDF writes the updated orientation directly into page metadata.',
        },
      },
      {
        q: {
          es: '¿Puedo girar solo una página y dejar el resto igual?',
          en: 'Can I rotate just one page while leaving the rest unchanged?',
        },
        a: {
          es: 'Sí, puedes indicar páginas concretas o aplicar el giro a todo el documento.',
          en: 'Yes, you can target specific page numbers or apply rotation to the entire file.',
        },
      },
    ],
    relatedIds: ['pdf-extract', 'pdf-merge', 'pdf-compress'],
  },
  'img-compress': {
    overview: {
      es: 'Reduce el peso en kilobytes o megabytes de fotografías JPG, PNG y WEBP ajustando la compresión visual sin perder nitidez perceptible. Al ejecutarse en tu dispositivo, tus fotos personales nunca salen de tu navegador.',
      en: 'Shrink JPG, PNG, and WEBP photo file sizes while preserving sharp visual detail. Because compression runs on-device, private photos never leave your browser.',
    },
    steps: {
      es: [
        'Carga una fotografía desde tu galería o computadora.',
        'Ajusta el deslizador de calidad y elige el formato de salida óptimo (JPG o WEBP).',
        'Revisa el tamaño antes y después y descarga la imagen comprimida.',
      ],
      en: [
        'Load a photo from your device gallery or computer.',
        'Tune the quality slider and choose an efficient output format (JPG or WEBP).',
        'Check the before/after savings and download your compressed image.',
      ],
    },
    tips: {
      es: [
        'Una calidad entre 75% y 85% en WEBP o JPG suele reducir el peso más de un 60% con excelente aspecto visual.',
      ],
      en: [
        'A quality setting between 75% and 85% in WEBP or JPG often cuts file size by over 60% with minimal visible change.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Qué formato comprime más las fotos para web?',
          en: 'Which format shrinks web photos the most?',
        },
        a: {
          es: 'WEBP suele ofrecer archivos más ligeros que JPG y PNG conservando muy buen detalle.',
          en: 'WEBP typically achieves smaller file sizes than JPG and PNG at comparable visual quality.',
        },
      },
      {
        q: {
          es: '¿Se conservan los datos de ubicación GPS al comprimir?',
          en: 'Does compressing keep GPS location tags?',
        },
        a: {
          es: 'No, al recomprimir la imagen en lienzo local se genera una copia limpia sin etiquetas EXIF sensibles.',
          en: 'No, local canvas re-encoding outputs a clean image without sensitive EXIF tags.',
        },
      },
    ],
    relatedIds: ['img-resize', 'img-convert', 'img-strip-exif'],
  },
  'img-resize': {
    overview: {
      es: 'Cambia el ancho y el alto exactos de cualquier imagen por píxeles o porcentaje, bloqueando opcionalmente la proporción para evitar deformaciones.',
      en: 'Resize any image to exact pixel dimensions or scale percentages, with optional aspect-ratio locking to prevent stretching.',
    },
    steps: {
      es: [
        'Selecciona la imagen que quieres redimensionar.',
        'Introduce el nuevo ancho o alto en píxeles (o activa el bloqueo de proporción).',
        'Aplica el cambio y descarga la imagen con las dimensiones exactas.',
      ],
      en: [
        'Select the image you want to resize.',
        'Enter target width or height in pixels (with aspect ratio lock enabled or disabled).',
        'Apply the resize and download your newly sized image.',
      ],
    },
    tips: {
      es: [
        'Mantén activado el bloqueo de proporción cuando prepares fotos para tiendas online o blogs.',
      ],
      en: [
        'Keep aspect ratio lock enabled when preparing product photos or blog illustrations.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Puedo redimensionar manteniendo la proporción original automáticamente?',
          en: 'Can I resize while keeping the original aspect ratio automatically?',
        },
        a: {
          es: 'Sí, con el candado de proporción activo basta con cambiar el ancho o el alto y el otro lado se calcula solo.',
          en: 'Yes, with aspect lock active you only edit width or height and the other dimension updates automatically.',
        },
      },
      {
        q: {
          es: '¿Sirve para imágenes PNG con fondo transparente?',
          en: 'Does it preserve transparency on PNG images?',
        },
        a: {
          es: 'Sí, exportando en PNG o WEBP se conserva el canal alfa transparente.',
          en: 'Yes, exporting as PNG or WEBP preserves transparent backgrounds.',
        },
      },
    ],
    relatedIds: ['img-presets', 'img-crop', 'img-compress'],
  },
  'img-crop': {
    overview: {
      es: 'Recorta imágenes con total control visual usando formato libre o proporciones predefinidas 1:1 (cuadrada), 4:3 y 16:9 (panorámica).',
      en: 'Crop images cleanly using freeform framing or classic 1:1 square, 4:3, and 16:9 widescreen aspect ratios.',
    },
    steps: {
      es: [
        'Carga la foto que deseas recortar.',
        'Elige una proporción (Libre, 1:1, 4:3 o 16:9) y ajusta los desplazamientos y tamaño del encuadre.',
        'Revisa la vista previa recortada y descarga el resultado.',
      ],
      en: [
        'Load the photo you want to crop.',
        'Select an aspect ratio (Free, 1:1, 4:3, or 16:9) and adjust crop position and size.',
        'Preview the framed result and download it locally.',
      ],
    },
    tips: {
      es: [
        'Usa 1:1 para fotos de perfil y avatares, y 16:9 para portadas y miniaturas de video.',
      ],
      en: [
        'Use 1:1 for avatars and profile pictures, and 16:9 for banners and video thumbnails.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿El recorte añade alguna marca de agua?',
          en: 'Does cropping add any watermark?',
        },
        a: {
          es: 'Nunca. Descargas la imagen limpia tal cual la encuadraste.',
          en: 'Never. You download a clean image exactly as framed.',
        },
      },
      {
        q: {
          es: '¿Se reduce la calidad al recortar?',
          en: 'Does cropping degrade quality?',
        },
        a: {
          es: 'El recorte extrae los píxeles del área seleccionada manteniendo la resolución nativa del fragmento.',
          en: 'Cropping extracts pixels directly from your selected area at native fragment resolution.',
        },
      },
    ],
    relatedIds: ['img-resize', 'img-presets', 'img-convert'],
  },
  'img-convert': {
    overview: {
      es: 'Convierte al instante entre los tres formatos de imagen más utilizados en la web y móviles: JPG, PNG y WEBP. Ideal para compatibilidad con formularios que exigen JPG o transparencia en PNG.',
      en: 'Convert effortlessly between the three standard web and mobile image formats: JPG, PNG, and WEBP. Helpful when forms require JPG or design tools need transparent PNG.',
    },
    steps: {
      es: [
        'Sube cualquier imagen compatible desde tu dispositivo.',
        'Elige el formato de destino (JPG, PNG o WEBP) y ajusta la calidad si aplica.',
        'Pulsa convertir y descarga el archivo en el nuevo formato.',
      ],
      en: [
        'Upload any supported image from your device.',
        'Pick your target format (JPG, PNG, or WEBP) and optional quality.',
        'Convert and download the image in its new format.',
      ],
    },
    tips: {
      es: [
        'Si conviertes un PNG transparente a JPG, el fondo transparente se rellena limpiamente en blanco.',
      ],
      en: [
        'When converting transparent PNGs to JPG, transparent areas are cleanly filled with white.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Puedo convertir imágenes WEBP descargadas de internet a JPG o PNG?',
          en: 'Can I convert WEBP images saved from the web to JPG or PNG?',
        },
        a: {
          es: 'Sí, puedes transformar WEBP a JPG o PNG en segundos para abrirlas en cualquier programa.',
          en: 'Yes, you can convert WEBP files to JPG or PNG in seconds for universal compatibility.',
        },
      },
      {
        q: {
          es: '¿Tiene límite diario de conversiones?',
          en: 'Is there a daily conversion limit?',
        },
        a: {
          es: 'No, al ejecutarse en tu dispositivo puedes convertir todas las imágenes que necesites gratis.',
          en: 'No, since everything runs on-device you can convert as many images as you like for free.',
        },
      },
    ],
    relatedIds: ['img-compress', 'img-to-pdf', 'img-strip-exif'],
  },
  'img-presets': {
    overview: {
      es: 'Adapta tus imágenes con un clic a tamaños estándar usados en redes sociales, avatares, miniaturas HD e impresión, eligiendo entre modo Ajustar (sin recorte) o Rellenar (cubre todo el lienzo).',
      en: 'Adapt images in one tap to standard social media, avatar, HD thumbnail, and print presets, choosing between Fit (no cropping) or Cover (fills the frame cleanly).',
    },
    steps: {
      es: [
        'Carga tu foto original.',
        'Selecciona una plantilla de tamaño predefinida (cuadrado 1080×1080, HD 1280×720, avatar, etc.).',
        'Elige modo Ajustar o Rellenar y descarga la imagen adaptada.',
      ],
      en: [
        'Load your original photo.',
        'Select a dimension preset (1080×1080 square, 1280×720 HD, avatar, etc.).',
        'Toggle Fit or Cover mode and download the formatted image.',
      ],
    },
    tips: {
      es: [
        'El modo Rellenar recorta los bordes sobrantes centrando la foto; el modo Ajustar mantiene la imagen entera.',
      ],
      en: [
        'Cover mode fills the canvas cleanly by trimming edges; Fit mode keeps the entire image visible.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Qué diferencia hay entre Ajustar y Rellenar?',
          en: 'What is the difference between Fit and Cover?',
        },
        a: {
          es: 'Ajustar encaja toda la foto dentro de la plantilla sin cortar nada; Rellenar amplía y centra la foto para ocupar el 100% del tamaño.',
          en: 'Fit keeps 100% of the image visible inside the preset; Cover scales and centers it to fill the whole frame.',
        },
      },
      {
        q: {
          es: '¿Puedo usarla para miniaturas y publicaciones cuadradas?',
          en: 'Can I use it for thumbnails and square posts?',
        },
        a: {
          es: 'Sí, incluye medidas listas para formatos cuadrados, verticales y horizontales.',
          en: 'Yes, presets cover square, portrait, and widescreen dimensions.',
        },
      },
    ],
    relatedIds: ['img-crop', 'img-resize', 'img-compress'],
  },
  'img-strip-exif': {
    overview: {
      es: 'Elimina metadatos ocultos EXIF —como coordenadas GPS exactas, fecha, hora y modelo de teléfono o cámara— antes de enviar o publicar fotografías en internet.',
      en: 'Strip hidden EXIF metadata—including exact GPS coordinates, capture timestamps, and camera or phone model—before posting or sending photos online.',
    },
    steps: {
      es: [
        'Selecciona la fotografía que deseas limpiar.',
        'Pulsa el botón para re-codificar la imagen localmente sin metadatos.',
        'Comprueba las dimensiones finales y descarga tu foto privada.',
      ],
      en: [
        'Select the photo you want to sanitize.',
        'Run local re-encoding to strip hidden metadata tags.',
        'Verify the output dimensions and download your clean copy.',
      ],
    },
    tips: {
      es: [
        'Recomendado siempre antes de subir fotos de tu hogar, documentos o ubicación en anuncios y foros públicos.',
      ],
      en: [
        'Always recommended before posting home, document, or neighborhood photos on public classifieds or forums.',
      ],
    },
    faqs: [
      {
        q: {
          es: '¿Qué datos elimina exactamente esta herramienta?',
          en: 'What data does this tool remove?',
        },
        a: {
          es: 'Al regenerar la imagen píxel a píxel en un lienzo limpio, descarta los bloques EXIF, GPS, IPTC y datos del dispositivo original.',
          en: 'Re-drawing the pixels onto a fresh canvas discards EXIF, GPS location, IPTC, and camera hardware tags.',
        },
      },
      {
        q: {
          es: '¿Mis fotos originales pasan por algún servidor?',
          en: 'Do my original photos pass through any server?',
        },
        a: {
          es: 'No, todo ocurre en tu navegador; la foto original nunca abandona tu dispositivo.',
          en: 'No, everything runs inside your browser; the original photo never leaves your device.',
        },
      },
    ],
    relatedIds: ['img-compress', 'img-convert', 'dig-password'],
  },
};
