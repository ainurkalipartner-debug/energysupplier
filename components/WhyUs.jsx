"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/SectionLabel";
import { LayoutGrid, BadgeCheck, Truck, HeadphonesIcon, Factory } from "lucide-react";

const ICONS = [LayoutGrid, BadgeCheck, Truck, HeadphonesIcon, Factory];

const ITEMS = [
  {
    title: "Большой каталог",
    desc: "Свыше 4 600 позиций в 13 направлениях — от изоляторов до силовых трансформаторов. Поможем подобрать нужную модель или аналог.",
  },
  {
    title: "Цены по запросу",
    desc: "Индивидуальный расчёт под объём и сроки конкретного проекта — без типовых розничных надбавок.",
  },
  {
    title: "Доставка по Казахстану",
    desc: "Организуем отправку в любой регион страны и берём на себя логистику крупных партий.",
  },
  {
    title: "Техническая поддержка",
    desc: "Помогаем подобрать спецификацию, аналоги и комплектацию по чертежам и проектной документации.",
  },
  {
    title: "Проекты любого масштаба",
    desc: "От разовой заявки до комплексных поставок для EPC-подрядчиков и промышленных предприятий.",
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="section relative bg-graphite-900 noise">
      <div className="absolute inset-0 bg-radial-fade" />
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12">
        <SectionLabel index="04 / 08" name="Почему мы" titleLines={["Почему выбирают", "ELECTROCITY."]} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-white/10 border border-white/10">
          {ITEMS.map((it, i) => {
            const Icon = ICONS[i % ICONS.length];
            const warm = i === 2;
            return (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group relative bg-graphite-900 p-8 md:p-10 min-h-[20rem] flex flex-col justify-between hover:bg-graphite-800 transition-colors overflow-hidden"
              >
                <span
                  className={`pointer-events-none absolute -bottom-24 -right-24 w-56 h-56 rounded-full blur-3xl transition-colors duration-700 ${
                    warm ? "bg-amber-400/0 group-hover:bg-amber-400/15" : "bg-cyan-400/0 group-hover:bg-cyan-400/15"
                  }`}
                />
                <div className={`display-mono mb-6 ${warm ? "text-amber-400" : "text-cyan-400"}`}>/ 0{i + 1}</div>
                <div className="flex-1 flex items-center relative">
                  <div
                    className={`relative w-14 h-14 border flex items-center justify-center transition-all duration-500 ${
                      warm ? "border-white/15 group-hover:border-amber-400 group-hover:shadow-glow-amber" : "border-white/15 group-hover:border-cyan-400 group-hover:shadow-glow-cyan"
                    }`}
                  >
                    <Icon size={22} className={`text-silver-400 transition-colors ${warm ? "group-hover:text-amber-300" : "group-hover:text-cyan-300"}`} />
                  </div>
                </div>
                <div className="relative">
                  <h3 className="font-display text-xl md:text-2xl text-white tracking-tightest mb-3 leading-tight">{it.title}</h3>
                  <p className="text-silver-400 text-sm leading-relaxed">{it.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
