/**
 * Cookie Consent Service — Per-Category
 * Manages consent for: essential (always on), analytics (GA), marketing (FB Pixel).
 */

const CONSENT_KEY = 'imprimafacil_consent';

export type ConsentPreferences = {
    essential: true; // Always on, can't be disabled
    analytics: boolean;
    marketing: boolean;
};

const DEFAULT_PREFERENCES: ConsentPreferences = {
    essential: true,
    analytics: false,
    marketing: false,
};

// --- State ---

export function getConsentPreferences(): ConsentPreferences | null {
    if (typeof window === 'undefined') return null;
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) return null;
    try {
        const parsed = JSON.parse(stored);
        return { essential: true, analytics: !!parsed.analytics, marketing: !!parsed.marketing };
    } catch {
        return null;
    }
}

export function hasConsented(): boolean {
    return getConsentPreferences() !== null;
}

export function saveConsentPreferences(prefs: ConsentPreferences) {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(prefs));
    applyPreferences(prefs);
}

export function acceptAll() {
    saveConsentPreferences({ essential: true, analytics: true, marketing: true });
}

export function rejectAll() {
    saveConsentPreferences({ essential: true, analytics: false, marketing: false });
}

export function getDefaultPreferences(): ConsentPreferences {
    return { ...DEFAULT_PREFERENCES };
}

// --- Google Analytics ---
// Replace with your real GA4 Measurement ID
const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';

function loadGoogleAnalytics() {
    if (document.querySelector(`script[src*="gtag/js?id=${GA_MEASUREMENT_ID}"]`)) return;
    if (GA_MEASUREMENT_ID === 'G-XXXXXXXXXX') return;

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    script.setAttribute('data-consent', 'analytics');
    document.head.appendChild(script);

    const inlineScript = document.createElement('script');
    inlineScript.setAttribute('data-consent', 'analytics');
    inlineScript.textContent = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA_MEASUREMENT_ID}');
  `;
    document.head.appendChild(inlineScript);
}

function removeGoogleAnalytics() {
    document.querySelectorAll('script[data-consent="analytics"]').forEach(el => el.remove());
    document.querySelectorAll('script').forEach(el => {
        if (el.textContent?.includes('gtag(')) el.remove();
    });
    document.cookie.split(';').forEach(cookie => {
        const name = cookie.split('=')[0].trim();
        if (name.startsWith('_ga') || name.startsWith('_gid')) {
            document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=${window.location.hostname}`;
            document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
        }
    });
}

// --- Facebook Pixel ---
// Replace with your real FB Pixel ID
const FB_PIXEL_ID = 'XXXXXXXXXXXXXXX';

function loadFacebookPixel() {
    if ((window as any).fbq) return;
    if (FB_PIXEL_ID === 'XXXXXXXXXXXXXXX') return;

    const script = document.createElement('script');
    script.setAttribute('data-consent', 'marketing');
    script.textContent = `
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '${FB_PIXEL_ID}');
    fbq('track', 'PageView');
  `;
    document.head.appendChild(script);
}

function removeFacebookPixel() {
    document.querySelectorAll('script[data-consent="marketing"]').forEach(el => el.remove());
    document.querySelectorAll('script').forEach(el => {
        if (el.textContent?.includes('fbevents.js') || el.textContent?.includes('fbq(')) el.remove();
    });
    delete (window as any).fbq;
    delete (window as any)._fbq;
}

// --- Apply Preferences ---

function applyPreferences(prefs: ConsentPreferences) {
    if (prefs.analytics) {
        loadGoogleAnalytics();
    } else {
        removeGoogleAnalytics();
    }

    if (prefs.marketing) {
        loadFacebookPixel();
    } else {
        removeFacebookPixel();
    }
}

// --- Auto-init on page load ---
export function initConsentOnLoad() {
    const prefs = getConsentPreferences();
    if (prefs) {
        applyPreferences(prefs);
    }
}
