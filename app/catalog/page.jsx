import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageHero from "@/components/PageHero";
import CategoryTile from "@/components/catalog/CategoryTile";
import { getCategories } from "@/lib/catalog";

export const metadata = {
  title: "Каталог продукции",
  description:
    "Каталог электрооборудования ELECTROCITY: изоляторы и арматура, кабельные муфты, автоматика, трансформаторы, счётчики и другое. Более 4 600 позиций.",
  alternates: { canonical: "/catalog" },
};

export default function CatalogPage() {
  const categories = getCategories();
  const total = categories.reduce((sum, c) => sum + c.productCount, 0);

  return (
    <main>
      <Navbar />
      <PageHero
        crumbs={[{ label: "Каталог" }]}
        title="Каталог продукции"
        subtitle={`${categories.length} направлений и ${total.toLocaleString("ru-RU")}+ позиций электрооборудования и материалов. Цены — по запросу.`}
      />

      <section className="surface-light bg-light-grid py-14 md:py-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((c) => (
              <CategoryTile key={c.slug} category={c} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
