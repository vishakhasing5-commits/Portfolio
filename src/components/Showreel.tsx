"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Showreel() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoMaskRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayTextRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=140%",
          pin: true,
          scrub: 0.9,
        },
      });

      // 1. Expand the circular clip-path from a small portal to full screen
      tl.fromTo(
        videoMaskRef.current,
        {
          clipPath: "circle(13% at 50% 50%)",
          WebkitClipPath: "circle(13% at 50% 50%)",
        },
        {
          clipPath: "circle(100% at 50% 50%)",
          WebkitClipPath: "circle(100% at 50% 50%)",
          ease: "power2.inOut",
          duration: 1,
        },
        0
      );

      // 2. Subtle cinematic zoom-out on the video inside the mask
      tl.fromTo(
        videoRef.current,
        { scale: 1.25 },
        { scale: 1, ease: "power2.out", duration: 1 },
        0
      );

      // 3. Expand & fade out the glowing lavender ring around the initial circle
      tl.fromTo(
        ringRef.current,
        { scale: 1, autoAlpha: 0.85 },
        { scale: 4.5, autoAlpha: 0, ease: "power2.in", duration: 0.75 },
        0
      );

      // 4. Fade out the center "SHOWREEL" label as the video opens up
      tl.fromTo(
        overlayTextRef.current,
        { scale: 1, autoAlpha: 1 },
        { scale: 1.15, autoAlpha: 0, ease: "power2.in", duration: 0.45 },
        0.15
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section
      id="showreel"
      ref={sectionRef}
      className="relative z-10 h-[100dvh] w-full overflow-hidden bg-midnight flex items-center justify-center"
    >
      {/* Subtle Background Watermark Behind the Circle */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-0"
      >
        <span className="font-sans text-xs sm:text-sm uppercase tracking-[0.28em] text-lavender/65 mb-3">
          In Motion
        </span>
        <h2 className="font-heading text-[clamp(3rem,10vw,8.5rem)] leading-[0.95] text-warm-white/[0.06] tracking-tight">
          Showreel
        </h2>
      </div>

      {/* Glowing Orbital Ring Framing the Initial Circular Portal */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none absolute w-[26vmin] h-[26vmin] rounded-full border border-lavender/60 shadow-[0_0_55px_rgba(164,140,250,0.45)] z-10 will-change-transform"
      />

      {/* Circular Clip-Path Video Container */}
      <div
        ref={videoMaskRef}
        className="relative w-full h-full z-20 will-change-[clip-path]"
        style={{
          clipPath: "circle(13% at 50% 50%)",
          WebkitClipPath: "circle(13% at 50% 50%)",
        }}
      >
        <video
          ref={videoRef}
          src="/assets/ShowReel/sample.webm"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="w-full h-full object-cover will-change-transform"
        />

        {/* Subtle Dark Vignette so Navbar & Controls Stay Legible */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-midnight/50 via-transparent to-midnight/65"
        />

        {/* Center Intro Label (Fades out as circle expands) */}
        <div
          ref={overlayTextRef}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        >
          <span className="px-4 py-1.5 rounded-full bg-midnight/65 border border-lavender/40 backdrop-blur-md font-sans text-[11px] sm:text-xs uppercase tracking-[0.24em] text-warm-white">
            Scroll to Watch
          </span>
        </div>

        {/* Sound Toggle Button (Bottom Left) */}
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute showreel" : "Mute showreel"}
          className="absolute bottom-6 left-6 sm:bottom-8 sm:left-10 lg:left-24 z-30 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-midnight/75 border border-lavender/40 backdrop-blur-md text-warm-white font-sans text-xs tracking-wider uppercase transition-all duration-300 hover:border-lavender hover:bg-lavender/20 cursor-pointer"
        >
          {isMuted ? (
            <>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-lavender"
              >
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
              <span>Sound Off</span>
            </>
          ) : (
            <>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-lavender"
              >
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
              <span>Sound On</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}