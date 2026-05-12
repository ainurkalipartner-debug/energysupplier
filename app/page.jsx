import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Products from "@/components/Products";
import WhyUs from "@/components/WhyUs";
import Industries from "@/components/Industries";
import Partners from "@/components/Partners";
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
      <Products />
      <WhyUs />
      <Industries />
      <Partners />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
