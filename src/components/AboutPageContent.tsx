"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const PROCESS_STEPS = [
  {
    id: "strategy",
    num: "01",
    title: "Strategy",
    tagline: "Clarity before pixels.",
    desc: "Digging into the brand story, audience psychology, and core objective before opening any design tool. Every layout decision has a clear reason to exist.",
    deliverables: ["Creative Direction", "User Flows", "Brand Positioning", "Wireframing"],
    tools: ["Figma", "Notion", "Research"],
    metric: "100% Goal-Aligned",
  },
  {
    id: "design",
    num: "02",
    title: "Design",
    tagline: "Atmosphere meets usability.",
    desc: "Shaping bold visual systems, dark-mode interfaces, and editorial layouts that balance high-contrast aesthetics with effortless human-first navigation.",
    deliverables: ["UI/UX Systems", "Brand Identity", "Visual Assets", "3D Scenes"],
    tools: ["Figma", "Photoshop", "Illustrator", "Blender"],
    metric: "Pixel-Crafted Systems",
  },
  {
    id: "motion",
    num: "03",
    title: "Motion",
    tagline: "Choreography that holds attention.",
    desc: "Turning static screens into living narratives using purposeful GSAP scroll timelines, micro-interactions, and high-energy video edits.",
    deliverables: ["Scroll Choreography", "Micro-Interactions", "Showreels", "Kinetic Type"],
    tools: ["GSAP", "After Effects", "Premiere Pro"],
    metric: "60fps Fluidity",
  },
  {
    id: "code",
    num: "04",
    title: "Code",
    tagline: "Built to ship, not just look pretty.",
    desc: "Translating ambitious concepts into fast, responsive, production-ready web experiences engineered with clean component architecture.",
    deliverables: ["Next.js Apps", "Responsive UI", "Performance Tuning", "Backend Ready"],
    tools: ["Next.js", "Tailwind CSS", "TypeScript", "PHP"],
    metric: "Production-Grade",
  },
];

const OFF_DUTY_CARDS = [
  {
    tag: "INSPIRATION",
    title: "Anime & Cinema",
    desc: "From Demon Slayer's dramatic lighting to late-night series marathons, cinematic framing directly shapes how I pace layouts and motion.",
    chibi: "/assets/chibi/WatchingAnime.webp",
    span: "md:col-span-7",
  },
  {
    tag: "DISCIPLINE",
    title: "On The Pitch",
    desc: "Football taught me teamwork, spatial awareness, and showing up consistently—the same habits that carry me through complex builds.",
    chibi: "/assets/chibi/Football.webp",
    span: "md:col-span-5",
  },
  {
    tag: "FLOW STATE",
    title: "Headphones On",
    desc: "Music sets the rhythm for my keyframes, scroll curves, and late-night design sprints.",
    chibi: "/assets/chibi/ListeningMusic.webp",
    span: "md:col-span-5",
  },
  {
    tag: "MINDSET",
    title: "Curious by Habit",
    desc: "Whether it's a new 3D shader in Blender, a GSAP ScrollTrigger trick, or a storytelling angle—I'm always picking up a new craft.",
    chibi: "/assets/chibi/Wink.webp",
    span: "md:col-span-7",
  },
];

const TOOLKIT = [
  "Figma",
  "Photoshop",
  "Illustrator",
  "After Effects",
  "Premiere Pro",
  "Blender",
  "Next.js",
  "Tailwind CSS",
  "GSAP",
  "PHP",
];

