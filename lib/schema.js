const SITE_URL = "https://electrocity.kz";

export function productJsonLd(product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    ...(product.sku ? { sku: product.sku } : {}),
    category: product.categoryName,
    ...(product.image ? { image: `${SITE_URL}${product.image}` } : {}),
    description: `${product.name} — ${product.categoryName}. Поставка по Казахстану, цена по запросу.`,
    brand: { "@type": "Brand", name: "ELECTROCITY" },
  };
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      ...(it.href ? { item: `${SITE_URL}${it.href}` } : {}),
    })),
  };
}
