
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import SEO from "../components/SEO";
import imgHeroBg from "../assets/logo/about.jpg";
import { MdAssignmentInd, MdCheck, MdCheckCircle, MdGppMaybe, MdHexagon, MdLightbulb, MdLocationOn, MdVisibility } from "react-icons/md";

/* ── in-view hook ── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ── fade wrapper ── */
function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ── data ── */
const standards = [
  { code: "BS 7671",       name: "IET Wiring Regulations",      priority: true },
  { code: "IEC 60364",     name: "Electrical Installations",    priority: true },
  { code: "KS 662",        name: "Wiring Code (Kenya)",         priority: false },
  { code: "Energy Act 2019", name: "Kenya Energy Regulations",   priority: false },
  { code: "IEC 61851",     name: "EV Charging Systems",         priority: false },
  { code: "IEC 62196",     name: "EV Connectors",               priority: false },
  { code: "NFPA 70",       name: "National Electrical Code",    priority: false },
  { code: "UFC",           name: "Unified Facilities Criteria", priority: false },
  { code: "NFPA Codes",    name: "Fire & Life Safety",          priority: false },
];

const expertise = [
  { years: "12+",  area: "Years in LV & MV electrical systems" },
  { years: "5+",   area: "Countries across Africa & Middle East" },
  { years: "3",    area: "Technical committee participations" },
  { years: "100%", area: "Standards-compliant project delivery" },
];

const sectors = [
  "Residential", "Commercial", "Industrial",
  "Military & Security", "Infrastructure", "Data Centers",
  "Hospitality", "Educational Institutions",
];

const values = [
  {
    icon: (
      <MdGppMaybe className="w-6 h-6 text-eldec-icon" />
    ),
    title: "Safety First",
    desc: "Every design decision prioritises the safety of life and protection of property above all else.",
  },
  {
    icon: (
      <MdAssignmentInd className="w-6 h-6 text-eldec-icon" />
    ),
    title: "Client Focus",
    desc: "We listen to the specific needs of each client and engineer solutions tailored to their project.",
  },
  {
    icon: (
      <MdCheckCircle className="w-6 h-6 text-eldec-icon" />
    ),
    title: "Quality & Compliance",
    desc: "Rigorous adherence to local and international standards on every project we undertake.",
  },
  {
    icon: (
      <MdLightbulb className="w-6 h-6 text-eldec-icon" />
    ),
    title: "Innovation",
    desc: "Embracing future-ready technologies including EV charging, solar integration, and smart distribution.",
  },
];

