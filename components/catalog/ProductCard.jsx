import Link from "next/link";
import Image from "next/image";
import { CATEGORY_ICONS } from "@/components/CategoryIcons";

export default function ProductCard({ product, categoryIcon }) {
  const Icon = CATEGORY_ICONS[categoryIcon];

  return (
    <Link href={`/catalog/${product.categorySlug}/${product.slug}`} className="card-light group flex flex-col h-full">
      <div className="relative aspect-square w-full bg-[#f0f2f6] overflow-hidden">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 280px"
            className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-[#aab3c4] p-8">
            {Icon && <Icon />}
          </div>
        )}
        <span className="absolute top-2 left-2 chip-light !py-1 !px-2 !text-[9px] bg-white/90">Под заказ</span>
      </div>
      <div className="p-4 flex flex-col flex-1">
        {product.subcategoryName && (
          <span className="text-[10px] uppercase tracking-wide text-[#8993a8] mb-1.5 truncate">
            {product.subcategoryName}
          </span>
        )}
        <h3 className="text-sm font-semibold text-[#161b22] leading-snug line-clamp-3 mb-2 group-hover:text-[#1d4ed8] transition-colors">
          {product.name}
        </h3>
        <div className="mt-auto pt-2 flex items-center justify-between">
          <span className="text-xs font-medium text-[#1d4ed8]">Цена по запросу</span>
        </div>
      </div>
    </Link>
  );
}
