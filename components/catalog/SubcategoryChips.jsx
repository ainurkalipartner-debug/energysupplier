import Link from "next/link";

export default function SubcategoryChips({ basePath, subcategories, activeSlug }) {
  if (!subcategories || subcategories.length === 0) return null;

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-none">
      <Link href={basePath} className={`chip-light shrink-0 ${!activeSlug ? "active" : ""}`}>
        Все
      </Link>
      {subcategories.map((s) => (
        <Link
          key={s.slug}
          href={`${basePath}?sub=${s.slug}`}
          className={`chip-light shrink-0 ${activeSlug === s.slug ? "active" : ""}`}
        >
          {s.name}
        </Link>
      ))}
    </div>
  );
}
