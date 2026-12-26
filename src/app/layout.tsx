import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";

const aileron = localFont({
  src: "../fonts/Aileron-Regular.otf",
  variable: "--font-aileron",
  display: "swap",
});

const aseno = localFont({
  src: "../fonts/Aseno.otf",
  variable: "--font-aseno",
  display: "swap",
});

const aakar = localFont({
  src: "../fonts/Aakar-Regular.ttf",
  variable: "--font-aakar",
  display: "swap",
});

const naganoshi = localFont({
  src: "../fonts/Naganoshi.ttf",
  variable: "--font-naganoshi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vishakha — Creative Developer & Designer",
  description:
    "I blend strategy, design, code, motion, and storytelling to build brands that people remember.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${aileron.variable} ${aseno.variable} ${aakar.variable} ${naganoshi.variable}`}
    >
      <body className="bg-bg text-warm-white antialiased">
        <Preloader />
        <SmoothScroll>
          <Navbar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}