import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { trackEvent } from "../analytics";
import imgHeroBg from "../assets/logo/contact.jpg";
import SEO from "../components/SEO";
import { MdAccessTime, MdArrowForward, MdAutorenew, MdCall, MdCheck, MdClose, MdDirections, MdEmail, MdLocationOn, MdOpenInNew, MdSecurity, MdSend } from "react-icons/md";

/* ── in-view hook ── */
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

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

const contactDetails = [
  {
    icon: (
      <MdLocationOn className="w-5 h-5 text-eldec-icon" />
    ),
    label: "Office Location",
    value: "5th Floor Room 5A, Timschack House, Ngong Road, Dagoretti",
    sub: "Serving clients across Africa & the Middle East",
    link: null,
  },
  {
    icon: (
      <MdEmail className="w-5 h-5 text-eldec-icon" />
    ),
    label: "Email Address",
    value: "designs@eldecengineering.com",
    sub: "designs.eldec@gmail.com",
    link: "mailto:designs@eldecengineering.com",
  },
  {
    icon: (
      <MdCall className="w-5 h-5 text-eldec-icon" />
    ),
    label: "Phone Number",
    value: "+254 721 387 121",
    sub: "Mon – Fri, 8:00 AM – 6:00 PM EAT",
    link: "tel:+254721387121",
  },
  {
    icon: (
      <MdAccessTime className="w-5 h-5 text-eldec-icon" />
    ),
    label: "Working Hours",
    value: "Mon – Fri: 8AM – 6PM",
    sub: "Saturday by appointment only",
    link: null,
  },
];

const enquiryTypes = [
  "Electrical Design & Consultancy",
  "Installation & Supervision",
  "EV Charging Station Design",
  "Solar & Backup Power Systems",
  "Data Center Electrical Design",
  "Technical Training",
  "Specialized Engineering Works",
  "General Enquiry",
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  enquiryType: "",
  message: "",
};

/* ── Find Us: office directions ── */
const MAP_QUERY = "Timschack House, Ngong Road, Dagoretti, Nairobi";
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_QUERY)}`;
const mapLargeUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;
const mapEmbedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=17&output=embed`;

