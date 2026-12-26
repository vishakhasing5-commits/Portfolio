"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type HobbyType = "lightning" | "football" | "movie" | "learning";

interface LangTitle {
  text: string;
  fontClass: string;
}

interface FloatingProject {
  id: string;
  title: string;
  tag: string;
  image: string;
  positionClass: string;
  rotate: number;
  speedOffset: number;
}

interface FloatingHobby {
  type: HobbyType;
  positionClass: string;
  rotate: number;
  speedOffset: number;
}

interface SkillChapter {
  id: string;
  number: string;
  label: string;
  bgColor: string;
  glowColor: string;
  titles: LangTitle[];
  projects: FloatingProject[];
  hobbies: FloatingHobby[];
}

const CHAPTERS: SkillChapter[] = [
  {
    id: "branding",
    number: "01",
    label: "Visual Archive",
    bgColor: "#070C1E",
    glowColor: "rgba(164, 140, 250, 0.25)",
    titles: [
      { text: "Visual\nArchive", fontClass: "font-heading" },
      { text: "विजुअल\nआर्काइव", fontClass: "font-hindi" },
      { text: "Arquivo\nVisual", fontClass: "font-heading" },
      { text: "ビジュアル\nアーカイブ", fontClass: "font-jp" },
    ],
    projects: [
      {
        id: "b1",
        title: "Aura Identity",
        tag: "Branding",
        image: "/assets/Projects/samples/1.jpg",
        positionClass: "left-[5%] sm:left-[8%] lg:left-[10%]",
        rotate: -5,
        speedOffset: 0,
      },
      {
        id: "b2",
        title: "Scroll-Stopper",
        tag: "Campaign",
        image: "/assets/Projects/samples/2.jpg",
        positionClass: "right-[5%] sm:right-[8%] lg:right-[10%]",
        rotate: 4,
        speedOffset: 0.22,
      },
      {
        id: "b3",
        title: "Packaging Art",
        tag: "Print",
        image: "/assets/Projects/samples/3.jpg",
        positionClass: "left-[16%] sm:left-[24%] lg:left-[28%]",
        rotate: -3,
        speedOffset: 0.44,
      },
    ],
    hobbies: [
      { type: "lightning", positionClass: "right-[10%] lg:right-[16%]", rotate: 12, speedOffset: 0.1 },
      { type: "learning", positionClass: "left-[8%] lg:left-[14%]", rotate: -14, speedOffset: 0.34 },
    ],
  },
  {
    id: "uiux",
    number: "02",
    label: "UI / UX Craft",
    bgColor: "#140B29",
    glowColor: "rgba(192, 132, 252, 0.24)",
    titles: [
      { text: "Interface\nDesign", fontClass: "font-heading" },
      { text: "इंटरफ़ेस\nडिज़ाइन", fontClass: "font-hindi" },
      { text: "Design de\nInterface", fontClass: "font-heading" },
      { text: "インターフェース\nデザイン", fontClass: "font-jp" },
    ],
    projects: [
      {
        id: "u1",
        title: "Guardian App",
        tag: "Mobile UI",
        image: "/assets/Projects/samples/4.jpg",
        positionClass: "left-[6%] sm:left-[10%] lg:left-[12%]",
        rotate: 4,
        speedOffset: 0,
      },
      {
        id: "u2",
        title: "Design System",
        tag: "Figma",
        image: "/assets/Projects/samples/5.jpg",
        positionClass: "right-[6%] sm:right-[10%] lg:right-[12%]",
        rotate: -4,
        speedOffset: 0.22,
      },
      {
        id: "u3",
        title: "Product Flow",
        tag: "UX Research",
        image: "/assets/Projects/samples/6.jpg",
        positionClass: "left-[18%] sm:left-[26%] lg:left-[30%]",
        rotate: 3,
        speedOffset: 0.44,
      },
    ],
    hobbies: [
      { type: "football", positionClass: "right-[12%] lg:right-[18%]", rotate: -10, speedOffset: 0.12 },
      { type: "movie", positionClass: "left-[8%] lg:left-[12%]", rotate: 14, speedOffset: 0.34 },
    ],
  },
  {
    id: "code",
    number: "03",
    label: "Creative Code",
    bgColor: "#061822",
    glowColor: "rgba(56, 189, 248, 0.22)",
    titles: [
      { text: "Creative\nCode", fontClass: "font-heading" },
      { text: "क्रिएटिव\nकोड", fontClass: "font-hindi" },
      { text: "Código\nCriativo", fontClass: "font-heading" },
      { text: "クリエイティブ\nコード", fontClass: "font-jp" },
    ],
    projects: [
      {
        id: "c1",
        title: "Kinetix Web",
        tag: "Next.js",
        image: "/assets/Projects/samples/7.jpg",
        positionClass: "left-[5%] sm:left-[8%] lg:left-[11%]",
        rotate: -4,
        speedOffset: 0,
      },
      {
        id: "c2",
        title: "Fluid Portfolio",
        tag: "GSAP + Lenis",
        image: "/assets/Projects/samples/8.jpg",
        positionClass: "right-[5%] sm:right-[9%] lg:right-[11%]",
        rotate: 5,
        speedOffset: 0.22,
      },
      {
        id: "c3",
        title: "Interactive Lab",
        tag: "TypeScript",
        image: "/assets/Projects/samples/9.jpg",
        positionClass: "left-[16%] sm:left-[24%] lg:left-[28%]",
        rotate: -2,
        speedOffset: 0.44,
      },
    ],
    hobbies: [
      { type: "learning", positionClass: "right-[10%] lg:right-[16%]", rotate: 10, speedOffset: 0.1 },
      { type: "lightning", positionClass: "left-[10%] lg:left-[15%]", rotate: -12, speedOffset: 0.35 },
    ],
  },
  {
    id: "motion",
    number: "04",
    label: "Motion & Story",
    bgColor: "#1B0B1E",
    glowColor: "rgba(232, 121, 249, 0.22)",
    titles: [
      { text: "Motion &\nStories", fontClass: "font-heading" },
      { text: "मोशन और\nकहानियाँ", fontClass: "font-hindi" },
      { text: "Movimento\ne Histórias", fontClass: "font-heading" },
      { text: "モーションと\n物語", fontClass: "font-jp" },
    ],
    projects: [
      {
        id: "m1",
        title: "Velvet Reel",
        tag: "Motion",
        image: "/assets/Projects/samples/1.jpg",
        positionClass: "left-[6%] sm:left-[10%] lg:left-[12%]",
        rotate: 4,
        speedOffset: 0,
      },
      {
        id: "m2",
        title: "Brand Launch",
        tag: "Storytelling",
        image: "/assets/Projects/samples/2.jpg",
        positionClass: "right-[6%] sm:right-[10%] lg:right-[12%]",
        rotate: -4,
        speedOffset: 0.22,
      },
      {
        id: "m3",
        title: "Kinetic Type",
        tag: "After Effects",
        image: "/assets/Projects/samples/3.jpg",
        positionClass: "left-[18%] sm:left-[26%] lg:left-[30%]",
        rotate: 3,
        speedOffset: 0.44,
      },
    ],
    hobbies: [
      { type: "movie", positionClass: "right-[10%] lg:right-[16%]", rotate: -14, speedOffset: 0.1 },
      { type: "football", positionClass: "left-[8%] lg:left-[14%]", rotate: 12, speedOffset: 0.34 },
    ],
  },
];

