import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import CategoryShowcase from "@/components/CategoryShowcase";
import WhyUs from "@/components/WhyUs";
import Industries from "@/components/Industries";
import Brands from "@/components/Brands";
import DeliveryBand from "@/components/DeliveryBand";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageLoader from "@/components/PageLoader";

export default function Page() {
  return (
    <main className="page-in relative">
      <PageLoader />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <CategoryShowcase />
      <WhyUs />
      <Industries />
      <Brands />
      <DeliveryBand />
      <Contact index="08 / 08" />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
