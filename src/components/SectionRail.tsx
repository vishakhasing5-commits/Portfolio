"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SECTIONS = [
  { id: "home", num: "01", label: "Start" },
  { id: "about", num: "02", label: "The Mind" },
  { id: "showreel", num: "03", label: "In Motion" },
  { id: "experience", num: "04", label: "The Journey" },
  { id: "skills", num: "05", label: "The Craft" },
  { id: "showcase", num: "06", label: "Works" },
  { id: "contact", num: "07", label: "Say Hello" },
];

export default function SectionRail() {
  const [activeId, setActiveId] = useState("home");
  const [sectionProgress, setSectionProgress] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const triggers: ScrollTrigger[] = [];

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 45%",
        end: "bottom 45%",
        refreshPriority: -1,
        onEnter: () => setActiveId(id),
        onEnterBack: () => setActiveId(id),
        onUpdate: (self) => {
          if (self.isActive) {
            setSectionProgress(self.progress);
          }
        },
      });

      triggers.push(st);
    });

    const timer = setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      clearTimeout(timer);
      triggers.forEach((st) => st.kill());
    };
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveId(id);
    }
  };

  return (
    <aside
      aria-label="Section Progress"
      className="hidden xl:flex fixed left-6 2xl:left-10 top-1/2 -translate-y-1/2 z-40 flex-col items-start select-none"
    >
      {SECTIONS.map((sec, idx) => {
        const isActive = activeId === sec.id;
        const isLast = idx === SECTIONS.length - 1;

        return (
          <div key={sec.id} className="flex flex-col items-start">
            <button
              type="button"
              onClick={() => handleScrollTo(sec.id)}
              aria-current={isActive ? "location" : undefined}
              className="group relative text-left cursor-pointer focus:outline-none py-1 transition-transform duration-300"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`block font-sans text-base leading-tight transition-all duration-300 ${
                    isActive
                      ? "text-lavender font-semibold scale-110 origin-left drop-shadow-[0_0_10px_rgba(164,140,250,0.65)]"
                      : "text-cool-grey/35 group-hover:text-cool-grey/75"
                  }`}
                >
                  {sec.num}
                </span>

                {/* Active Glowing Dot */}
                <span
                  className={`w-1.5 h-1.5 rounded-full bg-lavender transition-all duration-300 ${
                    isActive
                      ? "opacity-100 scale-100 shadow-[0_0_10px_rgba(164,140,250,0.9)]"
                      : "opacity-0 scale-0"
                  }`}
                />
              </div>

              <span
                className={`block font-sans text-[11px] tracking-wide mt-0.5 transition-all duration-300 ${
                  isActive
                    ? "text-warm-white font-medium translate-x-0.5"
                    : "text-cool-grey/25 group-hover:text-cool-grey/65"
                }`}
              >
                {sec.label}
              </span>
            </button>

            {!isLast && (
              <div className="pl-2 my-1.5" aria-hidden="true">
                <div
                  className={`relative overflow-hidden rounded-full bg-cool-grey/15 transition-all duration-500 ${
                    isActive ? "w-[2px] h-12" : "w-[1px] h-8"
                  }`}
                >
                  {/* Live Scroll-Fill Bar Inside Active Rail */}
                  <div
                    className="w-full bg-gradient-to-b from-lavender to-warm-white rounded-full shadow-[0_0_8px_rgba(164,140,250,0.75)] transition-[height] duration-100"
                    style={{
                      height: isActive
                        ? `${Math.max(18, Math.round(sectionProgress * 100))}%`
                        : "0%",
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </aside>
  );
}