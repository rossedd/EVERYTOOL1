import type { ConsentChoice } from '../types';

interface AdSenseQueue extends Array<unknown> {
  pauseAdRequests?: number;
  requestNonPersonalizedAds?: number;
}

declare global {
  interface Window {
    adsbygoogle?: AdSenseQueue;
  }
}

/**
 * Applies Google AdSense request-level consent flags in the browser:
 * - Only when consent is 'accepted' AND discreet ads are enabled are ad requests unpaused.
 * - Under 'essential-only' or 'unset', ad requests are paused and marked non-personalized.
 */
export function syncAdSenseConsentSignals(consent: ConsentChoice, allowAds: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    const queue: AdSenseQueue = window.adsbygoogle || [];
    const permitted = consent === 'accepted' && allowAds;
    queue.pauseAdRequests = permitted ? 0 : 1;
    queue.requestNonPersonalizedAds = permitted ? 0 : 1;
    window.adsbygoogle = queue;
  } catch {
    // Ignore global object errors in restricted environments
  }
}
