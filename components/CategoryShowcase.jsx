"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";
import { CATEGORY_ICONS } from "@/components/CategoryIcons";
import { getCategoryList } from "@/lib/categories";

export default function CategoryShowcase() {
  const categories = getCategoryList();

  return (
    <section id="catalog" className="section relative bg-graphite-800 noise">
      <div className="absolute inset-0 bg-tech-grid-sm opacity-30 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]" />
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12">
        <SectionLabel
          index="03 / 08"
          name="Категории продукции"
          titleLines={["Каталог для промышленной", "энергетики Казахстана."]}
          subtitle="13 направлений и более 4 600 позиций — от изоляторов и линейной арматуры до силовых трансформаторов и комплектации опор ЛЭП."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
          {categories.map((c, i) => {
            const Icon = CATEGORY_ICONS[c.icon];
            return (
              <CategoryCard key={c.slug} category={c} Icon={Icon} index={i} />
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <Link href="/catalog" className="btn btn-ghost group">
            Весь каталог
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function CategoryCard({ category, Icon, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        href={`/catalog/${category.slug}`}
        className="group relative bg-graphite-900 p-8 md:p-10 min-h-[24rem] flex flex-col justify-between glow-hover border border-transparent overflow-hidden h-full"
      >
        <span className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 bg-cyan-400/0 group-hover:bg-cyan-400/15 rounded-full blur-3xl transition-colors duration-700" />
        <span className="pointer-events-none absolute -bottom-24 -left-24 w-48 h-48 bg-electric-500/0 group-hover:bg-electric-500/15 rounded-full blur-3xl transition-colors duration-700" />
        <div className="flex items-start justify-between relative">
          <div className="display-mono text-cyan-400">/ {String(index + 1).padStart(2, "0")}</div>
          <ArrowUpRight size={18} className="text-steel-500 group-hover:text-cyan-300 group-hover:rotate-45 transition-all duration-500" />
        </div>

        <div className="my-8 h-20 w-20 text-silver-400 group-hover:text-cyan-300 transition-colors">
          {Icon && <Icon />}
        </div>

        <div>
          <h3 className="font-display text-xl md:text-2xl text-white tracking-tightest mb-3 leading-tight">
            {category.name}
          </h3>
          <p className="text-silver-500 text-sm leading-relaxed mb-6 min-h-[4rem]">
            {category.shortDescription}
          </p>
          <div className="display-mono text-[10.5px] text-silver-400 group-hover:text-cyan-300 transition-colors flex items-center gap-2">
            Смотреть категорию
            <span className="inline-block h-px w-6 bg-gradient-to-r from-cyan-400 to-electric-500 opacity-60 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
