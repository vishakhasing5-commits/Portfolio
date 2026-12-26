"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const MORPH_WORDS = [
  { word: "unforgettable.", lang: "EN" },
  { word: "यादगार.", lang: "HI" },
  { word: "inesquecível.", lang: "PT-BR" },
  { word: "忘れられない.", lang: "JP" },
];

const PROJECT_VIBES = [
  "Web & Next.js",
  "UI/UX Design",
  "Brand Identity",
  "Motion & Reels",
  "3D / Blender",
  "Just Saying Hi",
];

const SOCIALS = [
  {
    name: "Instagram",
    handle: "@vishakha",
    href: "https://instagram.com",
  },
  {
    name: "LinkedIn",
    handle: "in/vishakha",
    href: "https://linkedin.com",
  },
  {
    name: "WhatsApp",
    handle: "Direct DM",
    href: "https://whatsapp.com",
  },
];

const CONTACT_EMAIL = "hello@vishakha.design";

export default function ContactPageContent() {
  const pageRef = useRef<HTMLDivElement>(null);
  const chibiRef = useRef<HTMLImageElement>(null);

  const [wordIdx, setWordIdx] = useState(0);
  const [selectedVibes, setSelectedVibes] = useState<string[]>(["Web & Next.js"]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isTyping, setIsTyping] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState<string>("");

  const currentChibi = submitted
    ? "/assets/Chibi/Happy.webp"
    : isTyping
    ? "/assets/Chibi/Magic.webp"
    : "/assets/Chibi/Wave.webp";

  // 1. Live Delhi (IST) Clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setIstTime(
        now.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  // 2. 4-Language Highlighted Word Morph (EN, HI, PT-BR, JP)
  useEffect(() => {
    const interval = setInterval(() => {
      const tl = gsap.timeline();
      tl.to(".contact-morph-word", {
        y: -12,
        autoAlpha: 0,
        filter: "blur(8px)",
        duration: 0.32,
        ease: "power2.in",
        onComplete: () => setWordIdx((prev) => (prev + 1) % MORPH_WORDS.length),
      }).fromTo(
        ".contact-morph-word",
        { y: 12, autoAlpha: 0, filter: "blur(8px)" },
        {
          y: 0,
          autoAlpha: 1,
          filter: "blur(0px)",
          duration: 0.42,
          ease: "power3.out",
        }
      );
    }, 2600);

    return () => clearInterval(interval);
  }, []);

  // 3. Entrance Animation
  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-reveal",
        { y: 24, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // 4. Chibi Pose Pop
  useEffect(() => {
    if (!chibiRef.current) return;
    gsap.fromTo(
      chibiRef.current,
      { scale: 0.85, rotation: -8 },
      { scale: 1, rotation: 0, duration: 0.35, ease: "back.out(2.2)" }
    );
  }, [currentChibi]);

  const toggleVibe = (vibe: string) => {
    setSelectedVibes((prev) =>
      prev.includes(vibe) ? prev.filter((item) => item !== vibe) : [...prev, vibe]
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setIsTyping(false);
    }, 850);
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", message: "" });
    setSelectedVibes(["Web & Next.js"]);
    setSubmitted(false);
  };

  return (
    <div
      ref={pageRef}
      className="relative min-h-screen w-full bg-midnight text-warm-white overflow-x-clip pt-[96px] sm:pt-[120px] lg:pt-[136px] pb-16 sm:pb-24 px-4 sm:px-6 md:px-10 lg:px-14"
    >
      {/* Ambient Top Lavender Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-[-18%] left-1/2 -translate-x-1/2 w-[100vw] max-w-[980px] aspect-square rounded-full opacity-40 z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(164,140,250,0.26) 0%, rgba(43,38,146,0.12) 45%, transparent 72%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1180px] mx-auto">
        {/* ================= 01. RESPONSIVE EDITORIAL HERO ================= */}
        <header className="pb-10 sm:pb-14 border-b border-white/10">
          {/* Top Status & Clock Row */}
          <div className="contact-reveal flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 sm:mb-8">
            <div className="inline-flex items-center self-start gap-2 px-3 py-1.5 rounded-full border border-lavender/30 bg-[#0B122B]/80 backdrop-blur-md">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lavender opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-lavender" />
              </span>
              <span className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-warm-white/90">
                Available for Collabs
              </span>
            </div>

            <div className="font-sans text-[11px] sm:text-xs text-cool-grey/70 tracking-wide">
              Delhi, India {istTime ? `• ${istTime} IST` : ""}
            </div>
          </div>

          {/* Headline + Reactive Chibi */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="contact-reveal w-full min-w-0 font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.2rem] leading-[1.08] tracking-[-0.025em] text-warm-white">
              <span className="block">Let&apos;s make it</span>
              <span className="block min-h-[1.2em] overflow-visible">
                <span className="contact-morph-word inline-block purple-gradient-text will-change-[transform,opacity,filter]">
                  {MORPH_WORDS[wordIdx].word}
                </span>
              </span>
            </h1>

            {/* Reactive Chibi Companion */}
            <div className="contact-reveal flex items-center gap-3 self-start md:self-end shrink-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24">
                <img
                  ref={chibiRef}
                  src={currentChibi}
                  alt="Vishakha reactive chibi"
                  className="w-full h-full object-contain drop-shadow-[0_12px_24px_rgba(164,140,250,0.4)] will-change-transform"
                />
              </div>
            </div>
          </div>
        </header>

        {/* ================= 02. MAIN EDITORIAL SPLIT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pt-10 sm:pt-14">
          {/* LEFT: UNDERLINE EDITORIAL FORM */}
          <div className="contact-reveal min-w-0 lg:col-span-7">
            {submitted ? (
              <div className="py-10 sm:py-14 px-5 sm:px-8 rounded-[24px] sm:rounded-[28px] border border-lavender/30 bg-[#0A1026]/65 text-center flex flex-col items-center space-y-4 sm:space-y-5">
                <img
                  src="/assets/Chibi/Happy.webp"
                  alt="Message Sent"
                  className="w-20 h-20 sm:w-28 sm:h-28 object-contain drop-shadow-[0_0_28px_rgba(164,140,250,0.5)]"
                />
                <span className="px-3 py-1 rounded-full bg-lavender/15 border border-lavender/35 font-sans text-[10px] sm:text-[11px] uppercase tracking-widest text-lavender">
                  Sent Successfully
                </span>
                <h2 className="font-heading text-2xl sm:text-4xl text-warm-white">
                  You&apos;re in my inbox, {formData.name}!
                </h2>
                <p className="font-sans text-xs sm:text-sm text-cool-grey/80 max-w-[380px] leading-relaxed">
                  Got your message loud and clear. I&apos;ll hit you back within
                  24 hours.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-2 px-6 py-2.5 rounded-full border border-white/20 text-warm-white font-sans text-xs sm:text-sm hover:border-lavender hover:bg-lavender/10 transition-colors cursor-pointer"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8 sm:space-y-10">
                {/* 01. Project Vibes */}
                <div>
                  <span className="block font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-lavender mb-3.5">
                    01 / What are we cooking?
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_VIBES.map((vibe) => {
                      const active = selectedVibes.includes(vibe);
                      return (
                        <button
                          key={vibe}
                          type="button"
                          onClick={() => toggleVibe(vibe)}
                          className={`px-3.5 py-2 rounded-full font-sans text-xs sm:text-sm transition-all duration-200 cursor-pointer border ${
                            active
                              ? "bg-lavender text-midnight font-medium border-lavender shadow-[0_0_20px_rgba(164,140,250,0.35)]"
                              : "bg-transparent border-white/15 text-cool-grey/80 hover:border-lavender/60 hover:text-warm-white"
                          }`}
                        >
                          {vibe}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 02. Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 sm:gap-9">
                  <div className="min-w-0">
                    <label
                      htmlFor="contact-name"
                      className="block font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-cool-grey/60 mb-1.5"
                    >
                      02 / Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Alex Rivera"
                      value={formData.name}
                      onFocus={() => setIsTyping(true)}
                      onBlur={() => setIsTyping(false)}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-white/20 py-2.5 sm:py-3 text-base text-warm-white placeholder:text-cool-grey/35 font-sans focus:outline-none focus:border-lavender transition-colors rounded-none"
                    />
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="contact-email"
                      className="block font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-cool-grey/60 mb-1.5"
                    >
                      03 / Your Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="alex@studio.com"
                      value={formData.email}
                      onFocus={() => setIsTyping(true)}
                      onBlur={() => setIsTyping(false)}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-white/20 py-2.5 sm:py-3 text-base text-warm-white placeholder:text-cool-grey/35 font-sans focus:outline-none focus:border-lavender transition-colors rounded-none"
                    />
                  </div>
                </div>

                {/* 03. Message */}
                <div className="min-w-0">
                  <label
                    htmlFor="contact-message"
                    className="block font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-cool-grey/60 mb-1.5"
                  >
                    04 / The Idea *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Drop your vision, timeline, or just say hey..."
                    value={formData.message}
                    onFocus={() => setIsTyping(true)}
                    onBlur={() => setIsTyping(false)}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-white/20 py-2.5 sm:py-3 text-base text-warm-white placeholder:text-cool-grey/35 font-sans leading-relaxed resize-none focus:outline-none focus:border-lavender transition-colors rounded-none"
                  />
                </div>

                {/* Submit CTA */}
                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-lavender to-indigo-deep text-warm-white font-sans text-sm sm:text-base font-medium shadow-[0_12px_32px_rgba(164,140,250,0.35)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_14px_40px_rgba(164,140,250,0.55)] disabled:opacity-60 cursor-pointer"
                  >
                    <span>
                      {isSubmitting ? "Sending..." : "Send It Over"}
                    </span>
                    <span className="text-base leading-none">↗</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT: DIRECT EMAIL + EDITORIAL SOCIAL ROWS */}
          <div className="contact-reveal min-w-0 lg:col-span-5 flex flex-col justify-between gap-10 pt-2 lg:pt-0 lg:pl-8 lg:border-l lg:border-white/10">
            {/* Click-to-Copy Email Block */}
            <div className="min-w-0">
              <span className="block font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-lavender mb-3">
                Prefer Direct Email?
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group w-full text-left py-3.5 sm:py-4 border-y border-white/15 flex items-center justify-between gap-3 cursor-pointer hover:border-lavender/70 transition-colors"
              >
                <span className="min-w-0 flex-1 truncate font-heading text-base sm:text-xl md:text-2xl text-warm-white group-hover:text-lavender transition-colors">
                  {CONTACT_EMAIL}
                </span>
                <span className="shrink-0 px-3 py-1 rounded-full bg-lavender/15 border border-lavender/35 font-sans text-[11px] text-lavender">
                  {copied ? "Copied ✓" : "Copy"}
                </span>
              </button>
              <p className="font-sans text-xs sm:text-sm text-cool-grey/65 mt-3 leading-relaxed">
                Usually replying within 24 hours. No corporate templates, just
                real convos.
              </p>
            </div>

            {/* Full-Width Hover-Sliding Social Rows */}
            <div className="min-w-0">
              <span className="block font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-lavender mb-3">
                Find Me Online
              </span>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {SOCIALS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group py-3.5 sm:py-4 flex items-center justify-between gap-4 transition-colors hover:text-lavender"
                  >
                    <div className="flex items-baseline gap-2.5 sm:gap-3 min-w-0">
                      <span className="font-heading text-base sm:text-xl text-warm-white group-hover:text-lavender transition-colors shrink-0">
                        {social.name}
                      </span>
                      <span className="font-sans text-xs text-cool-grey/60 truncate">
                        {social.handle}
                      </span>
                    </div>
                    <span className="shrink-0 text-cool-grey/60 group-hover:text-lavender group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-250">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}