"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionLabel from "@/components/SectionLabel";
import { useLang } from "@/lib/i18n";

export default function Industries() {
  const { t } = useLang();
  const items = t.industries.items;
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (active >= items.length) setActive(0);
  }, [items, active]);

  const current = items[active] || items[0];

  return (
    <section
      id="industries"
      className="section relative bg-graphite-800 noise overflow-hidden"
    >
      <div className="absolute inset-0 bg-tech-grid opacity-25 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12">
        <SectionLabel
          index="05 / 07"
          name={t.industries.sectionName}
          titleLines={t.industries.titleLines}
          accentLast
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 border-t border-white/10">
            {items.map((it, i) => {
              const isActive = i === active;
              return (
                <button
                  key={it.code}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`group relative w-full text-left border-b border-white/10 py-6 md:py-8 px-2 transition-colors duration-500 ${
                    isActive ? "bg-graphite-900/70" : ""
                  }`}
                >
                  {isActive && (
                    <span className="pointer-events-none absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 via-electric-400 to-electric-600 shadow-[0_0_10px_rgba(34,211,238,0.7)]" />
                  )}
                  <div className="flex items-center justify-between gap-6">
                    <div className="flex items-center gap-5">
                      <span
                        className={`display-mono transition-colors ${
                          isActive ? "text-cyan-400" : ""
                        }`}
                      >
                        {it.code}
                      </span>
                      <span
                        className={`font-display text-2xl md:text-3xl lg:text-[2.25rem] tracking-tightest transition-colors duration-500 ${
                          isActive ? "text-white" : "text-silver-500"
                        }`}
                      >
                        {it.name}
                      </span>
                    </div>
                    <span
                      className={`block h-px transition-all duration-500 ${
                        isActive
                          ? "w-16 bg-gradient-to-r from-cyan-400 to-electric-500 shadow-[0_0_8px_rgba(34,211,238,0.6)]"
                          : "w-6 bg-white/20 group-hover:w-10"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 relative">
            <div className="relative border border-white/10 glass min-h-[28rem] p-8 md:p-12 overflow-hidden">
              <span className="tick tick-tl" />
              <span className="tick tick-tr" />
              <span className="tick tick-bl" />
              <span className="tick tick-br" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${current.code}-${t.code}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col h-full justify-between gap-10"
                >
                  <div className="flex items-center justify-between">
                    <span className="display-mono text-cyan-400">
                      / {current.code}
                    </span>
                    <span className="display-mono">
                      [{String(active + 1).padStart(2, "0")} / 0{items.length}]
                    </span>
                  </div>

                  <div>
                    <div className="display-mono mb-4">
                      {t.common.sectorBrief}
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl lg:text-[2.25rem] text-white tracking-tightest leading-[1.15] mb-6">
                      {current.headline}
                    </h3>
                    <p className="text-silver-400 text-base md:text-lg leading-relaxed max-w-xl">
                      {current.desc}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-6">
                    <div>
                      <div className="display-mono mb-1">
                        {t.common.keyMetric}
                      </div>
                      <div className="font-display text-3xl md:text-4xl lg:text-[3rem] text-gradient-cool tracking-tightest">
                        {current.metric}
                      </div>
                      <div className="text-xs text-steel-500 mt-2">
                        {current.metricLabel}
                      </div>
                    </div>
                    <SectorGraphic seed={active} />
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="scan-line" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectorGraphic({ seed }) {
  const bars = Array.from({ length: 12 }, (_, i) => {
    const h = 20 + ((i * 13 + seed * 27) % 60);
    return h;
  });
  return (
    <svg viewBox="0 0 220 100" className="w-44 h-20">
      <defs>
        <linearGradient id={`bar-${seed}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      {bars.map((h, i) => (
        <rect
          key={i}
          x={i * 18}
          y={100 - h}
          width="10"
          height={h}
          fill={`url(#bar-${seed})`}
          opacity={0.35 + (i / bars.length) * 0.55}
        />
      ))}
    </svg>
  );
}
