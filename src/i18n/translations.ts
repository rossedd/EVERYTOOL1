import type { Language } from '../types';

export interface Translations {
  appTagline: string;
  nav: {
    home: string;
    categories: string;
    favorites: string;
    history: string;
    settings: string;
  };
  home: {
    welcomePrefix: string;
    heroTitle: string;
    heroSubtitle: string;
    searchPlaceholder: string;
    searchResults: string;
    noResults: string;
    trySearching: string;
    quickAccessSection: string;
    favoritesSection: string;
    recentSection: string;
    categoriesSection: string;
    popularSection: string;
    whatsNewSection: string;
    viewAll: string;
    toolsCount: string;
    localProcessingNote: string;
  };
  categories: {
    all: string;
    title: string;
    subtitle: string;
  };
  favorites: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDesc: string;
    browseTools: string;
    addFavorite: string;
    removeFavorite: string;
  };
  history: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDesc: string;
    clearAll: string;
    openedTool: string;
  };
  settings: {
    title: string;
    subtitle: string;
    languageLabel: string;
    languageDesc: string;
    themeLabel: string;
    themeLight: string;
    themeDark: string;
    themeSystem: string;
    installTitle: string;
    installDesc: string;
    installButton: string;
    installedLabel: string;
    iosInstallHint: string;
    androidGuideTitle: string;
    androidGuideSteps: string[];
    accountTitle: string;
    accountDesc: string;
    accountOptionalNote: string;
    nameLabel: string;
    emailLabel: string;
    saveProfile: string;
    signOut: string;
    signedInAs: string;
    monetizationTitle: string;
    monetizationDesc: string;
    discreetAdsToggle: string;
    discreetAdsHelp: string;
    rewardedTitle: string;
    rewardedDesc: string;
    rewardedButton: string;
    rewardedUnlocked: string;
    admobArchitectureNote: string;
    privacyTitle: string;
    privacyDesc: string;
    clearLocalData: string;
    clearLocalConfirm: string;
  };
  common: {
    back: string;
    process: string;
    processing: string;
    cancel: string;
    cancelled: string;
    download: string;
    share: string;
    copied: string;
    copy: string;
    clear: string;
    reset: string;
    selectFiles: string;
    dropFiles: string;
    errorTitle: string;
    successTitle: string;
    offlineBanner: string;
    adLabel: string;
    adPlaceholderTitle: string;
    adPlaceholderDesc: string;
    learnMore: string;
    originalSize: string;
    newSize: string;
    savedPercent: string;
  };
}

