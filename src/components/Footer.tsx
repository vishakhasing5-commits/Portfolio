"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Works", href: "#showcase" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  "UI/UX Design",
  "Web Development",
  "Branding",
  "Motion Design",
  "Product Design",
];

const REALITY_LANGUAGES = [
  { text: "reality.", fontClass: "font-heading italic" },   // English
  { text: "हकीकत।", fontClass: "font-hindi not-italic" },  // Hindi
  { text: "realidade.", fontClass: "font-heading italic" }, // Brazilian Portuguese
  { text: "現実。", fontClass: "font-jp not-italic" },      // Japanese
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const animatedWordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let wordInterval: ReturnType<typeof setInterval> | null = null;

    const ctx = gsap.context(() => {
      // 1. Scroll-triggered entrance
      gsap.fromTo(
        ".footer-stagger",
        { y: 28, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      // 2. 4-Language Word Swap on "reality."
      let langIndex = 0;
      const wordEl = animatedWordRef.current;

      if (wordEl) {
        wordInterval = setInterval(() => {
          const nextIndex = (langIndex + 1) % REALITY_LANGUAGES.length;
          const nextLang = REALITY_LANGUAGES[nextIndex];

          gsap.to(wordEl, {
            y: -12,
            autoAlpha: 0,
            filter: "blur(6px)",
            duration: 0.35,
            ease: "power2.in",
            onComplete: () => {
              wordEl.textContent = nextLang.text;
              wordEl.className = `purple-gradient-text inline-block will-change-transform ${nextLang.fontClass}`;

              gsap.fromTo(
                wordEl,
                { y: 12, autoAlpha: 0, filter: "blur(6px)" },
                {
                  y: 0,
                  autoAlpha: 1,
                  filter: "blur(0px)",
                  duration: 0.45,
                  ease: "power2.out",
                }
              );

              langIndex = nextIndex;
            },
          });
        }, 2600);
      }
    }, footerRef);

    return () => {
      if (wordInterval) clearInterval(wordInterval);
      ctx.revert();
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative w-full bg-midnight text-warm-white pt-16 pb-10 px-5 sm:px-8 lg:px-14 xl:pl-32 xl:pr-14 overflow-hidden"
    >
      {/* Main Rounded Footer Card */}
      <div className="relative max-w-[1440px] w-full mx-auto rounded-[28px] lg:rounded-[34px] border border-cool-grey/12 bg-[#050816]/90 backdrop-blur-xl px-6 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-8 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
        {/* Decorative Top-Right Glowing Orbital Arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] rounded-full border border-lavender/35 shadow-[0_0_80px_rgba(164,140,250,0.22),inset_0_0_60px_rgba(43,38,146,0.25)] opacity-75"
        />
        <div
          aria-hidden="true"
          className="hero-ambient-glow pointer-events-none absolute -top-32 -right-20 w-[420px] h-[420px] rounded-full opacity-55"
        />
        {/* Decorative Star Sparkle on Arc */}
        <svg
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute top-14 right-14 w-5 h-5 text-lavender drop-shadow-[0_0_12px_rgba(164,140,250,0.9)]"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
        </svg>

        {/* ================= TOP CONTENT GRID ================= */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-12 lg:pb-16">
          {/* COLUMN 1: CTA & BRAND STATEMENT */}
          <div className="md:col-span-2 lg:col-span-5 flex flex-col items-start">
            <div className="footer-stagger inline-flex items-center gap-2 text-lavender text-xs font-sans uppercase tracking-[0.2em] mb-4">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
              </svg>
              <span>Let&apos;s Create Something</span>
            </div>

            <h2 className="footer-stagger font-heading text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[1.1] tracking-[-0.01em] text-warm-white mb-5">
              <span className="block">Turn your ideas</span>
              <span className="inline-flex flex-wrap items-baseline gap-x-3">
                <span>into</span>
                <span
                  ref={animatedWordRef}
                  className="purple-gradient-text font-heading italic inline-block will-change-transform"
                >
                  reality.
                </span>
              </span>
            </h2>

            <p className="footer-stagger font-sans text-cool-grey/70 text-sm sm:text-[15px] leading-[1.65] max-w-[390px] mb-8">
              I design and build digital experiences that inspire, engage, and
              leave a lasting impact.
            </p>

            {/* Primary CTA + Download CV */}
            <div className="footer-stagger flex flex-wrap items-center gap-5 sm:gap-6">
              <a
                href="mailto:vishakhasing5@gmail.com"
                className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-gradient-to-r from-lavender to-indigo-deep text-warm-white font-sans text-sm sm:text-[15px] font-medium shadow-[0_8px_28px_rgba(164,140,250,0.32)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_12px_34px_rgba(164,140,250,0.48)]"
              >
                <span>Let&apos;s Work Together</span>
                <span className="w-8 h-8 rounded-full bg-warm-white/15 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </span>
              </a>

              <a
                href="/assets/resume.pdf"
                download
                className="group inline-flex items-center gap-2 font-sans text-sm sm:text-[15px] text-cool-grey/85 hover:text-lavender transition-colors pb-1 border-b border-cool-grey/30 hover:border-lavender"
              >
                <span>Download CV</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-lavender transition-transform duration-300 group-hover:translate-y-0.5"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </a>
            </div>
          </div>

          {/* COLUMN 2: NAVIGATION */}
          <div className="footer-stagger lg:col-span-2">
            <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-lavender/85 mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-cool-grey/75 hover:text-warm-white hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: SERVICES */}
          <div className="footer-stagger lg:col-span-2">
            <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-lavender/85 mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li
                  key={service}
                  className="font-sans text-sm text-cool-grey/75"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: LET'S CONNECT */}
          <div className="footer-stagger md:col-span-2 lg:col-span-3">
            <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-lavender/85 mb-5">
              Let&apos;s Connect
            </h3>

            {/* Social Circles */}
            <div className="flex items-center gap-3 mb-6">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-cool-grey/20 flex items-center justify-center text-cool-grey/85 transition-all duration-300 hover:border-lavender hover:text-lavender hover:bg-lavender/10 hover:-translate-y-0.5"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-cool-grey/20 flex items-center justify-center text-cool-grey/85 transition-all duration-300 hover:border-lavender hover:text-lavender hover:bg-lavender/10 hover:-translate-y-0.5"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href="https://whatsapp.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full border border-cool-grey/20 flex items-center justify-center text-cool-grey/85 transition-all duration-300 hover:border-lavender hover:text-lavender hover:bg-lavender/10 hover:-translate-y-0.5"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>
            </div>

            {/* Direct Contact Details */}
            <ul className="space-y-3.5 text-sm font-sans text-cool-grey/80">
              <li>
                <a
                  href="mailto:vishakhasing5@gmail.com"
                  className="inline-flex items-center gap-3 hover:text-warm-white transition-colors"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-lavender shrink-0"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M22 7l-10 6L2 7" />
                  </svg>
                  <span className="break-all">vishakhasing5@gmail.com</span>
                </a>
              </li>

              <li>
                <a
                  href="tel:+919876543210"
                  className="inline-flex items-center gap-3 hover:text-warm-white transition-colors"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-lavender shrink-0"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>+91 98765 43210</span>
                </a>
              </li>

              <li className="inline-flex items-center gap-3 text-cool-grey/70">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-lavender shrink-0"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>India • Worldwide</span>
              </li>
            </ul>
          </div>
        </div>

        {/* ================= GLOWING STAR DIVIDER ================= */}
        <div
          aria-hidden="true"
          className="relative flex items-center justify-center my-2"
        >
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-lavender/45 to-transparent" />
          <svg
            className="absolute w-6 h-6 text-lavender drop-shadow-[0_0_14px_rgba(164,140,250,0.95)]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
          </svg>
        </div>

        {/* ================= BOTTOM BAR ================= */}
        <div className="relative z-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-[13px] font-sans text-cool-grey/55">
          <p>&copy; 2026 Vishakha. All rights reserved.</p>

          <p className="text-center text-cool-grey/60">
            Designing with purpose. Building for the future.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2.5 text-cool-grey/75 hover:text-warm-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <span className="w-8 h-8 rounded-full border border-cool-grey/20 flex items-center justify-center transition-all duration-300 group-hover:border-lavender group-hover:text-lavender group-hover:-translate-y-0.5">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="19" x2="12" y2="5" />
                <polyline points="5 12 12 5 19 12" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}