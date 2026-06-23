"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SectionLabel from "@/components/SectionLabel";
import { BRANDS } from "@/lib/brands";

export default function Brands({ showLabel = true }) {
  const loop = [...BRANDS, ...BRANDS];

  return (
    <section id="brands" className="section relative bg-graphite-900 noise">
      <div className="absolute inset-0 bg-tech-grid-sm opacity-20 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]" />
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12">
        {showLabel && (
          <SectionLabel
            index="06 / 08"
            name="Бренды и производители"
            titleLines={["Оборудование проверенных", "производителей."]}
            subtitle="Работаем с продукцией IEK, ENSTO, KARAT, EKF и других производителей — поможем подобрать нужную модель или аналог."
          />
        )}

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-white/10 border border-white/10"
        >
          {BRANDS.map((b, i) => (
            <Link
              key={b.name}
              href={`/search?q=${encodeURIComponent(b.query)}`}
              className="bg-graphite-900 min-h-[10rem] flex flex-col items-center justify-center text-center gap-2 px-4 hover:bg-graphite-800 transition-colors group relative"
            >
              <span className="font-display text-xl md:text-2xl tracking-tightest text-silver-300 group-hover:text-white transition-colors">
                {b.name}
              </span>
              <span className="text-xs text-steel-600 group-hover:text-silver-400 transition-colors leading-relaxed max-w-[14rem]">
                {b.description}
              </span>
              <span className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.12),transparent_70%)]" />
              <span className="absolute top-2 right-2 display-mono text-[9px] opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400">
                /{(i + 1).toString().padStart(2, "0")}
              </span>
            </Link>
          ))}
          <Link
            href="/quote"
            className="bg-graphite-900 min-h-[10rem] flex flex-col items-center justify-center text-center gap-2 px-4 hover:bg-graphite-800 transition-colors group"
          >
            <span className="font-display text-lg md:text-xl tracking-tightest text-cyan-400 group-hover:text-cyan-300 transition-colors">
              + другие бренды
            </span>
            <span className="text-xs text-steel-600 group-hover:text-silver-400 transition-colors">
              Уточните у менеджера
            </span>
          </Link>
        </motion.div>

        <div className="mt-20 border-y border-white/10 overflow-hidden">
          <div className="marquee-track py-6">
            {loop.map((b, i) => (
              <div key={i} className="flex items-center gap-10 px-8 whitespace-nowrap">
                <span className="font-display text-3xl md:text-4xl tracking-tightest text-steel-700">{b.name}</span>
                <span className="display-mono text-cyan-400">/</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