export const translations: Record<Language, Translations> = {
  es: {
    appTagline: 'Tus herramientas digitales, todo en un solo lugar',
    nav: {
      home: 'Inicio',
      categories: 'Categorías',
      favorites: 'Favoritos',
      history: 'Historial',
      settings: 'Ajustes',
    },
    home: {
      welcomePrefix: 'Bienvenido a Zyvoria',
      heroTitle: 'Tus herramientas digitales, todo en un solo lugar',
      heroSubtitle: '48 herramientas digitales gratuitas para PDF, documentos, imágenes, texto, conversiones y productividad. Directo en tu dispositivo, rápido y sin registros.',
      searchPlaceholder: 'Busca una herramienta (ej. "reducir peso de foto", "unir documentos", "crear QR")...',
      searchResults: 'Resultados de búsqueda',
      noResults: 'No encontramos herramientas para esa búsqueda.',
      trySearching: 'Prueba con "comprimir foto", "contar palabras", "convertir dólares" o "crear QR".',
      quickAccessSection: 'Accesos rápidos',
      favoritesSection: 'Tus favoritas',
      recentSection: 'Usadas recientemente',
      categoriesSection: 'Categorías principales',
      popularSection: 'Herramientas populares',
      whatsNewSection: 'Novedades en Zyvoria',
      viewAll: 'Ver todas',
      toolsCount: 'herramientas',
      localProcessingNote: 'Procesamiento local en tu dispositivo',
    },
    categories: {
      all: 'Todas',
      title: 'Categorías',
      subtitle: 'Explora todas las herramientas organizadas por función.',
    },
    favorites: {
      title: 'Favoritos',
      subtitle: 'Acceso inmediato a las herramientas que usas todos los días.',
      emptyTitle: 'Aún no tienes herramientas favoritas',
      emptyDesc: 'Toca el ícono de estrella dentro de cualquier herramienta para guardarla aquí.',
      browseTools: 'Explorar herramientas',
      addFavorite: 'Guardar en favoritos',
      removeFavorite: 'Quitar de favoritos',
    },
    history: {
      title: 'Historial de uso',
      subtitle: 'Registro local de tus herramientas y acciones recientes.',
      emptyTitle: 'Tu historial está vacío',
      emptyDesc: 'Aquí aparecerán las herramientas que utilices y los archivos que proceses.',
      clearAll: 'Limpiar historial',
      openedTool: 'Herramienta abierta',
    },
    settings: {
      title: 'Configuración',
      subtitle: 'Personaliza idioma, apariencia, instalación móvil y privacidad.',
      languageLabel: 'Idioma de la aplicación',
      languageDesc: 'Estructura internacional lista para añadir nuevos idiomas.',
      themeLabel: 'Apariencia',
      themeLight: 'Claro',
      themeDark: 'Oscuro',
      themeSystem: 'Sistema',
      installTitle: 'Instalar en tu celular',
      installDesc: 'Instala Zyvoria como aplicación independiente en Android o iOS para abrirla sin barra de navegador y usarla offline.',
      installButton: 'Instalar Zyvoria',
      installedLabel: 'Aplicación instalada en este dispositivo',
      iosInstallHint: 'En Safari (iPhone/iPad): toca Compartir y luego "Añadir a pantalla de inicio".',
      androidGuideTitle: 'Cómo probar en Android ahora mismo',
      androidGuideSteps: [
        'Abre la URL de la app en Google Chrome desde tu celular Android.',
        'Toca el botón "Instalar Zyvoria" arriba o el menú (⋮) → "Instalar aplicación".',
        'El ícono aparecerá en tu cajón de aplicaciones y funcionará offline para cálculos, imágenes y PDF.',
        'Para Google Play Store: este proyecto está preparado para empaquetarse con Capacitor o TWA (Trusted Web Activity).',
      ],
      accountTitle: 'Perfil local opcional',
      accountDesc: 'Todas las herramientas funcionan gratis sin cuenta. Puedes guardar un nombre local opcional para personalizar tu saludo.',
      accountOptionalNote: 'Transparencia: Tu perfil, idioma, tema, favoritos, tareas y notas se guardan únicamente en el almacenamiento local (localStorage) de tu navegador.',
      nameLabel: 'Nombre',
      emailLabel: 'Correo electrónico',
      saveProfile: 'Guardar perfil local',
      signOut: 'Cerrar perfil',
      signedInAs: 'Perfil activo:',
      monetizationTitle: 'Sostenibilidad y Google AdSense',
      monetizationDesc: 'Zyvoria es gratuita. Cuenta con verificación activa para Google AdSense (ca-pub-1164659683908154) sin anuncios ficticios ni bloques intrusivos.',
      discreetAdsToggle: 'Permitir anuncios discretos tras aprobación de AdSense',
      discreetAdsHelp: 'Si habilitas esta opción, solo se mostrarán bloques autorizados tras la aprobación oficial de Google AdSense, separados del área de trabajo.',
      rewardedTitle: 'Cumplimiento y verificación técnica',
      rewardedDesc: 'La plataforma incluye el script de verificación de AdSense en la cabecera HTML, archivo ads.txt verificado y control de privacidad antes de activar unidades publicitarias reales.',
      rewardedButton: 'Ver ajustes',
      rewardedUnlocked: 'Preferencia guardada en este navegador',
      admobArchitectureNote: 'No se muestran anuncios simulados ni cajas publicitarias vacías antes de que Google AdSense apruebe el sitio.',
      privacyTitle: 'Privacidad y almacenamiento',
      privacyDesc: 'Tus PDFs, documentos, fotos y notas se procesan directamente en tu navegador. No enviamos archivos privados a servidores externos.',
      clearLocalData: 'Borrar historial y preferencias locales',
      clearLocalConfirm: 'Datos locales limpiados correctamente.',
    },
    common: {
      back: 'Volver',
      process: 'Procesar',
      processing: 'Procesando...',
      cancel: 'Cancelar',
      cancelled: 'Operación cancelada por el usuario.',
      download: 'Descargar',
      share: 'Compartir',
      copied: 'Copiado',
      copy: 'Copiar',
      clear: 'Limpiar',
      reset: 'Restablecer',
      selectFiles: 'Seleccionar archivos',
      dropFiles: 'Toca para elegir o arrastra tus archivos aquí',
      errorTitle: 'No se pudo completar',
      successTitle: 'Listo',
      offlineBanner: 'Modo sin conexión — Las herramientas locales siguen funcionando.',
      adLabel: 'Espacio reservado · Google AdSense',
      adPlaceholderTitle: 'Ubicación discreta reservada para patrocinio',
      adPlaceholderDesc: 'Sin anuncios activos actualmente · Espacio no invasivo listo para Google AdSense.',
      learnMore: 'Preferencias',
      originalSize: 'Tamaño original',
      newSize: 'Nuevo tamaño',
      savedPercent: 'Reducción',
    },
  },
  en: {
    appTagline: 'Your digital tools, all in one place',
    nav: {
      home: 'Home',
      categories: 'Categories',
      favorites: 'Favorites',
      history: 'History',
      settings: 'Settings',
    },
    home: {
      welcomePrefix: 'Welcome to Zyvoria',
      heroTitle: 'Your digital tools, all in one place',
      heroSubtitle: '48 free digital tools for PDFs, documents, images, text, conversions, and daily productivity—right on your device, fast and sign-up free.',
      searchPlaceholder: 'Search any tool (e.g. "compress photo", "merge documents", "create QR")...',
      searchResults: 'Search results',
      noResults: 'No tools matched your search.',
      trySearching: 'Try "compress photo", "word count", "convert dollars", or "create QR".',
      quickAccessSection: 'Quick access',
      favoritesSection: 'Your favorites',
      recentSection: 'Recently used',
      categoriesSection: 'Main categories',
      popularSection: 'Popular tools',
      whatsNewSection: "What's new in Zyvoria",
      viewAll: 'View all',
      toolsCount: 'tools',
      localProcessingNote: 'On-device local processing',
    },
    categories: {
      all: 'All',
      title: 'Categories',
      subtitle: 'Browse all tools organized by workflow.',
    },
    favorites: {
      title: 'Favorites',
      subtitle: 'Instant access to the tools you rely on every day.',
      emptyTitle: 'No favorite tools yet',
      emptyDesc: 'Tap the star icon inside any tool to pin it here for quick access.',
      browseTools: 'Browse tools',
      addFavorite: 'Add to favorites',
      removeFavorite: 'Remove from favorites',
    },
    history: {
      title: 'Usage history',
      subtitle: 'Local log of your recent tools and completed tasks.',
      emptyTitle: 'Your history is empty',
      emptyDesc: 'Tools you open and files you process will show up here.',
      clearAll: 'Clear history',
      openedTool: 'Opened tool',
    },
    settings: {
      title: 'Settings',
      subtitle: 'Customize language, theme, mobile installation, and privacy.',
      languageLabel: 'App language',
      languageDesc: 'International structure ready for additional languages.',
      themeLabel: 'Appearance',
      themeLight: 'Light',
      themeDark: 'Dark',
      themeSystem: 'System',
      installTitle: 'Install on your phone',
      installDesc: 'Install Zyvoria as a standalone app on Android or iOS for full-screen launch and offline support.',
      installButton: 'Install Zyvoria',
      installedLabel: 'App installed on this device',
      iosInstallHint: 'In Safari (iPhone/iPad): tap Share, then "Add to Home Screen".',
      androidGuideTitle: 'How to test on Android right now',
      androidGuideSteps: [
        'Open this app URL in Google Chrome on your Android phone.',
        'Tap "Install Zyvoria" above or open Chrome menu (⋮) → "Install app".',
        'The icon appears on your home screen and works offline for calculators, images, and PDFs.',
        'For Google Play Store: architecture is ready to wrap with Capacitor or Trusted Web Activity (TWA).',
      ],
      accountTitle: 'Optional local profile',
      accountDesc: 'Every tool works free without an account. Save an optional local name to personalize your greeting.',
      accountOptionalNote: 'Transparency: Your profile, language, theme, favorites, tasks, and notes are stored strictly inside your own browser localStorage.',
      nameLabel: 'Name',
      emailLabel: 'Email',
      saveProfile: 'Save local profile',
      signOut: 'Remove profile',
      signedInAs: 'Active profile:',
      monetizationTitle: 'Sustainability & Google AdSense',
      monetizationDesc: 'Zyvoria stays free. It includes Google AdSense verification (ca-pub-1164659683908154) with zero simulated ads or intrusive pop-ups.',
      discreetAdsToggle: 'Allow discreet ads once AdSense is approved',
      discreetAdsHelp: 'When enabled, only authorized placements will display after Google AdSense approval, separated from active workspaces.',
      rewardedTitle: 'Technical readiness & compliance',
      rewardedDesc: 'The site integrates the official AdSense verification snippet in HTML head, public ads.txt declaration, and transparent privacy preferences before any live ad slots run.',
      rewardedButton: 'Open preferences',
      rewardedUnlocked: 'Preference saved in this browser',
      admobArchitectureNote: 'No simulated ads or empty placeholder boxes are displayed prior to official Google AdSense site approval.',
      privacyTitle: 'Privacy & local storage',
      privacyDesc: 'Your PDFs, documents, photos, and notes are processed directly in your browser. Private files are never uploaded to external servers.',
      clearLocalData: 'Clear local history & preferences',
      clearLocalConfirm: 'Local data cleared.',
    },
    common: {
      back: 'Back',
      process: 'Process',
      processing: 'Processing...',
      cancel: 'Cancel',
      cancelled: 'Operation cancelled by user.',
      download: 'Download',
      share: 'Share',
      copied: 'Copied',
      copy: 'Copy',
      clear: 'Clear',
      reset: 'Reset',
      selectFiles: 'Select files',
      dropFiles: 'Tap to choose or drop files here',
      errorTitle: 'Could not complete',
      successTitle: 'Done',
      offlineBanner: 'Offline mode — Local tools continue working.',
      adLabel: 'Reserved placement · Google AdSense',
      adPlaceholderTitle: 'Discreet sponsored placement reserved',
      adPlaceholderDesc: 'No active ads loaded · Non-intrusive container ready for Google AdSense.',
      learnMore: 'Preferences',
      originalSize: 'Original size',
      newSize: 'New size',
      savedPercent: 'Saved',
    },
  },
};
