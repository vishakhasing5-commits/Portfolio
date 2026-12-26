"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type ChibiPose =
  | "Wave"
  | "Run"
  | "Football"
  | "Hide"
  | "Hide2"
  | "Falling"
  | "Falling2"
  | "Magic"
  | "Happy"
  | "Wink"
  | "ListeningMusic"
  | "WatchingAnime"
  | "Shocked";

const CHIBI_IMAGES: Record<ChibiPose, string> = {
  Wave: "/assets/Chibi/Wave.webp",
  Run: "/assets/Chibi/Run.webp",
  Football: "/assets/Chibi/Football.webp",
  Hide: "/assets/Chibi/Hide.webp",
  Hide2: "/assets/Chibi/Hide2.webp",
  Falling: "/assets/Chibi/Falling.webp",
  Falling2: "/assets/Chibi/Falling2.webp",
  Magic: "/assets/Chibi/Magic.webp",
  Happy: "/assets/Chibi/Happy.webp",
  Wink: "/assets/Chibi/Wink.webp",
  ListeningMusic: "/assets/Chibi/ListeningMusic.webp",
  WatchingAnime: "/assets/Chibi/WatchingAnime.webp",
  Shocked: "/assets/Chibi/Shocked.webp",
};

const SECTION_SCRIPTS: Record<string, { pose: ChibiPose; line: string }> = {
  home: { pose: "Wave", line: "Hey! I'm Vishakha's tour guide ✨" },
  about: { pose: "Run", line: "Let's meet the mind behind it!" },
  showreel: { pose: "WatchingAnime", line: "Grab popcorn! Showreel time 🍿" },
  experience: { pose: "Football", line: "Discipline & teamwork every step ⚽" },
  skills: { pose: "Hide", line: "Psst... watch these spin! 👀" },
  showcase: { pose: "Falling2", line: "Lost in the visual archive... ✨" },
  contact: { pose: "Magic", line: "Ready to turn ideas into reality? 💜" },
};

const CLICK_REACTIONS: { pose: ChibiPose; line: string }[] = [
  { pose: "Happy", line: "Woohoo! Let's gooo! ✨" },
  { pose: "Wink", line: "Pretty cool portfolio, right? 😉" },
  { pose: "ListeningMusic", line: "Vibing to my favorite playlist 🎧" },
  { pose: "WatchingAnime", line: "Shhh, new episode just dropped! 🍿" },
  { pose: "Shocked", line: "Whoa!! Don't poke so fast! 😳" },
  { pose: "Falling", line: "Waaah! Too much scrolling! 💫" },
  { pose: "Hide2", line: "Okay okay, I'm hiding again 👀" },
];

