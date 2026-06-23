"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, ArrowDown, Zap } from "lucide-react";
import CableField from "@/components/CableField";
import { defaultWhatsappUrl } from "@/lib/whatsapp";

const HEADLINE_LINES = ["Электротехника", "для ваших", "проектов."];

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-graphite-900 noise vignette">
      <div className="absolute inset-0 bg-tech-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="absolute inset-0 bg-hero-spot" />
      <div className="absolute inset-0 bg-energy-gradient opacity-60 mix-blend-screen" />

      <CableField />

      <div className="orb orb-cyan w-[55rem] h-[55rem] -top-40 -left-32 animate-glow-pulse" />
      <div className="orb orb-blue w-[42rem] h-[42rem] top-1/3 right-[-10rem] animate-float-slow" />
      <div className="orb orb-amber w-[28rem] h-[28rem] bottom-[-6rem] left-1/3 opacity-80" />

      <div className="light-streaks">
        <span className="light-streak cool" />
        <span className="light-streak warm" />
      </div>

      <div className="scan-line" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 pt-32 md:pt-44 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="flex flex-wrap items-center justify-between gap-4 mb-10 md:mb-16"
        >
          <div className="flex items-center gap-3 flex-wrap">
            <span className="display-mono text-cyan-400">[01 / 08]</span>
            <span className="display-mono">Промышленные поставки</span>
            <span className="display-mono hidden sm:inline">·</span>
            <span className="display-mono hidden sm:inline">Атырау · Казахстан</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <span className="display-mono">Доставка по всему Казахстану</span>
            <span className="display-mono inline-flex items-center gap-1.5">
              <Zap size={11} className="text-amber-400" />
              4 600+ позиций в каталоге
            </span>
          </div>
        </motion.div>

        <div className="max-w-[1200px]">
          <Headline lines={HEADLINE_LINES} />
        </div>

        <div className="mt-12 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 1 }}
            className="lg:col-span-5 text-silver-300 text-base md:text-lg leading-relaxed max-w-md"
          >
            ELECTROCITY поставляет электрооборудование, силовые кабели, распредустройства и
            инженерные решения для энергетики, нефтегаза, строительства и промышленности —
            по всему Казахстану.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 1 }}
            className="lg:col-span-4 flex flex-wrap gap-3"
          >
            <Link href="/catalog" className="btn btn-primary group">
              Каталог продукции
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
            <a href={defaultWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost group">
              Связаться с менеджером
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 1 }}
            className="lg:col-span-3 relative border border-white/10 p-6 glass overflow-hidden"
          >
            <span className="tick tick-tl" />
            <span className="tick tick-tr" />
            <span className="tick tick-bl" />
            <span className="tick tick-br" />
            <span className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 bg-cyan-400/25 rounded-full blur-3xl" />
            <div className="display-mono mb-2 inline-flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
              Цены
            </div>
            <div className="font-display text-4xl tracking-tightest text-gradient-cool leading-tight">
              По запросу
            </div>
            <div className="text-xs text-steel-500 mt-2">
              Индивидуальный расчёт под объём и сроки проекта
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="display-mono text-[10px]">Прокрутить</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown size={14} className="text-cyan-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function Headline({ lines }) {
  return (
    <h1 className="headline text-white">
      {lines.map((line, i) => {
        const isLast = i === lines.length - 1;
        return (
          <span key={i} className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ delay: 0.5 + i * 0.18, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className={`block text-[10.5vw] sm:text-[9vw] md:text-[7.5vw] lg:text-[6rem] xl:text-[7rem] ${isLast ? "text-gradient-energy" : ""}`}
            >
              {line}
            </motion.span>
          </span>
        );
      })}
    </h1>
  );
}
