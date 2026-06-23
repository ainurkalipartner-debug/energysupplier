import meta from "@/data/category-meta.json";

export function getCategoryList() {
  return meta
    .filter((m) => m.kind !== "compatibilityTable")
    .map((m) => ({
      slug: m.slug,
      name: m.name,
      shortDescription: m.shortDescription,
      icon: m.icon,
    }));
}