export default function ChibiTourGuide() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const clickIdxRef = useRef(0);
  const activeSectionRef = useRef("home");

  const [pose, setPose] = useState<ChibiPose>("Wave");
  const [message, setMessage] = useState(SECTION_SCRIPTS.home.line);
  const [showBubble, setShowBubble] = useState(true);

  useEffect(() => {
    Object.values(CHIBI_IMAGES).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    if (!imgRef.current) return;
    gsap.fromTo(
      imgRef.current,
      { scale: 0.85, autoAlpha: 0.6 },
      { scale: 1, autoAlpha: 1, duration: 0.35, ease: "back.out(1.8)" }
    );
  }, [pose]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.to(bodyRef.current, {
        y: -8,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      const moveChibi = (sectionId: string) => {
        if (activeSectionRef.current === sectionId) return;
        const script = SECTION_SCRIPTS[sectionId];
        if (!script || !wrapperRef.current) return;

        activeSectionRef.current = sectionId;
        setPose(script.pose);
        setMessage(script.line);

        const isMobile = window.innerWidth < 768;
        gsap.killTweensOf(wrapperRef.current);

        switch (sectionId) {
          case "home":
            gsap.to(wrapperRef.current, {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              duration: 0.85,
              ease: "power3.out",
            });
            break;

          case "about":
            gsap.to(wrapperRef.current, {
              x: isMobile ? "-46vw" : "-70vw",
              y: -10,
              rotation: -4,
              scale: 1,
              duration: 1.0,
              ease: "power2.inOut",
            });
            break;

          case "showreel":
            gsap.to(wrapperRef.current, {
              x: 0,
              y: -12,
              rotation: 0,
              scale: 0.96,
              duration: 0.85,
              ease: "power3.out",
            });
            break;

          case "experience":
            gsap.to(wrapperRef.current, {
              x: isMobile ? "-6vw" : "-10vw",
              y: -20,
              rotation: 3,
              scale: 1.04,
              duration: 0.9,
              ease: "back.out(1.6)",
            });
            break;

          case "skills":
            gsap.to(wrapperRef.current, {
              x: isMobile ? 28 : 34,
              y: -36,
              rotation: 0,
              scale: 0.95,
              duration: 0.8,
              ease: "power3.out",
            });
            break;

          case "showcase":
            gsap.to(wrapperRef.current, {
              x: isMobile ? "-28vw" : "-38vw",
              y: -26,
              rotation: -6,
              scale: 1.06,
              duration: 0.95,
              ease: "power2.out",
            });
            break;

          case "contact":
            gsap.to(wrapperRef.current, {
              x: 0,
              y: -8,
              rotation: 0,
              scale: 1,
              duration: 0.85,
              ease: "power3.out",
            });
            break;
        }
      };

      // refreshPriority: -1 ensures these calculate AFTER all pinned sections create pin-spacers
      Object.keys(SECTION_SCRIPTS).forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;

        ScrollTrigger.create({
          trigger: el,
          start: "top 45%",
          end: "bottom 45%",
          refreshPriority: -1,
          onEnter: () => moveChibi(id),
          onEnterBack: () => moveChibi(id),
        });
      });

      // Refresh once layout & pinned spacers settle
      const timer = setTimeout(() => ScrollTrigger.refresh(), 300);
      return () => clearTimeout(timer);
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const handleChibiClick = () => {
    const reaction = CLICK_REACTIONS[clickIdxRef.current];
    clickIdxRef.current = (clickIdxRef.current + 1) % CLICK_REACTIONS.length;

    setPose(reaction.pose);
    setMessage(reaction.line);
    setShowBubble(true);

    if (bodyRef.current) {
      gsap.fromTo(
        bodyRef.current,
        { y: 0 },
        {
          y: -26,
          duration: 0.3,
          ease: "power2.out",
          yoyo: true,
          repeat: 1,
        }
      );
    }
  };

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 sm:bottom-6 sm:right-7 z-40">
      <div
        ref={wrapperRef}
        className="relative flex flex-col items-end will-change-transform"
      >
        {showBubble && (
          <div className="pointer-events-auto mb-1.5 px-3.5 py-1.5 rounded-2xl bg-midnight/95 border border-lavender/45 backdrop-blur-md shadow-[0_8px_24px_rgba(164,140,250,0.28)] max-w-[195px] sm:max-w-[230px] flex items-center gap-2">
            <span className="font-sans text-[11px] sm:text-xs text-warm-white leading-snug">
              {message}
            </span>
            <button
              type="button"
              onClick={() => setShowBubble(false)}
              aria-label="Hide tour tip"
              className="text-cool-grey/50 hover:text-lavender text-xs leading-none cursor-pointer shrink-0"
            >
              ×
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={handleChibiClick}
          aria-label="Interactive Chibi Tour Guide"
          className="pointer-events-auto group cursor-pointer focus:outline-none"
        >
          <div
            ref={bodyRef}
            className="relative w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 drop-shadow-[0_12px_24px_rgba(164,140,250,0.35)] transition-transform duration-300 group-hover:scale-105"
          >
            <img
              ref={imgRef}
              src={CHIBI_IMAGES[pose]}
              alt={`Vishakha chibi ${pose}`}
              className="w-full h-full object-contain select-none pointer-events-none"
            />
          </div>
        </button>
      </div>
    </div>
  );
}