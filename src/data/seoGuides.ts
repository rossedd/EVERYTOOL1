import type { CategoryId, LocalizedText, ToolId } from '../types';
import { TOOL_GUIDES_PART1, type ToolFaqItem, type ToolGuideContent } from './seoGuidesPart1';
import { TOOL_GUIDES_PART2 } from './seoGuidesPart2';

export type { ToolFaqItem, ToolGuideContent };

export const ALL_TOOL_GUIDES: Record<ToolId, ToolGuideContent> = {
  ...(TOOL_GUIDES_PART1 as Record<ToolId, ToolGuideContent>),
  ...(TOOL_GUIDES_PART2 as Record<ToolId, ToolGuideContent>),
};

export function getToolGuide(toolId: ToolId): ToolGuideContent | undefined {
  return ALL_TOOL_GUIDES[toolId];
}

export const CATEGORY_GUIDES: Record<
  CategoryId,
  {
    intro: LocalizedText;
    highlights: { es: string[]; en: string[] };
  }
> = {
  pdf: {
    intro: {
      es: 'Reúne herramientas para convertir documentos de Word, PowerPoint y Excel, así como unir, dividir, comprimir, rotar y extraer páginas de archivos PDF directamente en tu navegador sin enviar archivos privados.',
      en: 'Work with Word, PowerPoint, and Excel files alongside dedicated PDF tools to merge, split, compress, rotate, and extract pages directly inside your browser with zero file uploads.',
    },
    highlights: {
      es: [
        'Conversión y unión universal entre DOCX, PPTX, XLSX, PDF, CSV y texto.',
        'Procesamiento local sin marcas de agua ni límites artificiales.',
      ],
      en: [
        'Universal conversion and merging across DOCX, PPTX, XLSX, PDF, CSV, and text.',
        'On-device processing with zero watermarks or arbitrary limits.',
      ],
    },
  },
  images: {
    intro: {
      es: 'Edita y optimiza fotografías e imágenes JPG, PNG y WEBP desde cualquier celular o computadora: reduce peso, ajusta dimensiones, recorta en proporciones exactas y elimina metadatos GPS.',
      en: 'Edit and optimize JPG, PNG, and WEBP photos from any phone or computer: shrink file size, resize dimensions, crop cleanly, and remove private GPS EXIF tags.',
    },
    highlights: {
      es: [
        'Eliminación de metadatos EXIF para proteger tu privacidad antes de compartir fotos.',
        'Vista previa instantánea de peso ahorrado en compresión y conversión.',
      ],
      en: [
        'EXIF metadata stripping to protect location privacy before sharing images.',
        'Instant before-and-after file size savings when compressing or converting.',
      ],
    },
  },
  text: {
    intro: {
      es: 'Analiza y formatea textos al instante: cuenta palabras y caracteres con o sin espacios, corrige errores frecuentes en español e inglés, limpia espacios duplicados y cambia entre mayúsculas y minúsculas.',
      en: 'Analyze and format copy in seconds: count words and characters, catch common Spanish and English typos, clean extra spaces, and transform letter casing.',
    },
    highlights: {
      es: [
        'Conteo en tiempo real con estimación de tiempo de lectura.',
        'Funciona incluso sin conexión para redactar y depurar textos en cualquier lugar.',
      ],
      en: [
        'Real-time counters with estimated reading times.',
        'Works offline anywhere for drafting and cleaning text snippets.',
      ],
    },
  },
  calculators: {
    intro: {
      es: 'Calculadoras claras para el día a día: desde operaciones básicas y científicas hasta porcentajes, descuentos con impuestos, reparto de propinas y referencia informativa de IMC.',
      en: 'Focused calculators for everyday life: from basic arithmetic and scientific math to percentages, taxed discounts, bill splitting, and informational BMI checks.',
    },
    highlights: {
      es: [
        'Teclado táctil cómodo en móvil y compatibilidad con teclado físico en escritorio.',
        'Historial de sesión y resultados claros al instante.',
      ],
      en: [
        'Comfortable mobile keypad and full physical keyboard shortcuts on desktop.',
        'Clear session calculation tape and instant updates.',
      ],
    },
  },
  converters: {
    intro: {
      es: 'Convierte divisas internacionales con tipos oficiales del Banco Central Europeo y transforma unidades de temperatura, longitud, peso, almacenamiento digital y magnitudes físicas.',
      en: 'Convert global currencies using European Central Bank reference rates alongside temperature, length, weight, digital storage, and general physical unit converters.',
    },
    highlights: {
      es: [
        'Actualización en vivo de más de 30 divisas con caché offline para viajes.',
        'Equivalencias simultáneas métricas, imperiales y binarias (KB vs KiB).',
      ],
      en: [
        'Live rates for 30+ currencies with offline fallback caching for travel.',
        'Simultaneous metric, imperial, and binary storage (KB vs KiB) conversions.',
      ],
    },
  },
  digital: {
    intro: {
      es: 'Utilidades digitales esenciales listas en segundos: crea y escanea códigos QR, genera contraseñas criptográficas, obtén UUID v4 o PINs, mide tiempos con cronómetro/temporizador y calcula fechas.',
      en: 'Essential digital utilities ready in seconds: generate and scan QR codes, create cryptographic passwords, generate UUIDs or PINs, time tasks, and calculate date spans.',
    },
    highlights: {
      es: [
        'Generación criptográfica local de contraseñas sin transmisión por internet.',
        'Lector QR compatible con cámara en vivo e imágenes guardadas.',
      ],
      en: [
        'Local cryptographic password generation that never leaves your device.',
        'QR scanner supporting both live camera feeds and uploaded screenshots.',
      ],
    },
  },
  productivity: {
    intro: {
      es: 'Organiza tu jornada sin distracciones ni cuentas obligatorias: gestiona listas de tareas, escribe notas rápidas exportables, formatea listas, clasifica ideas y trabaja por ciclos Pomodoro.',
      en: 'Organize your day without distractions or forced logins: manage to-do items, keep exportable quick notes, sort text lists, track ideas, and run Pomodoro focus sprints.',
    },
    highlights: {
      es: [
        'Guardado automático local en tu navegador o aplicación PWA instalada.',
        'Exportación rápida a TXT o Markdown para llevar tus notas donde quieras.',
      ],
      en: [
        'Automatic local saving in your browser or installed PWA.',
        'Fast export to TXT or Markdown so your notes stay portable.',
      ],
    },
  },
};

