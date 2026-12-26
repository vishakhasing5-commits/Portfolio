import ContactPageContent from "@/components/ContactPageContent";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Contact | Vishakha",
  description:
    "Reach out to Vishakha for web development, UI/UX design, motion, and creative collaborations.",
};

export default function ContactPage() {
  return (
    <main className="bg-midnight text-warm-white">
      <ContactPageContent />
      <Footer />
    </main>
  );
}