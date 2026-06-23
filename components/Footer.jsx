import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COMPANY, TEL_HREF, MAIL_HREF, defaultWhatsappUrl } from "@/lib/whatsapp";
import { getCategoryList } from "@/lib/categories";

export default function Footer() {
  const categories = getCategoryList().slice(0, 6);

  const cols = [
    {
      title: "Каталог",
      items: [
        ...categories.map((c) => ({ label: c.name, href: `/catalog/${c.slug}` })),
        { label: "Весь каталог →", href: "/catalog" },
      ],
    },
    {
      title: "Компания",
      items: [
        { label: "О компании", href: "/about" },
        { label: "Доставка", href: "/delivery" },
        { label: "Бренды", href: "/brands" },
        { label: "Запросить КП", href: "/quote" },
        { label: "Политика конфиденциальности", href: "/privacy" },
      ],
    },
    {
      title: "Контакты",
      items: [
        { label: COMPANY.phoneDisplay, href: TEL_HREF },
        { label: COMPANY.email, href: MAIL_HREF },
        { label: COMPANY.address, href: null },
      ],
    },
  ];

  return (
    <footer className="relative bg-graphite-900 border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-tech-grid-sm opacity-20 pointer-events-none" />
      <span className="orb orb-cyan w-[36rem] h-[36rem] -top-40 -right-32 opacity-50 pointer-events-none" />
      <span className="orb orb-blue w-[28rem] h-[28rem] -bottom-32 left-1/4 opacity-30 pointer-events-none" />
      <span className="section-glow top-0" />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 pt-20 pb-10">
        <div className="border-b border-white/10 pb-12 mb-16 overflow-hidden">
          <h2 className="wordmark text-white text-[14vw] md:text-[11vw] lg:text-[10vw] select-none">
            <span className="text-gradient-cool">ELECTRO</span>
            <span className="text-cyan-400">CITY</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative h-14 w-14 rounded-xl bg-white p-1.5 logo-glow shrink-0">
                <Image src="/logo-mark.png" alt="ELECTROCITY" fill sizes="56px" className="object-contain p-1" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-display text-base tracking-tightest text-white">ELECTROCITY</span>
                <span className="display-mono text-[9px] mt-1">Промышленные поставки · Атырау, Казахстан</span>
              </div>
            </div>
            <p className="text-silver-400 text-sm leading-relaxed max-w-sm mb-8">
              Поставки электрооборудования, кабельной продукции, распредустройств и инженерных
              решений по всему Казахстану. Цены — по запросу, под каждый проект индивидуально.
            </p>
            <a href={defaultWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary group">
              Написать в WhatsApp
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {cols.map((c) => (
              <div key={c.title}>
                <div className="display-mono text-cyan-400 mb-5">/ {c.title}</div>
                <ul className="space-y-3">
                  {c.items.map((it) => (
                    <li key={it.label}>
                      {it.href ? (
                        <Link
                          href={it.href}
                          target={it.href.startsWith("http") || it.href.startsWith("tel") || it.href.startsWith("mailto") ? undefined : undefined}
                          className="text-sm text-silver-400 hover:text-cyan-300 transition-colors break-words"
                        >
                          {it.label}
                        </Link>
                      ) : (
                        <span className="text-sm text-silver-400 break-words cursor-default">{it.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="display-mono text-steel-700">
            © {new Date().getFullYear()} ELECTROCITY · ВСЕ ПРАВА ЗАЩИЩЕНЫ
          </div>
          <div className="flex items-center gap-6 flex-wrap">
            <Link href="/privacy" className="display-mono hover:text-cyan-300 transition-colors">
              КОНФИДЕНЦИАЛЬНОСТЬ
            </Link>
            <span className="display-mono inline-flex items-center">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 mr-2 animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
              ПОСТАВКИ ПО КАЗАХСТАНУ
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