function HobbyIcon({ type }: { type: HobbyType }) {
  const iconClass =
    "w-12 h-12 sm:w-20 sm:h-20 lg:w-24 lg:h-24 text-lavender/85 drop-shadow-[0_0_24px_rgba(164,140,250,0.45)]";

  switch (type) {
    case "lightning":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case "football":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polygon points="12 7 16 10 14.5 15 9.5 15 8 10 12 7" />
          <line x1="12" y1="2" x2="12" y2="7" />
          <line x1="16" y1="10" x2="21.5" y2="9" />
          <line x1="14.5" y1="15" x2="18" y2="20" />
          <line x1="9.5" y1="15" x2="6" y2="20" />
          <line x1="8" y1="10" x2="2.5" y2="9" />
        </svg>
      );
    case "movie":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="M2 10h20" />
          <path d="M7 4l3 6" />
          <path d="M14 4l3 6" />
        </svg>
      );
    case "learning":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.9 5.8L20 10.7l-5 3.6 1.9 5.7L12 16.5 7.1 20 9 14.3 4 10.7l6.1-1.9L12 3z" />
        </svg>
      );
  }
}

export default function Showcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [langIndex, setLangIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setLangIndex((prev) => (prev + 1) % 4);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          // Generous scroll distance so every last card finishes exiting before unpinning
          end: () => `+=${CHAPTERS.length * window.innerHeight * 1.65}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          scrub: 0.65,
          onUpdate: (self) => {
            const idx = Math.min(
              CHAPTERS.length - 1,
              Math.floor(self.progress * CHAPTERS.length)
            );
            setActiveChapter(idx);
          },
        },
      });

      CHAPTERS.forEach((chapter, i) => {
        const chapterStart = i * 1.45;

        masterTl.to(
          sectionRef.current,
          {
            backgroundColor: chapter.bgColor,
            duration: 0.35,
            ease: "sine.inOut",
          },
          chapterStart
        );

        if (glowRef.current) {
          masterTl.to(
            glowRef.current,
            {
              background: `radial-gradient(circle, ${chapter.glowColor} 0%, rgba(7, 12, 30, 0) 70%)`,
              duration: 0.35,
              ease: "sine.inOut",
            },
            chapterStart
          );
        }

        const titleSelector = `.chapter-title-${i}`;
        masterTl.fromTo(
          titleSelector,
          { autoAlpha: 0, scale: 0.92, filter: "blur(8px)" },
          {
            autoAlpha: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.25,
            ease: "power2.out",
          },
          chapterStart
        );

        if (i < CHAPTERS.length - 1) {
          masterTl.to(
            titleSelector,
            {
              autoAlpha: 0,
              scale: 1.06,
              filter: "blur(8px)",
              duration: 0.25,
              ease: "power2.in",
            },
            chapterStart + 1.15
          );
        }

        // Floating Project Cards
        chapter.projects.forEach((proj, pIdx) => {
          const cardSelector = `.chapter-${i}-proj-${pIdx}`;
          masterTl.fromTo(
            cardSelector,
            { y: "115vh", rotate: proj.rotate * 1.4, opacity: 0.9 },
            {
              y: "-120vh",
              rotate: proj.rotate * -0.5,
              opacity: 1,
              duration: 0.95,
              ease: "none",
            },
            chapterStart + proj.speedOffset
          );
        });

        // Floating Oversized Hobby SVGs
        chapter.hobbies.forEach((hobby, hIdx) => {
          const hobbySelector = `.chapter-${i}-hobby-${hIdx}`;
          masterTl.fromTo(
            hobbySelector,
            { y: "110vh", rotate: hobby.rotate, scale: 0.85, opacity: 0 },
            {
              y: "-115vh",
              rotate: hobby.rotate + 32,
              scale: 1.08,
              opacity: 1,
              duration: 0.92,
              ease: "none",
            },
            chapterStart + hobby.speedOffset
          );
        });
      });

      // Small hold buffer at the end so the final card fully clears before Footer enters
      masterTl.to({}, { duration: 0.25 });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="showcase"
      ref={sectionRef}
      style={{ backgroundColor: CHAPTERS[0].bgColor }}
      className="relative z-10 h-[100dvh] w-full overflow-hidden text-warm-white pt-[76px] lg:pt-[90px] flex items-center justify-center transition-colors"
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] lg:w-[860px] lg:h-[860px] rounded-full z-0"
        style={{
          background: `radial-gradient(circle, ${CHAPTERS[0].glowColor} 0%, rgba(7, 12, 30, 0) 70%)`,
        }}
      />

      {/* GIANT CENTERED SKILL NAMES */}
      <div className="pointer-events-none select-none absolute inset-0 flex items-center justify-center px-6 z-10">
        {CHAPTERS.map((chapter, idx) => {
          const activeLang = chapter.titles[langIndex];
          return (
            <div
              key={chapter.id}
              className={`chapter-title-${idx} absolute flex flex-col items-center justify-center text-center opacity-0`}
            >
              <span className="font-sans text-xs sm:text-sm uppercase tracking-[0.28em] text-lavender/75 mb-3">
                {chapter.number} — {chapter.label}
              </span>

              <h2
                key={`${chapter.id}-${langIndex}`}
                className={`${activeLang.fontClass} text-[clamp(2.8rem,10vw,9.2rem)] leading-[0.98] tracking-[-0.02em] text-warm-white/[0.16] whitespace-pre-line transition-all duration-500`}
              >
                {activeLang.text}
              </h2>
            </div>
          );
        })}
      </div>

      {/* FLOATING PROJECTS & HOBBY SVGS */}
      <div className="absolute inset-0 top-[76px] lg:top-[90px] overflow-hidden z-20 pointer-events-none">
        {CHAPTERS.map((chapter, cIdx) => (
          <div key={chapter.id} className="absolute inset-0">
            {chapter.projects.map((proj, pIdx) => (
              <div
                key={proj.id}
                className={`chapter-${cIdx}-proj-${pIdx} pointer-events-auto group absolute top-0 ${proj.positionClass} w-auto h-auto max-w-[44vw] sm:max-w-[230px] lg:max-w-[300px] rounded-[18px] lg:rounded-[22px] overflow-hidden border border-cool-grey/15 bg-[#11162B]/80 shadow-[0_24px_60px_rgba(0,0,0,0.55)] will-change-transform transition-shadow duration-300 hover:border-lavender/60 hover:shadow-[0_24px_65px_rgba(164,140,250,0.28)]`}
              >
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="block w-auto h-auto max-w-full max-h-[34vh] lg:max-h-[42vh] object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />

                <div className="hidden lg:flex p-3.5 bg-midnight/90 backdrop-blur-md border-t border-cool-grey/10 items-center justify-between gap-3">
                  <span className="font-sans text-sm font-medium text-warm-white truncate">
                    {proj.title}
                  </span>
                  <span className="font-sans text-[11px] px-2.5 py-0.5 rounded-full bg-lavender/15 text-lavender shrink-0">
                    {proj.tag}
                  </span>
                </div>
              </div>
            ))}

            {chapter.hobbies.map((hobby, hIdx) => (
              <div
                key={`${chapter.id}-hobby-${hIdx}`}
                className={`chapter-${cIdx}-hobby-${hIdx} absolute top-0 ${hobby.positionClass} will-change-transform`}
              >
                <HobbyIcon type={hobby.type} />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* BOTTOM CHAPTER PROGRESS BAR */}
      <div className="absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 sm:gap-5 px-4 py-2 rounded-full glass-card">
        {CHAPTERS.map((ch, idx) => {
          const isActive = activeChapter === idx;
          return (
            <div key={ch.id} className="flex items-center gap-2">
              <span
                className={`font-sans text-[11px] sm:text-xs tracking-wider transition-colors duration-300 ${
                  isActive ? "text-lavender font-medium" : "text-cool-grey/45"
                }`}
              >
                {ch.number}
              </span>
              {isActive && (
                <span className="hidden sm:inline font-sans text-xs text-warm-white">
                  {ch.label}
                </span>
              )}
              {idx < CHAPTERS.length - 1 && (
                <span className="w-3 sm:w-5 h-[1px] bg-cool-grey/20 ml-1" />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}