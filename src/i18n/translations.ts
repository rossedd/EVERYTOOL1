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
    appTagline: 'Todas las herramientas que necesitas, en una sola aplicación',
    nav: {
      home: 'Inicio',
      categories: 'Categorías',
      favorites: 'Favoritos',
      history: 'Historial',
      settings: 'Ajustes',
    },
    home: {
      welcomePrefix: 'Bienvenido a EVERYTOOL',
      heroTitle: 'Todas tus herramientas, en un solo lugar',
      heroSubtitle: 'Procesa documentos, imágenes, textos, conversiones y tareas directamente en tu dispositivo, rápido y sin registros.',
      searchPlaceholder: 'Busca una herramienta (ej. "reducir peso de foto", "unir documentos", "crear QR")...',
      searchResults: 'Resultados de búsqueda',
      noResults: 'No encontramos herramientas para esa búsqueda.',
      trySearching: 'Prueba con "comprimir foto", "contar palabras", "convertir dólares" o "crear QR".',
      quickAccessSection: 'Accesos rápidos',
      favoritesSection: 'Tus favoritas',
      recentSection: 'Usadas recientemente',
      categoriesSection: 'Categorías principales',
      popularSection: 'Herramientas populares',
      whatsNewSection: 'Novedades en EVERYTOOL',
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
      installDesc: 'Instala EVERYTOOL como aplicación independiente en Android o iOS para abrirla sin barra de navegador y usarla offline.',
      installButton: 'Instalar EVERYTOOL',
      installedLabel: 'Aplicación instalada en este dispositivo',
      iosInstallHint: 'En Safari (iPhone/iPad): toca Compartir y luego "Añadir a pantalla de inicio".',
      androidGuideTitle: 'Cómo probar en Android ahora mismo',
      androidGuideSteps: [
        'Abre la URL de la app en Google Chrome desde tu celular Android.',
        'Toca el botón "Instalar EVERYTOOL" arriba o el menú (⋮) → "Instalar aplicación".',
        'El ícono aparecerá en tu cajón de aplicaciones y funcionará offline para cálculos, imágenes y PDF.',
        'Para Google Play Store: este proyecto está preparado para empaquetarse con Capacitor o TWA (Trusted Web Activity).',
      ],
      accountTitle: 'Perfil opcional y sincronización',
      accountDesc: 'Todas las herramientas son gratuitas sin cuenta. Crea un perfil local opcional para preparar la sincronización en la nube.',
      accountOptionalNote: 'Nota transparente: Los datos actuales se guardan localmente en tu dispositivo. La sincronización entre dispositivos se conectará cuando configures Firebase Auth y Firestore.',
      nameLabel: 'Nombre',
      emailLabel: 'Correo electrónico',
      saveProfile: 'Guardar perfil local',
      signOut: 'Cerrar perfil',
      signedInAs: 'Perfil activo:',
      monetizationTitle: 'Monetización y sostenibilidad',
      monetizationDesc: 'EVERYTOOL es gratuita gracias a espacios discretos que nunca interrumpen tu trabajo.',
      discreetAdsToggle: 'Mostrar espacios patrocinados discretos',
      discreetAdsHelp: 'Nunca bloquean botones ni interrumpen archivos en proceso.',
      rewardedTitle: 'Anuncio recompensado voluntario',
      rewardedDesc: 'Simulación de flujo voluntario: desbloquea la paleta de acento profesional sin costo.',
      rewardedButton: 'Ver vista previa recompensada (5s)',
      rewardedUnlocked: 'Tema de acento profesional desbloqueado en este dispositivo',
      admobArchitectureNote: 'Arquitectura lista para Google AdMob (Banner y Rewarded Unit IDs pendientes de configurar en la compilación nativa Android).',
      privacyTitle: 'Privacidad y almacenamiento',
      privacyDesc: 'Tus PDFs, fotos y notas se procesan directamente en tu navegador/teléfono. No enviamos archivos privados a servidores externos.',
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
      adLabel: 'Espacio patrocinado',
      adPlaceholderTitle: 'Espacio preparado para Google AdMob',
      adPlaceholderDesc: 'Anuncio discreto no invasivo · Se activa al configurar credenciales de AdMob.',
      learnMore: 'Ver ajustes',
      originalSize: 'Tamaño original',
      newSize: 'Nuevo tamaño',
      savedPercent: 'Reducción',
    },
  },
  en: {
    appTagline: 'All the tools you need, in one single app',
    nav: {
      home: 'Home',
      categories: 'Categories',
      favorites: 'Favorites',
      history: 'History',
      settings: 'Settings',
    },
    home: {
      welcomePrefix: 'Welcome to EVERYTOOL',
      heroTitle: 'All your tools, in one place',
      heroSubtitle: 'Process documents, images, text, conversions, and daily tasks directly on your device—fast and sign-up free.',
      searchPlaceholder: 'Search any tool (e.g. "compress photo", "merge documents", "create QR")...',
      searchResults: 'Search results',
      noResults: 'No tools matched your search.',
      trySearching: 'Try "compress photo", "word count", "convert dollars", or "create QR".',
      quickAccessSection: 'Quick access',
      favoritesSection: 'Your favorites',
      recentSection: 'Recently used',
      categoriesSection: 'Main categories',
      popularSection: 'Popular tools',
      whatsNewSection: "What's new in EVERYTOOL",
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
      installDesc: 'Install EVERYTOOL as a standalone app on Android or iOS for full-screen launch and offline support.',
      installButton: 'Install EVERYTOOL',
      installedLabel: 'App installed on this device',
      iosInstallHint: 'In Safari (iPhone/iPad): tap Share, then "Add to Home Screen".',
      androidGuideTitle: 'How to test on Android right now',
      androidGuideSteps: [
        'Open this app URL in Google Chrome on your Android phone.',
        'Tap "Install EVERYTOOL" above or open Chrome menu (⋮) → "Install app".',
        'The icon appears on your home screen and works offline for calculators, images, and PDFs.',
        'For Google Play Store: architecture is ready to wrap with Capacitor or Trusted Web Activity (TWA).',
      ],
      accountTitle: 'Optional profile & sync',
      accountDesc: 'Every core tool works free without an account. Save an optional local profile ready for cloud sync.',
      accountOptionalNote: 'Transparent notice: Data currently persists locally on your device. Cross-device sync activates once Firebase Auth & Firestore are configured.',
      nameLabel: 'Name',
      emailLabel: 'Email',
      saveProfile: 'Save local profile',
      signOut: 'Remove profile',
      signedInAs: 'Active profile:',
      monetizationTitle: 'Monetization & sustainability',
      monetizationDesc: 'EVERYTOOL stays free through non-intrusive placements that never interrupt workflows.',
      discreetAdsToggle: 'Show discreet sponsored placements',
      discreetAdsHelp: 'Never blocks buttons or interrupts active file processing.',
      rewardedTitle: 'Voluntary rewarded placement',
      rewardedDesc: 'Opt-in flow preview: unlock the pro accent palette at zero cost.',
      rewardedButton: 'Preview rewarded unlock (5s)',
      rewardedUnlocked: 'Pro accent palette unlocked on this device',
      admobArchitectureNote: 'Architecture ready for Google AdMob (Banner & Rewarded Unit IDs pending configuration in native Android build).',
      privacyTitle: 'Privacy & local storage',
      privacyDesc: 'Your PDFs, photos, and notes are processed locally in your browser/phone. Private files are never uploaded to external servers.',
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
      adLabel: 'Sponsored slot',
      adPlaceholderTitle: 'Ready for Google AdMob',
      adPlaceholderDesc: 'Discreet non-intrusive placement · Activates when AdMob unit IDs are configured.',
      learnMore: 'Open settings',
      originalSize: 'Original size',
      newSize: 'New size',
      savedPercent: 'Saved',
    },
  },
};
