import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageHero from "@/components/PageHero";
import Brands from "@/components/Brands";

export const metadata = {
  title: "Бренды и производители",
  description:
    "ELECTROCITY работает с продукцией производителей IEK, ENSTO, KARAT, EKF и других — поможем подобрать нужную модель или аналог.",
  alternates: { canonical: "/brands" },
};

export default function BrandsPage() {
  return (
    <main>
      <Navbar />
      <PageHero
        crumbs={[{ label: "Бренды" }]}
        title="Бренды и производители"
        subtitle="Работаем с продукцией проверенных производителей электротехнического оборудования — поможем подобрать нужную модель, аналог или альтернативу под ваш проект."
      />
      <Brands showLabel={false} />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
