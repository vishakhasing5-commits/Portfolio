"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* ================= DATA ================= */
const MORPH_WORDS = [
  { word: "creates", lang: "EN" },
  { word: "रचती है", lang: "HI" },
  { word: "cria", lang: "PT-BR" },
  { word: "創る", lang: "JP" },
];

const HERO_DECK = [
  {
    src: "/assets/images/about-hero-portrait.png",
    alt: "Vishakha in the delusional jungle",
    rotate: -12,
    y: 22,
    z: 10,
    hideOnXs: true,
  },
  {
    src: "/assets/projects/samples/1.jpg",
    alt: "Visual identity craft",
    rotate: -6,
    y: 10,
    z: 20,
    hideOnXs: false,
  },
  {
    src: "/assets/images/fingersOnFace.png",
    alt: "Vishakha portrait",
    rotate: 0,
    y: 0,
    z: 30,
    hideOnXs: false,
  },
  {
    src: "/assets/projects/samples/2.jpg",
    alt: "UI/UX dark realm",
    rotate: 6,
    y: 10,
    z: 20,
    hideOnXs: false,
  },
  {
    src: "/assets/projects/samples/4.jpg",
    alt: "Motion & code craft",
    rotate: 12,
    y: 22,
    z: 10,
    hideOnXs: true,
  },
];

const SPOKEN_LANGUAGES = [
  { flag: "🇮🇳", name: "Hindi", level: "Native" },
  { flag: "🇬🇧", name: "English", level: "Fluent" },
  { flag: "🇧🇷", name: "Português", level: "Vibe Check" },
  { flag: "🇯🇵", name: "Japanese", level: "Anime Fluent" },
];

const TECH_STACK = [
  { name: "Figma", badge: "Fg", color: "from-pink-500/20 to-lavender/20" },
  { name: "Photoshop", badge: "Ps", color: "from-blue-500/20 to-indigo-500/20" },
  { name: "Illustrator", badge: "Ai", color: "from-amber-500/20 to-orange-500/20" },
  { name: "After Effects", badge: "Ae", color: "from-purple-500/20 to-lavender/20" },
  { name: "Blender", badge: "3D", color: "from-orange-500/20 to-amber-500/20" },
  { name: "Next.js", badge: "Nx", color: "from-white/15 to-lavender/20" },
  { name: "GSAP", badge: "GS", color: "from-emerald-500/20 to-teal-500/20" },
];

const VALUE_PILLS = [
  { text: "Zero mid pixels", x: -24, y: -28, rot: -7 },
  { text: "60fps or nothing", x: 28, y: -6, rot: 6 },
  { text: "Main-character UI", x: -20, y: 24, rot: 4 },
  { text: "Obsessed w/ details", x: 24, y: 46, rot: -8 },
];

const SPINE_SHELF = [
  {
    id: "anime",
    title: "Anime",
    subtitle: "Peak framing & lore",
    color: "from-[#4C1D95] to-[#2E1065]",
    accent: "border-lavender/50",
    chibi: "/assets/chibi/WatchingAnime.webp",
  },
  {
    id: "football",
    title: "Football",
    subtitle: "Locked-in discipline",
    color: "from-[#1E3A8A] to-[#172554]",
    accent: "border-sky-400/50",
    chibi: "/assets/chibi/Football.webp",
  },
  {
    id: "music",
    title: "Playlists",
    subtitle: "3 AM flow state",
    color: "from-[#581C87] to-[#3B0764]",
    accent: "border-fuchsia-400/50",
    chibi: "/assets/chibi/ListeningMusic.webp",
  },
  {
    id: "story",
    title: "Worldbuilding",
    subtitle: "Delusional jungle",
    color: "from-[#312E81] to-[#1E1B4B]",
    accent: "border-indigo-400/50",
    chibi: "/assets/chibi/Magic.webp",
  },
];