export default function About() {
  return (
    <>
      {/* ── Shared SEO: title, description, canonical, Open Graph, Twitter ── */}
      <SEO
        title="About ELDEC Limited | Electrical Engineering Consultancy, Nairobi"
        description="ELDEC Limited is a Kenya-based electrical engineering firm delivering safe, reliable, standards-compliant LV/MV design, ELV, solar, and EV charging solutions across Africa."
        path="/about"
      />

      {/* ── Extra tags specific to this page, not covered by the shared component ── */}
      <Helmet>
        <meta
          name="keywords"
          content="about ELDEC Limited, electrical engineering firm Kenya, electrical consultancy Nairobi, LV MV design Africa, electrical engineering company profile, BS 7671 IEC 60364, professional electrical engineer Kenya"
        />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="geo.region" content="KE-30" />
        <meta name="geo.placename" content="Nairobi, Kenya" />
      </Helmet>

      <main className="bg-eldec-light overflow-x-hidden">

      {/* ══ HERO — Aligned with Home Page & Services Page Hero Styling ══ */}
      <section
        className="relative overflow-hidden"
        style={{ minHeight: "95vh" }}
      >
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[8000ms] hover:scale-105"
          style={{
            backgroundImage: `url(${imgHeroBg})`,
            backgroundPosition: "center 30%",
            filter: "brightness(0.4) grayscale(10%)",
          }}
        />

        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgb(var(--eldec-navy-rgb)/0.98) 0%, rgb(var(--eldec-navy-rgb)/0.85) 40%, rgb(var(--eldec-red-rgb)/0.3) 100%)",
          }}
        />

        {/* Subtle grid texture */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgb(var(--eldec-white-rgb)/1) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--eldec-white-rgb)/1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Crimson left-edge accent bar */}
        <div className="absolute top-0 left-0 h-full w-[4px] bg-eldec-red z-20" />

        {/* Main Hero Content */}
        <div
          className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col justify-center"
          style={{
            minHeight: "95vh",
            paddingTop: "160px",
            paddingBottom: "80px",
          }}
        >
          {/* Eyebrow */}
          <div
            className="flex items-center gap-4 mb-8"
            style={{ animation: "fadeDown 0.7s ease both" }}
          >
            <span className="w-10 h-[2px] bg-eldec-red" />
            <span
              className="font-sans text-[12px] md:text-[14px] tracking-[0.3em] uppercase text-eldec-amber font-bold"
              style={{ textShadow: "0 2px 4px rgb(var(--eldec-black-rgb)/0.5)" }}
            >
              Our Story
            </span>
          </div>

          {/* Main Heading */}
          <h1
            className="font-heading font-bold text-white leading-[0.95] mb-8"
            style={{
              fontSize: "clamp(48px, 9vw, 110px)",
              animation: "fadeUp 0.8s ease 0.1s both",
              textShadow: "0 10px 30px rgb(var(--eldec-black-rgb)/0.3)",
            }}
          >
            About <br />
            <span className="text-eldec-red">ELDEC</span> <br />
            <span className="text-white/90">Limited</span>
          </h1>

          {/* Styled Paragraph */}
          <p
            className="font-sans text-white/90 text-lg md:text-xl max-w-2xl mb-12"
            style={{
              animation: "fadeUp 0.8s ease 0.25s both",
              lineHeight: "1.6",
              fontWeight: "400",
              letterSpacing: "0.015em",
              borderLeft: "2px solid rgb(var(--eldec-red-rgb)/0.5)",
              paddingLeft: "20px",
            }}
          >
            <span className="font-bold text-white">ELDEC Limited</span>  A professional 
            electrical engineering firm committed to delivering
            safe, reliable and internationally compliant solutions across Africa.
            <span className="text-eldec-amber font-medium">
              {" "}
              built to international standards, every time.
            </span>
          </p>

          {/* Buttons */}
          <div
            className="flex flex-wrap gap-5"
            style={{ animation: "fadeUp 0.8s ease 0.4s both" }}
          >
            <Link
              to="/contact"
              className="font-sans text-[12px] tracking-widest uppercase bg-eldec-red text-white px-10 py-5 hover:bg-eldec-red-light transition-all duration-300 active:scale-95 shadow-lg font-bold"
            >
              Start a Project
            </Link>
            <Link
              to="/services"
              className="font-sans text-[12px] tracking-widest uppercase border border-white/60 text-white px-10 py-5 transition-all duration-300 hover:border-eldec-amber hover:text-eldec-amber backdrop-blur-sm font-bold"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* ══ COMPANY OVERVIEW — White background ══ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-16 items-start">

            {/* Text — 7 cols */}
            <div className="lg:col-span-7">
              <FadeIn>
                <span className="font-sans text-xs tracking-[0.25em] uppercase text-eldec-red mb-4 block">Who We Are</span>
                <h2 className="font-heading text-3xl lg:text-4xl font-bold text-eldec-navy mb-8 leading-tight">
                  Engineering Solutions Built<br />to International Standards
                </h2>
                <div className="font-body text-eldec-navy leading-relaxed text-justify space-y-5 border border-eldec-navy/10 p-8 bg-eldec-light">
                  <p>
                    <span className="float-left font-heading text-7xl font-bold text-eldec-red leading-none mr-3 mt-1"
                      style={{ lineHeight: "0.75" }}>E</span>
                    LDEC Limited is a private limited company incorporated in the
                    Republic of Kenya in 2025 to provide professional Electrical
                    Engineering Services, Consultancy, Design, Installation, and
                    Project Supervision for residential, commercial, industrial,
                    institutional, and infrastructure developments.
                  </p>
                  <p>
                    The company specialises in the design and implementation of
                    safe, reliable, and standards-compliant electrical systems,
                    with strong emphasis on quality engineering, technical
                    accuracy, and compliance with both local and international
                    regulations.
                  </p>
                  <p>
                    Our services cover Low Voltage, Medium Voltage, Solar Systems,
                    Backup Power, Electrical Distribution Networks, Fire &amp; Life
                    Safety Systems, and Specialised Installations. ELDEC Limited
                    is committed to delivering engineering solutions that guarantee
                    safety of life, protection of property, and long-term
                    operational reliability.
                  </p>
                </div>
              </FadeIn>
            </div>

            {/* Sidebar — 5 cols */}
            <div className="lg:col-span-5 space-y-6">

              <FadeIn delay={150}>
                <div className="bg-eldec-navy p-8 mt-10 lg:mt-0">
                  <h3 className="font-sans text-xs tracking-[0.2em] uppercase text-white mb-6">At a Glance</h3>
                  <div className="space-y-5">
                    {expertise.map(({ years, area }) => (
                      <div key={area} className="flex items-center gap-5">
                        <span className="font-heading text-3xl font-bold text-eldec-amber min-w-[56px]">{years}</span>
                        <span className="font-body text-white text-sm leading-snug border-l border-white/10 pl-5">{area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={220}>
                <div className="border border-eldec-navy/10 bg-eldec-light p-8">
                  <h3 className="font-sans text-xs tracking-[0.2em] uppercase text-eldec-red mb-5">Sectors We Serve</h3>
                  <div className="flex flex-wrap gap-2">
                    {sectors.map((s) => (
                      <span key={s}
                        className="bg-white font-sans text-xs tracking-wide text-eldec-navy border border-eldec-navy/10 px-3 py-1.5 hover:border-eldec-red hover:text-eldec-red hover:shadow-sm transition-all duration-300">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ══ MISSION & VISION — Off-White background ══ */}
      <section className="py-24 bg-eldec-light">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <span className="font-sans text-xs tracking-[0.25em] uppercase text-eldec-red mb-4 block">What Drives Us</span>
            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-eldec-navy">Mission &amp; Vision</h2>
            <div className="w-16 h-[3px] bg-eldec-red mx-auto mt-6" />
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Mission Card */}
            <FadeIn delay={80}>
              <div className="relative bg-white border border-eldec-navy/10 p-10 h-full overflow-hidden group hover:border-eldec-red transition-all duration-500">
                <div className="absolute top-0 left-0 w-0 h-[3px] bg-eldec-red group-hover:w-full transition-all duration-500" />
                <div className="absolute bottom-0 right-0 opacity-5 pointer-events-none">
                  <MdHexagon className="w-40 h-40 text-eldec-icon-strong" aria-hidden="true" />
                </div>
                <div className="w-12 h-12 bg-eldec-icon-bg flex items-center justify-center mb-6">
                  <MdLocationOn className="w-6 h-6 text-eldec-icon" />
                </div>
                <span className="font-sans text-xs tracking-[0.2em] uppercase text-eldec-red mb-3 block">Our Mission</span>
                <h3 className="font-heading text-2xl font-bold text-eldec-navy mb-5 leading-snug">Delivering Safe, Reliable Engineering</h3>
                <div className="w-10 h-[2px] bg-eldec-red mb-5" />
                <p className="font-body text-eldec-navy leading-relaxed text-justify">
                  To provide safe, reliable, and high-quality electrical engineering
                  solutions that meet international standards while satisfying the
                  specific needs of our clients — on every project, without compromise.
                </p>
              </div>
            </FadeIn>

            {/* Vision Card */}
            <FadeIn delay={180}>
              <div className="relative bg-eldec-navy border border-white/10 p-10 h-full overflow-hidden group hover:border-eldec-red/50 transition-all duration-500">
                <div className="absolute top-0 left-0 w-0 h-[3px] bg-eldec-red group-hover:w-full transition-all duration-500" />
                <div className="absolute bottom-0 right-0 opacity-5 pointer-events-none">
                  <MdVisibility className="w-40 h-40 text-eldec-icon" />
                </div>
                <div className="w-12 h-12 bg-eldec-icon-bg border border-eldec-icon/40 flex items-center justify-center mb-6">
                  <MdVisibility className="w-6 h-6 text-eldec-icon" />
                </div>
                <span className="font-sans text-xs tracking-[0.2em] uppercase text-eldec-amber mb-3 block">Our Vision</span>
                <h3 className="font-heading text-2xl font-bold text-white mb-5 leading-snug">Globally Recognised Engineering Excellence</h3>
                <div className="w-10 h-[2px] bg-eldec-amber mb-5" />
                <p className="font-body text-white/90 leading-relaxed text-justify">
                  To be a globally recognised leader in Engineering Excellence —
                  setting the benchmark for electrical consultancy by delivering
                  safe, compliant, and innovative solutions that power sustainable
                  infrastructure and future-ready technologies.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ══ CORE VALUES — White background ══ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <span className="font-sans text-xs tracking-[0.25em] uppercase text-eldec-red mb-4 block">What We Stand For</span>
            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-eldec-navy">Our Core Values</h2>
            <div className="w-16 h-[3px] bg-eldec-red mx-auto mt-6" />
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map(({ icon, title, desc }, i) => (
              <FadeIn key={title} delay={i * 100}>
                <div className="group text-center p-8 border border-eldec-navy/10 hover:border-eldec-red hover:shadow-xl hover:shadow-eldec-red/10 transition-all duration-500 relative overflow-hidden bg-eldec-light">
                  <div className="absolute top-0 left-0 w-0 h-[3px] bg-eldec-red group-hover:w-full transition-all duration-500" />
                  <div className="w-14 h-14 bg-eldec-icon-bg flex items-center justify-center mx-auto mb-5 transition-colors duration-500">
                    <span className="text-eldec-icon">{icon}</span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-eldec-navy mb-3">{title}</h3>
                  <p className="font-body text-eldec-navy text-sm leading-relaxed">{desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══ LEAD ENGINEER — Navy background ══ */}
      <section className="py-24 bg-eldec-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "linear-gradient(var(--eldec-white) 1px,transparent 1px),linear-gradient(90deg,var(--eldec-white) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="absolute left-0 top-0 h-full w-1 bg-eldec-red" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-eldec-red opacity-10 blur-3xl" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <span className="font-sans text-xs tracking-[0.25em] uppercase text-eldec-amber mb-4 block">Engineering Leadership</span>
              <h2 className="font-heading text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Led by a Seasoned<br />
                <span className="text-eldec-red">Professional Engineer</span>
              </h2>
              <div className="w-12 h-[2px] bg-eldec-red mb-8" />
              <p className="font-body text-white/90 leading-relaxed mb-6 text-justify">
                ELDEC Limited is led by a Professional Electrical Engineer with over
                12 years of experience in Low Voltage and Medium Voltage electrical
                systems across Africa and the Middle East.
              </p>
              <p className="font-body text-white/90 leading-relaxed mb-6 text-justify">
                He has worked on residential, commercial, industrial, military, and
                infrastructure projects, and has participated in technical committees
                involved in the development of electrical installation and EV charging
                standards.
              </p>
              <p className="font-body text-white/90 leading-relaxed text-justify">
                This experience enables ELDEC Limited to deliver projects that meet
                both local regulations and international engineering practices —
                ensuring every client receives the highest standard of technical
                execution.
              </p>
            </FadeIn>

            <FadeIn delay={160}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Low Voltage Systems",  detail: "Design & Installation" },
                  { label: "Medium Voltage",       detail: "Distribution & Protection" },
                  { label: "EV Charging Standards",detail: "IEC 61851 & 62196" },
                  { label: "Military Facilities",  detail: "UFC Compliant Designs" },
                  { label: "Solar & Off-Grid",     detail: "PV System Design" },
                  { label: "Data Centers",         detail: "Tier 3 Design" },
                ].map(({ label, detail }) => (
                  <div key={label} className="border border-white/10 p-5 hover:border-eldec-red/50 transition-colors duration-300 bg-white/5">
                    <div className="w-2 h-2 bg-eldec-red mb-3" />
                    <p className="font-sans text-xs tracking-wide uppercase text-white/90 mb-1">{label}</p>
                    <p className="font-body text-white/90 text-xs">{detail}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ══ STANDARDS & COMPLIANCE — Off-White background ══ */}
      <section className="py-24 bg-eldec-light">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <span className="font-sans text-xs tracking-[0.25em] uppercase text-eldec-red mb-4 block">Our Benchmarks</span>
            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-eldec-navy">Standards &amp; Compliance</h2>
            <div className="w-16 h-[3px] bg-eldec-red mx-auto mt-6" />
            <p className="font-body text-eldec-navy max-w-xl mx-auto mt-6 leading-relaxed">
              We ensure every project is designed, installed, tested and commissioned
              according to approved engineering standards.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {standards.map(({ code, name, priority }, i) => (
              <FadeIn key={code} delay={i * 60}>
                <div className={`flex items-center gap-5 p-5 border transition-all duration-300 hover:shadow-lg group ${
                  priority ? "border-eldec-red bg-white" : "border-eldec-navy/10 bg-white hover:border-eldec-red/40"
                }`}>
                  <div className={`w-10 h-10 flex items-center justify-center flex-shrink-0 ${
                    "bg-eldec-icon-bg"
                  } transition-colors duration-300`}>
                    <MdCheck className="w-5 h-5 text-eldec-icon" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-0.5">
                      <span className="font-sans text-sm font-medium text-eldec-navy tracking-wide">{code}</span>
                      {priority && (
                        <span className="font-sans text-xs tracking-widest uppercase text-eldec-red border border-eldec-red px-2 py-0.5">Primary</span>
                      )}
                    </div>
                    <span className="font-body text-eldec-navy text-sm">{name}</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA — Deep Red background ══ */}
      <section className="relative bg-eldec-red py-20 overflow-hidden">
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-10"
          style={{ backgroundImage: "repeating-linear-gradient(-45deg,var(--eldec-white) 0,var(--eldec-white) 1px,transparent 0,transparent 50%)", backgroundSize: "20px 20px" }} />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <FadeIn>
            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-white mb-5">Ready to Work With Us?</h2>
            <p className="font-body text-white/90 text-lg mb-10 max-w-lg mx-auto leading-relaxed">
              Talk to our engineering team about your next project — from design
              to commissioning, we deliver it right.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact"
                className="font-sans text-sm tracking-widest uppercase bg-white text-eldec-red px-10 py-4 hover:bg-eldec-light transition-all duration-300 active:scale-95">
                Contact Us
              </Link>
              <Link to="/services"
                className="font-sans text-sm tracking-widest uppercase border border-white/40 text-white px-10 py-4 hover:border-white transition-all duration-300">
                Our Services
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      </main>
    </>
  );
}
