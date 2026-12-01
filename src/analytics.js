/**
 * Google Analytics 4 for a single-page app, gated behind visitor consent.
 *
 * - Set VITE_GA_ID (e.g. G-XXXXXXXXXX) in .env / Vercel env vars to enable it.
 * - Nothing is loaded and no cookies are set until the visitor clicks "Accept"
 *   in the cookie banner (see components/CookieConsent.jsx).
 * - With no ID configured, analytics (and the banner) stay completely off.
 */
const GA_ID = import.meta.env.VITE_GA_ID;
const STORAGE_KEY = "eldec_cookie_consent"; // "granted" | "denied"

export const analyticsEnabled = Boolean(GA_ID);

export function getConsent() {
  try {
    return localStorage.getItem(STORAGE_KEY); // null = not asked yet
  } catch {
    return null;
  }
}

export function setConsent(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    /* storage blocked — choice just won't persist */
  }
  if (value === "granted") initAnalytics();
  else disableAnalytics();
}

export function initAnalytics() {
  if (!GA_ID || typeof window === "undefined" || getConsent() !== "granted") return;
  window[`ga-disable-${GA_ID}`] = false;
  if (window.__gaReady) return;
  window.__gaReady = true;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  // Page views are sent manually on every route change (see App.jsx)
  window.gtag("config", GA_ID, { send_page_view: false, anonymize_ip: true });
  // Count the page the visitor is on right now
  trackPageView(window.location.pathname);
}

function disableAnalytics() {
  if (!GA_ID || typeof window === "undefined") return;
  window[`ga-disable-${GA_ID}`] = true; // GA's official opt-out switch
  // Remove any GA cookies already set
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (name === "_ga" || name.startsWith("_ga_")) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    }
  });
}

export function trackPageView(path) {
  if (!GA_ID || !window.gtag || getConsent() !== "granted") return;
  window.gtag("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackEvent(name, params = {}) {
  if (!GA_ID || !window.gtag || getConsent() !== "granted") return;
  window.gtag("event", name, params);
}
