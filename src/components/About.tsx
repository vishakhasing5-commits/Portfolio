"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ONE_LANGUAGES = [
  { text: "One", fontClass: "font-heading" }, // English (Aseno)
  { text: "एक", fontClass: "font-hindi" },    // Hindi (Aakar)
  { text: "Um", fontClass: "font-heading" },  // Brazilian Portuguese (Aseno)
  { text: "一つ", fontClass: "font-jp" },     // Japanese (Naganoshi)
];

type ToolId =
  | "ps"
  | "ai"
  | "figma"
  | "php"
  | "blender"
  | "pr"
  | "ae"
  | "nextjs";

interface FloatingTool {
  id: ToolId;
  name: string;
  glow: string;
  rotate: number;
  depth: number;
  desktopPos: string;
}

const FLOATING_TOOLS: FloatingTool[] = [
  // Left Flank
  {
    id: "ae",
    name: "After Effects",
    glow: "rgba(153, 153, 255, 0.32)",
    rotate: -10,
    depth: 18,
    desktopPos: "top-[8%] left-[8%] xl:left-[12%]",
  },
  {
    id: "nextjs",
    name: "Next.js",
    glow: "rgba(248, 248, 251, 0.22)",
    rotate: 8,
    depth: 16,
    desktopPos: "top-[32%] left-[3%] xl:left-[6%]",
  },
  {
    id: "pr",
    name: "Premiere Pro",
    glow: "rgba(153, 153, 255, 0.3)",
    rotate: 10,
    depth: 24,
    desktopPos: "top-[56%] left-[8%] xl:left-[12%]",
  },
  {
    id: "ps",
    name: "Photoshop",
    glow: "rgba(49, 168, 255, 0.35)",
    rotate: -14,
    depth: 20,
    desktopPos: "bottom-[12%] left-[4%] xl:left-[8%]",
  },

  // Right Flank
  {
    id: "ai",
    name: "Illustrator",
    glow: "rgba(255, 154, 0, 0.35)",
    rotate: 14,
    depth: 22,
    desktopPos: "top-[8%] right-[10%] xl:right-[14%]",
  },
  {
    id: "figma",
    name: "Figma",
    glow: "rgba(162, 89, 255, 0.35)",
    rotate: -8,
    depth: 26,
    desktopPos: "top-[34%] right-[3%] xl:right-[6%]",
  },
  {
    id: "php",
    name: "PHP",
    glow: "rgba(119, 123, 180, 0.35)",
    rotate: 6,
    depth: 18,
    desktopPos: "top-[58%] right-[9%] xl:right-[13%]",
  },
  {
    id: "blender",
    name: "Blender",
    glow: "rgba(234, 118, 0, 0.35)",
    rotate: -12,
    depth: 22,
    desktopPos: "bottom-[12%] right-[4%] xl:right-[8%]",
  },
];

