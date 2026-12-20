"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const FLOATING_CARDS = [
  {
    title: "Zenitsu Agatsuma",
    lines: ["Speed.", "Focus.", "Protect what matters."],
    position:
      "top-[2%] left-[0%] sm:left-[2%] w-[148px] sm:w-[175px] lg:top-[14%] lg:left-[2%] xl:left-[4%] lg:w-[195px]",
  },
  {
    title: "Football",
    lines: ["Teamwork.", "Discipline.", "Strategy.", "Consistency."],
    position:
      "top-[21%] right-[0%] sm:right-[2%] w-[132px] sm:w-[155px] lg:top-[38%] lg:right-[0%] xl:right-[2%] lg:w-[175px]",
  },
  {
    title: "Movie & Series",
    lines: ["Stories inspire me.", "Cinematic vision drives my design."],
    position:
      "bottom-[14%] left-[0%] sm:left-[2%] w-[148px] sm:w-[175px] lg:bottom-[15%] lg:left-[-4%] xl:left-[0%] lg:w-[195px]",
  },
  {
    title: "Always Learning",
    lines: [
      "Curious by nature.",
      "Learning by choice.",
      "Growing by habit.",
    ],
    position:
      "bottom-[4%] right-[0%] sm:right-[2%] w-[148px] sm:w-[175px] lg:bottom-[3%] lg:right-[2%] xl:right-[4%] lg:w-[195px]",
  },
];

