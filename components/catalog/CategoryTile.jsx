import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_ICONS } from "@/components/CategoryIcons";

export default function CategoryTile({ category }) {
  const Icon = CATEGORY_ICONS[category.icon];
  return (
    <Link href={`/catalog/${category.slug}`} className="card-light group flex flex-col p-6 md:p-7 h-full">
      <div className="h-14 w-14 text-[#2563eb] mb-5">{Icon && <Icon />}</div>
      <h3 className="text-lg font-semibold text-[#161b22] mb-2 leading-snug group-hover:text-[#1d4ed8] transition-colors">
        {category.name}
      </h3>
      <p className="text-sm text-[#5b6478] leading-relaxed mb-4 flex-1">{category.shortDescription}</p>
      <div className="flex items-center justify-between text-xs">
        {typeof category.productCount === "number" && (
          <span className="text-[#8993a8]">{category.productCount} позиций</span>
        )}
        <span className="inline-flex items-center gap-1 text-[#1d4ed8] font-medium ml-auto">
          Смотреть
          <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </span>
      </div>
    </Link>
  );
}