function ToolIcon({ id }: { id: ToolId }) {
  switch (id) {
    case "ps":
      return (
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#001E36] border border-[#31A8FF]/60 flex items-center justify-center font-sans font-bold text-lg sm:text-xl text-[#31A8FF] tracking-tight">
          Ps
        </div>
      );
    case "ai":
      return (
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#330000] border border-[#FF9A00]/60 flex items-center justify-center font-sans font-bold text-lg sm:text-xl text-[#FF9A00] tracking-tight">
          Ai
        </div>
      );
    case "pr":
      return (
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#00005B] border border-[#9999FF]/60 flex items-center justify-center font-sans font-bold text-lg sm:text-xl text-[#9999FF] tracking-tight">
          Pr
        </div>
      );
    case "ae":
      return (
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#00005B] border border-[#9999FF]/60 flex items-center justify-center font-sans font-bold text-lg sm:text-xl text-[#9999FF] tracking-tight">
          Ae
        </div>
      );
    case "figma":
      return (
        <svg className="w-10 h-10 sm:w-11 sm:h-11" viewBox="0 0 38 57" fill="none">
          <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
          <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83" />
          <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
          <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
          <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
        </svg>
      );
    case "php":
      return (
        <div className="px-3.5 py-2 rounded-full bg-[#777BB4]/90 border border-[#B0B3D6]/50 flex items-center justify-center font-sans font-bold italic text-base sm:text-lg text-[#070C1E] tracking-tight">
          php
        </div>
      );
    case "blender":
      return (
        <svg className="w-11 h-11 sm:w-12 sm:h-12" viewBox="0 0 64 64" fill="none">
          <path
            d="M36.8 18.2L26.5 10.5C25.1 9.5 23.1 9.8 22.1 11.2C21.1 12.6 21.4 14.6 22.8 15.6L28.8 20H14.5C12.7 20 11.2 21.5 11.2 23.3C11.2 25.1 12.7 26.6 14.5 26.6H23.6L11.8 36.4C10.4 37.5 10.2 39.6 11.4 41C12.6 42.4 14.6 42.6 16 41.4L24.5 34.4C24.7 42.6 31.4 49.2 39.7 49.2C48.1 49.2 55 42.4 55 34C55 26.2 49.1 19.7 41.5 18.8L36.8 18.2Z"
            fill="#EA7600"
          />
          <circle cx="39.7" cy="34" r="9.5" fill="#070C1E" />
          <circle cx="39.7" cy="34" r="5.6" fill="#265787" />
        </svg>
      );
    case "nextjs":
      return (
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#070C1E] border border-warm-white/40 flex items-center justify-center">
          <svg className="w-7 h-7 text-warm-white" viewBox="0 0 24 24" fill="none">
            <path
              d="M7 17V7L18.5 20.5"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M17 7V13.5"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );
  }
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const animatedOneRef = useRef<HTMLSpanElement>(null);
  const toolRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let wordInterval: ReturnType<typeof setInterval> | null = null;
    let handleMouseMove: ((e: MouseEvent) => void) | null = null;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });

      tl.fromTo(
        ".about-orb-reveal",
        { scale: 0.85, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.95, ease: "power3.out" }
      )
        .fromTo(
          ".about-portrait-reveal",
          { y: 32, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.95, ease: "power3.out" },
          "-=0.7"
        )
        .fromTo(
          ".about-text-reveal",
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.85, stagger: 0.12, ease: "power3.out" },
          "-=0.6"
        )
        .fromTo(
          ".about-tool-float",
          { scale: 0.72, y: 20, autoAlpha: 0 },
          {
            scale: 1,
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
            stagger: 0.07,
            ease: "back.out(1.6)",
          },
          "-=0.6"
        );

      gsap.to(".about-tool-inner", {
        y: "-=9",
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: { each: 0.28, from: "random" },
      });

      gsap.to(".about-orbital-ring", {
        rotation: 360,
        duration: 36,
        repeat: -1,
        ease: "none",
      });

      if (window.matchMedia("(min-width: 1024px)").matches) {
        const quickSetters = FLOATING_TOOLS.map((tool, i) => {
          const el = toolRefs.current[i];
          if (!el) return null;
          return {
            depth: tool.depth,
            x: gsap.quickTo(el, "x", { duration: 0.85, ease: "power3.out" }),
            y: gsap.quickTo(el, "y", { duration: 0.85, ease: "power3.out" }),
          };
        });

        handleMouseMove = (e: MouseEvent) => {
          const normX = (e.clientX / window.innerWidth - 0.5) * 2;
          const normY = (e.clientY / window.innerHeight - 0.5) * 2;

          quickSetters.forEach((setter) => {
            if (!setter) return;
            setter.x(normX * -setter.depth);
            setter.y(normY * -setter.depth);
          });
        };

        window.addEventListener("mousemove", handleMouseMove);
      }

      let langIndex = 0;
      const wordEl = animatedOneRef.current;

      if (wordEl) {
        wordInterval = setInterval(() => {
          const nextIndex = (langIndex + 1) % ONE_LANGUAGES.length;
          const nextLang = ONE_LANGUAGES[nextIndex];

          gsap.to(wordEl, {
            y: -14,
            autoAlpha: 0,
            filter: "blur(6px)",
            duration: 0.35,
            ease: "power2.in",
            onComplete: () => {
              wordEl.textContent = nextLang.text;
              wordEl.classList.remove("font-heading", "font-hindi", "font-jp");
              wordEl.classList.add(nextLang.fontClass);

              gsap.fromTo(
                wordEl,
                { y: 14, autoAlpha: 0, filter: "blur(6px)" },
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
    }, sectionRef);

    return () => {
      if (wordInterval) clearInterval(wordInterval);
      if (handleMouseMove)
        window.removeEventListener("mousemove", handleMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-midnight pt-[88px] pb-10 lg:pt-[92px] lg:pb-12 px-5 sm:px-8 lg:px-14"
    >
      {/* Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="hero-ambient-glow pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] lg:w-[820px] lg:h-[820px] rounded-full opacity-65 z-0"
      />

      {/* Unified Centered Container */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto flex flex-col items-center justify-center">
        {/* ================= DESKTOP FLOATING TOOL TILES ================= */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none z-30">
          {FLOATING_TOOLS.map((tool, idx) => (
            <div
              key={tool.id}
              ref={(el) => {
                toolRefs.current[idx] = el;
              }}
              className={`about-tool-float absolute pointer-events-auto will-change-transform ${tool.desktopPos}`}
            >
              <div
                className="about-tool-inner group relative p-2.5 rounded-2xl glass-card transition-all duration-300 hover:scale-110 hover:border-lavender/60 cursor-pointer"
                style={{
                  transform: `rotate(${tool.rotate}deg)`,
                  boxShadow: `0 12px 32px ${tool.glow}`,
                }}
              >
                <ToolIcon id={tool.id} />

                <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-9 px-2.5 py-1 rounded-lg bg-midnight/95 border border-lavender/40 font-sans text-[11px] font-medium text-warm-white whitespace-nowrap opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
                  {tool.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* ================= CENTER STAGE: ORB + PORTRAIT ================= */}
        <div className="relative w-full max-w-[680px] flex flex-col items-center justify-center">
          {/* Portrait & Orb Frame */}
          <div className="relative w-full h-[330px] sm:h-[400px] lg:h-[min(60vh,500px)] flex items-end justify-center">
            {/* Outer Rotating Dashed Orbital Ring */}
            <div
              aria-hidden="true"
              className="about-orbital-ring pointer-events-none absolute bottom-[-24px] left-1/2 -translate-x-1/2 w-[300px] h-[300px] sm:w-[390px] sm:h-[390px] lg:w-[480px] lg:h-[480px] rounded-full border border-dashed border-lavender/20 z-0"
            />

            {/* Main Luminous Purple Orb (Masked at bottom for seamless blend) */}
            <div
              aria-hidden="true"
              className="about-orb-reveal pointer-events-none absolute bottom-[-16px] left-1/2 -translate-x-1/2 w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] lg:w-[420px] lg:h-[420px] rounded-full z-0 will-change-transform"
              style={{
                background:
                  "radial-gradient(circle at 50% 22%, #C4B5FD 0%, #A48CFA 32%, #2B2692 78%, #070C1E 100%)",
                boxShadow:
                  "0 0 100px rgba(164, 140, 250, 0.36), inset 0 12px 40px rgba(248, 248, 251, 0.25)",
                maskImage: "linear-gradient(to bottom, black 55%, transparent 96%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 96%)",
              }}
            />

            {/* Centered Portrait Image (Masked directly so ONLY the bottom cut fades cleanly) */}
            <div
              className="about-portrait-reveal relative w-[270px] sm:w-[340px] lg:w-[420px] h-full flex items-end justify-center z-10 will-change-transform"
              style={{
                maskImage: "linear-gradient(to bottom, black 66%, transparent 98%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 66%, transparent 98%)",
              }}
            >
              <img
                src="/assets/images/fingersOnFace.png"
                alt="Vishakha Portrait"
                className="w-full h-full object-contain object-bottom drop-shadow-[0_20px_45px_rgba(7,12,30,0.85)]"
              />
            </div>
          </div>

          {/* ================= HEADLINE & SHORT BIO ================= */}
          <div className="relative z-20 -mt-14 sm:-mt-16 lg:-mt-20 w-full text-center px-2">
            <h2 className="about-text-reveal font-heading text-[clamp(2.25rem,5.2vw,4.7rem)] leading-[1.03] tracking-[-0.015em] text-warm-white drop-shadow-[0_8px_24px_rgba(7,12,30,0.95)]">
              <span className="block">Not Limited</span>
              <span className="inline-flex flex-wrap items-baseline justify-center gap-x-3 sm:gap-x-4">
                <span>By</span>
                <span
                  ref={animatedOneRef}
                  className="purple-gradient-text font-heading inline-block will-change-transform"
                >
                  One
                </span>
                <span>Craft.</span>
              </span>
            </h2>

            <p className="about-text-reveal font-sans text-center text-cool-grey/80 text-sm sm:text-[15px] lg:text-base max-w-[520px] mx-auto leading-relaxed mt-3.5">
              I blend strategy, visual design, motion, and clean code to build
              digital identities and web experiences people remember.
            </p>
          </div>

          {/* ================= MOBILE & TABLET TOOL DOCK (<lg) ================= */}
          <div className="about-text-reveal relative z-20 flex lg:hidden flex-wrap items-center justify-center gap-2 mt-6 max-w-[440px]">
            {FLOATING_TOOLS.map((tool) => (
              <div
                key={tool.id}
                className="glass-card p-1.5 rounded-2xl flex items-center gap-2 pr-3"
                style={{ boxShadow: `0 6px 18px ${tool.glow}` }}
              >
                <div className="scale-85 origin-center">
                  <ToolIcon id={tool.id} />
                </div>
                <span className="font-sans text-xs font-medium text-warm-white/90">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}