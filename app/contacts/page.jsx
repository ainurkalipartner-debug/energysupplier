import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";

export const metadata = {
  title: "Контакты",
  description:
    "Контакты ELECTROCITY: Атырау, ул. Махамбета, 122. Телефон и WhatsApp +7 707 040 9660, email info@electrocity.kz.",
  alternates: { canonical: "/contacts" },
};

export default function ContactsPage() {
  return (
    <main>
      <Navbar />
      <PageHero crumbs={[{ label: "Контакты" }]} title="Свяжитесь с нами" subtitle="Атырау, ул. Махамбета, 122 — отвечаем в течение одного рабочего дня." />
      <Contact showLabel={false} />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
