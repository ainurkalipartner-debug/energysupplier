"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Truck, MapPinned, Workflow, Timer, FileSignature, ArrowUpRight } from "lucide-react";
import SectionLabel from "@/components/SectionLabel";

const POINTS = [
  { icon: MapPinned, title: "По всему Казахстану", desc: "Доставляем во все города и регионы страны." },
  { icon: Truck, title: "Помощь с логистикой", desc: "Подберём транспорт и маршрут для крупных и хрупких грузов." },
  { icon: Timer, title: "Быстрая обработка заказов", desc: "Подтверждаем наличие и сроки в течение рабочего дня." },
  { icon: FileSignature, title: "Индивидуальные условия", desc: "Особые условия доставки для крупных проектов и партий." },
  { icon: Workflow, title: "Под заказ", desc: "Все позиции поставляются на заказ — сроки уточняем у менеджера." },
];

export default function DeliveryBand() {
  return (
    <section id="delivery" className="section relative bg-graphite-900 noise overflow-hidden">
      <div className="absolute inset-0 bg-tech-grid opacity-20 [mask-image:radial-gradient(ellipse_at_bottom,black,transparent_75%)]" />
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12">
        <SectionLabel
          index="07 / 08"
          name="Доставка"
          titleLines={["Доставка по всему", "Казахстану."]}
          subtitle="Организуем отправку оборудования в любой регион страны — от единичной позиции до комплексной поставки на объект."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-white/10 border border-white/10 mb-12">
          {POINTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="bg-graphite-800 p-6 md:p-8 flex flex-col gap-4 hover:bg-graphite-700 transition-colors"
            >
              <div className="w-11 h-11 border border-white/15 flex items-center justify-center text-silver-400 group-hover:text-cyan-300">
                <p.icon size={18} />
              </div>
              <div>
                <h3 className="font-display text-base text-white tracking-tightest mb-2">{p.title}</h3>
                <p className="text-silver-500 text-xs leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <Link href="/delivery" className="btn btn-ghost group">
            Подробнее об условиях доставки
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
