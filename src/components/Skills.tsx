"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SkillItem {
  id: number;
  title: string;
  description: string;
  image: string;
  projectUrl: string;
  exploreUrl: string;
}

const SKILLS: SkillItem[] = [
  {
    id: 1,
    title: "Designing Content\nThat Stops the Scroll.",
    description:
      "From high-converting social media creatives to eye-catching promotional campaigns, every design is crafted to capture attention within seconds while staying true to the brand's identity and message.",
    image: "/assets/Projects/Samples/1.jpg",
    projectUrl: "#showcase",
    exploreUrl: "#showcase",
  },
  {
    id: 2,
    title: "Crafting Interfaces\nBuilt for Humans.",
    description:
      "Clean, intuitive UI/UX systems designed for web and mobile products. Every layout balances visual hierarchy, accessibility, and micro-interactions to turn casual visitors into loyal users.",
    image: "/assets/Projects/Samples/2.jpg",
    projectUrl: "#showcase",
    exploreUrl: "#showcase",
  },
  {
    id: 3,
    title: "Building Brands\nPeople Remember.",
    description:
      "From typography and color architecture to complete visual guidelines, I shape cohesive brand identities that communicate clarity, personality, and authority across every touchpoint.",
    image: "/assets/Projects/Samples/3.jpg",
    projectUrl: "#showcase",
    exploreUrl: "#showcase",
  },
  {
    id: 4,
    title: "Engineering Code\nWith Creative Flair.",
    description:
      "Translating ambitious designs into fast, responsive, and production-ready web experiences using modern frameworks, fluid layouts, and performance-first architecture.",
    image: "/assets/Projects/Samples/4.jpg",
    projectUrl: "#showcase",
    exploreUrl: "#showcase",
  },
  {
    id: 5,
    title: "Bringing Stories\nAlive in Motion.",
    description:
      "Purposeful GSAP choreography, scroll-driven narratives, and interactive animations that guide attention and give digital products a memorable, cinematic feel.",
    image: "/assets/Projects/Samples/5.jpg",
    projectUrl: "#showcase",
    exploreUrl: "#showcase",
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const desktopImgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const desktopTextRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileImgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileTextRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const mm = gsap.matchMedia();

    // Map 0..0.88 progress to all 5 skills, and hold skill 5 from 0.88..1.0 before unpinning
    const getActiveFloat = (progress: number) => {
      const clamped = Math.min(1, progress / 0.88);
      return clamped * (SKILLS.length - 1);
    };

    // =========================================================
    // DESKTOP: Active Focus + Corner-Tucked Inactive Cards
    // =========================================================
    mm.add("(min-width: 1024px)", () => {
      const updateDesktopPositions = (progress: number) => {
        const activeFloat = getActiveFloat(progress);
        setActiveIndex(Math.round(activeFloat));

        const stageH = desktopStageRef.current?.clientHeight || 680;
        const stageW = desktopStageRef.current?.clientWidth || 1280;
        const cornerY = stageH * 0.43;
        const cornerShiftX = Math.min(230, stageW * 0.17);

        SKILLS.forEach((_, i) => {
          const offset = i - activeFloat;
          const absOffset = Math.abs(offset);
          const angle = offset * 1.15;

          const imgEl = desktopImgRefs.current[i];
          if (imgEl) {
            const x = 50 - (1 - Math.cos(angle)) * (cornerShiftX * 1.55);
            const y = Math.sin(angle) * cornerY;
            const scale = Math.max(0.22, 1.0 - absOffset * 0.68);
            const opacity =
              absOffset > 1.25 ? 0 : Math.max(0, 1 - absOffset * 0.58);
            const blur = absOffset > 0.55 ? (absOffset - 0.55) * 3 : 0;

            gsap.set(imgEl, {
              x,
              y,
              scale,
              opacity,
              filter: `blur(${blur}px)`,
              zIndex: Math.round(30 - absOffset * 10),
              pointerEvents: absOffset < 0.35 ? "auto" : "none",
            });
          }

          const textEl = desktopTextRefs.current[i];
          if (textEl) {
            const x = (1 - Math.cos(angle)) * 140;
            const y = Math.sin(angle) * (stageH * 0.44);
            const scale = Math.max(0.28, 1.0 - absOffset * 0.62);
            const opacity =
              absOffset > 1.15 ? 0 : Math.max(0, 1 - absOffset * 0.84);
            const blur = Math.min(5, absOffset * 4);

            gsap.set(textEl, {
              x,
              y,
              scale,
              transformOrigin: "left center",
              opacity,
              filter: `blur(${blur}px)`,
              zIndex: Math.round(30 - absOffset * 10),
              pointerEvents: absOffset < 0.35 ? "auto" : "none",
            });
          }
        });
      };

      updateDesktopPositions(0);

      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${SKILLS.length * window.innerHeight * 0.95}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        scrub: 0.5,
        onUpdate: (self) => updateDesktopPositions(self.progress),
      });

      return () => st.kill();
    });

    // =========================================================
    // MOBILE & TABLET: Full 5-Skill Completion Before Unpin
    // =========================================================
    mm.add("(max-width: 1023px)", () => {
      const updateMobilePositions = (progress: number) => {
        const activeFloat = getActiveFloat(progress);
        setActiveIndex(Math.round(activeFloat));

        const spreadX = Math.min(180, window.innerWidth * 0.42);

        SKILLS.forEach((_, i) => {
          const offset = i - activeFloat;
          const absOffset = Math.abs(offset);
          const angle = offset * 1.1;

          const imgEl = mobileImgRefs.current[i];
          if (imgEl) {
            const x = Math.sin(angle) * spreadX;
            const y = (1 - Math.cos(angle)) * 110;
            const scale = Math.max(0.24, 1.0 - absOffset * 0.66);
            const opacity =
              absOffset > 1.2 ? 0 : Math.max(0, 1 - absOffset * 0.65);
            const blur = absOffset > 0.45 ? (absOffset - 0.45) * 3.5 : 0;

            gsap.set(imgEl, {
              x,
              y,
              scale,
              opacity,
              filter: `blur(${blur}px)`,
              zIndex: Math.round(30 - absOffset * 10),
            });
          }

          const textEl = mobileTextRefs.current[i];
          if (textEl) {
            const y = offset * 18;
            const scale = Math.max(0.75, 1 - absOffset * 0.28);
            const opacity = Math.max(0, 1 - absOffset * 2.5);
            const blur = Math.min(4, absOffset * 4);

            gsap.set(textEl, {
              y,
              scale,
              opacity,
              filter: `blur(${blur}px)`,
              pointerEvents: absOffset < 0.3 ? "auto" : "none",
              zIndex: Math.round(30 - absOffset * 10),
            });
          }
        });
      };

      updateMobilePositions(0);

      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${SKILLS.length * window.innerHeight * 0.85}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        scrub: 0.45,
        onUpdate: (self) => updateMobilePositions(self.progress),
      });

      return () => st.kill();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative z-10 h-[100dvh] w-full bg-midnight text-warm-white pt-[88px] md:pt-[96px] lg:pt-[96px] overflow-hidden flex flex-col"
    >
      {/* Subtle Ambient Purple Glow */}
      <div
        aria-hidden="true"
        className="hero-ambient-glow pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] lg:w-[800px] lg:h-[800px] rounded-full opacity-45 z-0"
      />

      {/* DESKTOP STAGE */}
      <div
        ref={desktopStageRef}
        className="hidden lg:grid flex-1 max-w-[1480px] w-full mx-auto grid-cols-12 items-center px-12 xl:pl-32 xl:pr-14 relative z-10 overflow-hidden"
      >
        <div className="col-span-6 relative h-full flex items-center justify-center">
          {SKILLS.map((skill, idx) => (
            <div
              key={skill.id}
              ref={(el) => {
                desktopImgRefs.current[idx] = el;
              }}
              className="absolute w-[270px] xl:w-[310px] aspect-[4/4.3] rounded-[24px] overflow-hidden border border-cool-grey/15 bg-[#12162A] shadow-[0_24px_60px_rgba(7,12,30,0.8)] will-change-transform"
            >
              <img
                src={skill.image}
                alt={skill.title.replace("\n", " ")}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="col-span-6 relative h-full flex items-center justify-start pl-6 xl:pl-12">
          {SKILLS.map((skill, idx) => (
            <div
              key={skill.id}
              ref={(el) => {
                desktopTextRefs.current[idx] = el;
              }}
              className="absolute w-full max-w-[490px] will-change-transform"
            >
              <h2 className="font-heading text-[clamp(1.85rem,2.8vw,2.9rem)] leading-[1.14] tracking-[-0.01em] text-warm-white mb-4 whitespace-pre-line">
                {skill.title}
              </h2>

              <p className="font-sans text-cool-grey/80 text-[clamp(0.9rem,1vw,1.02rem)] leading-[1.6] mb-7 max-w-[450px]">
                {skill.description}
              </p>

              <div className="flex items-center gap-3.5">
                <a
                  href={skill.projectUrl}
                  className="px-5 py-2.5 rounded-xl border border-lavender/70 text-lavender font-sans text-[14px] font-medium tracking-wide transition-all duration-300 hover:bg-lavender/10 hover:border-lavender hover:text-warm-white"
                >
                  See Project
                </a>

                <a
                  href={skill.exploreUrl}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-lavender to-indigo-deep text-warm-white font-sans text-[14px] font-medium tracking-wide shadow-[0_8px_24px_rgba(164,140,250,0.28)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_10px_30px_rgba(164,140,250,0.42)]"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>Explore More Project</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MOBILE & TABLET STAGE */}
      <div className="flex lg:hidden flex-1 flex-col justify-between w-full pb-10 px-5 sm:px-8 relative z-10">
        <div className="relative w-full max-w-[420px] mx-auto flex-1 flex items-center justify-center">
          {SKILLS.map((skill, idx) => (
            <div
              key={skill.id}
              ref={(el) => {
                mobileTextRefs.current[idx] = el;
              }}
              className="absolute inset-0 flex flex-col justify-center will-change-transform"
            >
              <h2 className="font-heading text-center text-[clamp(1.45rem,6vw,2.1rem)] leading-[1.12] tracking-[-0.01em] text-warm-white mb-2.5 whitespace-pre-line">
                {skill.title}
              </h2>

              <p className="font-sans text-left text-cool-grey/85 text-[13px] sm:text-[14px] leading-[1.5] mb-4">
                {skill.description}
              </p>

              <div className="flex flex-col gap-2.5 w-full">
                <a
                  href={skill.projectUrl}
                  className="w-full py-2.5 rounded-xl border border-lavender/75 text-lavender text-center font-sans text-[14px] font-medium tracking-wide transition-colors hover:bg-lavender/10"
                >
                  See Project
                </a>

                <a
                  href={skill.exploreUrl}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-lavender to-indigo-deep text-warm-white flex items-center justify-center gap-2 font-sans text-[14px] font-medium tracking-wide shadow-[0_8px_20px_rgba(164,140,250,0.28)]"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>Explore More Project</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="relative w-full h-[195px] sm:h-[230px] flex items-center justify-center mt-2">
          {SKILLS.map((skill, idx) => (
            <div
              key={skill.id}
              ref={(el) => {
                mobileImgRefs.current[idx] = el;
              }}
              className="absolute w-[155px] sm:w-[185px] aspect-[4/4.4] rounded-[18px] overflow-hidden border border-cool-grey/15 bg-[#12162A] shadow-[0_16px_40px_rgba(7,12,30,0.85)] will-change-transform"
            >
              <img
                src={skill.image}
                alt={skill.title.replace("\n", " ")}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Active Skill Counter */}
      <div className="absolute bottom-4 right-5 lg:bottom-7 lg:right-12 z-30 flex items-center gap-2 font-sans text-xs tracking-widest text-cool-grey/60">
        <span className="text-lavender font-medium">0{activeIndex + 1}</span>
        <span className="w-6 h-[1px] bg-cool-grey/30" />
        <span>0{SKILLS.length}</span>
      </div>
    </section>
  );
}