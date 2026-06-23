import Link from "next/link";
import { Search, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/catalog/ProductCard";
import { searchProducts, getCategory } from "@/lib/catalog";

export const metadata = {
  title: "Результаты поиска",
  robots: { index: false, follow: true },
};

export default function SearchPage({ searchParams }) {
  const query = (searchParams?.q || "").trim();
  const results = query ? searchProducts(query, 60) : [];

  return (
    <main>
      <Navbar />
      <PageHero
        crumbs={[{ label: "Поиск" }]}
        title={query ? `Результаты поиска: «${query}»` : "Поиск по каталогу"}
        subtitle={query ? `Найдено ${results.length.toLocaleString("ru-RU")} ${results.length === 1 ? "позиция" : "позиций"}.` : "Введите название, артикул или категорию оборудования."}
      />

      <section className="surface-light bg-light-grid py-12 md:py-16 min-h-[40vh]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <form action="/search" method="GET" className="flex items-center relative max-w-xl mb-10">
            <Search size={16} className="absolute left-4 text-[#8993a8] pointer-events-none" />
            <input
              type="text"
              name="q"
              defaultValue={query}
              placeholder="Например: автоматический выключатель, ШФ20Г, IEK…"
              className="w-full bg-white border border-[#dde2ea] focus:border-[#2563eb] outline-none text-sm text-[#161b22] pl-11 pr-4 py-3.5 transition-colors"
            />
          </form>

          {query && results.length === 0 && (
            <div className="card-light p-10 text-center max-w-xl">
              <p className="text-[#5b6478] mb-5">
                По запросу «{query}» ничего не найдено. Попробуйте сократить запрос или уточните
                позицию у менеджера — поможем подобрать аналог.
              </p>
              <Link href="/quote" className="inline-flex items-center gap-2 text-sm font-medium text-[#1d4ed8]">
                Написать менеджеру
                <ArrowUpRight size={14} />
              </Link>
            </div>
          )}

          {results.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
              {results.map((p) => (
                <ProductCard key={p.slug} product={p} categoryIcon={getCategory(p.categorySlug)?.icon} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
