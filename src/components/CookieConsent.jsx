import { useEffect, useState } from "react";
import { MdCookie } from "react-icons/md";
import { analyticsEnabled, getConsent, setConsent } from "../analytics";

export const OPEN_CONSENT_EVENT = "eldec:open-cookie-settings";

/**
 * Cookie / analytics consent banner.
 * Only appears when analytics is configured (VITE_GA_ID) and the visitor has not chosen yet.
 * The footer's "Cookie settings" button re-opens it via OPEN_CONSENT_EVENT.
 * Colours come from the design tokens in index.css only.
 */
export default function CookieConsent() {
  const [open, setOpen] = useState(() => analyticsEnabled && getConsent() === null);

  useEffect(() => {
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!analyticsEnabled || !open) return null;

  const choose = (value) => {
    setConsent(value);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-desc"
      className="fixed bottom-0 inset-x-0 z-[60] p-4 sm:p-6 pointer-events-none"
    >
      <div className="pointer-events-auto max-w-4xl mx-auto bg-eldec-navy text-white border-t-4 border-eldec-red shadow-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5">
        <div className="flex items-start gap-4 flex-1">
          <div className="w-11 h-11 flex-shrink-0 flex items-center justify-center border border-eldec-icon/40" aria-hidden="true">
            <MdCookie className="w-6 h-6 text-eldec-icon" />
          </div>
          <div>
            <p id="cookie-title" className="font-heading text-lg font-bold mb-1">
              We value your privacy
            </p>
            <p id="cookie-desc" className="font-body text-sm text-white/90 leading-relaxed">
              We use Google Analytics cookies to understand how visitors use this site and improve it.
              They are only set if you accept. You can change your choice at any time from the
              &ldquo;Cookie settings&rdquo; link in the footer.
            </p>
          </div>
        </div>

        <div className="flex gap-3 sm:flex-col lg:flex-row flex-shrink-0">
          <button
            type="button"
            onClick={() => choose("denied")}
            className="flex-1 font-sans text-xs font-bold tracking-widest uppercase border border-white/90 text-white px-6 py-3 hover:bg-white hover:text-eldec-navy transition-colors duration-300"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className="flex-1 font-sans text-xs font-bold tracking-widest uppercase bg-eldec-red text-white px-6 py-3 hover:bg-eldec-red-dark transition-colors duration-300"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
