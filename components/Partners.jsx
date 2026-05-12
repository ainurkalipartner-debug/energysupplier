"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/SectionLabel";
import { useLang } from "@/lib/i18n";

const partners = [
  "VOLTARC",
  "NORDELEC",
  "PHASEON",
  "OMNICORE",
  "GRIDLINE",
  "TERAFAB",
  "ARCWORKS",
  "HELIOPOWER",
  "STEELBAY",
  "AXION",
  "DELTAFLUX",
  "VOLTAIRE",
];

export default function Partners() {
  const { t } = useLang();
  const loop = [...partners, ...partners];

  return (
    <section id="partners" className="section relative bg-graphite-900 noise">
      <div className="absolute inset-0 bg-tech-grid-sm opacity-20 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]" />
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12">
        <SectionLabel
          index="06 / 07"
          name={t.partners.sectionName}
          titleLines={t.partners.titleLines}
          subtitle={t.partners.subtitle}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-px bg-white/10 border border-white/10"
        >
          {partners.map((p, i) => (
            <div
              key={p}
              className="bg-graphite-900 h-28 md:h-32 flex items-center justify-center hover:bg-graphite-800 transition-colors group relative"
            >
              <span className="font-display text-xl md:text-2xl tracking-tightest text-silver-500 group-hover:text-white transition-colors">
                {p}
              </span>
              <span className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.12),transparent_70%)]" />
              <span className="absolute top-2 right-2 display-mono text-[9px] opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400">
                /{(i + 1).toString().padStart(2, "0")}
              </span>
            </div>
          ))}
        </motion.div>

        <div className="mt-20 border-y border-white/10 overflow-hidden">
          <div className="marquee-track py-6">
            {loop.map((p, i) => (
              <div
                key={i}
                className="flex items-center gap-10 px-8 whitespace-nowrap"
              >
                <span className="font-display text-3xl md:text-4xl tracking-tightest text-steel-700">
                  {p}
                </span>
                <span className="display-mono text-cyan-400">/</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