const LIMIT_LANGUAGES = [
  { text: "Limits.", fontClass: "font-heading" },  // English (Aseno)
  { text: "सीमाएँ।", fontClass: "font-hindi" },    // Hindi (Aakar)
  { text: "Limites.", fontClass: "font-heading" }, // Brazilian Portuguese (Aseno)
  { text: "限界。", fontClass: "font-jp" },         // Japanese (Naganoshi)
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const animatedWordRef = useRef<HTMLSpanElement>(null);
  const [showNamePopup, setShowNamePopup] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let wordInterval: ReturnType<typeof setInterval> | null = null;
    let handleMouseMove: ((e: MouseEvent) => void) | null = null;

    const ctx = gsap.context(() => {
      // 1. Entrance Timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-stagger",
        { y: 28, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.95,
          stagger: 0.12,
          delay: 0.15,
        }
      )
        .fromTo(
          ".hero-portrait",
          { scale: 0.95, y: 24, autoAlpha: 0 },
          { scale: 1, y: 0, autoAlpha: 1, duration: 1.15, ease: "power2.out" },
          "-=0.75"
        )
        .fromTo(
          ".floating-card",
          { y: 20, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.85, stagger: 0.1 },
          "-=0.7"
        );

      // 2. Continuous Subtle Floating Loop on Glass Cards
      gsap.to(".floating-card", {
        y: "-=8",
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: { each: 0.35, from: "random" },
      });

      // 3. Scroll-Based Parallax Effect
      const scrollParallaxConfig = {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1.2,
      };

      gsap.to(".hero-kanji", {
        y: 110,
        ease: "none",
        scrollTrigger: scrollParallaxConfig,
      });

      gsap.to(".hero-arc-layer", {
        y: 60,
        ease: "none",
        scrollTrigger: scrollParallaxConfig,
      });

      gsap.to(".hero-portrait", {
        y: 32,
        ease: "none",
        scrollTrigger: scrollParallaxConfig,
      });

      gsap.to(".hero-left-col", {
        y: -28,
        ease: "none",
        scrollTrigger: scrollParallaxConfig,
      });

      // 4. Subtle Cursor Parallax (Desktop Only)
      if (window.matchMedia("(min-width: 1024px)").matches) {
        const arcX = gsap.quickTo(".hero-arc-layer", "x", {
          duration: 0.85,
          ease: "power3.out",
        });
        const arcY = gsap.quickTo(".hero-arc-layer", "y", {
          duration: 0.85,
          ease: "power3.out",
        });
        const portraitX = gsap.quickTo(".hero-portrait", "x", {
          duration: 0.9,
          ease: "power3.out",
        });
        const cardsX = gsap.quickTo(".floating-card", "x", {
          duration: 0.75,
          ease: "power3.out",
        });

        handleMouseMove = (e: MouseEvent) => {
          const normX = (e.clientX / window.innerWidth - 0.5) * 2;
          const normY = (e.clientY / window.innerHeight - 0.5) * 2;

          arcX(normX * -20);
          arcY(normY * -14);
          portraitX(normX * 12);
          cardsX(normX * -14);
        };

        window.addEventListener("mousemove", handleMouseMove);
      }

      // 5. 4-Language Word Swap Animation on Purple Gradient Text
      let langIndex = 0;
      const wordEl = animatedWordRef.current;

      if (wordEl) {
        wordInterval = setInterval(() => {
          const nextIndex = (langIndex + 1) % LIMIT_LANGUAGES.length;
          const nextLang = LIMIT_LANGUAGES[nextIndex];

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
    }, heroRef);

    return () => {
      if (wordInterval) clearInterval(wordInterval);
      if (handleMouseMove)
        window.removeEventListener("mousemove", handleMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen w-full flex items-center overflow-hidden bg-midnight pt-[82px] lg:pt-[90px] pb-14 px-5 sm:px-8 lg:px-14 xl:pl-32 xl:pr-14"
    >
      {/* Vertical Japanese Kanji Watermark (Desktop Right) */}
      <div
        aria-hidden="true"
        className="hero-kanji hidden lg:flex font-jp pointer-events-none select-none absolute right-[2%] lg:right-[3%] top-[14%] flex-col items-center text-warm-white/[0.05] text-[clamp(90px,13vw,200px)] leading-[0.95] z-0 will-change-transform"
      >
        <span>鬼</span>
        <span>滅</span>
        <span>の</span>
        <span>刃</span>
      </div>

      {/* Main Responsive Layout */}
      <div className="max-w-[1440px] w-full mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-4 relative z-10">
        {/* ================= LEFT COLUMN (CONTENT) ================= */}
        <div className="hero-left-col w-full lg:w-[48%] flex flex-col justify-center items-start z-20 will-change-transform">
          {/* Greeting + Interactive Japanese Name Pop-up */}
          <div className="hero-stagger flex items-center gap-2.5 mb-3">
            <span className="font-sans text-warm-white text-[clamp(1rem,1.25vw,1.2rem)] font-medium tracking-wide">
              Hi, I&apos;m
            </span>

            {/* Interactive Trigger for "Vishakha" Pop-up */}
            <div
              className="relative inline-flex items-center"
              onMouseEnter={() => setShowNamePopup(true)}
              onMouseLeave={() => setShowNamePopup(false)}
            >
              <button
                type="button"
                onClick={() => setShowNamePopup((prev) => !prev)}
                aria-label="Pronunciation: Vishakha"
                className="font-jp text-lavender text-[clamp(1rem,1.25vw,1.2rem)] tracking-[0.16em] cursor-pointer underline decoration-lavender/40 decoration-dotted underline-offset-4 transition-colors duration-300 hover:text-warm-white focus:outline-none"
              >
                ヴィシャカ
              </button>

              {/* Pop-up Tooltip */}
              <div
                role="tooltip"
                className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-2.5 px-3.5 py-1.5 rounded-lg bg-midnight/95 border border-lavender/50 backdrop-blur-md shadow-[0_8px_24px_rgba(164,140,250,0.28)] whitespace-nowrap pointer-events-none transition-all duration-250 z-30 ${
                  showNamePopup
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-1.5 scale-95"
                }`}
              >
                <span className="font-sans text-xs sm:text-[13px] font-medium text-warm-white tracking-wide">
                  Vishakha
                </span>
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 -translate-x-1/2 top-full w-2 h-2 -mt-1 rotate-45 bg-midnight border-r border-b border-lavender/50"
                />
              </div>
            </div>
          </div>

          {/* Main Heading (Aseno + 4-Language Animated Gradient Word) */}
          <h1 className="hero-stagger font-heading text-[clamp(2.65rem,4.9vw,5.2rem)] leading-[1.08] tracking-[-0.01em] text-warm-white mb-5">
            <span className="block mb-1">Creative</span>
            <span className="inline-flex flex-wrap lg:flex-nowrap items-baseline gap-x-3">
              <span>Without</span>
              <span
                ref={animatedWordRef}
                className="purple-gradient-text font-heading inline-block will-change-transform"
              >
                Limits.
              </span>
            </span>
          </h1>

          {/* Bio Paragraph (Aileron + Cool Grey) */}
          <p className="hero-stagger font-sans text-cool-grey/85 text-[clamp(0.95rem,1.1vw,1.08rem)] max-w-[460px] leading-[1.6] mb-7">
            I blend strategy, design, code, motion, and storytelling to build
            brands that people remember—not just websites they visit.
          </p>

          {/* CTA: Explore Projects */}
          <div className="hero-stagger">
            <a
              href="#showcase"
              className="group inline-flex items-center gap-2.5 text-warm-white text-[clamp(1rem,1.15vw,1.12rem)] font-medium relative pb-3 transition-colors duration-300 hover:text-lavender"
            >
              <span className="font-sans tracking-wide">Explore Projects</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-lavender transition-transform duration-300 group-hover:translate-x-1.5"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 w-full h-[2.5px] bg-gradient-to-r from-lavender via-indigo-deep to-transparent rounded-full"
              />
            </a>
          </div>

          {/* Bottom Scroll Down Chevron (Desktop) */}
          <div className="hero-stagger hidden lg:block mt-12 xl:mt-16">
            <a
              href="#about"
              aria-label="Scroll to About Section"
              className="inline-flex items-center justify-center text-lavender/80 hover:text-lavender transition-transform duration-300 hover:translate-y-1"
            >
              <svg
                width="34"
                height="34"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-bounce"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </a>
          </div>
        </div>

        {/* ================= RIGHT / TOP STAGE (PORTRAIT + PURPLE ARC + CARDS) ================= */}
        <div className="w-full max-w-[430px] sm:max-w-[540px] md:max-w-[620px] lg:max-w-none lg:w-[52%] relative flex items-end justify-center h-[410px] sm:h-[490px] md:h-[540px] lg:h-[min(85vh,760px)]">
          {/* Glowy Purple Arc Behind Portrait */}
          <div
            aria-hidden="true"
            className="hero-arc-layer hero-purple-arc pointer-events-none absolute left-1/2 -translate-x-1/2 top-[34%] sm:top-[32%] lg:top-1/2 lg:-translate-y-1/2 w-[140%] sm:w-[130%] aspect-square lg:w-[480px] lg:h-[480px] xl:w-[550px] xl:h-[550px] rounded-full z-0 will-change-transform"
            style={{
              maskImage: "linear-gradient(to bottom, black 62%, transparent 98%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 62%, transparent 98%)",
            }}
          />

          {/* Soft Ambient Outer Glow */}
          <div
            aria-hidden="true"
            className="hero-arc-layer hero-ambient-glow pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] sm:w-[480px] sm:h-[480px] lg:w-[640px] lg:h-[640px] rounded-full z-0 will-change-transform"
          />

          {/* Main Portrait Image (Masked directly so ONLY the bottom cut fades cleanly) */}
          <div
            className="hero-portrait relative w-[265px] sm:w-[340px] md:w-[380px] lg:w-[520px] xl:w-[600px] 2xl:w-[660px] h-[355px] sm:h-[430px] md:h-[475px] lg:h-[78vh] xl:h-[84vh] max-h-[820px] flex items-end justify-center z-10 will-change-transform"
            style={{
              maskImage: "linear-gradient(to bottom, black 68%, transparent 98%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 68%, transparent 98%)",
            }}
          >
            <img
              src="/assets/images/holdingIPad.png"
              alt="Vishakha Portrait"
              className="w-full h-full object-contain object-bottom drop-shadow-[0_20px_40px_rgba(7,12,30,0.9)]"
            />
          </div>

          {/* 4 Floating Glass Cards Positioned Around Portrait on ALL Screen Sizes */}
          {FLOATING_CARDS.map((card) => (
            <div
              key={card.title}
              className={`glass-card floating-card absolute rounded-xl p-3 sm:p-3.5 lg:p-4 transition-colors duration-300 hover:border-lavender/45 z-20 will-change-transform ${card.position}`}
            >
              <h3 className="font-sans text-warm-white text-[12px] sm:text-[13px] lg:text-sm font-medium tracking-wide mb-1">
                {card.title}
              </h3>
              <p className="font-sans text-cool-grey/70 text-[10px] sm:text-[11px] lg:text-xs leading-[1.45] sm:leading-[1.55]">
                {card.lines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}