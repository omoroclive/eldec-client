import { NavLink } from "react-router-dom";
import { analyticsEnabled } from "../analytics";
import { OPEN_CONSENT_EVENT } from "./CookieConsent";
import { MdCall, MdEmail, MdLocationOn } from "react-icons/md";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
  { label: "Low Voltage", to:"/lowvoltageconsultancy"},
];

const services = [
  "Electrical Design & Consultancy",
  "Installation & Supervision",
  "Solar & Backup Power",
  "Fire & Life Safety Systems",
  "EV Charging Stations",
  "Specialized Engineering",
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-eldec-navy text-white relative overflow-hidden">

      {/* Top red accent line */}
      <div className="h-1 w-full bg-eldec-red" />

      {/* Decorative background shapes */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-eldec-red opacity-5 rotate-12 translate-x-32 translate-y-32 rounded-full pointer-events-none" />
      <div className="absolute top-10 left-0 w-64 h-64 bg-white opacity-[0.02] -rotate-12 -translate-x-20 rounded-full pointer-events-none" />

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Col 1 — Brand Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <NavLink to="/" className="inline-block group">
                <h3 className="font-heading text-2xl font-bold text-white transition-colors duration-300 group-hover:text-eldec-amber">
                  ELDEC Limited
                </h3>
              </NavLink>
            </div>
            
            <p className="font-body text-white text-sm leading-relaxed mb-6 mt-2">
              Professional electrical engineering services — design,
              consultancy, installation and supervision across Africa and
              beyond.
            </p>
            <div className="w-12 h-[2px] bg-eldec-red" />
            <p className="font-sans text-white text-xs mt-4 tracking-wider uppercase">
              Incorporated in Kenya, 2025
            </p>
          </div>

          {/* Col 2 — Quick Links */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-eldec-amber mb-6 font-medium">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map(({ label, to }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className="font-body text-white text-sm hover:text-eldec-amber transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-4 h-[1px] bg-eldec-red group-hover:w-6 transition-all duration-300" />
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Services */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-eldec-amber mb-6 font-medium">
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s} className="font-body text-white text-sm flex items-start gap-2">
                  <span className="w-4 h-[1px] bg-eldec-red mt-[9px] flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-eldec-amber mb-6 font-medium">
              Contact Us
            </h4>
            <ul className="space-y-5">

              {/* Location */}
              <li className="flex items-start gap-3">
                <span className="text-eldec-icon mt-0.5 flex-shrink-0">
                  <MdLocationOn size={14} className="text-eldec-icon" />
                </span>
                <span className="font-body text-white text-sm leading-relaxed">
                  5th Floor Room 5A, Timschack House,<br />Ngong Road, Dagoretti
                </span>
              </li>

              {/* Email 1 */}
              <li className="flex items-start gap-3">
                <span className="text-eldec-icon mt-0.5 flex-shrink-0">
                  <MdEmail size={14} className="text-eldec-icon" />
                </span>
                <div className="flex flex-col gap-1.5">
                  <a
                    href="mailto:designs@eldecengineering.com"
                    className="font-body text-white text-sm hover:text-eldec-amber transition-colors duration-300"
                  >
                    designs@eldecengineering.com
                  </a>
                  <a
                    href="mailto:designs.eldec@gmail.com"
                    className="font-body text-white text-sm hover:text-eldec-amber transition-colors duration-300"
                  >
                    designs.eldec@gmail.com
                  </a>
                </div>
              </li>

              {/* Phone */}
              <li className="flex items-start gap-3">
                <span className="text-eldec-icon mt-0.5 flex-shrink-0">
                  <MdCall size={14} className="text-eldec-icon" />
                </span>
                <a
                  href="tel:+254721387121"
                  className="font-body text-white text-sm hover:text-eldec-amber transition-colors duration-300"
                >
                  +254 721 387 121
                </a>
              </li>

            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-white text-xs tracking-wider">
            &copy; {year} ELDEC Limited. All rights reserved.
            {analyticsEnabled && (
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
                className="ml-4 underline underline-offset-4 hover:text-eldec-amber transition-colors"
              >
                Cookie settings
              </button>
            )}
          </p>
          <p className="font-sans text-white text-xs tracking-wider uppercase">
            Electrical Engineering &middot; Consultancy &middot; Design &middot; Installation
          </p>
        </div>
      </div>
    </footer>
  );
}