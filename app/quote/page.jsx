import Link from "next/link";
import { X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import { getProduct } from "@/lib/catalog";

export const metadata = {
  title: "Запросить коммерческое предложение",
  description:
    "Запросите коммерческое предложение на электрооборудование ELECTROCITY — менеджер ответит в течение одного рабочего дня.",
  alternates: { canonical: "/quote" },
};

export default function QuotePage({ searchParams }) {
  const productParam = searchParams?.product || "";
  const [categorySlug, productSlug] = productParam.split("/");
  const product = categorySlug && productSlug ? getProduct(categorySlug, productSlug) : null;

  const prefillMessage = product
    ? `Интересует позиция «${product.name}»${product.sku ? ` (${product.sku})` : ""}. Прошу подготовить коммерческое предложение.`
    : "";

  return (
    <main>
      <Navbar />
      <PageHero
        crumbs={[{ label: "Запросить КП" }]}
        title="Запросить коммерческое предложение"
        subtitle="Заполните форму или напишите в WhatsApp — рассчитаем стоимость и сроки поставки индивидуально под ваш запрос."
      />

      {product && (
        <div className="bg-graphite-800 border-y border-white/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between gap-4 flex-wrap">
            <span className="text-sm text-silver-300">
              Запрос по позиции:{" "}
              <Link href={`/catalog/${product.categorySlug}/${product.slug}`} className="text-cyan-400 hover:text-cyan-300 font-medium">
                {product.name}
              </Link>
            </span>
            <Link href="/quote" className="text-silver-500 hover:text-silver-300 inline-flex items-center gap-1 text-xs">
              <X size={12} /> Очистить
            </Link>
          </div>
        </div>
      )}

      <Contact showLabel={false} prefillMessage={prefillMessage} />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