const routeSteps = [
  {
    label: "From Dagoretti Corner",
    text: "Head towards the city on Ngong Road. Timschack House sits a short distance past the corner — watch for the building signage set back from the road.",
  },
  {
    label: "From the CBD",
    text: "Take Ngong Road out towards Dagoretti Corner / Karen. Timschack House is before you reach the Dagoretti Corner junction.",
  },
  {
    label: "On arrival",
    text: "Enter the compound and take the lift or stairs to the 5th Floor. ELDEC's office is Room 5A.",
  },
];

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim()) e.email = "Email address is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      e.email = "Enter a valid email address";
    if (!form.message.trim())
      e.message = "Please describe your project or enquiry";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setStatus("sending");

    try {
      const response = await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone,
          company: form.company,
          enquiry_type: form.enquiryType,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      console.log("SUCCESS:", response);
      setStatus("success");
      trackEvent("generate_lead", { method: "contact_form", enquiry_type: form.enquiryType || "unspecified" });
      setForm(initialForm);
    } catch (error) {
      console.error("EMAIL ERROR:", error);
      setStatus("error");
    }
  };

  const inputBase =
    "w-full font-body text-sm text-eldec-navy bg-eldec-light border border-eldec-navy/15 px-4 py-3.5 outline-none transition-all duration-300 placeholder:text-eldec-navy focus:border-eldec-red focus:bg-white";

  return (
    <main className="bg-eldec-light overflow-x-hidden">
      <SEO
        title="Contact ELDEC Limited | Nairobi Electrical Engineering Consultancy"
        description="Get in touch with ELDEC Limited for electrical design, EV charging, solar, and ELV consultancy. Visit us at Timschack House, Ngong Road, Dagoretti, Nairobi."
        path="/contact"
      />

      {/* ══ HERO — Aligned with Home, Services & About Pages ══ */}
      <section
        className="relative overflow-hidden"
        style={{ minHeight: "85vh" }}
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

        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white/10 rounded-full animate-float"
              style={{
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${Math.random() * 10 + 5}s`,
              }}
            />
          ))}
        </div>

        {/* Main Hero Content */}
        <div
          className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col justify-center"
          style={{
            minHeight: "85vh",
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
              Get in Touch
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
            Start Your <br />
            <span className="text-eldec-red">Project</span> <br />
          
            <span className="text-white/90">With Us</span>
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
            <span className="font-bold text-white">ELDEC Limited</span> Tell 
            us about your electrical engineering project and our team will
            get back to you within 24 hours.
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
            <a
              href="#contact-form"
              className="group relative font-sans text-[12px] tracking-widest uppercase bg-eldec-red text-white px-10 py-5 hover:bg-eldec-red-light transition-all duration-300 active:scale-95 shadow-lg font-bold overflow-hidden"
            >
              <span className="relative z-10">Start a Project</span>
              <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="absolute inset-0 flex items-center justify-center text-eldec-red translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-300">
                Start a Project <MdArrowForward className="inline-block w-4 h-4 ml-1 align-text-bottom text-eldec-icon-strong" />
              </span>
            </a>
            <a
              href="mailto:designs@eldecengineering.com"
              className="font-sans text-[12px] tracking-widest uppercase border border-white/60 text-white px-10 py-5 transition-all duration-300 hover:border-eldec-amber hover:text-eldec-amber backdrop-blur-sm font-bold hover:scale-105"
            >
              Email Us Directly
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1 h-2 bg-white/50 rounded-full mt-2 animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ MAIN CONTENT ══ */}
      <section id="contact-form" className="py-24 bg-eldec-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-16">

            {/* ── FORM — 7 cols ── */}
            <div className="lg:col-span-7">
              <FadeIn>
                <div className="bg-white border border-eldec-navy/10 p-8 md:p-12 shadow-xl">
                  <h2 className="font-heading text-3xl font-bold text-eldec-navy mb-2">
                    Send Us a Message
                  </h2>
                  <p className="font-body text-eldec-navy text-sm mb-8">
                    Fill in the form below and we'll respond within 24 hours.
                  </p>

                  {/* Success */}
                  {status === "success" && (
                    <div className="bg-eldec-success-soft border border-eldec-success-border p-6 mb-8 flex items-start gap-4 animate-fadeIn">
                      <div className="w-10 h-10 bg-eldec-icon-bg flex items-center justify-center flex-shrink-0">
                        <MdCheck className="w-5 h-5 text-eldec-icon" />
                      </div>
                      <div>
                        <p className="font-heading text-lg font-bold text-eldec-success mb-1">
                          Message Sent Successfully
                        </p>
                        <p className="font-body text-eldec-success/80 text-sm leading-relaxed">
                          Thank you for reaching out. Our engineering team will
                          review your enquiry and respond within 24 hours.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Error */}
                  {status === "error" && (
                    <div className="bg-eldec-error-soft border border-eldec-error-border p-6 mb-8 flex items-start gap-4 animate-fadeIn">
                      <div className="w-10 h-10 bg-eldec-icon-bg flex items-center justify-center flex-shrink-0">
                        <MdClose className="w-5 h-5 text-eldec-icon" />
                      </div>
                      <div>
                        <p className="font-heading text-lg font-bold text-eldec-error mb-1">
                          Something Went Wrong
                        </p>
                        <p className="font-body text-eldec-error/80 text-sm">
                          Please try again or email us directly at
                          designs@eldecengineering.com
                        </p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate>
                    {/* Name + Email */}
                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="font-sans text-xs tracking-widest uppercase text-eldec-navy block mb-2">
                          Full Name <span className="text-eldec-red">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="John Kamau"
                          className={`${inputBase} ${errors.name ? "border-eldec-error-border bg-eldec-error-soft" : ""}`}
                        />
                        {errors.name && (
                          <p className="font-sans text-xs text-eldec-error mt-1">{errors.name}</p>
                        )}
                      </div>
                      <div>
                        <label className="font-sans text-xs tracking-widest uppercase text-eldec-navy block mb-2">
                          Email Address <span className="text-eldec-red">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          className={`${inputBase} ${errors.email ? "border-eldec-error-border bg-eldec-error-soft" : ""}`}
                        />
                        {errors.email && (
                          <p className="font-sans text-xs text-eldec-error mt-1">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    {/* Phone + Company */}
                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="font-sans text-xs tracking-widest uppercase text-eldec-navy block mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+254 7XX XXX XXX"
                          className={inputBase}
                        />
                      </div>
                      <div>
                        <label className="font-sans text-xs tracking-widest uppercase text-eldec-navy block mb-2">
                          Company / Organisation
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={form.company}
                          onChange={handleChange}
                          placeholder="Your company name"
                          className={inputBase}
                        />
                      </div>
                    </div>

                    {/* Enquiry type */}
                    <div className="mb-4">
                      <label className="font-sans text-xs tracking-widest uppercase text-eldec-navy block mb-2">
                        Type of Enquiry
                      </label>
                      <select
                        name="enquiryType"
                        value={form.enquiryType}
                        onChange={handleChange}
                        className={`${inputBase} cursor-pointer`}
                      >
                        <option value="">Select a service area...</option>
                        {enquiryTypes.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div className="mb-8">
                      <label className="font-sans text-xs tracking-widest uppercase text-eldec-navy block mb-2">
                        Project Details / Message <span className="text-eldec-red">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={6}
                        placeholder="Briefly describe your project, location, scope of work and any specific requirements..."
                        className={`${inputBase} resize-none ${errors.message ? "border-eldec-error-border bg-eldec-error-soft" : ""}`}
                      />
                      {errors.message && (
                        <p className="font-sans text-xs text-eldec-error mt-1">{errors.message}</p>
                      )}
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="w-full font-sans text-sm tracking-widest uppercase bg-eldec-red text-white py-4 hover:bg-eldec-red-dark transition-all duration-300 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                    >
                      {status === "sending" ? (
                        <>
                          <MdAutorenew className="animate-spin w-4 h-4 text-eldec-icon" aria-hidden="true" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <MdSend className="w-4 h-4 text-eldec-icon" />
                        </>
                      )}
                    </button>

                    <p className="font-body text-eldec-navy text-xs mt-4 text-center">
                      Fields marked <span className="text-eldec-red">*</span> are required.
                      Your information is kept strictly confidential.
                    </p>
                  </form>
                </div>
              </FadeIn>
            </div>

            {/* ── SIDEBAR — 5 cols ── */}
            <div className="lg:col-span-5 space-y-6">

              {/* Contact info — Navy background */}
              <FadeIn delay={100}>
                <div className="bg-eldec-navy p-8 shadow-xl">
                  <h3 className="font-sans text-xs tracking-[0.2em] uppercase text-eldec-amber mb-7">
                    Contact Information
                  </h3>
                  <div className="space-y-6">
                    {contactDetails.map(({ icon, label, value, sub, link }) => (
                      <div key={label} className="flex items-start gap-4 group">
                        <div className="w-10 h-10 bg-eldec-icon-bg border border-eldec-icon/40 flex items-center justify-center flex-shrink-0 text-eldec-icon group-hover:scale-110 transition-transform duration-300">
                          {icon}
                        </div>
                        <div>
                          <p className="font-sans text-xs tracking-wider uppercase text-white/90 mb-0.5">
                            {label}
                          </p>
                          {link ? (
                            <a
                              href={link}
                              className="font-body text-white text-sm hover:text-eldec-amber transition-colors duration-300"
                            >
                              {value}
                            </a>
                          ) : (
                            <p className="font-body text-white text-sm">{value}</p>
                          )}
                          <p className="font-body text-white/90 text-xs mt-0.5">{sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* What happens next — White card on cream */}
              <FadeIn delay={180}>
                <div className="border border-eldec-navy/10 bg-white p-8 shadow-xl">
                  <h3 className="font-sans text-xs tracking-[0.2em] uppercase text-eldec-red mb-6">
                    What Happens Next
                  </h3>
                  <div className="space-y-5">
                    {[
                      { step: "01", title: "We review your enquiry",   desc: "Our engineering team reads every submission carefully within 24 hours." },
                      { step: "02", title: "Initial consultation",      desc: "We'll reach out to understand your project requirements in detail." },
                      { step: "03", title: "Proposal & quotation",      desc: "We prepare a tailored engineering proposal and cost estimate." },
                      { step: "04", title: "Project kickoff",           desc: "On your approval, we mobilise our team and begin work." },
                    ].map(({ step, title, desc }) => (
                      <div key={step} className="flex gap-4 group">
                        <span className="font-heading text-2xl font-bold text-eldec-red/20 leading-none flex-shrink-0 w-8 group-hover:text-eldec-red/40 transition-colors">
                          {step}
                        </span>
                        <div>
                          <p className="font-sans text-sm font-medium text-eldec-navy mb-1">{title}</p>
                          <p className="font-body text-eldec-navy text-xs leading-relaxed">{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {/* Standards badge — Red background */}
              <FadeIn delay={240}>
                <div className="bg-eldec-red p-8 relative overflow-hidden shadow-xl">
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: "repeating-linear-gradient(-45deg,var(--eldec-white) 0,var(--eldec-white) 1px,transparent 0,transparent 50%)",
                      backgroundSize: "16px 16px",
                    }}
                  />
                  <div className="relative z-10">
                    <div className="w-12 h-12 border-2 border-white/40 flex items-center justify-center mb-5 group hover:scale-110 transition-transform duration-300">
                      <MdSecurity className="w-6 h-6 text-eldec-icon" />
                    </div>
                    <p className="font-heading text-xl font-bold text-white mb-2 leading-snug">
                      Compliant Engineering. Every Time.
                    </p>
                    <p className="font-body text-white/90 text-sm leading-relaxed">
                      All ELDEC designs and installations comply with BS 7671,
                      IEC 60364, KS 662 and other applicable international standards.
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FIND US — Map & Directions ══ */}
      <section className="py-24 bg-eldec-navy">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <div className="flex items-center gap-4 mb-4">
              <span className="w-10 h-[2px] bg-eldec-red" />
              <span className="font-sans text-[12px] md:text-[14px] tracking-[0.3em] uppercase text-eldec-amber font-bold">
                Find Us
              </span>
            </div>
            <h2 className="font-heading font-bold text-white leading-[0.95] mb-16" style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>
              Visit Our Office
            </h2>
          </FadeIn>

          <div className="grid lg:grid-cols-12 gap-16">
            {/* ── Address + directions — 5 cols ── */}
            <div className="lg:col-span-5">
              <FadeIn delay={80}>
                <div className="bg-eldec-light border-l-4 border-eldec-red p-8">
                  <p className="font-sans text-xs tracking-widest uppercase text-eldec-red mb-3">
                    Office Address
                  </p>
                  <p className="font-body text-eldec-navy text-lg leading-relaxed">
                    5th Floor, Room 5A, Timschack House
                    <br />
                    Ngong Road, Dagoretti
                    <br />
                    Nairobi, Kenya
                  </p>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 font-sans text-xs tracking-widest uppercase bg-eldec-navy text-white px-6 py-3.5 hover:bg-eldec-red transition-all duration-300 font-bold"
                  >
                    <MdDirections className="w-5 h-5 text-eldec-icon" />
                    Get Directions
                  </a>
                </div>
              </FadeIn>

              <div className="mt-10 space-y-6">
                {routeSteps.map((step, i) => (
                  <FadeIn key={step.label} delay={140 + i * 60}>
                    <div className={`flex gap-4 pb-6 ${i < routeSteps.length - 1 ? "border-b border-white/10" : ""}`}>
                      <span className="flex-shrink-0 w-8 h-8 rounded-full border border-eldec-amber text-eldec-amber font-sans text-xs font-bold flex items-center justify-center">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="font-sans text-sm font-bold text-white mb-1.5">
                          {step.label}
                        </p>
                        <p className="font-body text-white/90 text-sm leading-relaxed">
                          {step.text}
                        </p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>

            {/* ── Map — 7 cols ── */}
            <div className="lg:col-span-7">
              <FadeIn delay={120}>
                <div className="relative border-2 border-eldec-amber/60 shadow-xl" style={{ minHeight: 480 }}>
                  <iframe
                    title="ELDEC office location — Timschack House, Ngong Road, Dagoretti"
                    src={mapEmbedSrc}
                    width="100%"
                    height="100%"
                    style={{ border: 0, position: "absolute", inset: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="absolute top-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-white shadow-lg border-l-4 border-eldec-red p-4 flex items-start gap-3 pointer-events-none">
                    <MdLocationOn className="w-6 h-6 text-eldec-icon-strong flex-shrink-0" />
                    <div>
                      <p className="font-sans text-sm font-bold text-eldec-navy">ELDEC Limited</p>
                      <p className="font-body text-xs text-eldec-navy leading-snug">5th Floor, Room 5A, Timschack House, Ngong Road, Dagoretti, Nairobi</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-sans text-xs tracking-widest uppercase bg-eldec-red text-white px-6 py-3.5 hover:bg-eldec-red-dark transition-all duration-300 font-bold">
                    <MdDirections className="w-5 h-5 text-eldec-icon" /> Get Directions
                  </a>
                  <a href={mapLargeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-sans text-xs tracking-widest uppercase border border-white/30 text-white px-6 py-3.5 hover:bg-white/10 transition-all duration-300 font-bold">
                    <MdOpenInNew className="w-4 h-4 text-eldec-icon" /> View Larger Map
                  </a>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0; }
          50% { transform: translateY(-20px) translateX(10px); opacity: 0.5; }
        }
        .animate-float {
          animation: float linear infinite;
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease forwards;
        }
      `}</style>
    </main>
  );
}
