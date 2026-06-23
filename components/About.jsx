"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/SectionLabel";

const STATS = [
  { value: "13", suffix: "", label: "направлений продукции в каталоге" },
  { value: "4600", suffix: "+", label: "позиций оборудования и материалов" },
  { value: "17", suffix: "", label: "регионов Казахстана с доставкой" },
  { value: "1", suffix: "", label: "рабочий день — срок ответа на заявку" },
];

const STANDARDS = ["ГОСТ", "IEC", "ПУЭ", "ISO"];

export default function About() {
  return (
    <section id="about" className="section relative bg-graphite-900 noise">
      <div className="absolute inset-0 bg-tech-grid-sm opacity-30 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12">
        <SectionLabel
          index="02 / 08"
          name="О компании"
          titleLines={["Электротехника", "для энергетики Казахстана."]}
          accentLast
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-white/10 glass">
              <span className="tick tick-tl" />
              <span className="tick tick-tr" />
              <span className="tick tick-bl" />
              <span className="tick tick-br" />
              <SubstationGraphic />
              <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-graphite-900 via-graphite-900/70 to-transparent">
                <div className="display-mono mb-2 text-cyan-400">/ Возможности</div>
                <div className="font-display text-2xl md:text-3xl text-white tracking-tightest leading-tight">
                  От заявки до объекта.
                  <br />
                  <span className="text-silver-500">Поставка под ключ по всему Казахстану.</span>
                </div>
              </div>
              <div className="scan-line" />
            </div>
          </motion.div>

          <div className="lg:col-span-6 flex flex-col gap-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="space-y-6 text-silver-400 text-base md:text-lg leading-relaxed max-w-xl"
            >
              <p>
                ELECTROCITY — поставщик электротехнического оборудования, кабельной продукции,
                распределительных устройств и инженерных решений для промышленных и
                инфраструктурных проектов. Каталог объединяет 13 направлений и более 4 600
                позиций — от изоляторов и линейной арматуры до силовых трансформаторов и
                комплектации опор ЛЭП.
              </p>
              <p className="text-silver-500">
                Работаем с энергетикой, нефтегазом, строительством и промышленностью по всему
                Казахстану: помогаем подобрать позиции, подтверждаем наличие у производителей и
                организуем доставку до объекта.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-px bg-white/10 border border-white/10">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.7, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] }}
                  className="relative bg-graphite-900 p-6 md:p-8 group hover:bg-graphite-800 transition-colors overflow-hidden"
                >
                  <span className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 bg-cyan-400/0 group-hover:bg-cyan-400/15 rounded-full blur-2xl transition-colors duration-700" />
                  <div className="display-mono text-[10px] mb-3 text-cyan-400">0{i + 1}</div>
                  <div className="font-display text-4xl md:text-5xl text-white tracking-tightest">
                    {s.value}
                    <span className="text-gradient-cool">{s.suffix}</span>
                  </div>
                  <div className="text-sm text-steel-500 mt-3 max-w-[200px]">{s.label}</div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="border-t border-white/10 pt-6"
            >
              <div className="display-mono mb-4 text-cyan-400">/ Продукция соответствует стандартам</div>
              <div className="flex flex-wrap items-center gap-2">
                {STANDARDS.map((c) => (
                  <span
                    key={c}
                    className="display-mono text-[10.5px] px-3 py-1.5 border border-white/15 text-silver-300 hover:border-cyan-400/60 hover:text-cyan-300 hover:shadow-glow-cyan transition-all duration-300"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SubstationGraphic() {
  return (
    <svg viewBox="0 0 600 750" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#0b0d10" />
          <stop offset="60%" stopColor="#101622" />
          <stop offset="100%" stopColor="#13161b" />
        </linearGradient>
        <linearGradient id="metal" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#4a5260" />
          <stop offset="100%" stopColor="#1a1e25" />
        </linearGradient>
        <radialGradient id="halo">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="warmGlow">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="750" fill="url(#sky)" />
      <circle cx="300" cy="220" r="280" fill="url(#halo)" />
      <circle cx="460" cy="540" r="160" fill="url(#warmGlow)" />

      {[120, 260, 400].map((x, i) => (
        <g key={i}>
          <line x1={x} y1="160" x2={x} y2="600" stroke="url(#metal)" strokeWidth="3" />
          <line x1={x - 40} y1="180" x2={x + 40} y2="180" stroke="#5a6172" strokeWidth="2" />
          <line x1={x - 50} y1="240" x2={x + 50} y2="240" stroke="#5a6172" strokeWidth="2" />
          <line x1={x - 60} y1="300" x2={x + 60} y2="300" stroke="#5a6172" strokeWidth="2" />
          <polygon points={`${x - 60},300 ${x + 60},300 ${x + 40},600 ${x - 40},600`} fill="none" stroke="#3a4150" strokeWidth="1" />
        </g>
      ))}

      {[180, 240, 300].map((y, i) => (
        <path key={`c-${i}`} d={`M 60 ${y} Q 300 ${y + 40} 540 ${y}`} stroke="#22d3ee" strokeOpacity="0.45" strokeWidth="1.4" fill="none" />
      ))}

      <rect x="0" y="600" width="600" height="150" fill="#0a0b0d" />
      <line x1="0" y1="600" x2="600" y2="600" stroke="#262b33" strokeWidth="1" />
      {Array.from({ length: 24 }).map((_, i) => (
        <line key={`g-${i}`} x1={i * 28} y1="610" x2={i * 28 + 14} y2="710" stroke="#1a1e25" strokeWidth="0.8" />
      ))}

      <circle cx="120" cy="160" r="4.5" fill="#67e8f9" className="wire-glow">
        <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="260" cy="160" r="4" fill="#fbbf24" className="wire-glow">
        <animate attributeName="opacity" values="0.45;1;0.45" dur="2.8s" begin="0.3s" repeatCount="indefinite" />
      </circle>
      <circle cx="400" cy="160" r="4.5" fill="#67e8f9" className="wire-glow">
        <animate attributeName="opacity" values="0.5;1;0.5" dur="2.5s" begin="0.6s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}
