import AboutPageContent from "@/components/AboutPageContent";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About | Vishakha",
  description:
    "The story, creative process, and inspirations behind Vishakha's multidisciplinary design and code.",
};

export default function AboutPage() {
  return (
    <main className="bg-midnight text-warm-white">
      <AboutPageContent />
      <Footer />
    </main>
  );
}