function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--x", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-[26px] border border-white/10 bg-[#0A1026]/80 backdrop-blur-xl transition-colors duration-300 hover:border-lavender/50 ${className}`}
    >
      {/* Mouse-Tracking Radial Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-0"
        style={{
          background:
            "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgba(164, 140, 250, 0.16), transparent 65%)",
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export default function AboutPageContent() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const activeStep = PROCESS_STEPS[activeStepIdx];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      // 1. Hero Entrance
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".about-hero-stagger",
        { y: 26, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.09 }
      ).fromTo(
        ".about-hero-card",
        { scale: 0.95, y: 24, autoAlpha: 0 },
        { scale: 1, y: 0, autoAlpha: 1, duration: 0.95 },
        "-=0.6"
      );

      // 2. Scroll-Revealed Sections
      gsap.utils.toArray<HTMLElement>(".about-reveal-section").forEach((sec) => {
        gsap.fromTo(
          sec.querySelectorAll(".about-reveal-item"),
          { y: 26, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.75,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sec,
              start: "top 80%",
              once: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={pageRef}
      className="relative min-h-screen w-full bg-midnight text-warm-white overflow-hidden pt-[108px] sm:pt-[124px] pb-24 px-5 sm:px-8 lg:px-14"
    >
      {/* Inline Keyframes for Infinite SaaS Marquee */}
      <style>{`
        @keyframes aboutMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-about-marquee {
          animation: aboutMarquee 24s linear infinite;
        }
        .animate-about-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Subtle SaaS Architectural Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(164,140,250,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(164,140,250,0.16) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 15%, black 20%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 15%, black 20%, transparent 85%)",
        }}
      />

      {/* Ambient Top Lavender Glow */}
      <div
        aria-hidden="true"
        className="hero-ambient-glow pointer-events-none fixed top-[-12%] left-1/2 -translate-x-1/2 w-[640px] h-[640px] lg:w-[980px] lg:h-[980px] rounded-full opacity-50 z-0"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto">
        {/* ================= 01. SAAS + EDITORIAL HERO ================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-20 sm:mb-28">
          {/* Left Narrative + Metrics */}
          <div className="lg:col-span-7 space-y-6">
            {/* Live SaaS Status Pill */}
            <div className="about-hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-lavender/30 bg-[#0B122B]/80 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lavender opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-lavender" />
              </span>
              <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-warm-white/90">
                Available for Creative Collabs
              </span>
            </div>

            <h1 className="about-hero-stagger font-heading text-[clamp(2.5rem,5.4vw,4.9rem)] leading-[1.04] tracking-[-0.02em] text-warm-white">
              Designer by Instinct,{" "}
              <span className="purple-gradient-text">Storyteller</span> by
              Choice.
            </h1>

            <p className="about-hero-stagger font-sans text-cool-grey/85 text-base sm:text-lg leading-[1.7] max-w-[590px]">
              I&apos;m Vishakha—a multidisciplinary designer and creative
              developer building atmospheric digital products. I bridge visual
              identity, motion choreography, and clean code so brands don&apos;t
              just exist online—they leave a mark.
            </p>

            {/* SaaS Metrics Strip */}
            <div className="about-hero-stagger grid grid-cols-3 gap-3 sm:gap-4 pt-2 max-w-[540px]">
              <div className="rounded-2xl border border-white/10 bg-[#0A1026]/80 p-4 backdrop-blur-md">
                <span className="block font-heading text-2xl sm:text-3xl text-lavender">
                  04+
                </span>
                <span className="font-sans text-[11px] sm:text-xs text-cool-grey/75">
                  Core Crafts
                </span>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0A1026]/80 p-4 backdrop-blur-md">
                <span className="block font-heading text-2xl sm:text-3xl text-warm-white">
                  60fps
                </span>
                <span className="font-sans text-[11px] sm:text-xs text-cool-grey/75">
                  Motion Standard
                </span>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0A1026]/80 p-4 backdrop-blur-md">
                <span className="block font-heading text-2xl sm:text-3xl text-lavender">
                  100%
                </span>
                <span className="font-sans text-[11px] sm:text-xs text-cool-grey/75">
                  Custom Visuals
                </span>
              </div>
            </div>
          </div>

          {/* Right: SaaS-Framed Creator Profile Window */}
          <div className="about-hero-card lg:col-span-5">
            <div className="relative rounded-[28px] border border-white/15 bg-[#0A1026]/80 backdrop-blur-xl shadow-[0_30px_90px_rgba(0,0,0,0.7)] overflow-hidden">
              {/* Top Window Bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-midnight/60">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-lavender/70" />
                </div>
                <span className="font-sans text-[11px] tracking-[0.2em] uppercase text-cool-grey/60">
                  vishakha.profile
                </span>
              </div>

              {/* Portrait Stage */}
              <div className="relative h-[340px] sm:h-[400px] flex items-end justify-center pt-6 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[270px] h-[270px] sm:w-[320px] sm:h-[320px] rounded-full z-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 25%, #C4B5FD 0%, #A48CFA 32%, #2B2692 78%, #070C1E 100%)",
                    boxShadow: "0 0 90px rgba(164, 140, 250, 0.32)",
                    maskImage:
                      "linear-gradient(to bottom, black 55%, transparent 96%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black 55%, transparent 96%)",
                  }}
                />

                <div
                  className="relative z-10 w-[260px] sm:w-[320px] h-full flex items-end justify-center"
                  style={{
                    maskImage:
                      "linear-gradient(to bottom, black 70%, transparent 99%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black 70%, transparent 99%)",
                  }}
                >
                  <img
                    src="/assets/images/fingersOnFace.png"
                    alt="Vishakha Portrait"
                    className="w-full h-full object-contain object-bottom drop-shadow-[0_20px_40px_rgba(7,12,30,0.85)]"
                  />
                </div>
              </div>

              {/* Bottom Status Footer */}
              <div className="px-5 py-3.5 border-t border-white/10 bg-midnight/75 flex items-center justify-between text-xs font-sans">
                <span className="text-cool-grey/75">Design • Motion • Code</span>
                <span className="text-lavender font-medium">Delhi, India</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 02. INFINITE TOOLKIT MARQUEE ================= */}
        <section className="about-reveal-section mb-24 sm:mb-32">
          <div
            className="about-reveal-item relative w-full overflow-hidden py-4 border-y border-white/10"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
            }}
          >
            <div className="flex w-max animate-about-marquee gap-4">
              {[...TOOLKIT, ...TOOLKIT].map((tool, i) => (
                <span
                  key={`${tool}-${i}`}
                  className="px-5 py-2 rounded-full border border-white/10 bg-[#0A1026]/90 font-sans text-xs sm:text-sm tracking-wide text-cool-grey/90 whitespace-nowrap"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 03. INTERACTIVE SAAS CRAFT ENGINE ================= */}
        <section className="about-reveal-section mb-24 sm:mb-32">
          <div className="about-reveal-item mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="block font-sans text-xs uppercase tracking-[0.26em] text-lavender mb-2">
                The Craft Engine
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-warm-white">
                How Ideas Turn Real
              </h2>
            </div>
            <p className="font-sans text-sm text-cool-grey/70 max-w-[340px]">
              Click any phase to inspect how I take a concept from raw thought
              to a shipped experience.
            </p>
          </div>

          <div className="about-reveal-item grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Selector Tabs */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeStepIdx;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`group text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between gap-4 ${
                      isActive
                        ? "border-lavender/70 bg-lavender/10 shadow-[0_0_32px_rgba(164,140,250,0.16)]"
                        : "border-white/10 bg-[#0A1026]/65 hover:border-white/25 hover:bg-[#0A1026]"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-heading text-xl transition-colors ${
                          isActive ? "text-lavender" : "text-cool-grey/45"
                        }`}
                      >
                        {step.num}
                      </span>
                      <div>
                        <span className="block font-heading text-lg sm:text-xl text-warm-white">
                          {step.title}
                        </span>
                        <span className="block font-sans text-xs text-cool-grey/70">
                          {step.tagline}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        isActive
                          ? "bg-lavender shadow-[0_0_12px_rgba(164,140,250,0.95)] scale-110"
                          : "bg-white/15"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Preview Panel */}
            <div className="lg:col-span-7">
              <SpotlightCard className="h-full p-6 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
                    <span className="px-3 py-1 rounded-full bg-lavender/15 border border-lavender/35 font-sans text-[11px] uppercase tracking-widest text-lavender">
                      Phase {activeStep.num}
                    </span>
                    <span className="font-sans text-xs text-cool-grey/70">
                      {activeStep.metric}
                    </span>
                  </div>

                  <h3 className="font-heading text-3xl sm:text-4xl text-warm-white mb-3">
                    {activeStep.title}
                  </h3>

                  <p className="font-sans text-cool-grey/85 text-sm sm:text-base leading-[1.75] mb-7">
                    {activeStep.desc}
                  </p>

                  {/* Deliverables Grid */}
                  <div className="mb-7">
                    <span className="block font-sans text-[11px] uppercase tracking-[0.2em] text-cool-grey/60 mb-3">
                      Key Deliverables
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      {activeStep.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-midnight/75 border border-white/10 font-sans text-xs sm:text-sm text-warm-white/90"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-lavender shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tools Used Footer */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-sans text-xs text-cool-grey/60">
                    Primary Stack
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeStep.tools.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-lg bg-lavender/10 border border-lavender/25 font-sans text-xs text-lavender"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </section>

        {/* ================= 04. SPOTLIGHT BENTO GRID (OFF-DUTY) ================= */}
        <section className="about-reveal-section mb-24 sm:mb-32">
          <div className="about-reveal-item mb-10">
            <span className="block font-sans text-xs uppercase tracking-[0.26em] text-lavender mb-2">
              Beyond The Screen
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-warm-white">
              What Fuels My Creativity
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
            {OFF_DUTY_CARDS.map((card) => (
              <SpotlightCard
                key={card.title}
                className={`about-reveal-item p-6 sm:p-8 ${card.span}`}
              >
                <div className="h-full flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
                  <div className="max-w-[380px]">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/15 font-sans text-[10px] uppercase tracking-[0.2em] text-lavender mb-3.5">
                      {card.tag}
                    </span>
                    <h3 className="font-heading text-2xl sm:text-[26px] text-warm-white mb-2.5 group-hover:text-lavender transition-colors">
                      {card.title}
                    </h3>
                    <p className="font-sans text-cool-grey/80 text-sm sm:text-[15px] leading-relaxed">
                      {card.desc}
                    </p>
                  </div>

                  {/* Matching Chibi Sprite */}
                  <div className="shrink-0 w-24 h-24 sm:w-28 sm:h-28 self-end transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-110 group-hover:rotate-3">
                    <img
                      src={card.chibi}
                      alt={card.title}
                      className="w-full h-full object-contain drop-shadow-[0_12px_24px_rgba(164,140,250,0.35)]"
                    />
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* ================= 05. LUMINOUS SAAS CTA BANNER ================= */}
        <section className="about-reveal-section">
          <div className="about-reveal-item relative overflow-hidden rounded-[30px] border border-lavender/35 bg-gradient-to-br from-[#121638]/90 via-[#0A1026]/95 to-midnight p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
            {/* Top Glowing Edge Accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-lavender to-transparent"
            />

            <div className="max-w-[580px] text-center lg:text-left">
              <span className="block font-sans text-xs uppercase tracking-[0.26em] text-lavender mb-2.5">
                Let&apos;s Collaborate
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl text-warm-white mb-3">
                Have a Wild Idea in Mind?
              </h2>
              <p className="font-sans text-cool-grey/80 text-sm sm:text-base leading-relaxed mb-7">
                Explore my selected projects in the 3D archive or drop a message
                to build something unforgettable together.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-lavender to-indigo-deep text-warm-white font-sans text-sm font-medium shadow-[0_8px_24px_rgba(164,140,250,0.35)] hover:scale-[1.03] transition-transform"
                >
                  <span>Explore Portfolio</span>
                  <span>→</span>
                </Link>

                <Link
                  href="/#contact"
                  className="px-6 py-3 rounded-full border border-white/20 text-warm-white font-sans text-sm font-medium hover:bg-lavender/10 hover:border-lavender transition-colors"
                >
                  Start a Conversation
                </Link>
              </div>
            </div>

            <div className="w-32 h-32 sm:w-40 sm:h-40 shrink-0">
              <img
                src="/assets/chibi/Magic.webp"
                alt="Vishakha Magic Chibi"
                className="w-full h-full object-contain drop-shadow-[0_0_32px_rgba(164,140,250,0.5)]"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}