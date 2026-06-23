import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/catalog/ProductCard";
import SubcategoryChips from "@/components/catalog/SubcategoryChips";
import Pagination from "@/components/catalog/Pagination";
import AvailabilityNotice from "@/components/catalog/AvailabilityNotice";
import QuoteActions from "@/components/catalog/QuoteActions";
import { getCategories, getCategory } from "@/lib/catalog";
import { breadcrumbJsonLd } from "@/lib/schema";

const PAGE_SIZE = 24;

export function generateStaticParams() {
  return getCategories().map((c) => ({ category: c.slug }));
}

export function generateMetadata({ params }) {
  const category = getCategory(params.category);
  if (!category) return {};
  return {
    title: category.name,
    description: `${category.shortDescription} Цены по запросу — уточняйте у менеджеров ELECTROCITY.`,
    alternates: { canonical: `/catalog/${category.slug}` },
  };
}

export default function CategoryPage({ params, searchParams }) {
  const category = getCategory(params.category);
  if (!category) notFound();

  const activeSub = searchParams?.sub || null;
  const page = Math.max(1, parseInt(searchParams?.page, 10) || 1);
  const basePath = `/catalog/${category.slug}`;

  const filtered = activeSub
    ? category.products.filter((p) => p.subcategorySlug === activeSub)
    : category.products;

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);

  const crumbs = [{ label: "Каталог", href: "/catalog" }, { label: category.name }];

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(crumbs)) }}
      />
      <Navbar />
      <PageHero crumbs={crumbs} title={category.name} subtitle={category.shortDescription} />

      <section className="surface-light bg-light-grid py-12 md:py-16 min-h-[40vh]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="mb-8">
            <AvailabilityNotice />
          </div>

          {category.productCount === 0 ? (
            <EmptyCategoryCta category={category} />
          ) : (
            <>
              <SubcategoryChips basePath={basePath} subcategories={category.subcategories} activeSlug={activeSub} />

              <div className="flex items-center justify-between mt-6 mb-5">
                <span className="text-sm text-[#5b6478]">
                  {filtered.length.toLocaleString("ru-RU")} {filtered.length === 1 ? "позиция" : "позиций"}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
                {pageItems.map((p) => (
                  <ProductCard key={p.slug} product={p} categoryIcon={category.icon} />
                ))}
              </div>

              <Pagination basePath={basePath} sub={activeSub} page={page} totalPages={totalPages} />
            </>
          )}

          {category.compatibilityTable && category.compatibilityTable.length > 0 && (
            <CompatibilityTable rows={category.compatibilityTable} />
          )}

          <div className="mt-14 border-t border-[#e3e7ee] pt-10">
            <h2 className="text-lg font-semibold text-[#161b22] mb-4">Не нашли нужную позицию?</h2>
            <p className="text-sm text-[#5b6478] mb-5 max-w-xl">
              Каталог регулярно обновляется. Напишите менеджеру — поможем подобрать аналог или
              уточнить наличие у поставщика.
            </p>
            <QuoteActions name={category.name} />
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  );
}

function EmptyCategoryCta({ category }) {
  return (
    <div className="card-light p-8 md:p-12 text-center max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold text-[#161b22] mb-3">Изготовление по индивидуальному проекту</h2>
      <p className="text-sm text-[#5b6478] leading-relaxed mb-6">
        {category.shortDescription} Присылайте техническое задание или однолинейную схему — рассчитаем
        состав, сроки изготовления и подготовим коммерческое предложение.
      </p>
      <div className="flex justify-center">
        <QuoteActions name={category.name} />
      </div>
    </div>
  );
}

function CompatibilityTable({ rows }) {
  return (
    <div className="mt-14 border-t border-[#e3e7ee] pt-10">
      <h2 className="text-lg font-semibold text-[#161b22] mb-2">Подбор траверс по типам опор</h2>
      <p className="text-sm text-[#5b6478] mb-6 max-w-2xl">
        Справочная таблица совместимости траверс, оголовков и крепежа с типовыми марками опор —
        для подбора комплектующих под существующий проект.
      </p>
      <div className="overflow-x-auto border border-[#e3e7ee]">
        <table className="w-full text-sm whitespace-nowrap">
          <thead className="bg-[#f0f2f6] text-[#475066] text-xs uppercase tracking-wide">
            <tr>
              <th className="text-left px-4 py-3">Траверса / оголовок</th>
              <th className="text-left px-4 py-3">Серия</th>
              <th className="text-left px-4 py-3">Крепление</th>
              <th className="text-left px-4 py-3">Кол-во на изделие</th>
              <th className="text-left px-4 py-3">Марка опоры</th>
              <th className="text-left px-4 py-3">Тип опоры</th>
              <th className="text-left px-4 py-3">Аналог</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eceff4]">
            {rows.slice(0, 200).map((r, i) => (
              <tr key={i} className="hover:bg-[#f8f9fb]">
                <td className="px-4 py-2.5 font-medium text-[#161b22]">{r.traverse}</td>
                <td className="px-4 py-2.5 text-[#5b6478]">{r.series}</td>
                <td className="px-4 py-2.5 text-[#5b6478]">{r.connection}</td>
                <td className="px-4 py-2.5 text-[#5b6478]">{r.qtyPerUnit}</td>
                <td className="px-4 py-2.5 text-[#5b6478]">{r.poleMark}</td>
                <td className="px-4 py-2.5 text-[#5b6478]">{r.poleType}</td>
                <td className="px-4 py-2.5 text-[#5b6478]">{r.analog}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length > 200 && (
        <p className="text-xs text-[#8993a8] mt-3">
          Показаны первые 200 из {rows.length} строк. Полную таблицу подбора пришлём по запросу.
        </p>
      )}
    </div>
  );
}
