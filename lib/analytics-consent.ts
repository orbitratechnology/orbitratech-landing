// Microsoft Clarity runs only after a visitor accepts it. The choice is kept
// in localStorage, so it needs no cookie of its own.

export type AnalyticsConsent = 'granted' | 'denied';

export const CONSENT_KEY = 'analytics-consent';
const CLARITY_SRC = 'https://www.clarity.ms/tag/z1ubelp814';
const CLARITY_COOKIES = ['_clck', '_clsk'];
const CHANGE_EVENT = 'analytics-consent-change';
const OPEN_EVENT = 'analytics-consent-open';
const FIRST_INTERACTION = ['pointerdown', 'keydown', 'scroll', 'touchstart'];

type Clarity = ((...args: unknown[]) => void) & { q?: unknown[][] };

declare global {
  interface Window {
    clarity?: Clarity;
  }
}

// Used when storage is blocked, so the choice still holds for this page view.
let sessionChoice: AnalyticsConsent | null = null;

export function getConsent(): AnalyticsConsent | null {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === 'granted' || value === 'denied' ? value : sessionChoice;
  } catch {
    return sessionChoice;
  }
}

function storeConsent(choice: AnalyticsConsent) {
  sessionChoice = choice;
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {}
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function loadClarity() {
  if (window.clarity) return;
  const clarity: Clarity = (...args) => {
    (clarity.q ??= []).push(args);
  };
  window.clarity = clarity;
  // Advertising storage stays denied: visitors are only asked about analytics.
  clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });

  const script = document.createElement('script');
  script.async = true;
  script.src = CLARITY_SRC;
  document.head.appendChild(script);
}

/** Loads Clarity on the first interaction, so it adds no work to page load. */
export function loadClarityOnInteraction() {
  const load = () => {
    stop();
    // The visitor may have changed their choice in another tab.
    if (getConsent() === 'granted') loadClarity();
  };
  const stop = () => FIRST_INTERACTION.forEach((name) => window.removeEventListener(name, load));
  FIRST_INTERACTION.forEach((name) => window.addEventListener(name, load, { passive: true }));
  return stop;
}

/** Expires Clarity's first-party cookies on this host and its parent domains. */
export function clearClarityCookies() {
  const labels = window.location.hostname.split('.');
  const domains = labels.slice(0, -1).map((_, index) => `; domain=.${labels.slice(index).join('.')}`);
  for (const name of CLARITY_COOKIES) {
    for (const domain of ['', ...domains]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}

export function acceptAnalytics() {
  storeConsent('granted');
  loadClarity();
}

export function rejectAnalytics() {
  storeConsent('denied');
  const wasRunning = Boolean(window.clarity);
  window.clarity?.('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
  clearClarityCookies();
  // Clarity keeps tracking without cookies after consent is denied. Only a
  // fresh page removes the script.
  if (wasRunning) window.location.reload();
}

export function subscribeToConsent(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenConsentSettings(listener: () => void) {
  window.addEventListener(OPEN_EVENT, listener);
  return () => window.removeEventListener(OPEN_EVENT, listener);
}
