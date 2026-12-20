"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import type { PortfolioProject } from "@/data/projects";

interface ProjectCaseStudyProps {
  project: PortfolioProject;
  relatedProjects: PortfolioProject[];
}

export default function ProjectCaseStudy({
  project,
  relatedProjects,
}: ProjectCaseStudyProps) {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      // 1. Smooth Clip-Path Entrance Reveal on the Hero Banner
      tl.fromTo(
        ".case-hero-clip",
        {
          clipPath: "inset(14% 8% 14% 8% round 28px)",
          WebkitClipPath: "inset(14% 8% 14% 8% round 28px)",
          scale: 1.06,
          autoAlpha: 0.4,
        },
        {
          clipPath: "inset(0% 0% 0% 0% round 24px)",
          WebkitClipPath: "inset(0% 0% 0% 0% round 24px)",
          scale: 1,
          autoAlpha: 1,
          duration: 0.95,
        }
      ).fromTo(
        ".case-stagger",
        { y: 26, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
        },
        "-=0.55"
      );
    }, pageRef);

    return () => ctx.revert();
  }, [project.slug]);

  return (
    <article
      ref={pageRef}
      className="relative min-h-screen w-full bg-midnight text-warm-white pt-[104px] sm:pt-[120px] pb-24 px-5 sm:px-8 lg:px-14 overflow-hidden"
    >
      {/* Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="hero-ambient-glow pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[620px] h-[620px] lg:w-[920px] lg:h-[920px] rounded-full opacity-45 z-0"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto">
        {/* ================= BACK TO PORTFOLIO LINK ================= */}
        <div className="case-stagger mb-8">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card font-sans text-xs sm:text-sm text-cool-grey/85 hover:text-lavender hover:border-lavender/50 transition-colors"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            <span>Back to Portfolio Spiral</span>
          </Link>
        </div>

        {/* ================= HEADER: CATEGORY, TITLE & SUMMARY ================= */}
        <header className="mb-10 sm:mb-12">
          <div className="case-stagger flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3.5 py-1 rounded-full bg-lavender/15 border border-lavender/40 font-sans text-xs uppercase tracking-widest text-lavender">
              {project.category}
            </span>
            <span className="font-sans text-xs tracking-widest text-cool-grey/65">
              {project.number} • {project.year}
            </span>
          </div>

          <h1 className="case-stagger font-heading text-[clamp(2.4rem,5.5vw,4.8rem)] leading-[1.04] tracking-[-0.015em] text-warm-white mb-5">
            {project.title}
          </h1>

          <p className="case-stagger font-sans text-cool-grey/85 text-base sm:text-lg lg:text-xl max-w-[760px] leading-relaxed">
            {project.summary}
          </p>
        </header>

        {/* ================= HERO IMAGE (CLIP-PATH REVEAL) ================= */}
        <div className="case-hero-clip w-full aspect-[16/9] rounded-[24px] overflow-hidden border border-lavender/25 bg-[#0B122B] shadow-[0_30px_90px_rgba(0,0,0,0.75)] mb-12 sm:mb-16 will-change-[clip-path,transform]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* ================= PROJECT METADATA BAR ================= */}
        <div className="case-stagger grid grid-cols-2 lg:grid-cols-4 gap-5 p-6 sm:p-8 rounded-[24px] glass-card mb-14 sm:mb-20">
          <div>
            <span className="block font-sans text-[11px] uppercase tracking-[0.2em] text-lavender/80 mb-1.5">
              Client
            </span>
            <p className="font-sans text-sm sm:text-base text-warm-white font-medium">
              {project.client}
            </p>
          </div>

          <div>
            <span className="block font-sans text-[11px] uppercase tracking-[0.2em] text-lavender/80 mb-1.5">
              Role
            </span>
            <p className="font-sans text-sm sm:text-base text-warm-white font-medium">
              {project.role}
            </p>
          </div>

          <div>
            <span className="block font-sans text-[11px] uppercase tracking-[0.2em] text-lavender/80 mb-1.5">
              Year
            </span>
            <p className="font-sans text-sm sm:text-base text-warm-white font-medium">
              {project.year}
            </p>
          </div>

          <div>
            <span className="block font-sans text-[11px] uppercase tracking-[0.2em] text-lavender/80 mb-1.5">
              Tools
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-2.5 py-0.5 rounded-md bg-midnight/80 border border-cool-grey/15 font-sans text-xs text-cool-grey/90"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ================= CASE STUDY: CHALLENGE & SOLUTION ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 mb-16 sm:mb-24">
          <div className="lg:col-span-6 space-y-4">
            <span className="font-sans text-xs uppercase tracking-[0.24em] text-lavender">
              01 — The Challenge
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl text-warm-white">
              Understanding the Problem
            </h2>
            <p className="font-sans text-cool-grey/80 text-sm sm:text-base leading-[1.75]">
              {project.challenge}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <span className="font-sans text-xs uppercase tracking-[0.24em] text-lavender">
              02 — The Solution
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl text-warm-white">
              Crafting the Experience
            </h2>
            <p className="font-sans text-cool-grey/80 text-sm sm:text-base leading-[1.75]">
              {project.solution}
            </p>

            {/* Deliverables + Live Link */}
            <div className="pt-4 flex flex-wrap items-center gap-2">
              {project.deliverables.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full bg-lavender/10 border border-lavender/25 font-sans text-xs text-lavender"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ================= PROJECT IMAGE GALLERY ================= */}
        <section className="mb-20 sm:mb-28">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-2xl sm:text-3xl text-warm-white">
              Visual Showcase
            </h2>

            {project.liveUrl && project.liveUrl !== "#" && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-lavender to-indigo-deep text-warm-white font-sans text-xs sm:text-sm font-medium shadow-[0_8px_24px_rgba(164,140,250,0.35)] hover:scale-105 transition-transform"
              >
                <span>Visit Live Project</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.gallery.map((imgSrc, idx) => (
              <div
                key={`${imgSrc}-${idx}`}
                className={`rounded-[22px] overflow-hidden border border-cool-grey/15 bg-[#0B122B] shadow-[0_20px_50px_rgba(0,0,0,0.55)] ${
                  idx === 0 && project.gallery.length % 2 !== 0
                    ? "md:col-span-2 aspect-[16/9]"
                    : "aspect-[16/11]"
                }`}
              >
                <img
                  src={imgSrc}
                  alt={`${project.title} preview ${idx + 1}`}
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </section>

        {/* ================= MORE PROJECTS IN THE SAME CATEGORY ================= */}
        {relatedProjects.length > 0 && (
          <section className="pt-14 border-t border-cool-grey/15">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="block font-sans text-xs uppercase tracking-[0.24em] text-lavender mb-2">
                  Same Category
                </span>
                <h2 className="font-heading text-2xl sm:text-4xl text-warm-white">
                  More in {project.category}
                </h2>
              </div>

              <Link
                href="/portfolio"
                className="font-sans text-sm text-lavender hover:text-warm-white transition-colors"
              >
                View All Selected Works →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/portfolio/${rel.slug}`}
                  className="group rounded-[22px] overflow-hidden border border-lavender/20 bg-[#0A1026]/85 transition-all duration-300 hover:border-lavender/80 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(164,140,250,0.3)]"
                >
                  <div className="aspect-[16/11] w-full overflow-hidden bg-midnight">
                    <img
                      src={rel.image}
                      alt={rel.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="block font-sans text-[11px] tracking-widest text-lavender/80 mb-1">
                        {rel.category} • {rel.year}
                      </span>
                      <h3 className="font-heading text-lg sm:text-xl text-warm-white truncate group-hover:text-lavender transition-colors">
                        {rel.title}
                      </h3>
                    </div>

                    <span className="shrink-0 w-9 h-9 rounded-full border border-lavender/35 flex items-center justify-center text-lavender group-hover:bg-lavender group-hover:text-midnight transition-all">
                      →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}