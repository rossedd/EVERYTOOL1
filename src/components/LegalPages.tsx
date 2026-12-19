import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Cookie,
  Copy,
  FileText,
  Info,
  Mail,
  SearchX,
  Shield,
  SlidersHorizontal,
} from 'lucide-react';
import type { CategoryId, Language, NavTab } from '../types';
import { CATEGORIES, TOOLS } from '../data/tools';
import { getCategoriesPath, getHomePath, getTabPath } from '../data/seoRoutes';

interface LegalPageViewProps {
  tab: 'privacy' | 'cookies' | 'terms' | 'about' | 'contact' | 'not-found';
  lang: Language;
  onNavigateTab: (tab: NavTab, category?: CategoryId | 'all') => void;
  onOpenConsentPreferences: () => void;
}

const CONTACT_EMAIL = 'rossed.art@gmail.com';
const SITE_URL = 'https://zyvoria.ai.studio/';
const LAST_UPDATED = {
  es: '17 de diciembre de 2026',
  en: 'December 17, 2026',
};

export const LegalPageView: React.FC<LegalPageViewProps> = ({
  tab,
  lang,
  onNavigateTab,
  onOpenConsentPreferences,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const isEs = lang === 'es';

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, fn: () => void) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      fn();
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Ignore clipboard fallback error
    }
  };

  if (tab === 'not-found') {
    return (
      <div className="max-w-2xl mx-auto rounded-3xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-8 sm:p-10 text-center space-y-5 shadow-[0_6px_28px_-8px_rgba(36,35,54,0.08)]">
        <div className="w-14 h-14 rounded-2xl bg-[#FF8066]/15 text-[#D64A2E] dark:text-[#FF8066] flex items-center justify-center mx-auto">
          <SearchX className="w-7 h-7" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-mono font-bold text-[#7652D6] dark:text-[#A78BFA]">404</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242336] dark:text-white">
            {isEs ? 'Página no encontrada' : 'Page not found'}
          </h1>
          <p className="text-sm text-[#626477] dark:text-[#C4C4D0] max-w-md mx-auto leading-relaxed">
            {isEs
              ? 'La dirección que intentaste abrir no existe o fue movida. Puedes volver al inicio o explorar todas nuestras 48 herramientas gratuitas.'
              : 'The address you tried to open does not exist or has been moved. Return home or browse all 48 free digital tools.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={getHomePath(lang)}
            onClick={(e) => handleLink(e, () => onNavigateTab('home'))}
            className="min-h-[44px] px-5 rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-sm font-semibold inline-flex items-center transition-colors"
          >
            {isEs ? 'Volver al inicio' : 'Back to Home'}
          </a>
          <a
            href={getCategoriesPath(lang, 'all')}
            onClick={(e) => handleLink(e, () => onNavigateTab('categories', 'all'))}
            className="min-h-[44px] px-5 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#F8F9FC] dark:bg-[#141419] text-sm font-semibold text-[#242336] dark:text-white hover:border-[#7652D6] dark:hover:border-[#A78BFA] inline-flex items-center transition-colors"
          >
            {isEs ? 'Ver categorías' : 'Browse categories'}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-3">
        <a
          href={getHomePath(lang)}
          onClick={(e) => handleLink(e, () => onNavigateTab('home'))}
          className="min-h-[42px] px-3.5 rounded-xl inline-flex items-center gap-2 text-sm font-semibold text-[#242336] dark:text-white bg-[#FFFFFF] dark:bg-[#1D1D24] border border-[#E5E7F0] dark:border-[#2D2D38] hover:border-[#7652D6] dark:hover:border-[#A78BFA] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isEs ? 'Inicio' : 'Home'}</span>
        </a>
        <span className="text-xs text-[#626477] dark:text-[#C4C4D0]">
          {isEs ? `Actualizado: ${LAST_UPDATED.es}` : `Updated: ${LAST_UPDATED.en}`}
        </span>
      </div>

      {tab === 'privacy' && (
        <article className="rounded-3xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-6 sm:p-8 space-y-6 shadow-[0_4px_20px_-4px_rgba(36,35,54,0.05)]">
          <header className="space-y-2 border-b border-[#E5E7F0]/80 dark:border-[#2D2D38] pb-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0F8C7E] dark:text-[#5EEAD4]">
              <Shield className="w-4 h-4" />
              <span>Zyvoria · {SITE_URL}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242336] dark:text-white">
              {isEs ? 'Política de Privacidad' : 'Privacy Policy'}
            </h1>
            <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {isEs
                ? 'En Zyvoria ("Tus herramientas digitales, todo en un solo lugar") las 48 utilidades se ejecutan directamente en tu navegador web. Esta política describe con exactitud técnica qué datos permanecen en tu dispositivo y qué conexiones externas se producen.'
                : 'At Zyvoria ("Your digital tools, all in one place"), all 48 utilities execute directly inside your browser. This notice describes with exact technical accuracy which data stays on your device and which external network requests occur.'}
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#242336] dark:text-white">
              {isEs
                ? '1. Procesamiento local en las 48 herramientas'
                : '1. Client-Side Execution Across All 48 Tools'}
            </h2>
            <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {isEs
                ? 'Los archivos, fotografías, textos y cálculos introducidos en PDF y Documentos (incluido el Escáner de documentos: Foto a PDF, Word .docx, PowerPoint .pptx, Excel .xlsx, CSV, HTML, Markdown y TXT), Imágenes, Texto, Calculadoras, Conversores de unidades, Lector y Generador QR, Generador de contraseñas/UUID y Productividad se procesan en la memoria de tu navegador (mediante JavaScript, Canvas HTML5, WebAssembly y bibliotecas integradas como pdf-lib, pdfjs-dist, jszip, mammoth, docx, pptxgenjs, xlsx, qrcode, jsQR y tesseract.js). Zyvoria no dispone de base de datos ni servidor propio para subir, almacenar ni inspeccionar tus archivos o fotografías.'
                : 'Files, photos, text, and inputs processed across PDF & Documents (including Document Scanner: Photo to PDF, Word .docx, PowerPoint .pptx, Excel .xlsx, CSV, HTML, Markdown, and TXT), Images, Text, Calculators, Unit Converters, QR Generator & Reader, Password/UUID tools, and Productivity modules run inside your browser memory (via JavaScript, HTML5 Canvas, WebAssembly, and bundled client libraries such as pdf-lib, pdfjs-dist, jszip, mammoth, docx, pptxgenjs, xlsx, qrcode, jsQR, and tesseract.js). Zyvoria operates no backend database or upload server for user files or photos.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#242336] dark:text-white">
              {isEs
                ? '2. Almacenamiento en tu navegador (localStorage y caché PWA)'
                : '2. Browser Storage (localStorage & PWA CacheStorage)'}
            </h2>
            <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {isEs
                ? 'Zyvoria no crea cuentas remotas ni cookies propias de seguimiento, ni utiliza sessionStorage o IndexedDB. Exclusivamente en el localStorage de tu navegador se guardan las siguientes 13 claves:'
                : 'Zyvoria does not create remote user accounts or first-party tracking cookies, and does not use sessionStorage or IndexedDB. Only the following 13 keys are saved in your browser localStorage:'}
            </p>
            <ul className="list-disc list-inside text-xs sm:text-sm text-[#626477] dark:text-[#C4C4D0] space-y-1.5 leading-relaxed">
              <li>
                <strong className="text-[#242336] dark:text-white">
                  everytool_lang, everytool_theme, everytool_consent, everytool_ads:
                </strong>{' '}
                {isEs
                  ? 'idioma seleccionado (es/en), tema visual (claro/oscuro/sistema), elección de privacidad ("accepted" o "essential-only") y ajuste de anuncios discretos.'
                  : 'selected language (es/en), theme mode (light/dark/system), privacy consent choice ("accepted" or "essential-only"), and discreet ads preference.'}
              </li>
              <li>
                <strong className="text-[#242336] dark:text-white">everytool_favorites:</strong>{' '}
                {isEs
                  ? 'lista de herramientas marcadas como favoritas en tu dispositivo.'
                  : 'list of tools pinned as favorites on your device.'}
              </li>
              <li>
                <strong className="text-[#242336] dark:text-white">
                  everytool_recent, everytool_history:
                </strong>{' '}
                {isEs
                  ? 'accesos recientes (hasta 8) e historial de acciones (hasta 50). Si seleccionas "Solo esenciales", ambas claves se eliminan y su registro queda pausado.'
                  : 'recently opened tools (up to 8) and recent action log (up to 50). Selecting "Essential only" deletes both keys and pauses recording.'}
              </li>
              <li>
                <strong className="text-[#242336] dark:text-white">everytool_profile (opcional):</strong>{' '}
                {isEs
                  ? 'nombre y correo opcional si decides guardarlos en Ajustes para personalizar el saludo; permanecen únicamente en tu navegador.'
                  : 'optional display name and email if saved in Settings; stored solely in your local browser.'}
              </li>
              <li>
                <strong className="text-[#242336] dark:text-white">
                  everytool_todos, everytool_notes, everytool_ideas, everytool_pomodoro_count:
                </strong>{' '}
                {isEs
                  ? 'lista de tareas, notas rápidas, tarjetas de ideas y contador Pomodoro de las herramientas de Productividad.'
                  : 'to-do tasks, quick notes, idea cards, and Pomodoro session count used by Productivity tools.'}
              </li>
              <li>
                <strong className="text-[#242336] dark:text-white">everytool_fx_cache:</strong>{' '}
                {isEs
                  ? 'caché temporal de hasta 12 horas con los tipos de cambio públicos del Banco Central Europeo para reducir consultas repetidas y permitir uso sin conexión.'
                  : 'temporary cache (up to 12 hours) storing public ECB exchange rates to avoid redundant network requests and support offline use.'}
              </li>
            </ul>
            <p className="text-xs text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {isEs
                ? 'Además, el Service Worker PWA almacena en la CacheStorage del navegador archivos estáticos de la aplicación (HTML, JS, CSS e iconos) y tipografías descargadas de Google Fonts para acelerar la carga y permitir funcionamiento sin conexión. Puedes eliminar todas las claves de localStorage desde Ajustes → "Borrar historial y preferencias locales" o limpiar los datos del sitio en tu navegador.'
                : 'In addition, the PWA Service Worker stores static application assets (HTML, JS, CSS, icons) and downloaded Google Fonts inside browser CacheStorage for faster loading and offline support. You can erase all localStorage keys anytime via Settings → "Clear local history & preferences" or your browser site-data controls.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#242336] dark:text-white">
              {isEs
                ? '3. Conexiones externas, registros de red y terceros'
                : '3. External Network Connections, Server Logs & Third Parties'}
            </h2>
            <ul className="list-disc list-inside text-sm text-[#626477] dark:text-[#C4C4D0] space-y-2 leading-relaxed">
              <li>
                <strong className="text-[#242336] dark:text-white">
                  {isEs ? 'Infraestructura de alojamiento y entrega:' : 'Hosting & Edge Delivery:'}
                </strong>{' '}
                {isEs
                  ? 'al abrir cualquier página de https://zyvoria.ai.studio/, los servidores de entrega reciben de forma automática metadatos estándar de conexión HTTP (dirección IP, navegador/User-Agent y ruta solicitada) necesarios para servir el sitio y protegerlo frente a abusos.'
                  : 'when loading any page on https://zyvoria.ai.studio/, hosting and edge servers automatically process standard HTTP connection metadata (IP address, browser User-Agent, and requested path) required to deliver the site and prevent abuse.'}
              </li>
              <li>
                <strong className="text-[#242336] dark:text-white">
                  Frankfurter / Banco Central Europeo (api.frankfurter.app):
                </strong>{' '}
                {isEs
                  ? 'es la única herramienta que consulta datos externos: al abrir el "Conversor de monedas" con internet y sin caché vigente de 12 h (o al pulsar "Actualizar"), tu navegador realiza una petición GET directa a api.frankfurter.app para obtener tasas públicas de referencia sin enviar importes ni datos personales (salvo los metadatos HTTP inherentes a cualquier conexión).'
                  : 'this is the only tool making an external data request: opening the "Currency Converter" while online without an active 12-hour cache (or tapping "Refresh") performs a direct GET request to api.frankfurter.app for public reference rates without transmitting entered amounts or personal data (other than standard HTTP connection metadata).'}
              </li>
              <li>
                <strong className="text-[#242336] dark:text-white">
                  Google Fonts (fonts.googleapis.com / fonts.gstatic.com):
                </strong>{' '}
                {isEs
                  ? 'la cabecera HTML solicita las fuentes tipográficas (Plus Jakarta Sans, DM Sans y JetBrains Mono) y el Service Worker las guarda en caché local hasta 365 días para minimizar peticiones futuras.'
                  : 'the HTML header loads typography families (Plus Jakarta Sans, DM Sans, and JetBrains Mono) and caches them locally via Service Worker for up to 365 days to reduce repeat requests.'}
              </li>
              <li>
                <strong className="text-[#242336] dark:text-white">
                  Google AdSense (pagead2.googlesyndication.com · ca-pub-1164659683908154):
                </strong>{' '}
                {isEs
                  ? 'el HTML principal incluye la etiqueta oficial de verificación y servicio de Google AdSense. Zyvoria configura por defecto las señales pauseAdRequests = 1 y requestNonPersonalizedAds = 1 mientras no hayas pulsado "Aceptar todo", y no muestra bloques visuales publicitarios hasta la aprobación de bloques activos. Si en el futuro se habilitan anuncios aprobados, Google y sus socios podrán usar cookies o identificadores conforme a la normativa aplicable (incluido el Espacio Económico Europeo, Reino Unido y Suiza).'
                  : 'the main HTML head includes the official Google AdSense verification and ad script. Zyvoria sets pauseAdRequests = 1 and requestNonPersonalizedAds = 1 by default unless you select "Accept all", and currently renders no ad unit boxes prior to live unit approval. Once approved ad units run, Google and third-party vendors may use cookies or identifiers under applicable law (including EEA, UK, and Switzerland).'}
              </li>
              <li>
                <strong className="text-[#242336] dark:text-white">
                  Tesseract.js OCR (cdn.jsdelivr.net / tessdata):
                </strong>{' '}
                {isEs
                  ? 'únicamente cuando pulsas "Extraer texto" en el Escáner de documentos, tu navegador descarga los archivos públicos del motor WebAssembly y diccionario OCR (español o inglés). Las fotografías nunca se envían fuera de tu dispositivo.'
                  : 'only when you explicitly click "Extract text" in the Document Scanner, your browser fetches the public WebAssembly OCR language pack (Spanish or English). Your photographs are never transmitted outside your device.'}
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#242336] dark:text-white">
              {isEs
                ? '4. Permisos del dispositivo, controles de privacidad y contacto'
                : '4. Device Permissions, Privacy Controls & Contact'}
            </h2>
            <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {isEs
                ? 'Algunas utilidades solicitan funciones opcionales del navegador solo cuando tú pulsas el botón correspondiente: la cámara (navigator.mediaDevices.getUserMedia) en "Escáner de documentos: Foto a PDF" y "Lector de códigos QR" (captura y análisis local sin grabación ni subida), el portapapeles (navigator.clipboard) al copiar resultados y la hoja nativa de compartir (navigator.share).'
                : 'Certain utilities invoke optional browser capabilities strictly when you click the relevant action button: camera access (navigator.mediaDevices.getUserMedia) in "Document Scanner: Photo to PDF" and "QR Code Reader" (local capture and processing, never recorded or uploaded), clipboard write (navigator.clipboard) when copying results, and native sharing (navigator.share).'}
            </p>
            <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {isEs
                ? 'Alcance real del banner de privacidad: elegir "Aceptar todo" frente a "Solo esenciales" controla en tu navegador la pausa de solicitudes de AdSense (pauseAdRequests), la señal de anuncios no personalizados, la opción de anuncios discretos en Ajustes y el guardado del historial local (everytool_recent y everytool_history). Este control interno no sustituye a una plataforma certificada IAB TCF (CMP); para visitantes del EEE, Reino Unido y Suiza, la gestión TCF certificada corresponde a Privacidad y mensajes de Google AdSense. Para consultas de privacidad escribe a '
                : 'Actual scope of our privacy banner: selecting "Accept all" vs "Essential only" enforces AdSense request pausing (pauseAdRequests), non-personalized ad signaling, the discreet ads setting, and local history storage (everytool_recent and everytool_history) in your browser. This internal control is not a certified IAB TCF CMP; certified TCF consent for the EEA, UK, and Switzerland is handled through Google AdSense Privacy & Messaging. For privacy questions, email '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-[#7652D6] dark:text-[#A78BFA] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenConsentPreferences}
              className="min-h-[42px] px-4 rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-xs font-bold inline-flex items-center gap-2 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>{isEs ? 'Configurar preferencias de privacidad' : 'Manage privacy preferences'}</span>
            </button>
            <a
              href={getTabPath('cookies', lang)}
              onClick={(e) => handleLink(e, () => onNavigateTab('cookies'))}
              className="min-h-[42px] px-4 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-xs font-semibold text-[#242336] dark:text-white inline-flex items-center hover:border-[#7652D6] dark:hover:border-[#A78BFA]"
            >
              {isEs ? 'Ver Política de Cookies' : 'Read Cookie Policy'}
            </a>
          </div>
        </article>
      )}

      {tab === 'cookies' && (
        <article className="rounded-3xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-6 sm:p-8 space-y-6 shadow-[0_4px_20px_-4px_rgba(36,35,54,0.05)]">
          <header className="space-y-2 border-b border-[#E5E7F0]/80 dark:border-[#2D2D38] pb-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#7652D6] dark:text-[#A78BFA]">
              <Cookie className="w-4 h-4" />
              <span>Zyvoria · {SITE_URL}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242336] dark:text-white">
              {isEs ? 'Política de Cookies y Almacenamiento Local' : 'Cookie & Local Storage Policy'}
            </h1>
            <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {isEs
                ? 'Esta página explica con precisión qué almacenamiento técnico usa Zyvoria en tu navegador y cómo interactúan las señales de consentimiento con Google AdSense.'
                : 'This policy explains accurately which browser storage technologies Zyvoria uses and how consent preferences interact with Google AdSense.'}
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#242336] dark:text-white">
              {isEs
                ? '1. Almacenamiento técnico local (sin cookies propias)'
                : '1. First-Party Local Storage (No First-Party Cookies)'}
            </h2>
            <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {isEs
                ? 'Zyvoria no emite cookies HTTP ni cookies de perfilado propias. Utiliza claves en localStorage y CacheStorage PWA para recordar idioma, tema, favoritos, tareas/notas, caché de tasas de cambio (con caducidad automática a las 12 horas) y, únicamente si no seleccionas "Solo esenciales", herramientas recientes e historial de acciones.'
                : 'Zyvoria sets no first-party HTTP or tracking cookies. It uses browser localStorage and PWA CacheStorage for language, theme, favorites, notes/tasks, exchange rate caching (automatically expiring after 12 hours), and—only unless "Essential only" is chosen—recent tools and local action history.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#242336] dark:text-white">
              {isEs
                ? '2. Google AdSense y controles de señales'
                : '2. Google AdSense & Signal Controls'}
            </h2>
            <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {isEs
                ? 'Zyvoria integra el script de verificación de Google AdSense (ca-pub-1164659683908154) y el archivo /ads.txt en https://zyvoria.ai.studio/ads.txt. Al cargar la página antes de recibir tu elección o cuando eliges "Solo esenciales", el sitio fija pauseAdRequests = 1 y requestNonPersonalizedAds = 1 en la cola de AdSense y mantiene desactivada la preferencia de anuncios discretos.'
                : 'Zyvoria loads the Google AdSense verification tag (ca-pub-1164659683908154) and publishes https://zyvoria.ai.studio/ads.txt. On load prior to selection—or whenever "Essential only" is chosen—the site configures pauseAdRequests = 1 and requestNonPersonalizedAds = 1 on the AdSense queue and disables discreet ad slots.'}
            </p>
            <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {isEs
                ? 'Cuando el sitio disponga de bloques aprobados y otorgues consentimiento, Google y sus socios podrán utilizar cookies para limitar frecuencia, prevenir fraude y mostrar anuncios según tus ajustes. Puedes gestionar la personalización de anuncios de Google en '
                : 'Once live ad units are approved and consent is granted, Google and its partners may use cookies for frequency capping, fraud prevention, and ad serving according to your preferences. You can review Google ad personalization at '}
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#7652D6] dark:text-[#A78BFA] hover:underline"
              >
                adssettings.google.com
              </a>
              {isEs
                ? '. Para visitantes en el EEE, Reino Unido y Suiza, la recopilación certificada TCF se gestiona desde Privacidad y mensajes en Google AdSense.'
                : '. For visitors in the EEA, UK, and Switzerland, certified IAB TCF consent is managed via Google AdSense Privacy & Messaging.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#242336] dark:text-white">
              {isEs ? '3. Cómo cambiar o revocar tu elección' : '3. Updating or Revoking Your Choice'}
            </h2>
            <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {isEs
                ? 'Puedes alternar entre "Aceptar todo" y "Solo esenciales" en cualquier momento desde el botón inferior o el pie de página, y bloquear o borrar cookies y almacenamiento local en Chrome, Firefox, Safari o Edge.'
                : 'You can switch between "Accept all" and "Essential only" anytime via the button below or the footer link, and block or clear cookies/site storage in Chrome, Firefox, Safari, or Edge settings.'}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenConsentPreferences}
                className="min-h-[42px] px-4 rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-xs font-bold inline-flex items-center gap-2 transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>{isEs ? 'Cambiar preferencias de privacidad' : 'Update privacy preferences'}</span>
              </button>
            </div>
          </section>
        </article>
      )}

      {tab === 'terms' && (
        <article className="rounded-3xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-6 sm:p-8 space-y-6 shadow-[0_4px_20px_-4px_rgba(36,35,54,0.05)]">
          <header className="space-y-2 border-b border-[#E5E7F0]/80 dark:border-[#2D2D38] pb-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#397BFA] dark:text-[#60A5FA]">
              <FileText className="w-4 h-4" />
              <span>Zyvoria · {SITE_URL}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242336] dark:text-white">
              {isEs ? 'Condiciones de Uso' : 'Terms of Use'}
            </h1>
            <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {isEs
                ? 'Al acceder y utilizar las 48 herramientas gratuitas de Zyvoria aceptas las siguientes condiciones generales de uso responsable.'
                : 'By accessing and using Zyvoria and its 48 free utilities, you agree to the following reasonable terms of use.'}
            </p>
          </header>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#242336] dark:text-white">
              {isEs ? '1. Naturaleza gratuita del servicio' : '1. Free Client-Side Service'}
            </h2>
            <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {isEs
                ? 'Zyvoria ofrece acceso gratuito y sin registro a herramientas de PDF y documentos, imágenes, texto, calculadoras, conversores, herramientas digitales y productividad. Las utilidades se proporcionan "tal cual", según disponibilidad técnica y capacidad de memoria del navegador utilizado.'
                : 'Zyvoria provides free, sign-up-free access to document/PDF, image, text, calculator, converter, digital, and productivity tools. Utilities are offered "as is", subject to your device browser capabilities and memory constraints.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#242336] dark:text-white">
              {isEs ? '2. Limitaciones informativas y técnicas' : '2. Informational & Technical Disclaimers'}
            </h2>
            <ul className="list-disc list-inside text-sm text-[#626477] dark:text-[#C4C4D0] space-y-1.5 leading-relaxed">
              <li>
                {isEs
                  ? 'La Calculadora de IMC ofrece únicamente una referencia matemática orientativa y no sustituye una valoración médica o clínica profesional.'
                  : 'The BMI Calculator provides general informational ratios only and does not replace professional medical advice or diagnosis.'}
              </li>
              <li>
                {isEs
                  ? 'El Conversor de monedas consulta referencias diarias del Banco Central Europeo (vía Frankfurter) y no constituye cotización financiera en tiempo real para operaciones bursátiles o bancarias.'
                  : 'The Currency Converter uses daily ECB reference rates (via Frankfurter) and should not be treated as live brokerage or bank settlement pricing.'}
              </li>
              <li>
                {isEs
                  ? 'Las conversiones locales entre PDF, Word (.docx), PowerPoint (.pptx) y Excel (.xlsx) priorizan la privacidad y extracción estructurada del contenido; diseños gráficos complejos o archivos cifrados con contraseña pueden requerir herramientas de escritorio nativas.'
                  : 'Local conversions across PDF, Word (.docx), PowerPoint (.pptx), and Excel (.xlsx) prioritize privacy and clean content extraction; complex native styling or encrypted/DRM documents may require desktop suites.'}
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#242336] dark:text-white">
              {isEs ? '3. Responsabilidad sobre archivos y uso permitido' : '3. User Files & Acceptable Use'}
            </h2>
            <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {isEs
                ? 'Conservas en todo momento la titularidad completa sobre los documentos, imágenes y textos que procesas en tu navegador. Te comprometes a no utilizar Zyvoria para actividades ilícitas, distribución de código malicioso ni automatización abusiva que afecte la disponibilidad del sitio.'
                : 'You retain 100% ownership and responsibility for all documents, photos, and text you process locally. You agree not to misuse Zyvoria for unlawful tasks, malware distribution, or abusive automated scraping.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#242336] dark:text-white">
              {isEs ? '4. Contacto y modificaciones' : '4. Contact & Updates'}
            </h2>
            <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {isEs
                ? 'Podemos actualizar estas condiciones para reflejar mejoras técnicas o requisitos legales. Si tienes dudas, escríbenos a '
                : 'We may update these terms as the platform evolves or legal standards change. Questions may be sent to '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-[#7652D6] dark:text-[#A78BFA] hover:underline">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>
        </article>
      )}

      {tab === 'about' && (
        <article className="rounded-3xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-6 sm:p-8 space-y-6 shadow-[0_4px_20px_-4px_rgba(36,35,54,0.05)]">
          <header className="space-y-2 border-b border-[#E5E7F0]/80 dark:border-[#2D2D38] pb-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0F8C7E] dark:text-[#5EEAD4]">
              <Info className="w-4 h-4" />
              <span>Zyvoria · {SITE_URL}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242336] dark:text-white">
              {isEs ? 'Acerca de Zyvoria' : 'About Zyvoria'}
            </h1>
            <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {isEs
                ? 'Zyvoria es tu caja de herramientas digital gratis: una aplicación web progresiva (PWA) bilingüe creada para resolver tareas cotidianas de documentos, imágenes, texto, cálculo y productividad desde cualquier teléfono o computadora sin registros.'
                : 'Zyvoria is your free all-in-one digital toolbox: a bilingual Progressive Web App built to handle everyday document, image, text, math, conversion, and productivity workflows from any phone or desktop with zero sign-ups.'}
            </p>
          </header>

          <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38] p-4">
              <div className="text-2xl font-extrabold font-display text-[#7652D6] dark:text-[#A78BFA] tabular-nums">
                {TOOLS.length}
              </div>
              <div className="text-xs font-semibold text-[#626477] dark:text-[#C4C4D0] mt-1">
                {isEs ? 'Herramientas gratuitas' : 'Free digital tools'}
              </div>
            </div>
            <div className="rounded-2xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38] p-4">
              <div className="text-2xl font-extrabold font-display text-[#397BFA] dark:text-[#60A5FA] tabular-nums">
                {CATEGORIES.length}
              </div>
              <div className="text-xs font-semibold text-[#626477] dark:text-[#C4C4D0] mt-1">
                {isEs ? 'Categorías especializadas' : 'Focused categories'}
              </div>
            </div>
            <div className="rounded-2xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38] p-4">
              <div className="text-2xl font-extrabold font-display text-[#0F8C7E] dark:text-[#5EEAD4]">
                0
              </div>
              <div className="text-xs font-semibold text-[#626477] dark:text-[#C4C4D0] mt-1">
                {isEs ? 'Subidas de archivos privados' : 'Private file server uploads'}
              </div>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#242336] dark:text-white">
              {isEs ? '¿Qué incluye la plataforma?' : 'What Does Zyvoria Include?'}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#626477] dark:text-[#C4C4D0]">
              {CATEGORIES.map((cat) => {
                const count = TOOLS.filter((t) => t.category === cat.id).length;
                return (
                  <li key={cat.id}>
                    <a
                      href={getCategoriesPath(lang, cat.id)}
                      onClick={(e) => handleLink(e, () => onNavigateTab('categories', cat.id))}
                      className="block rounded-xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38] hover:border-[#7652D6] dark:hover:border-[#A78BFA] p-3 transition-colors"
                    >
                      <div className="flex items-center justify-between font-bold text-[#242336] dark:text-white text-xs sm:text-sm">
                        <span>{cat.title[lang]}</span>
                        <span className="font-mono text-[#7652D6] dark:text-[#A78BFA]">{count}</span>
                      </div>
                      <p className="text-xs mt-1 leading-relaxed">{cat.description[lang]}</p>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#242336] dark:text-white">
              {isEs ? 'Nuestra filosofía: utilidad real y privacidad primero' : 'Our Approach: Practical Utility & Privacy First'}
            </h2>
            <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {isEs
                ? 'Creamos Zyvoria para evitar sitios lentos llenos de ventanas emergentes que obligan a subir archivos personales a servidores desconocidos para unir un PDF, comprimir una fotografía o generar un código QR. Cada herramienta incluye instrucciones claras, formatos compatibles y sus limitaciones reales.'
                : 'We built Zyvoria as a clean alternative to ad-cluttered sites that require uploading private files to unknown servers just to merge a PDF, compress a photo, or create a QR code. Every tool documents clear step-by-step usage, supported formats, and honest limitations.'}
            </p>
          </section>
        </article>
      )}

      {tab === 'contact' && (
        <article className="rounded-3xl border border-[#E5E7F0] dark:border-[#2D2D38] bg-[#FFFFFF] dark:bg-[#1D1D24] p-6 sm:p-8 space-y-6 shadow-[0_4px_20px_-4px_rgba(36,35,54,0.05)]">
          <header className="space-y-2 border-b border-[#E5E7F0]/80 dark:border-[#2D2D38] pb-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#B8327B] dark:text-[#F472B6]">
              <Mail className="w-4 h-4" />
              <span>Zyvoria · {SITE_URL}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242336] dark:text-white">
              {isEs ? 'Contacto' : 'Contact Us'}
            </h1>
            <p className="text-sm text-[#626477] dark:text-[#C4C4D0] leading-relaxed">
              {isEs
                ? '¿Encontraste un error en alguna herramienta, quieres sugerir una mejora o necesitas comunicarte sobre privacidad o derechos de autor?'
                : 'Found a bug in a tool, want to suggest an improvement, or need to reach us regarding privacy or copyright matters?'}
            </p>
          </header>

          <section className="rounded-2xl bg-[#F8F9FC] dark:bg-[#141419] border border-[#E5E7F0] dark:border-[#2D2D38] p-5 space-y-4">
            <div className="space-y-1">
              <h2 className="text-sm font-bold text-[#242336] dark:text-white">
                {isEs ? 'Correo oficial de soporte y consultas' : 'Official Support & Inquiries Email'}
              </h2>
              <p className="text-xs text-[#626477] dark:text-[#C4C4D0]">
                {isEs
                  ? 'Atendemos mensajes directamente por correo electrónico (no almacenamos formularios web en servidores externos).'
                  : 'We handle inquiries directly over email (we do not store web contact forms on external servers).'}
              </p>
            </div>

            <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#1D1D24] border border-[#E5E7F0] dark:border-[#2D2D38] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Zyvoria%20-%20Consulta`}
                className="font-mono text-sm sm:text-base font-bold text-[#7652D6] dark:text-[#A78BFA] hover:underline break-all"
              >
                {CONTACT_EMAIL}
              </a>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="min-h-[38px] px-3 rounded-xl border border-[#E5E7F0] dark:border-[#2D2D38] text-xs font-semibold text-[#242336] dark:text-white inline-flex items-center gap-1.5 hover:border-[#7652D6] dark:hover:border-[#A78BFA]"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#0F8C7E]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? (isEs ? 'Copiado' : 'Copied') : isEs ? 'Copiar correo' : 'Copy email'}</span>
                </button>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=Zyvoria%20-%20Support`}
                  className="min-h-[38px] px-3.5 rounded-xl bg-[#7652D6] hover:bg-[#6542C4] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{isEs ? 'Enviar correo' : 'Send email'}</span>
                </a>
              </div>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#242336] dark:text-white">
              {isEs ? 'Para ayudarte más rápido, incluye en tu mensaje:' : 'To help us respond faster, please include:'}
            </h2>
            <ul className="list-disc list-inside text-sm text-[#626477] dark:text-[#C4C4D0] space-y-1.5 leading-relaxed">
              <li>
                {isEs
                  ? 'El nombre o enlace de la herramienta involucrada (de las 48 herramientas de Zyvoria).'
                  : 'The name or URL of the tool involved (among the 48 Zyvoria utilities).'}
              </li>
              <li>
                {isEs
                  ? 'Tu navegador y dispositivo (ej. Chrome en Android, Safari en iPhone o Edge en Windows).'
                  : 'Your browser and device (e.g., Chrome on Android, Safari on iPhone, or desktop browser).'}
              </li>
              <li>
                {isEs
                  ? 'El tipo de archivo (.pdf, .docx, .jpg, etc.) si reportas un error de conversión.'
                  : 'The file type (.pdf, .docx, .jpg, etc.) if reporting a conversion issue.'}
              </li>
            </ul>
          </section>
        </article>
      )}
    </div>
  );
};
