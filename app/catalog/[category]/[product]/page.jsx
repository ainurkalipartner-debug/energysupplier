import { notFound } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/catalog/ProductCard";
import AvailabilityNotice from "@/components/catalog/AvailabilityNotice";
import QuoteActions from "@/components/catalog/QuoteActions";
import { CATEGORY_ICONS } from "@/components/CategoryIcons";
import { getCategories, getCategory, getProduct, getRelatedProducts } from "@/lib/catalog";
import { productJsonLd, breadcrumbJsonLd } from "@/lib/schema";

export function generateStaticParams() {
  const params = [];
  for (const category of getCategories()) {
    for (const product of category.products) {
      params.push({ category: category.slug, product: product.slug });
    }
  }
  return params;
}

export function generateMetadata({ params }) {
  const product = getProduct(params.category, params.product);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.name} — ${product.categoryName}. Цена по запросу, поставка по Казахстану. ELECTROCITY, Атырау.`,
    alternates: { canonical: `/catalog/${product.categorySlug}/${product.slug}` },
  };
}

export default function ProductPage({ params }) {
  const category = getCategory(params.category);
  const product = getProduct(params.category, params.product);
  if (!category || !product) notFound();

  const related = getRelatedProducts(product, 4);
  const Icon = CATEGORY_ICONS[category.icon];

  const crumbs = [
    { label: "Каталог", href: "/catalog" },
    { label: category.name, href: `/catalog/${category.slug}` },
    { label: product.name },
  ];

  const attributeEntries = Object.entries(product.attributes || {});

  return (
    <main>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(product)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(crumbs)) }}
      />

      <PageHero crumbs={crumbs} title={product.name} />

      <section className="surface-light bg-light-grid py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-5">
              <div className="relative aspect-square w-full bg-white border border-[#e3e7ee] overflow-hidden">
                {product.image ? (
                  <Image src={product.image} alt={product.name} fill sizes="(max-width: 1024px) 100vw, 480px" className="object-contain p-8" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-[#aab3c4] p-16">{Icon && <Icon />}</div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              {product.subcategoryName && (
                <span className="text-xs uppercase tracking-wide text-[#8993a8] mb-2">{product.subcategoryName}</span>
              )}
              <h2 className="sr-only">{product.name}</h2>
              {product.sku && (
                <div className="text-sm text-[#5b6478] mb-4">
                  Артикул / код: <span className="font-medium text-[#161b22]">{product.sku}</span>
                </div>
              )}

              <div className="inline-flex items-center gap-2 text-lg font-semibold text-[#1d4ed8] mb-6">
                Цена по запросу
              </div>

              {attributeEntries.length > 0 && (
                <div className="border border-[#e3e7ee] divide-y divide-[#eceff4] mb-6">
                  {attributeEntries.map(([label, value]) => (
                    <div key={label} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 px-4 py-3 text-sm">
                      <span className="sm:w-48 shrink-0 text-[#8993a8]">{label}</span>
                      <span className="text-[#161b22]">{value}</span>
                    </div>
                  ))}
                  {product.unit && (
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 px-4 py-3 text-sm">
                      <span className="sm:w-48 shrink-0 text-[#8993a8]">Единица измерения</span>
                      <span className="text-[#161b22]">{product.unit}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="mb-6">
                <AvailabilityNotice />
              </div>

              <QuoteActions name={product.name} sku={product.sku} slug={`${product.categorySlug}/${product.slug}`} />
            </div>
          </div>

          {product.bom && product.bom.length > 0 && <BomTable bom={product.bom} />}

          {related.length > 0 && (
            <div className="mt-16 border-t border-[#e3e7ee] pt-10">
              <h2 className="text-lg font-semibold text-[#161b22] mb-5">Похожие позиции</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
                {related.map((p) => (
                  <ProductCard key={p.slug} product={p} categoryIcon={category.icon} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  );
}

function BomTable({ bom }) {
  return (
    <div className="border-t border-[#e3e7ee] pt-10 mb-4">
      <h2 className="text-lg font-semibold text-[#161b22] mb-2">Состав комплектации</h2>
      <p className="text-sm text-[#5b6478] mb-5 max-w-2xl">
        Перечень материалов и количество на одно изделие согласно типовому проекту.
      </p>
      <div className="overflow-x-auto border border-[#e3e7ee]">
        <table className="w-full text-sm">
          <thead className="bg-[#f0f2f6] text-[#475066] text-xs uppercase tracking-wide">
            <tr>
              <th className="text-left px-4 py-3">Наименование</th>
              <th className="text-left px-4 py-3 w-32">Кол-во</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#eceff4]">
            {bom.map((item, i) => (
              <tr key={i} className="hover:bg-[#f8f9fb]">
                <td className="px-4 py-2.5 text-[#161b22]">{item.name}</td>
                <td className="px-4 py-2.5 text-[#5b6478]">{item.qty ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
