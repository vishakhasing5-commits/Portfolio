import SectionRail from "@/components/SectionRail";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Showreel from "@/components/Showreel";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Showcase from "@/components/Showcase";
import Footer from "@/components/Footer";
import ChibiTourGuide from "@/components/ChibiTourGuide";

export default function HomePage() {
  return (
    <main className="relative bg-midnight text-warm-white">
      <SectionRail />
      <ChibiTourGuide />

      {/* 01: Start */}
      <Hero />

      {/* 02: The Mind */}
      <About />

      {/* Showreel: Circular Clip-Path Video Reveal */}
      <Showreel />

      {/* 03: The Journey */}
      <Experience />

      {/* 04: The Craft */}
      <Skills />

      {/* 05: Works */}
      <Showcase />

      {/* 06: Say Hello */}
      <Footer />
    </main>
  );
}