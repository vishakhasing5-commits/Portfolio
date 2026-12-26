"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

// Set to true before final deployment so it only plays once per browser session
const PLAY_ONCE_PER_SESSION = false;
const STRIP_COUNT = 5;

const MILESTONES = [
  {
    target: 25,
    greeting: "HELLO",
    image: "/assets/Chibi/Wave.webp",
    alt: "Vishakha Wave Chibi",
  },
  {
    target: 50,
    greeting: "नमस्ते",
    image: "/assets/Chibi/Run.webp",
    alt: "Vishakha Run Chibi",
  },
  {
    target: 75,
    greeting: "OLÁ",
    image: "/assets/Chibi/Magic.webp",
    alt: "Vishakha Magic Chibi",
  },
  {
    target: 100,
    greeting: "こんにちは",
    image: "/assets/Chibi/Happy.webp",
    alt: "Vishakha Happy Chibi",
  },
];

export default function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const bgTextRef = useRef<HTMLSpanElement>(null);
  const frontImgRef = useRef<HTMLImageElement>(null);

  const [isVisible, setIsVisible] = useState(true);
  const [milestoneIdx, setMilestoneIdx] = useState(0);

  // 1. Luxury-Paced Stepped Milestone Timeline + Staggered Strips Outro
  useEffect(() => {
    if (
      PLAY_ONCE_PER_SESSION &&
      typeof window !== "undefined" &&
      sessionStorage.getItem("vishakha_loaded")
    ) {
      setIsVisible(false);
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    MILESTONES.forEach((m) => {
      const img = new Image();
      img.src = m.image;
    });

    const progress = { val: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = originalOverflow;
          if (PLAY_ONCE_PER_SESSION) {
            sessionStorage.setItem("vishakha_loaded", "true");
          }
          setIsVisible(false);
        },
      });

      // Step through each 25% milestone
      MILESTONES.forEach((m, idx) => {
        tl.call(() => setMilestoneIdx(idx));

        tl.to(progress, {
          val: m.target,
          duration: 1.15,
          ease: "power2.inOut",
          onUpdate: () => {
            const current = Math.round(progress.val);
            if (percentRef.current) {
              percentRef.current.textContent = `${String(current).padStart(2, "0")}%`;
            }
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${current / 100})`;
            }
          },
        });

        // Breathing pause at each milestone
        tl.to({}, { duration: idx === MILESTONES.length - 1 ? 0.65 : 0.55 });
      });

      // 1. Fade & lift stage content out cleanly
      tl.to(".preloader-stage", {
        y: -36,
        autoAlpha: 0,
        duration: 0.55,
        ease: "power3.in",
      });

      // 2. Vertical strips slide up one-by-one to reveal the site
      tl.to(
        ".preloader-strip",
        {
          yPercent: -100,
          duration: 0.85,
          stagger: 0.09,
          ease: "expo.inOut",
        },
        "-=0.15"
      );
    }, containerRef);

    return () => {
      document.body.style.overflow = originalOverflow;
      ctx.revert();
    };
  }, []);

  // 2. Milestone Triggered Reveals (Glowing Text + Front Chibi Slide-Up)
  useEffect(() => {
    if (!isVisible) return;

    if (bgTextRef.current) {
      gsap.fromTo(
        bgTextRef.current,
        {
          yPercent: 45,
          scale: 0.92,
          opacity: 0,
          clipPath: "inset(100% 0% 0% 0%)",
        },
        {
          yPercent: 0,
          scale: 1,
          opacity: 0.88,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.95,
          ease: "power3.out",
        }
      );
    }

    if (frontImgRef.current) {
      gsap.fromTo(
        frontImgRef.current,
        {
          yPercent: 100,
          autoAlpha: 0,
          scale: 0.88,
        },
        {
          yPercent: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 1.0,
          ease: "power3.out",
        }
      );
    }
  }, [milestoneIdx, isVisible]);

  if (!isVisible) return null;

  const current = MILESTONES[milestoneIdx];

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[99999] w-screen h-[100dvh] flex flex-col justify-between bg-transparent text-warm-white px-5 sm:px-10 py-8 sm:py-10 overflow-hidden select-none"
    >
      {/* STAGGERED VERTICAL STRIPS BACKDROP (SLIDE UP ONE-BY-ONE ON OUTRO) */}
      <div className="pointer-events-none absolute inset-0 z-0 flex w-full h-full">
        {Array.from({ length: STRIP_COUNT }).map((_, i) => (
          <div
            key={i}
            className="preloader-strip flex-1 h-full bg-[#070C1E] -mr-px last:mr-0 will-change-transform"
          />
        ))}
      </div>

      {/* CENTER STAGE: GLOWING BOLD TEXT + FRONT SLIDE-UP CHIBI */}
      <div className="preloader-stage relative z-10 flex-1 min-h-0 flex items-center justify-center w-full">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden px-4">
          <span
            ref={bgTextRef}
            style={{
              textShadow:
                "0 0 14px rgba(164, 140, 250, 0.85), 0 0 38px rgba(164, 140, 250, 0.45), 0 0 72px rgba(164, 140, 250, 0.22)",
            }}
            className="font-heading font-extrabold text-[clamp(3rem,15.5vw,14.5rem)] leading-none tracking-[-0.03em] text-center whitespace-nowrap text-[#DDD3FF] will-change-[transform,opacity,clip-path]"
          >
            {current.greeting}
          </span>
        </div>

        <div className="relative z-20 w-[195px] h-[195px] sm:w-[270px] sm:h-[270px] md:w-[320px] md:h-[320px] overflow-hidden flex items-end justify-center">
          <img
            ref={frontImgRef}
            src={current.image}
            alt={current.alt}
            className="w-full h-full object-contain drop-shadow-[0_22px_45px_rgba(7,12,30,0.9)] will-change-transform"
          />
        </div>
      </div>

      {/* BOTTOM 100% PROGRESS BAR (SINGLE RIGHT-ALIGNED COUNTER) */}
      <div className="preloader-stage relative z-20 w-full max-w-[1280px] mx-auto space-y-3 shrink-0">
        <div className="flex justify-end">
          <span
            ref={percentRef}
            style={{
              textShadow:
                "0 0 12px rgba(164, 140, 250, 0.8), 0 0 28px rgba(164, 140, 250, 0.4)",
            }}
            className="font-heading font-bold text-3xl sm:text-5xl text-warm-white tabular-nums leading-none"
          >
            00%
          </span>
        </div>

        <div className="relative w-full h-[3px] rounded-full bg-white/10 overflow-hidden">
          <div
            ref={progressBarRef}
            className="w-full h-full origin-left scale-x-0 bg-gradient-to-r from-lavender via-[#C4B5FD] to-indigo-deep shadow-[0_0_18px_rgba(164,140,250,0.85)]"
          />
          <span className="absolute top-0 left-1/4 w-[2px] h-full bg-[#070C1E]" />
          <span className="absolute top-0 left-2/4 w-[2px] h-full bg-[#070C1E]" />
          <span className="absolute top-0 left-3/4 w-[2px] h-full bg-[#070C1E]" />
        </div>
      </div>
    </div>
  );
}