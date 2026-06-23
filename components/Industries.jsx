"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import SectionLabel from "@/components/SectionLabel";

const ITEMS = [
  {
    code: "I-01",
    name: "Энергетика",
    headline: "Генерация, передача, распределение.",
    desc: "Изоляторы, траверсы, распредустройства и кабельная продукция для сетевых компаний и энергообъектов.",
    categories: [
      { slug: "traversy", name: "Траверсы" },
      { slug: "izolyatory-i-armatura", name: "Изоляторы" },
      { slug: "ukm", name: "УКМ" },
    ],
  },
  {
    code: "I-02",
    name: "Строительство",
    headline: "Электроснабжение зданий и инфраструктуры.",
    desc: "Щитовое оборудование, автоматика и кабельная продукция для коммерческого и промышленного строительства.",
    categories: [
      { slug: "shchity-04kv", name: "Щиты 0,4 кВ" },
      { slug: "avtomatika", name: "Автоматика" },
      { slug: "kabelnye-mufty", name: "Кабельные муфты" },
    ],
  },
  {
    code: "I-03",
    name: "Нефтегаз",
    headline: "Оборудование для объектов добычи и переработки.",
    desc: "Силовые трансформаторы, распредустройства и комплектующие для энергоснабжения промышленных объектов.",
    categories: [
      { slug: "transformatory-tm-tmg", name: "Трансформаторы" },
      { slug: "ukm", name: "УКМ" },
      { slug: "avtomatika", name: "Автоматика" },
    ],
  },
  {
    code: "I-04",
    name: "Линии электропередачи",
    headline: "Комплектация воздушных линий.",
    desc: "Траверсы, изоляторы, арматура для СИП и комплектация опор по типовым проектам.",
    categories: [
      { slug: "komplektatsiya-opor", name: "Комплектация опор" },
      { slug: "armatura-dlya-sip", name: "Арматура СИП" },
      { slug: "ptitsezashita", name: "Птицезащита" },
    ],
  },
  {
    code: "I-05",
    name: "Промышленность",
    headline: "Учёт, автоматизация и распределение энергии.",
    desc: "Счётчики электроэнергии, автоматические выключатели и распределительное оборудование для предприятий.",
    categories: [
      { slug: "schetchiki", name: "Счётчики" },
      { slug: "avtomatika", name: "Автоматика" },
      { slug: "izolyatory-i-armatura", name: "Арматура" },
    ],
  },
];

export default function Industries() {
  const [active, setActive] = useState(0);
  const current = ITEMS[active];

  return (
    <section id="industries" className="section relative bg-graphite-800 noise overflow-hidden">
      <div className="absolute inset-0 bg-tech-grid opacity-25 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12">
        <SectionLabel
          index="05 / 08"
          name="Ключевые отрасли"
          titleLines={["Доверие в самых", "требовательных отраслях."]}
          accentLast
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 border-t border-white/10">
            {ITEMS.map((it, i) => {
              const isActive = i === active;
              return (
                <button
                  key={it.code}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`group relative w-full text-left border-b border-white/10 py-6 md:py-8 px-2 transition-colors duration-500 ${isActive ? "bg-graphite-900/70" : ""}`}
                >
                  {isActive && (
                    <span className="pointer-events-none absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 via-electric-400 to-electric-600 shadow-[0_0_10px_rgba(34,211,238,0.7)]" />
                  )}
                  <div className="flex items-center justify-between gap-6">
                    <div className="flex items-center gap-5">
                      <span className={`display-mono transition-colors ${isActive ? "text-cyan-400" : ""}`}>{it.code}</span>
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
                        isActive ? "w-16 bg-gradient-to-r from-cyan-400 to-electric-500 shadow-[0_0_8px_rgba(34,211,238,0.6)]" : "w-6 bg-white/20 group-hover:w-10"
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
                  key={current.code}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col h-full justify-between gap-10"
                >
                  <div className="flex items-center justify-between">
                    <span className="display-mono text-cyan-400">/ {current.code}</span>
                    <span className="display-mono">[{String(active + 1).padStart(2, "0")} / 0{ITEMS.length}]</span>
                  </div>

                  <div>
                    <div className="display-mono mb-4">Обзор отрасли</div>
                    <h3 className="font-display text-2xl md:text-3xl lg:text-[2.25rem] text-white tracking-tightest leading-[1.15] mb-6">
                      {current.headline}
                    </h3>
                    <p className="text-silver-400 text-base md:text-lg leading-relaxed max-w-xl">{current.desc}</p>
                  </div>

                  <div className="border-t border-white/10 pt-6">
                    <div className="display-mono mb-3">Профильные категории</div>
                    <div className="flex flex-wrap gap-2">
                      {current.categories.map((c) => (
                        <Link
                          key={c.slug}
                          href={`/catalog/${c.slug}`}
                          className="display-mono text-[10.5px] px-3 py-1.5 border border-white/15 text-silver-300 hover:border-cyan-400/60 hover:text-cyan-300 transition-colors"
                        >
                          {c.name}
                        </Link>
                      ))}
                    </div>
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
