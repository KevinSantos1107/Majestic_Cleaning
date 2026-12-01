import { CONSENT_EVENTS, getConsent, type CookieConsent } from "./consent";

export type EventName =
  "sms_click" | "form_start" | "form_submit" | "estimate_request" | "social_click";

type AnalyticsWindow = Window & {
  dataLayer?: Record<string, unknown>[];
  gtag?: (...args: unknown[]) => void;
  fbq?: ((...args: unknown[]) => void) & { loaded?: boolean };
  __majesticAnalyticsInit?: boolean;
};

const loadedIds = new Set<string>();
const recentEvents = new Map<string, number>();

function injectScriptOnce(id: string, src: string) {
  if (typeof document === "undefined" || loadedIds.has(id) || document.getElementById(id)) return;
  loadedIds.add(id);
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function loadConsentedVendors(consent: CookieConsent | null) {
  if (typeof window === "undefined" || !consent) return;
  const w = window as AnalyticsWindow;
  const gtmId = (import.meta.env?.["VITE_GTM_ID"] as string | undefined)?.trim();
  const ga4Id = (import.meta.env?.["VITE_GA4_ID"] as string | undefined)?.trim();
  const pixelId = (import.meta.env?.["VITE_META_PIXEL_ID"] as string | undefined)?.trim();

  if (consent.analytics) {
    w.dataLayer = w.dataLayer ?? [];
    if (gtmId && !loadedIds.has(`gtm-${gtmId}`)) {
      w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      injectScriptOnce(
        `gtm-${gtmId}`,
        `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`,
      );
    }
    if (ga4Id && !loadedIds.has(`ga4-${ga4Id}`)) {
      injectScriptOnce(
        `ga4-${ga4Id}`,
        `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`,
      );
      w.gtag =
        w.gtag ||
        function gtag(...args: unknown[]) {
          w.dataLayer?.push(args as unknown as Record<string, unknown>);
        };
      w.gtag("js", new Date());
      w.gtag("config", ga4Id, { anonymize_ip: true });
    }
  }

  if (consent.marketing && pixelId && !loadedIds.has(`fbq-${pixelId}`)) {
    loadedIds.add(`fbq-${pixelId}`);
    if (!w.fbq) {
      const n = function (...args: unknown[]) {
        (n as unknown as { queue: unknown[] }).queue.push(args);
      } as AnalyticsWindow["fbq"] & { queue: unknown[]; push: unknown; version: string };
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      w.fbq = n;
    }
    injectScriptOnce(`fbq-script-${pixelId}`, "https://connect.facebook.net/en_US/fbevents.js");
    w.fbq?.("init", pixelId);
    w.fbq?.("track", "PageView");
  }
}

export function initAnalytics() {
  if (typeof window === "undefined") return;
  const w = window as AnalyticsWindow;
  if (w.__majesticAnalyticsInit) return;
  w.__majesticAnalyticsInit = true;

  loadConsentedVendors(getConsent());
  window.addEventListener(CONSENT_EVENTS.CHANGE, (e) => {
    const detail = (e as CustomEvent<CookieConsent>).detail ?? getConsent();
    loadConsentedVendors(detail);
  });
}

export function track(event: EventName, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const consent = getConsent();
  if (!consent?.analytics && !consent?.marketing) return;

  // Deduplicate rapid accidental double-fires within 400ms
  const sig = `${event}:${JSON.stringify(params)}`;
  const now = Date.now();
  const prev = recentEvents.get(sig);
  if (prev && now - prev < 400) return;
  recentEvents.set(sig, now);

  const w = window as AnalyticsWindow;
  if (consent.analytics) {
    w.dataLayer = w.dataLayer ?? [];
    w.dataLayer.push({ event, ...params });
    if (typeof w.gtag === "function") {
      w.gtag("event", event, params);
    }
  }

  if (consent.marketing && typeof w.fbq === "function") {
    if (event === "estimate_request") {
      w.fbq("track", "Lead", params);
    } else if (event === "sms_click") {
      w.fbq("track", "Contact", params);
    }
  }
}

export function trackPageView(path: string, title?: string) {
  if (typeof window === "undefined") return;
  const consent = getConsent();
  if (!consent?.analytics && !consent?.marketing) return;

  const sig = `page_view:${path}`;
  const now = Date.now();
  const prev = recentEvents.get(sig);
  if (prev && now - prev < 400) return;
  recentEvents.set(sig, now);

  const w = window as AnalyticsWindow;
  const pageTitle = title ?? (typeof document !== "undefined" ? document.title : "");
  if (consent.analytics) {
    w.dataLayer = w.dataLayer ?? [];
    w.dataLayer.push({ event: "page_view", page_path: path, page_title: pageTitle });
    if (typeof w.gtag === "function") {
      w.gtag("event", "page_view", { page_path: path, page_title: pageTitle });
    }
  }

  if (consent.marketing && typeof w.fbq === "function") {
    w.fbq("track", "PageView");
  }
}
