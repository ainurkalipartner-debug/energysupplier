import Link from "next/link";
import { ArrowUpRight, MapPinned, Truck, Timer, FileSignature, Workflow, PackageCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageHero from "@/components/PageHero";
import QuoteActions from "@/components/catalog/QuoteActions";

export const metadata = {
  title: "Доставка",
  description:
    "Доставка электрооборудования ELECTROCITY по всему Казахстану: во все города и регионы, помощь с логистикой крупных партий, быстрая обработка заказов.",
  alternates: { canonical: "/delivery" },
};

const POINTS = [
  { icon: MapPinned, title: "Доставка по всему Казахстану", desc: "Отправляем оборудование во все города и регионы страны — от Атырау до самых отдалённых объектов." },
  { icon: Truck, title: "Помощь с логистикой", desc: "Подбираем транспорт и маршрут для крупногабаритных, тяжёлых и хрупких грузов, организуем погрузку." },
  { icon: Timer, title: "Быстрая обработка заказов", desc: "Подтверждаем наличие у производителей и формируем сроки поставки в течение одного рабочего дня." },
  { icon: FileSignature, title: "Индивидуальные условия для крупных проектов", desc: "Для больших объёмов и комплексных поставок согласуем отдельный график отгрузки и условия оплаты." },
  { icon: Workflow, title: "Поставка под заказ", desc: "Все позиции каталога поставляются на заказ — сроки и условия уточняются индивидуально по каждой заявке." },
];

const STEPS = [
  { title: "Заявка", desc: "Присылаете список позиций или техническое задание менеджеру." },
  { title: "Подтверждение", desc: "Уточняем наличие у производителей, сроки и стоимость доставки." },
  { title: "Отгрузка", desc: "Согласуем способ перевозки и отправляем оборудование." },
  { title: "Доставка до объекта", desc: "Оборудование прибывает в указанный город или непосредственно на объект." },
];

export default function DeliveryPage() {
  return (
    <main>
      <Navbar />
      <PageHero
        crumbs={[{ label: "Доставка" }]}
        title="Доставка по всему Казахстану"
        subtitle="Организуем отправку оборудования в любой регион страны — от единичной позиции до комплексной поставки на объект."
      />

      <section className="surface-light py-14 md:py-20">
        <div className="max-w-[1100px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-16">
            {POINTS.map((p) => (
              <div key={p.title} className="card-light p-6 flex gap-4">
                <div className="w-11 h-11 border border-[#dde2ea] flex items-center justify-center text-[#1d4ed8] shrink-0">
                  <p.icon size={18} />
                </div>
                <div>
                  <h3 className="font-semibold text-[#161b22] mb-1.5">{p.title}</h3>
                  <p className="text-sm text-[#5b6478] leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
            <div className="card-light p-6 flex gap-4 bg-[#eef2fb]">
              <div className="w-11 h-11 border border-[#c6d4f5] flex items-center justify-center text-[#1d4ed8] shrink-0">
                <PackageCheck size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-[#161b22] mb-1.5">Уточняйте наличие у менеджера</h3>
                <p className="text-sm text-[#5b6478] leading-relaxed">
                  Все товары поставляются на заказ — пожалуйста, свяжитесь с нашими менеджерами,
                  чтобы уточнить текущее наличие и сроки поставки.
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-[#161b22] mb-8">Как проходит доставка</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {STEPS.map((s, i) => (
              <div key={s.title} className="relative">
                <div className="text-xs font-mono text-[#1d4ed8] mb-3">0{i + 1}</div>
                <h3 className="font-semibold text-[#161b22] mb-2">{s.title}</h3>
                <p className="text-sm text-[#5b6478] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="card-light p-8 md:p-10 text-center">
            <h2 className="text-xl font-semibold text-[#161b22] mb-3">Нужна доставка крупной партии?</h2>
            <p className="text-sm text-[#5b6478] mb-6 max-w-xl mx-auto">
              Расскажите о проекте — рассчитаем индивидуальные условия доставки и подготовим
              коммерческое предложение.
            </p>
            <div className="flex justify-center">
              <QuoteActions name="Доставка крупной партии" />
            </div>
          </div>

          <div className="text-center mt-10">
            <Link href="/catalog" className="inline-flex items-center gap-2 text-sm font-medium text-[#1d4ed8]">
              Перейти в каталог
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
