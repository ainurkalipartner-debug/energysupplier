"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";
import { useLang } from "@/lib/i18n";
import { quoteMessage, whatsappUrl } from "@/lib/whatsapp";

const ICONS = [IconPanel, IconCable, IconAutomation, IconSwitchgear, IconLight, IconEngineering];

export default function Products() {
  const { t, lang } = useLang();

  return (
    <section id="products" className="section relative bg-graphite-800 noise">
      <div className="absolute inset-0 bg-tech-grid-sm opacity-30 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]" />
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12">
        <SectionLabel
          index="03 / 07"
          name={t.products.sectionName}
          titleLines={t.products.titleLines}
          subtitle={t.products.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
          {t.products.items.map((p, i) => (
            <ProductCard
              key={p.code}
              code={p.code}
              title={p.title}
              desc={p.desc}
              items={p.items}
              cta={t.products.requestCta}
              icon={ICONS[i % ICONS.length]}
              href={whatsappUrl(quoteMessage(lang, p.title))}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ code, title, desc, items, cta, icon: Icon, href, index }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative bg-graphite-900 p-8 md:p-10 min-h-[28rem] flex flex-col justify-between glow-hover border border-transparent overflow-hidden"
    >
      <span className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 bg-cyan-400/0 group-hover:bg-cyan-400/15 rounded-full blur-3xl transition-colors duration-700" />
      <span className="pointer-events-none absolute -bottom-24 -left-24 w-48 h-48 bg-electric-500/0 group-hover:bg-electric-500/15 rounded-full blur-3xl transition-colors duration-700" />
      <div className="flex items-start justify-between relative">
        <div className="display-mono text-cyan-400">/ {code}</div>
        <ArrowUpRight
          size={18}
          className="text-steel-500 group-hover:text-cyan-300 group-hover:rotate-45 transition-all duration-500"
        />
      </div>

      <div className="my-10 h-28 flex items-center">
        <Icon />
      </div>

      <div>
        <h3 className="font-display text-2xl md:text-3xl text-white tracking-tightest mb-4 leading-tight">
          {title}
        </h3>
        <p className="text-silver-500 text-sm leading-relaxed mb-6 min-h-[4.5rem]">
          {desc}
        </p>
        <div className="flex flex-wrap gap-2 mb-6">
          {items.map((it) => (
            <span
              key={it}
              className="display-mono text-[10px] px-2.5 py-1 border border-white/10 text-silver-400 group-hover:border-cyan-400/50 group-hover:text-cyan-300 transition-colors"
            >
              {it}
            </span>
          ))}
        </div>
        <div className="display-mono text-[10.5px] text-silver-400 group-hover:text-cyan-300 transition-colors flex items-center gap-2">
          {cta}
          <span className="inline-block h-px w-6 bg-gradient-to-r from-cyan-400 to-electric-500 opacity-60 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </motion.a>
  );
}

const stroke = {
  stroke: "currentColor",
  strokeWidth: 1.2,
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function IconPanel() {
  return (
    <svg viewBox="0 0 120 80" className="text-silver-400 group-hover:text-cyan-300 transition-colors w-32 h-20">
      <rect x="6" y="6" width="108" height="68" {...stroke} />
      <line x1="6" y1="20" x2="114" y2="20" {...stroke} />
      <rect x="14" y="28" width="20" height="38" {...stroke} />
      <rect x="40" y="28" width="20" height="38" {...stroke} />
      <rect x="66" y="28" width="20" height="38" {...stroke} />
      <circle cx="24" cy="14" r="2" fill="currentColor" />
      <circle cx="36" cy="14" r="2" fill="currentColor" />
      <line x1="94" y1="30" x2="108" y2="30" {...stroke} />
      <line x1="94" y1="40" x2="108" y2="40" {...stroke} />
      <line x1="94" y1="50" x2="108" y2="50" {...stroke} />
      <line x1="94" y1="60" x2="108" y2="60" {...stroke} />
    </svg>
  );
}

function IconCable() {
  return (
    <svg viewBox="0 0 120 80" className="text-silver-400 group-hover:text-cyan-300 transition-colors w-32 h-20">
      <path d="M4 26 Q 30 14, 60 26 T 116 26" {...stroke} />
      <path d="M4 40 Q 30 28, 60 40 T 116 40" {...stroke} />
      <path d="M4 54 Q 30 42, 60 54 T 116 54" {...stroke} />
      <circle cx="60" cy="40" r="14" {...stroke} />
      <circle cx="60" cy="40" r="6" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

function IconAutomation() {
  return (
    <svg viewBox="0 0 120 80" className="text-silver-400 group-hover:text-cyan-300 transition-colors w-32 h-20">
      <rect x="40" y="14" width="40" height="52" {...stroke} />
      <line x1="40" y1="28" x2="80" y2="28" {...stroke} />
      <rect x="46" y="34" width="28" height="6" {...stroke} />
      <rect x="46" y="44" width="28" height="6" {...stroke} />
      <rect x="46" y="54" width="28" height="6" {...stroke} />
      <line x1="40" y1="40" x2="14" y2="40" {...stroke} />
      <line x1="80" y1="40" x2="106" y2="40" {...stroke} />
      <circle cx="14" cy="40" r="3" {...stroke} />
      <circle cx="106" cy="40" r="3" {...stroke} />
      <circle cx="46" cy="20" r="1.5" fill="currentColor" />
      <circle cx="52" cy="20" r="1.5" fill="currentColor" />
    </svg>
  );
}

function IconSwitchgear() {
  return (
    <svg viewBox="0 0 120 80" className="text-silver-400 group-hover:text-cyan-300 transition-colors w-32 h-20">
      <rect x="8" y="14" width="32" height="52" {...stroke} />
      <rect x="44" y="14" width="32" height="52" {...stroke} />
      <rect x="80" y="14" width="32" height="52" {...stroke} />
      <line x1="14" y1="24" x2="34" y2="24" {...stroke} />
      <line x1="50" y1="24" x2="70" y2="24" {...stroke} />
      <line x1="86" y1="24" x2="106" y2="24" {...stroke} />
      <circle cx="24" cy="44" r="6" {...stroke} />
      <circle cx="60" cy="44" r="6" {...stroke} />
      <circle cx="96" cy="44" r="6" {...stroke} />
      <line x1="24" y1="38" x2="24" y2="50" {...stroke} />
      <line x1="60" y1="38" x2="60" y2="50" {...stroke} />
      <line x1="96" y1="38" x2="96" y2="50" {...stroke} />
    </svg>
  );
}

function IconLight() {
  return (
    <svg viewBox="0 0 120 80" className="text-silver-400 group-hover:text-cyan-300 transition-colors w-32 h-20">
      <line x1="60" y1="6" x2="60" y2="20" {...stroke} />
      <path d="M40 20 L80 20 L70 44 L50 44 Z" {...stroke} />
      <line x1="50" y1="44" x2="70" y2="44" {...stroke} />
      <path d="M55 50 L55 60 M60 50 L60 64 M65 50 L65 60" {...stroke} />
      <line x1="46" y1="36" x2="36" y2="30" {...stroke} opacity="0.5" />
      <line x1="74" y1="36" x2="84" y2="30" {...stroke} opacity="0.5" />
    </svg>
  );
}

function IconEngineering() {
  return (
    <svg viewBox="0 0 120 80" className="text-silver-400 group-hover:text-cyan-300 transition-colors w-32 h-20">
      <circle cx="60" cy="40" r="22" {...stroke} />
      <circle cx="60" cy="40" r="8" {...stroke} />
      {[0, 60, 120, 180, 240, 300].map((d, i) => {
        const r1 = 22;
        const r2 = 28;
        const rad = (d * Math.PI) / 180;
        return (
          <line
            key={i}
            x1={60 + r1 * Math.cos(rad)}
            y1={40 + r1 * Math.sin(rad)}
            x2={60 + r2 * Math.cos(rad)}
            y2={40 + r2 * Math.sin(rad)}
            {...stroke}
          />
        );
      })}
      <line x1="10" y1="40" x2="30" y2="40" {...stroke} />
      <line x1="90" y1="40" x2="110" y2="40" {...stroke} />
    </svg>
  );
}
