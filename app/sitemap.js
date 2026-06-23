import { getCategories } from "@/lib/catalog";

const SITE_URL = "https://electrocity.kz";

export default function sitemap() {
  const now = new Date();
  const categories = getCategories();

  const staticPages = [
    "",
    "/catalog",
    "/about",
    "/delivery",
    "/contacts",
    "/quote",
    "/brands",
    "/privacy",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1 : 0.6,
  }));

  const categoryPages = categories.map((c) => ({
    url: `${SITE_URL}/catalog/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const productPages = categories.flatMap((c) =>
    c.products.map((p) => ({
      url: `${SITE_URL}/catalog/${c.slug}/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    }))
  );

  return [...staticPages, ...categoryPages, ...productPages];
}