const JOURNEY_CARDS = [
  {
    num: "01",
    type: "Experience",
    role: "Multidisciplinary Designer & Creative Dev",
    company: "Freelance & Studio Collabs",
    period: "2025 – Present • Delhi, IN",
    chibi: "/assets/chibi/Magic.webp",
    bullets: [
      "Cooking up high-contrast dark-mode portfolios, brand systems, and interactive web realms that actually hit different.",
      "Choreographing 60fps GSAP scroll timelines, 3D helix archives, and silky micro-interactions.",
      "Bridging visual design, motion edits, and clean Next.js / Tailwind code without handoff drama.",
    ],
    tags: ["Next.js", "GSAP", "Figma", "After Effects", "Blender"],
  },
  {
    num: "02",
    type: "Experience",
    role: "Visual & Motion Designer",
    company: "Creative Projects & Digital Brands",
    period: "2024 – 2025 • Remote",
    chibi: "/assets/chibi/Run.webp",
    bullets: [
      "Crafted bold brand identities, social campaign kits, and kinetic launch reels built to stop the doomscroll.",
      "Shipped responsive UI prototypes and reusable component libraries for web & mobile apps.",
    ],
    tags: ["Photoshop", "Illustrator", "Premiere Pro", "UI/UX"],
  },
  {
    num: "03",
    type: "Education",
    role: "Design, Motion & Creative Engineering",
    company: "Self-Driven Craft & Academic Studies",
    period: "2023 – Present • Delhi, IN",
    chibi: "/assets/chibi/Wink.webp",
    bullets: [
      "Blending computer applications, frontend architecture, 3D visuals, and editorial storytelling into one toolkit.",
      "Constantly experimenting with new shaders, motion curves, and interactive web patterns.",
    ],
    tags: ["Computer Science", "3D Art", "Motion Design", "Frontend"],
  },
];

/* =========================================================
   FULL-BLEED LIQUID HERO (CHIBI OVERLAY -> REAL PORTRAIT)
   ========================================================= */