export const HOME_FAQS: ToolFaqItem[] = [
  {
    q: {
      es: '¿Es gratis usar las herramientas de EVERYTOOL y necesito crear una cuenta?',
      en: 'Is EVERYTOOL free to use and do I need to create an account?',
    },
    a: {
      es: 'Sí, las 47 herramientas son gratuitas y funcionan de inmediato sin registro ni inicio de sesión obligatorio.',
      en: 'Yes, all 47 tools are free and work immediately with no sign-up or login required.',
    },
  },
  {
    q: {
      es: '¿Qué ocurre con los PDF, documentos e imágenes que proceso aquí?',
      en: 'What happens to the PDFs, documents, and images I process here?',
    },
    a: {
      es: 'Tus archivos se procesan directamente en tu propio teléfono o computadora mediante el navegador; no se suben a servidores externos.',
      en: 'Your files are processed directly on your own phone or computer inside your browser; they are never uploaded to external servers.',
    },
  },
  {
    q: {
      es: '¿Puedo instalar EVERYTOOL en mi celular o usarla sin internet?',
      en: 'Can I install EVERYTOOL on my phone or use it offline?',
    },
    a: {
      es: 'Sí, es una Aplicación Web Progresiva (PWA). Puedes instalarla en Android, iOS o escritorio y usar calculadoras, editores, imágenes y herramientas PDF incluso sin conexión.',
      en: 'Yes, it is a Progressive Web App (PWA). Install it on Android, iOS, or desktop to use calculators, text tools, image editors, and PDF tools even offline.',
    },
  },
];
