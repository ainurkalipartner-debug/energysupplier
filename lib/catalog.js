import data from "@/data/catalog.json";

export function getCategories() {
  return data.categories;
}

export function getCategory(slug) {
  return data.categories.find((c) => c.slug === slug) || null;
}

export function getProduct(categorySlug, productSlug) {
  const cat = getCategory(categorySlug);
  if (!cat) return null;
  return cat.products.find((p) => p.slug === productSlug) || null;
}

export function getRelatedProducts(product, limit = 4) {
  const cat = getCategory(product.categorySlug);
  if (!cat) return [];
  const sameSub = product.subcategorySlug
    ? cat.products.filter((p) => p.subcategorySlug === product.subcategorySlug && p.slug !== product.slug)
    : [];
  if (sameSub.length >= limit) return sameSub.slice(0, limit);
  const rest = cat.products.filter((p) => p.slug !== product.slug && !sameSub.includes(p));
  return [...sameSub, ...rest].slice(0, limit);
}

export function searchProducts(query, limit = 60) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const results = [];
  for (const cat of data.categories) {
    for (const p of cat.products) {
      if (
        p.name.toLowerCase().includes(q) ||
        (p.sku && p.sku.toLowerCase().includes(q)) ||
        cat.name.toLowerCase().includes(q)
      ) {
        results.push(p);
        if (results.length >= limit) return results;
      }
    }
  }
  return results;
}

export function getTotalProductCount() {
  return data.categories.reduce((sum, c) => sum + c.productCount, 0);
}
