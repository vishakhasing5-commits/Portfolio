import PortfolioSpring from "@/components/PortfolioSpring";

export const metadata = {
  title: "Portfolio | Vishakha",
  description: "A cinematic 3D visual archive of design, motion, and code.",
};

export default function PortfolioPage() {
  return (
    <main className="relative bg-midnight text-warm-white">
      <PortfolioSpring />
    </main>
  );
}