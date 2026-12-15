const id = import.meta.env.VITE_GA4_MEASUREMENT_ID?.trim();
const enabled = Boolean(id && /^G-[A-Z0-9]{6,}$/.test(id));
const consentKey = 'boldsync-analytics-v1';
const safeRoutes = new Set(['/', '/services', '/studio', '/work', '/contact', '/website-packages']);
const pathFor = (path: string) => safeRoutes.has(path) ? path : /^\/work\/[a-z0-9-]+$/.test(path) ? '/work/project' : null;
type LayerWindow = Window & { dataLayer?: unknown[] } & Record<string, unknown>;
const browser = () => window as unknown as LayerWindow;
const send = function (..._args: unknown[]) { (browser().dataLayer ??= []).push(arguments); };
let configured = false;
let previous: string | null = null;

export function analyticsAvailable() {
  return enabled && typeof window !== 'undefined' && window.location.hostname === 'www.boldsyncrw.com';
}
export function analyticsChoice() {
  if (!analyticsAvailable()) return null;
  try {
    const saved = localStorage.getItem(consentKey);
    return saved === 'yes' || saved === 'no' ? saved : null;
  } catch { return null; }
}
export function saveAnalyticsChoice(choice: 'yes' | 'no') {
  try { localStorage.setItem(consentKey, choice); } catch { return; }
  if (choice === 'no' && configured) browser()['ga-disable-' + id] = true;
}
function sendEvent(event: string, path: string) {
  send('event', event, {
    send_to: id, page_location: window.location.origin + path, page_referrer: '', page_title: path,
  });
}
export function trackPage(pathname: string) {
  if (!analyticsAvailable()) return;
  const path = pathFor(pathname);
  if (!path || analyticsChoice() !== 'yes') {
    previous = null;
    if (configured) browser()['ga-disable-' + id] = true;
    return;
  }
  browser()['ga-disable-' + id] = false;
  if (!configured) {
    configured = true;
    send('js', new Date());
    send('config', id, { send_page_view: false, page_location: window.location.origin + path, page_referrer: '',
      page_title: path, allow_google_signals: false, allow_ad_personalization_signals: false });
    const tag = document.createElement('script');
    tag.async = true;
    tag.referrerPolicy = 'no-referrer';
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id!);
    document.head.appendChild(tag);
  }
  if (pathname === previous) return;
  previous = pathname;
  sendEvent('page_view', path);
}
export function trackInquiry() {
  if (configured && analyticsAvailable() && analyticsChoice() === 'yes' && window.location.pathname === '/contact') {
    sendEvent('generate_lead', '/contact');
  }
}
