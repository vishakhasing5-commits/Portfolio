"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  getFeaturedProjects,
  type PortfolioProject,
} from "@/data/projects";

// Stable module-level reference so useEffect never re-runs on state updates
const FEATURED_PROJECTS = getFeaturedProjects();

const SPORES = [
  { left: "10%", top: "22%", size: 4 },
  { left: "22%", top: "74%", size: 6 },
  { left: "34%", top: "38%", size: 3 },
  { left: "48%", top: "82%", size: 5 },
  { left: "62%", top: "18%", size: 4 },
  { left: "76%", top: "64%", size: 6 },
  { left: "88%", top: "28%", size: 5 },
  { left: "16%", top: "52%", size: 3 },
  { left: "82%", top: "86%", size: 4 },
  { left: "54%", top: "12%", size: 3 },
];

interface PortfolioSpringProps {
  projects?: PortfolioProject[];
}

export default function PortfolioSpring({
  projects = FEATURED_PROJECTS,
}: PortfolioSpringProps) {
  const router = useRouter();
  const trackRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const chibiFloatRef = useRef<HTMLDivElement>(null);
const chibiImgRef = useRef<HTMLImageElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const transitionCurtainRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isFastFalling, setIsFastFalling] = useState(false);
  const [transitionProject, setTransitionProject] =
    useState<PortfolioProject | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    // Reset state & scroll position cleanly on every mount
    setTransitionProject(null);
    window.scrollTo(0, 0);

    ["/assets/chibi/Falling2.webp", "/assets/chibi/Falling.webp"].forEach(
      (src) => {
        const img = new Image();
        img.src = src;
      }
    );

    const ctx = gsap.context(() => {
      // 1. Continuous Up-and-Down Floating Loop on the Falling Chibi
      gsap.to(chibiFloatRef.current, {
        y: -22,
        rotation: 4,
        duration: 2.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // 2. Slow Dreamy Breathing Zoom on the Delusional Jungle Background
      gsap.to(bgRef.current, {
        scale: 1.09,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // 3. Bioluminescent Spores Drifting Upward
      gsap.to(".jungle-spore", {
        y: "-=90",
        opacity: 0.85,
        duration: 3.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: { each: 0.35, from: "random" },
      });

      // 4. 3D Helix / Spring Positioning
      const updateSpring = (progress: number) => {
        const maxIdx = Math.max(1, projects.length - 1);
        const activeFloat = progress * maxIdx;
        const nextIdx = Math.round(activeFloat);
        setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));

        const isMobile = window.innerWidth < 768;
        const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;

        const radiusX = isMobile
          ? Math.min(130, window.innerWidth * 0.34)
          : isTablet
          ? 240
          : Math.min(410, window.innerWidth * 0.29);
        const verticalPitch = isMobile ? 165 : 210;

        projects.forEach((_, i) => {
          const el = cardRefs.current[i];
          if (!el) return;

          const offset = i - activeFloat;
          const absOffset = Math.abs(offset);
          const angle = offset * 1.35;

          const x = Math.sin(angle) * radiusX;
          const z = Math.cos(angle);
          const y = offset * verticalPitch;

          const scale = Math.max(0.55, 0.78 + z * 0.26);
          const blur = z < 0.15 ? Math.min(5, (0.15 - z) * 4.5) : 0;
          const opacity =
            absOffset > 2.15
              ? 0
              : Math.max(0, 1 - Math.max(0, absOffset - 1.1) * 0.9);
          const rotateY = Math.sin(angle) * -18;
          const rotateZ = Math.sin(angle) * 5;

          gsap.set(el, {
            x,
            y,
            scale,
            rotateY,
            rotateZ,
            opacity,
            filter: `blur(${blur}px)`,
            zIndex: z >= 0 ? 30 + Math.round(z * 10) : 10 + Math.round(z * 5),
            pointerEvents: absOffset < 1.05 && z > -0.1 ? "auto" : "none",
          });
        });
      };

      updateSpring(0);

      let velocityTimer: ReturnType<typeof setTimeout> | null = null;

      // Tall trackRef drives scroll progress without GSAP DOM reparenting
      const st = ScrollTrigger.create({
        trigger: trackRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.75,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          updateSpring(self.progress);
        
          if (Math.abs(self.getVelocity()) > 350) {
            setIsFastFalling(true);
            if (velocityTimer) clearTimeout(velocityTimer);
            velocityTimer = setTimeout(() => setIsFastFalling(false), 550);
          }
        
        },
      });

      const refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 100);

      return () => {
        clearTimeout(refreshTimer);
        if (velocityTimer) clearTimeout(velocityTimer);
        st.kill();
      };
    }, trackRef);

    return () => {
      ctx.revert();
    };
  }, [projects]);
  useEffect(() => {
    if (!chibiImgRef.current) return;
  
    if (isFastFalling) {
      // Panicked pop + quick wobble when scrolling fast
      gsap.fromTo(
        chibiImgRef.current,
        { scale: 0.88, rotation: -10 },
        { scale: 1.08, rotation: 6, duration: 0.25, ease: "back.out(2)" }
      );
    } else {
      // Smooth dreamy settle back to normal
      gsap.to(chibiImgRef.current, {
        scale: 1,
        rotation: 0,
        duration: 0.45,
        ease: "power2.out",
      });
    }
  }, [isFastFalling]);
  // Clip-Path Page Transition to /portfolio/[slug]
  const handleOpenProject = (project: PortfolioProject, idx: number) => {
    if (transitionProject) return;

    router.prefetch(`/portfolio/${project.slug}`);

    const cardEl = cardRefs.current[idx];
    let startClip = "inset(30% 30% 30% 30% round 24px)";

    if (cardEl) {
      const rect = cardEl.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const topPct = Math.max(0, Math.min(85, (rect.top / vh) * 100));
      const rightPct = Math.max(0, Math.min(85, ((vw - rect.right) / vw) * 100));
      const bottomPct = Math.max(0, Math.min(85, ((vh - rect.bottom) / vh) * 100));
      const leftPct = Math.max(0, Math.min(85, (rect.left / vw) * 100));

      startClip = `inset(${topPct.toFixed(1)}% ${rightPct.toFixed(
        1
      )}% ${bottomPct.toFixed(1)}% ${leftPct.toFixed(1)}% round 22px)`;
    }

    setTransitionProject(project);

    requestAnimationFrame(() => {
      if (!transitionCurtainRef.current) {
        router.push(`/portfolio/${project.slug}`);
        return;
      }

      gsap.fromTo(
        transitionCurtainRef.current,
        {
          clipPath: startClip,
          WebkitClipPath: startClip,
          autoAlpha: 0.85,
        },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          WebkitClipPath: "inset(0% 0% 0% 0% round 0px)",
          autoAlpha: 1,
          duration: 0.72,
          ease: "expo.inOut",
          onComplete: () => {
            router.push(`/portfolio/${project.slug}`);
          },
        }
      );
    });
  };

  return (
    /* Tall scroll track drives GSAP ScrollTrigger */
    <div
      ref={trackRef}
      style={{ height: `${Math.max(2, projects.length) * 100}vh` }}
      className="relative w-full"
    >
      {/* Fixed viewport stage — pins 100% reliably below Navbar (z-50) */}
      <section className="fixed inset-0 z-10 h-[100dvh] w-full overflow-hidden bg-midnight text-warm-white select-none">
        {/* DELUSIONAL JUNGLE BACKGROUND */}
        <div
          ref={bgRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-[-4%] w-[108%] h-[108%] z-0 will-change-transform"
        >
          <img
            src="/assets/images/delusional-jungle.png"
            alt=""
            className="w-full h-full object-cover opacity-80"
          />
        </div>

        {/* Atmospheric Dark Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2]"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(7,12,30,0.28) 0%, rgba(7,12,30,0.72) 68%, rgba(7,12,30,0.94) 100%)",
          }}
        />

        {/* Floating Bioluminescent Spores */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[4] overflow-hidden"
        >
          {SPORES.map((s, idx) => (
            <span
              key={idx}
              className="jungle-spore absolute rounded-full bg-lavender shadow-[0_0_16px_rgba(164,140,250,0.95)] opacity-45"
              style={{
                left: s.left,
                top: s.top,
                width: `${s.size}px`,
                height: `${s.size}px`,
              }}
            />
          ))}
        </div>

        {/* Subtle Vertical Coil Guide Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-gradient-to-b from-transparent via-lavender/25 to-transparent z-[5]"
        />

        {/* TOP MINIMAL HUD */}
        <div className="pointer-events-none absolute top-[84px] sm:top-[96px] left-5 right-5 sm:left-10 sm:right-10 flex items-center justify-between z-40">
          <div>
            <span className="block font-sans text-[10px] sm:text-xs uppercase tracking-[0.26em] text-lavender/90">
              Selected Works
            </span>
            <h1 className="font-heading text-xl sm:text-2xl lg:text-3xl text-warm-white leading-tight">
              Falling Into Craft
            </h1>
          </div>

          <div className="glass-card px-3.5 py-1.5 rounded-full font-sans text-xs tracking-widest text-cool-grey/85">
            <span className="text-lavender font-semibold">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="mx-1.5 text-cool-grey/40">/</span>
            <span>{String(projects.length).padStart(2, "0")}</span>
          </div>
        </div>

        {/* 3D SPRING STAGE */}
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ perspective: "1200px" }}
        >
          {/* CENTER FALLING CHIBI */}
          <div
            ref={chibiFloatRef}
            className="pointer-events-none absolute z-20 w-[180px] sm:w-[230px] lg:w-[290px] will-change-transform"
          >
          <img
  ref={chibiImgRef}
  src={
    isFastFalling
      ? "/assets/chibi/Falling.webp"
      : "/assets/chibi/Falling2.webp"
  }
  alt="Vishakha falling dreamily through her portfolio"
  className="w-full h-auto object-contain drop-shadow-[0_0_45px_rgba(164,140,250,0.55)] will-change-transform"
/>
          </div>

          {/* COILING PROJECT CARDS */}
          {projects.map((project, idx) => (
            <div
              key={project.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="group absolute w-[225px] sm:w-[270px] lg:w-[310px] rounded-[22px] overflow-hidden border border-lavender/25 bg-[#0A1026]/90 backdrop-blur-md shadow-[0_24px_65px_rgba(0,0,0,0.75)] will-change-transform transition-[border-color,box-shadow] duration-300 hover:border-lavender/90 hover:shadow-[0_0_48px_rgba(164,140,250,0.55),0_20px_60px_rgba(43,38,146,0.5)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[22px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[inset_0_0_24px_rgba(164,140,250,0.28)] z-20"
              />

              <div className="relative aspect-[16/11] w-full overflow-hidden bg-midnight">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-midnight/80 border border-lavender/35 backdrop-blur-md font-sans text-[10px] uppercase tracking-wider text-lavender">
                  {project.category}
                </span>
              </div>

              <div className="p-3.5 sm:p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="block font-sans text-[10px] tracking-widest text-lavender/80">
                    {project.number} • {project.year}
                  </span>
                  <h2 className="font-heading text-base sm:text-lg text-warm-white truncate transition-colors duration-300 group-hover:text-lavender">
                    {project.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenProject(project, idx)}
                  className="relative z-30 shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-lavender to-indigo-deep text-warm-white font-sans text-xs font-medium shadow-[0_6px_20px_rgba(164,140,250,0.35)] transition-all duration-250 hover:scale-105 hover:shadow-[0_0_24px_rgba(164,140,250,0.7)] cursor-pointer"
                >
                  <span>Open</span>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Scroll Hint */}
        <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.24em] text-cool-grey/65">
          <span>Scroll to descend</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-lavender animate-bounce"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </section>

      {/* FULLSCREEN CLIP-PATH PAGE TRANSITION CURTAIN */}
      {transitionProject && (
        <div
          ref={transitionCurtainRef}
          className="fixed inset-0 z-[100] bg-midnight flex flex-col items-center justify-center overflow-hidden will-change-[clip-path]"
        >
          <img
            src={transitionProject.image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-25 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-midnight/70 via-midnight/85 to-midnight" />

          <div className="relative z-10 text-center px-6">
            <span className="block font-sans text-xs uppercase tracking-[0.3em] text-lavender mb-2">
              {transitionProject.category}
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl text-warm-white">
              {transitionProject.title}
            </h2>
          </div>
        </div>
      )}
    </div>
  );
}