/* =========================================================
   01. FULL-BLEED LIQUID HERO (CHIBI OVERLAY -> REAL PORTRAIT)
   ========================================================= */
   function LiquidHeroStage() {
    const stageRef = useRef<HTMLElement>(null);
    const blobRefs = useRef<(SVGCircleElement | null)[]>([]);
    const [isActive, setIsActive] = useState(false);
  
    useEffect(() => {
      const stage = stageRef.current;
      if (!stage) return;
  
      const baseRadii = [120, 95, 72, 52];
      const lerps = [0.22, 0.14, 0.09, 0.06];
  
      const target = {
        x: stage.clientWidth / 2,
        y: stage.clientHeight / 2,
        active: false,
      };
  
      const blobs = baseRadii.map(() => ({
        x: target.x,
        y: target.y,
        r: 0,
      }));
  
      let rafId = 0;
  
      const tick = () => {
        blobs.forEach((b, i) => {
          b.x += (target.x - b.x) * lerps[i];
          b.y += (target.y - b.y) * lerps[i];
          const targetR = target.active ? baseRadii[i] : 0;
          b.r += (targetR - b.r) * 0.14;
  
          const el = blobRefs.current[i];
          if (el) {
            el.setAttribute("cx", b.x.toFixed(1));
            el.setAttribute("cy", b.y.toFixed(1));
            el.setAttribute("r", Math.max(0, b.r).toFixed(1));
          }
        });
  
        rafId = requestAnimationFrame(tick);
      };
  
      rafId = requestAnimationFrame(tick);
  
      const updatePointer = (clientX: number, clientY: number) => {
        const rect = stage.getBoundingClientRect();
        target.x = clientX - rect.left;
        target.y = clientY - rect.top;
        if (!target.active) {
          target.active = true;
          setIsActive(true);
        }
      };
  
      const onPointerMove = (e: PointerEvent) => {
        updatePointer(e.clientX, e.clientY);
      };
  
      const onPointerLeave = () => {
        target.active = false;
        setIsActive(false);
      };
  
      stage.addEventListener("pointermove", onPointerMove);
      stage.addEventListener("pointerdown", onPointerMove);
      stage.addEventListener("pointerleave", onPointerLeave);
  
      return () => {
        cancelAnimationFrame(rafId);
        stage.removeEventListener("pointermove", onPointerMove);
        stage.removeEventListener("pointerdown", onPointerMove);
        stage.removeEventListener("pointerleave", onPointerLeave);
      };
    }, []);
  
    return (
      <section
        ref={stageRef}
        className="relative z-10 w-full h-[100dvh] min-h-[600px] overflow-hidden cursor-none touch-none select-none bg-midnight"
      >
        {/* FULL-BLEED BORDERLESS SVG LIQUID STAGE */}
        <svg
          className="absolute inset-0 w-full h-full block"
          aria-label="Interactive liquid reveal hero"
        >
          <defs>
            {/* filterUnits="userSpaceOnUse" prevents 0x0 bounding-box clipping */}
            <filter
              id="vishakha-liquid-goo"
              filterUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="100%"
              height="100%"
            >
              <feGaussianBlur in="SourceGraphic" stdDeviation="20" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="
                  1 0 0 0 0
                  0 1 0 0 0
                  0 0 1 0 0
                  0 0 0 28 -11
                "
                result="goo"
              />
            </filter>
  
            <mask
              id="reveal-real-mask"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="100%"
              height="100%"
            >
              <rect width="100%" height="100%" fill="black" />
              <g filter="url(#vishakha-liquid-goo)">
                {[0, 1, 2, 3].map((i) => (
                  <circle
                    key={i}
                    ref={(el) => {
                      blobRefs.current[i] = el;
                    }}
                    cx="0"
                    cy="0"
                    r="0"
                    fill="white"
                  />
                ))}
              </g>
            </mask>
          </defs>
  
          {/* DEFAULT OVERLAY: Your Chibi Character */}
          <image
            href="/assets/chibi/Wave.webp"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMax meet"
          />
  
          {/* REVEALED LAYER: Your Real Portrait inside the liquid cursor trail */}
          <g mask="url(#reveal-real-mask)">
            <rect width="100%" height="100%" fill="#070C1E" />
            <image
              href="/assets/images/fingersOnFace.png"
              width="100%"
              height="100%"
              preserveAspectRatio="xMidYMax meet"
            />
          </g>
        </svg>
  
        {/* Soft Bottom Melt into Next Section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-midnight via-midnight/70 to-transparent z-20"
        />
  
        {/* Minimal Bottom Prompt Pill (fades out once cursor moves) */}
        <div
          className={`pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-full bg-midnight/80 border border-lavender/40 backdrop-blur-md font-sans text-[11px] sm:text-xs tracking-wide text-warm-white flex items-center gap-2 transition-opacity duration-300 ${
            isActive ? "opacity-0" : "opacity-100"
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-lavender animate-ping" />
          <span>Move cursor to liquify &amp; reveal</span>
        </div>
      </section>
    );
  }

export default function AboutPageContent() {
  const pageRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [wordIdx, setWordIdx] = useState(0);
  const [langIdx, setLangIdx] = useState(0);
  const [activeSpine, setActiveSpine] = useState<string>("anime");

  // 1. Cycle 4-language highlighted word (EN, HI, PT-BR, JP)
  useEffect(() => {
    const interval = setInterval(() => {
      const tl = gsap.timeline();
      tl.to(".hero-morph-word", {
        y: -12,
        autoAlpha: 0,
        filter: "blur(8px)",
        duration: 0.32,
        ease: "power2.in",
        onComplete: () => setWordIdx((prev) => (prev + 1) % MORPH_WORDS.length),
      }).fromTo(
        ".hero-morph-word",
        { y: 12, autoAlpha: 0, filter: "blur(8px)" },
        { y: 0, autoAlpha: 1, filter: "blur(0px)", duration: 0.42, ease: "power3.out" }
      );
    }, 2600);

    return () => clearInterval(interval);
  }, []);

  // 2. Auto-cycle Spoken Language pill
  useEffect(() => {
    const interval = setInterval(() => {
      setLangIdx((prev) => (prev + 1) % SPOKEN_LANGUAGES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // 3. GSAP Entrance + Scroll Reveals
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ref-hero-stagger",
        { y: 24, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.09,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        ".hero-deck-card",
        { y: 50, scale: 0.9, autoAlpha: 0 },
        {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: "back.out(1.4)",
          delay: 0.2,
        }
      );

      gsap.utils.toArray<HTMLElement>(".ref-reveal-sec").forEach((sec) => {
        gsap.fromTo(
          sec.querySelectorAll(".ref-reveal-item"),
          { y: 26, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sec,
              start: "top 84%",
              once: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // Interactive Bounce for Values Card (clamped so pills never clip on mobile)
  const handleShakeValues = () => {
    pillRefs.current.forEach((el, idx) => {
      if (!el) return;
      const randX = (Math.random() - 0.5) * 20;
      const randY = (Math.random() - 0.5) * 14;
      const randRot = (Math.random() - 0.5) * 18;

      gsap.to(el, {
        x: VALUE_PILLS[idx].x + randX,
        y: VALUE_PILLS[idx].y + randY,
        rotation: randRot,
        duration: 0.55,
        ease: "elastic.out(1, 0.45)",
      });
    });
  };

  return (
    <div
      ref={pageRef}
      className="relative min-h-screen w-full bg-midnight text-warm-white overflow-x-clip"
    >
      {/* Ambient Lavender Top Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-[-15%] left-1/2 -translate-x-1/2 w-[480px] h-[480px] sm:w-[760px] sm:h-[760px] lg:w-[980px] lg:h-[980px] rounded-full opacity-40 z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(164,140,250,0.28) 0%, rgba(43,38,146,0.12) 45%, transparent 72%)",
        }}
      />
{/* ================= 01. FULL-BLEED LIQUID REVEAL HERO ================= */}
{/* ================= 01. FULL-BLEED LIQUID REVEAL HERO ================= */}
<LiquidHeroStage />

{/* ================= 02. INTRO HEADING & 4-LANGUAGE MORPH ================= */}
<section className="relative z-10 max-w-[1040px] mx-auto pt-16 sm:pt-24 pb-16 sm:pb-24 px-4 sm:px-8 text-center">
  <h1 className="ref-hero-stagger font-heading text-[clamp(2rem,5.2vw,4.5rem)] leading-[1.1] tracking-[-0.02em] text-warm-white mb-5">
    Lowkey obsessed, highkey the one who{" "}
    <span className="inline-flex items-baseline justify-center min-w-[130px] sm:min-w-[210px]">
      <span className="hero-morph-word inline-block purple-gradient-text will-change-[transform,opacity,filter]">
        {MORPH_WORDS[wordIdx].word}
      </span>
    </span>
  </h1>

  <p className="ref-hero-stagger font-sans text-cool-grey/80 text-sm sm:text-base md:text-lg leading-[1.7] max-w-[640px] mx-auto">
    Hey, I&apos;m Vishakha—just a curious creative who refuses to ship boring
    websites. I mix branding, UI/UX, 60fps motion, and clean code to build
    digital spaces with actual main-character energy.
  </p>
</section>

      {/* ================= 02. BEYOND PORTFOLIO (RESPONSIVE BENTO GRID) ================= */}
      <section className="ref-reveal-sec relative z-10 max-w-[1180px] mx-auto pb-20 sm:pb-28 px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* COL 1: Heading + Spoken Languages Globe */}
          <div className="lg:col-span-4 flex flex-col gap-5 sm:gap-6">
            <div className="ref-reveal-item pt-1">
              <span className="block font-sans text-[11px] uppercase tracking-[0.26em] text-lavender mb-2">
                Beyond The Portfolio
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl text-warm-white leading-[1.1]">
                The lore behind the pixels
              </h2>
            </div>

            <div className="ref-reveal-item group relative flex-1 min-h-[290px] sm:min-h-[320px] rounded-[26px] border border-white/10 bg-[#0A1026]/85 backdrop-blur-xl p-5 sm:p-6 overflow-hidden flex flex-col justify-between transition-colors duration-300 hover:border-lavender/50">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-lavender text-sm">🌐</span>
                  <h3 className="font-heading text-lg text-warm-white">
                    Languages on rotation
                  </h3>
                </div>
                <p className="font-sans text-xs text-cool-grey/70 mb-4">
                  Switching smoothly between code, scripts &amp; memes.
                </p>

                <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-midnight/90 border border-lavender/35 shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
                  <span className="text-base">
                    {SPOKEN_LANGUAGES[langIdx].flag}
                  </span>
                  <div className="text-left leading-tight">
                    <span className="block font-sans text-xs font-medium text-warm-white">
                      {SPOKEN_LANGUAGES[langIdx].name}
                    </span>
                    <span className="block font-sans text-[10px] text-lavender">
                      {SPOKEN_LANGUAGES[langIdx].level}
                    </span>
                  </div>
                </div>
              </div>

              {/* Stylized Dark Bioluminescent Globe */}
              <div
                aria-hidden="true"
                className="relative -mb-20 mx-auto w-[190px] h-[190px] sm:w-[210px] sm:h-[210px] rounded-full border border-lavender/30 shadow-[inset_0_18px_45px_rgba(164,140,250,0.28),0_0_40px_rgba(164,140,250,0.18)]"
                style={{
                  background:
                    "radial-gradient(circle at 35% 30%, rgba(164,140,250,0.35), #070C1E 68%)",
                }}
              >
                <div
                  className="absolute inset-0 rounded-full opacity-45"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(164,140,250,0.85) 1px, transparent 1px)",
                    backgroundSize: "12px 12px",
                  }}
                />
              </div>
            </div>
          </div>

          {/* COL 2: Tech Stack + Tumbling Values */}
          <div className="lg:col-span-4 flex flex-col gap-5 sm:gap-6">
            {/* Tech Stack */}
            <div className="ref-reveal-item group relative rounded-[26px] border border-white/10 bg-[#0A1026]/85 backdrop-blur-xl p-5 sm:p-6 overflow-hidden transition-all duration-300 hover:border-lavender/55">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -left-12 w-44 h-44 rounded-full bg-lavender/25 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-lavender text-sm">⚡</span>
                  <h3 className="font-heading text-lg text-warm-white">
                    My daily stack
                  </h3>
                </div>
                <p className="font-sans text-xs text-cool-grey/70 mb-5">
                  If these live in your dock too, we&apos;re already besties.
                </p>

                <div className="flex flex-wrap gap-2.5">
                  {TECH_STACK.map((tool) => (
                    <div
                      key={tool.name}
                      title={tool.name}
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tool.color} border border-white/15 flex items-center justify-center font-sans text-xs font-semibold text-warm-white transition-transform duration-250 hover:-translate-y-1 hover:border-lavender`}
                    >
                      {tool.badge}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Tumbling Values */}
            <div
              onMouseEnter={handleShakeValues}
              onClick={handleShakeValues}
              className="ref-reveal-item group relative flex-1 min-h-[240px] rounded-[26px] border border-white/10 bg-[#0A1026]/85 backdrop-blur-xl p-5 sm:p-6 overflow-hidden cursor-pointer transition-all duration-300 hover:border-lavender/55"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -left-10 w-40 h-40 rounded-full bg-lavender/25 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />

              <div className="relative z-10">
                <h3 className="font-heading text-lg text-warm-white mb-1">
                  ✨ Non-negotiable vibes
                </h3>
                <p className="font-sans text-xs text-cool-grey/70 mb-2">
                  Tap or hover to bounce them around.
                </p>
              </div>

              <div className="relative h-[140px] w-full flex items-center justify-center">
                {VALUE_PILLS.map((pill, idx) => (
                  <button
                    key={pill.text}
                    ref={(el) => {
                      pillRefs.current[idx] = el;
                    }}
                    type="button"
                    style={{
                      transform: `translate(${pill.x}px, ${pill.y}px) rotate(${pill.rot}deg)`,
                    }}
                    className="absolute px-3 sm:px-3.5 py-1.5 rounded-full bg-midnight/90 border border-lavender/40 text-warm-white font-sans text-[11px] sm:text-xs shadow-[0_8px_20px_rgba(0,0,0,0.45)] whitespace-nowrap hover:border-lavender hover:text-lavender transition-colors"
                  >
                    {pill.text}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* COL 3: Location Map + Interactive Chibi Spine Shelf */}
          <div className="md:col-span-2 lg:col-span-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-5 sm:gap-6">
            {/* Dark Map Card */}
            <div className="ref-reveal-item relative h-[185px] lg:h-[185px] rounded-[26px] border border-white/10 bg-[#0A1026]/90 overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(164,140,250,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(164,140,250,0.28) 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 48%, rgba(164,140,250,0.24), rgba(7,12,30,0.85) 75%)",
                }}
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative flex items-center justify-center">
                  <span className="animate-ping absolute w-14 h-14 rounded-full bg-lavender/35" />
                  <div className="relative w-12 h-12 rounded-full bg-midnight border-2 border-lavender p-1 shadow-[0_0_24px_rgba(164,140,250,0.7)]">
                    <img
                      src="/assets/chibi/Happy.webp"
                      alt="Vishakha in Delhi"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>

              <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-midnight/90 border border-white/15 backdrop-blur-md font-sans text-[11px] text-warm-white flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-lavender" />
                <span>Delhi, India</span>
              </div>
            </div>

            {/* Interactive Spine Shelf */}
            <div className="ref-reveal-item flex-1 min-h-[250px] rounded-[26px] border border-white/10 bg-[#0A1026]/85 backdrop-blur-xl p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-lavender text-sm">📚</span>
                  <h3 className="font-heading text-lg text-warm-white">
                    Rent-free in my head
                  </h3>
                </div>
                <p className="font-sans text-xs text-cool-grey/70 mb-4">
                  Hover or tap a spine to peek at the chibi.
                </p>
              </div>

              <div className="flex items-stretch gap-1.5 sm:gap-2 h-[140px] w-full">
                {SPINE_SHELF.map((item) => {
                  const isOpen = activeSpine === item.id;
                  return (
                    <div
                      key={item.id}
                      onMouseEnter={() => setActiveSpine(item.id)}
                      onClick={() => setActiveSpine(item.id)}
                      className={`relative rounded-xl border ${item.accent} bg-gradient-to-b ${item.color} overflow-hidden cursor-pointer transition-all duration-350 ease-out flex flex-col justify-between p-2 sm:p-2.5 ${
                        isOpen
                          ? "flex-[3.4]"
                          : "flex-[0.8] opacity-75 hover:opacity-100"
                      }`}
                    >
                      {isOpen ? (
                        <div className="h-full flex items-center justify-between gap-2 min-w-0">
                          <div className="min-w-0">
                            <span className="block font-heading text-xs sm:text-sm text-warm-white leading-tight truncate">
                              {item.title}
                            </span>
                            <span className="block font-sans text-[10px] text-lavender/90 mt-0.5 leading-snug">
                              {item.subtitle}
                            </span>
                          </div>
                          <img
                            src={item.chibi}
                            alt={item.title}
                            className="w-11 h-11 sm:w-14 sm:h-14 object-contain shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,0.5)]"
                          />
                        </div>
                      ) : (
                        <div className="h-full flex items-center justify-center">
                          <span
                            className="font-sans text-[9px] sm:text-[10px] uppercase tracking-widest text-warm-white/85 whitespace-nowrap"
                            style={{ writingMode: "vertical-rl" }}
                          >
                            {item.title}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 03. CARD-PIN STACKING EXPERIENCE SECTION ================= */}
      <section className="relative z-10 w-full bg-[#040714] pt-20 sm:pt-28 pb-24 px-4 sm:px-8 rounded-t-[40px] sm:rounded-t-[84px] border-t border-lavender/20 shadow-[0_-24px_80px_rgba(164,140,250,0.08)]">
        <div className="max-w-[960px] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-14 sm:mb-20">
            <span className="block font-sans text-xs uppercase tracking-[0.28em] text-lavender mb-2.5">
              My Experience
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl text-warm-white mb-3">
              The glow-up arc so far
            </h2>
            <p className="font-sans text-xs sm:text-sm text-cool-grey/65">
              Scroll to stack through every chapter.
            </p>
          </div>

          {/* Sticky Card-Pin Stack */}
          <div className="relative flex flex-col gap-8 sm:gap-10 pb-12">
            {JOURNEY_CARDS.map((card, idx) => (
              <div
                key={card.num}
                style={{
                  top: `${88 + idx * 22}px`,
                  zIndex: 10 + idx,
                }}
                className="sticky rounded-[28px] border border-lavender/25 bg-[#0A1026]/95 backdrop-blur-xl p-6 sm:p-9 shadow-[0_24px_70px_rgba(0,0,0,0.75)] transition-colors duration-300 hover:border-lavender/65"
              >
                {/* Top Glowing Edge Line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-lavender/80 to-transparent"
                />

                {/* Card Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 mb-5 border-b border-white/10">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-3 py-0.5 rounded-full bg-lavender/15 border border-lavender/35 font-sans text-[10px] uppercase tracking-[0.2em] text-lavender">
                        {card.num} • {card.type}
                      </span>
                      <span className="font-sans text-xs text-cool-grey/60">
                        {card.period}
                      </span>
                    </div>

                    <h3 className="font-heading text-xl sm:text-3xl text-warm-white leading-tight pt-1">
                      {card.role}
                    </h3>
                    <span className="block font-sans text-sm text-lavender/90 font-medium">
                      {card.company}
                    </span>
                  </div>

                  {/* Matching Chibi Badge */}
                  <img
                    src={card.chibi}
                    alt={card.role}
                    className="w-14 h-14 sm:w-16 sm:h-16 object-contain shrink-0 drop-shadow-[0_10px_20px_rgba(164,140,250,0.35)]"
                  />
                </div>

                {/* Bullet Points */}
                <ul className="space-y-2.5 mb-6">
                  {card.bullets.map((b) => (
                    <li
                      key={b}
                      className="font-sans text-xs sm:text-sm md:text-[15px] text-cool-grey/85 leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="text-lavender mt-1.5 text-[8px] shrink-0">
                        ●
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {/* Skill Tags */}
                <div className="flex flex-wrap gap-2">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-lg bg-midnight/90 border border-white/10 font-sans text-[11px] sm:text-xs text-cool-grey/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* ================= 04. TILTED POLAROID STACK + CHIBI STICKERS ================= */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-0 py-10 sm:py-14 mb-12">
            <div className="group relative w-[230px] sm:w-[265px] bg-[#ECEAF5] p-3 pb-9 rounded-lg shadow-[0_24px_60px_rgba(0,0,0,0.85)] -rotate-3 sm:-rotate-6 transition-transform duration-350 hover:rotate-0 hover:scale-105 hover:z-20">
              <div className="aspect-square w-full overflow-hidden rounded bg-midnight">
                <img
                  src="/assets/images/about-hero-portrait.png"
                  alt="Creative Realm Polaroid"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="block mt-3 font-sans text-xs font-medium text-midnight/80 text-center">
                Delusional Jungle Era ✦
              </span>
              <img
                src="/assets/chibi/Wink.webp"
                alt="Wink Chibi Sticker"
                className="absolute -bottom-4 -left-4 w-11 h-11 sm:w-12 sm:h-12 object-contain drop-shadow-md"
              />
            </div>

            <div className="group relative w-[230px] sm:w-[265px] bg-[#ECEAF5] p-3 pb-9 rounded-lg shadow-[0_24px_60px_rgba(0,0,0,0.85)] rotate-3 sm:rotate-6 sm:-ml-8 sm:mt-10 transition-transform duration-350 hover:rotate-0 hover:scale-105 hover:z-20">
              <div className="aspect-square w-full overflow-hidden rounded bg-midnight">
                <img
                  src="/assets/projects/samples/3.jpg"
                  alt="Design & Code Polaroid"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="block mt-3 font-sans text-xs font-medium text-midnight/80 text-center">
                3 AM Locked-In Builds ⚡
              </span>
              <img
                src="/assets/chibi/Magic.webp"
                alt="Magic Chibi Sticker"
                className="absolute -top-5 -right-4 w-11 h-11 sm:w-12 sm:h-12 object-contain drop-shadow-md"
              />
            </div>
          </div>

          {/* ================= 05. BOLD LUMINOUS CLOSING CTA ================= */}
          <div className="rounded-[28px] sm:rounded-[32px] bg-gradient-to-br from-lavender via-[#7C5CFF] to-indigo-deep p-6 sm:p-11 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_24px_80px_rgba(164,140,250,0.28)]">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 text-center sm:text-left">
              <img
                src="/assets/chibi/Happy.webp"
                alt="Happy Vishakha Chibi"
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.35)]"
              />
              <div>
                <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl text-warm-white leading-tight">
                  Wild projects start with one &ldquo;yo, let&apos;s build!&rdquo;
                </h2>
              </div>
            </div>

            <Link
              href="/#contact"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-midnight text-warm-white font-sans text-sm font-medium shadow-[0_10px_28px_rgba(0,0,0,0.4)] hover:scale-105 transition-transform"
            >
              <span>Hit me up</span>
              <span>↗</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}