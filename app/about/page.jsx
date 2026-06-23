import Link from "next/link";
import { ArrowUpRight, MapPin, Layers, Truck, HeadphonesIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import PageHero from "@/components/PageHero";
import { getTotalProductCount, getCategories } from "@/lib/catalog";

export const metadata = {
  title: "О компании",
  description:
    "ELECTROCITY — поставщик электротехнического оборудования, кабельной продукции и инженерных решений в Атырау. Каталог из 13 направлений и более 4 600 позиций, доставка по Казахстану.",
  alternates: { canonical: "/about" },
};

const STEPS = [
  { title: "Заявка", desc: "Присылаете список позиций, чертёж или техническое задание — любым удобным способом." },
  { title: "Подбор", desc: "Уточняем характеристики, подбираем нужные модели или аналоги по каталогу." },
  { title: "Коммерческое предложение", desc: "Готовим КП с условиями поставки и сроками — индивидуально под проект." },
  { title: "Доставка", desc: "Организуем отправку оборудования до объекта в любой регион Казахстана." },
];

export default function AboutPage() {
  const total = getTotalProductCount();
  const categories = getCategories().length;

  return (
    <main>
      <Navbar />
      <PageHero
        crumbs={[{ label: "О компании" }]}
        title="Электротехника для энергетики Казахстана"
        subtitle="ELECTROCITY поставляет электрооборудование, силовые кабели, распределительные устройства и инженерные решения для промышленных и инфраструктурных проектов по всему Казахстану."
      />

      <section className="surface-light py-14 md:py-20">
        <div className="max-w-[1000px] mx-auto px-6 md:px-12">
          <div className="prose-content text-[#374362] text-base md:text-lg leading-relaxed space-y-5 mb-14">
            <p>
              Каталог ELECTROCITY объединяет {categories} направлений и более{" "}
              {total.toLocaleString("ru-RU")} позиций — изоляторы и линейная арматура, кабельные
              муфты, автоматические выключатели, траверсы и металлоконструкции опор, силовые
              трансформаторы, конденсаторные установки, счётчики электроэнергии и комплектация
              опор ЛЭП по типовым проектам.
            </p>
            <p>
              Работаем с энергетикой, нефтегазовым сектором, строительством и промышленными
              предприятиями: помогаем подобрать нужные позиции или аналоги, подтверждаем наличие у
              производителей и организуем доставку до объекта в любом регионе страны.
            </p>
            <p>
              Цены на сайте не указываются — каждый запрос рассчитывается индивидуально, с учётом
              объёма, сроков и условий конкретного проекта.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-16">
            {[
              { icon: Layers, label: "направлений", value: String(categories) },
              { icon: Layers, label: "позиций в каталоге", value: `${total.toLocaleString("ru-RU")}+` },
              { icon: Truck, label: "регионов с доставкой", value: "17" },
              { icon: HeadphonesIcon, label: "день — срок ответа", value: "1" },
            ].map((s) => (
              <div key={s.label} className="card-light p-5 text-center">
                <div className="text-3xl font-semibold text-[#1d4ed8] mb-1">{s.value}</div>
                <div className="text-xs text-[#5b6478]">{s.label}</div>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-semibold text-[#161b22] mb-8">Как мы работаем</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {STEPS.map((s, i) => (
              <div key={s.title} className="card-light p-6">
                <div className="text-xs font-mono text-[#1d4ed8] mb-3">0{i + 1}</div>
                <h3 className="font-semibold text-[#161b22] mb-2">{s.title}</h3>
                <p className="text-sm text-[#5b6478] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="card-light p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-16">
            <div className="flex items-start gap-4">
              <MapPin size={22} className="text-[#1d4ed8] shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-[#161b22] mb-1">Атырау, ул. Махамбета, 122</div>
                <div className="text-sm text-[#5b6478]">Доставка по всему Казахстану — подробнее на странице «Доставка».</div>
              </div>
            </div>
            <Link href="/delivery" className="inline-flex items-center gap-2 text-sm font-medium text-[#1d4ed8] shrink-0">
              Условия доставки
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="text-center">
            <Link href="/quote" className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1d4ed8] text-white text-sm font-medium hover:bg-[#1e40af] transition-colors">
              Запросить коммерческое предложение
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
