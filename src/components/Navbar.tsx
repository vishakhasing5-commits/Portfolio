"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-2.5 sm:py-3 px-4 sm:px-6 lg:px-10"
          : "py-4 sm:py-5 px-5 sm:px-8 lg:px-14"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className={`max-w-[1440px] mx-auto flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? "px-5 sm:px-7 py-2.5 rounded-full bg-[#070C1E]/80 backdrop-blur-xl border border-lavender/20 shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
            : "px-1 py-1 bg-transparent border border-transparent"
        }`}
      >
        {/* ================= BRAND / SIGNATURE ================= */}
        <Link
          href="/"
          className="group flex items-center focus:outline-none"
          aria-label="Vishakha Home"
        >
          <img
            src="/assets/Sign/Sign.svg"
            alt="Vishakha Signature"
            className="h-9 sm:h-11 w-auto object-contain transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_14px_rgba(164,140,250,0.65)]"
          />
        </Link>

        {/* ================= DESKTOP NAV LINKS ================= */}
        <ul className="hidden lg:flex items-center gap-8 xl:gap-10">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : item.href === "/about"
                ? pathname === "/about"
                : item.href === "/portfolio"
                ? pathname.startsWith("/portfolio")
                : false;

            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`relative font-sans text-sm tracking-wide transition-colors duration-250 py-1 ${
                    isActive
                      ? "text-warm-white font-medium"
                      : "text-cool-grey/75 hover:text-warm-white"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-lavender to-indigo-deep transition-all duration-300 ${
                      isActive ? "w-full opacity-100" : "w-0 opacity-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* ================= RIGHT ACTIONS (SOCIALS + CONTACT BUTTON) ================= */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Social Icons */}
          <div className="flex items-center gap-2 pr-3 border-r border-cool-grey/15">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-cool-grey/20 flex items-center justify-center text-cool-grey/80 transition-all duration-300 hover:border-lavender hover:text-lavender hover:bg-lavender/10"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full border border-cool-grey/20 flex items-center justify-center text-cool-grey/80 transition-all duration-300 hover:border-lavender hover:text-lavender hover:bg-lavender/10"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>

            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-9 h-9 rounded-full border border-cool-grey/20 flex items-center justify-center text-cool-grey/80 transition-all duration-300 hover:border-lavender hover:text-lavender hover:bg-lavender/10"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </a>
          </div>

          {/* Primary Contact CTA Button */}
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-lavender to-indigo-deep text-warm-white font-sans text-sm font-medium tracking-wide shadow-[0_6px_22px_rgba(164,140,250,0.35)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_10px_28px_rgba(164,140,250,0.52)]"
          >
            <span>Contact</span>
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
          </Link>
        </div>

        {/* ================= MOBILE HAMBURGER BUTTON ================= */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          aria-expanded={menuOpen}
          className="lg:hidden w-10 h-10 rounded-full border border-cool-grey/20 bg-midnight/60 backdrop-blur-md flex flex-col items-center justify-center gap-1.5 text-warm-white cursor-pointer"
        >
          <span
            className={`w-5 h-[1.5px] bg-warm-white rounded-full transition-all duration-300 ${
              menuOpen ? "translate-y-[4.5px] rotate-45 bg-lavender" : ""
            }`}
          />
          <span
            className={`w-5 h-[1.5px] bg-warm-white rounded-full transition-all duration-300 ${
              menuOpen ? "-translate-y-[3px] -rotate-45 bg-lavender" : ""
            }`}
          />
        </button>
      </nav>

      {/* ================= MOBILE DROPDOWN MENU ================= */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
          menuOpen ? "max-h-[380px] opacity-100 mt-3" : "max-h-0 opacity-0 mt-0"
        }`}
      >
        <div className="max-w-[1440px] mx-auto rounded-[24px] bg-[#070C1E]/95 backdrop-blur-xl border border-lavender/25 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.75)] flex flex-col gap-4">
          <ul className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.href === "/about"
                  ? pathname === "/about"
                  : item.href === "/portfolio"
                  ? pathname.startsWith("/portfolio")
                  : false;

              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-3 py-2 rounded-xl font-sans text-base transition-colors ${
                      isActive
                        ? "bg-lavender/15 text-lavender font-medium"
                        : "text-cool-grey/85 hover:bg-warm-white/5 hover:text-warm-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="pt-3 border-t border-cool-grey/15 flex items-center justify-between gap-3">
            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-gradient-to-r from-lavender to-indigo-deep text-warm-white font-sans text-sm font-medium shadow-[0_6px_20px_rgba(164,140,250,0.35)]"
            >
              <span>Contact Me</span>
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
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}