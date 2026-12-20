"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ExperienceItem {
  id: number;
  period: string;
  role: string;
  company: string;
  description: string;
  highlights: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: 1,
    period: "2025 — Present",
    role: "Creative Developer & Designer",
    company: "Freelance / Independent Studio",
    description:
      "Designing and engineering high-impact web experiences, brand identities, and motion-driven portfolios for startups and creative brands.",
    highlights: ["Next.js & GSAP", "Brand Identity", "UI/UX Systems"],
  },
  {
    id: 2,
    period: "2024 — 2025",
    role: "UI/UX & Visual Designer",
    company: "Digital Agency / Client Projects",
    description:
      "Led mobile and web interface design, social media campaign visuals, and interactive Figma prototypes focused on conversion and storytelling.",
    highlights: ["Figma", "Mobile UI", "Visual Campaigns"],
  },
  {
    id: 3,
    period: "2023 — 2024",
    role: "Frontend & Motion Explorer",
    company: "Personal Labs & Collaborations",
    description:
      "Built responsive web interfaces, experimented with scroll-triggered choreography, and bridged the gap between graphic design and clean code.",
    highlights: ["Tailwind CSS", "Interactive Web", "Motion Design"],
  },
];

const JOURNEY_LANGUAGES = [
  { text: "Journey.", fontClass: "font-heading" },  // English
  { text: "सफ़र।", fontClass: "font-hindi" },       // Hindi
  { text: "Jornada.", fontClass: "font-heading" },  // Brazilian Portuguese
  { text: "軌跡。", fontClass: "font-jp" },         // Japanese
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const animatedWordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let wordInterval: ReturnType<typeof setInterval> | null = null;

    const ctx = gsap.context(() => {
      // 1. Header entrance
      gsap.fromTo(
        ".exp-header-stagger",
        { y: 30, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );

      // 2. Scroll-drawn vertical glowing timeline
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top center",
            ease: "none",
            scrollTrigger: {
              trigger: ".exp-timeline-wrapper",
              start: "top 70%",
              end: "bottom 75%",
              scrub: 0.8,
            },
          }
        );
      }

      // 3. Staggered card reveals
      gsap.utils.toArray<HTMLElement>(".exp-card").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 36, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              once: true,
            },
          }
        );
      });

      // 4. 4-Language Word Swap
      let langIndex = 0;
      const wordEl = animatedWordRef.current;

      if (wordEl) {
        wordInterval = setInterval(() => {
          const nextIndex = (langIndex + 1) % JOURNEY_LANGUAGES.length;
          const nextLang = JOURNEY_LANGUAGES[nextIndex];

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
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full bg-midnight text-warm-white py-24 lg:py-32 px-5 sm:px-8 lg:px-14 xl:pl-32 xl:pr-14 overflow-hidden"
    >
      {/* Ambient Glow */}
      <div
        aria-hidden="true"
        className="hero-ambient-glow pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] lg:w-[760px] lg:h-[760px] rounded-full opacity-45 z-0"
      />

      <div className="max-w-[1200px] w-full mx-auto relative z-10">
        {/* Header */}
        <div className="mb-14 lg:mb-20">
          <span className="exp-header-stagger inline-block font-sans text-xs sm:text-sm uppercase tracking-[0.22em] text-lavender mb-3">
            03 — Experience
          </span>

          <h2 className="exp-header-stagger font-heading text-[clamp(2.5rem,4.8vw,4.6rem)] leading-[1.08] tracking-[-0.01em] text-warm-white">
            <span className="inline-flex flex-wrap items-baseline gap-x-3.5">
              <span>My Creative</span>
              <span
                ref={animatedWordRef}
                className="purple-gradient-text font-heading inline-block will-change-transform"
              >
                Journey.
              </span>
            </span>
          </h2>
        </div>

        {/* Vertical Timeline */}
        <div className="exp-timeline-wrapper relative pl-7 sm:pl-10 lg:pl-0">
          {/* Background Static Rail */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[7px] sm:left-[11px] lg:left-1/2 lg:-translate-x-1/2 w-[2px] bg-cool-grey/12"
          />

          {/* Scroll-Animated Glowing Rail */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[7px] sm:left-[11px] lg:left-1/2 lg:-translate-x-1/2 w-[2px] bg-gradient-to-b from-lavender via-indigo-deep to-lavender shadow-[0_0_16px_rgba(164,140,250,0.65)]"
          />

          <div className="space-y-10 lg:space-y-14">
            {EXPERIENCES.map((exp, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={exp.id}
                  className={`exp-card relative flex flex-col lg:flex-row items-start lg:items-center ${
                    isLeft ? "lg:justify-start" : "lg:justify-end"
                  }`}
                >
                  {/* Timeline Node Dot */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[27px] sm:-left-[35px] lg:left-1/2 lg:-translate-x-1/2 top-6 lg:top-1/2 lg:-translate-y-1/2 w-4 h-4 rounded-full bg-midnight border-2 border-lavender shadow-[0_0_16px_rgba(164,140,250,0.9)] z-20"
                  />

                  {/* Glassmorphic Experience Card */}
                  <div
                    className={`glass-card w-full lg:w-[46%] rounded-[22px] p-6 sm:p-7 transition-all duration-300 hover:border-lavender/45 hover:shadow-[0_18px_50px_rgba(164,140,250,0.14)] ${
                      isLeft ? "lg:mr-auto" : "lg:ml-auto"
                    }`}
                  >
                    <span className="inline-block font-sans text-xs tracking-[0.16em] uppercase text-lavender mb-2">
                      {exp.period}
                    </span>

                    <h3 className="font-heading text-[clamp(1.35rem,2vw,1.75rem)] leading-snug text-warm-white">
                      {exp.role}
                    </h3>

                    <p className="font-sans text-sm text-cool-grey/60 mb-4">
                      {exp.company}
                    </p>

                    <p className="font-sans text-sm sm:text-[15px] text-cool-grey/80 leading-relaxed mb-5">
                      {exp.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {exp.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-lavender/10 border border-lavender/25 font-sans text-xs text-lavender"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}