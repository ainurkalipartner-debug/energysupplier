"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { COMPANY, TEL_HREF, defaultWhatsappUrl } from "@/lib/whatsapp";

export default function Footer() {
  const { t, lang } = useLang();
  const addressValue =
    lang === "kz" ? COMPANY.addressKz : COMPANY.addressRu;

  const cols = [
    {
      title: t.footer.cols.products,
      items: t.products.items.map((p) => p.title),
    },
    {
      title: t.footer.cols.industries,
      items: t.industries.items.map((i) => i.name),
    },
    {
      title: t.footer.cols.company,
      items: t.footer.company,
    },
    {
      title: t.footer.cols.contact,
      items: [COMPANY.email, COMPANY.phoneDisplay, addressValue],
    },
  ];

  return (
    <footer className="relative bg-graphite-900 border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-tech-grid-sm opacity-20 pointer-events-none" />
      <span className="orb orb-cyan w-[36rem] h-[36rem] -top-40 -right-32 opacity-50 pointer-events-none" />
      <span className="orb orb-amber w-[28rem] h-[28rem] -bottom-32 left-1/4 opacity-30 pointer-events-none" />
      <span className="section-glow top-0" />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 pt-20 pb-10">
        <div className="border-b border-white/10 pb-12 mb-16 overflow-hidden">
          <h2 className="wordmark text-white text-[14vw] md:text-[11vw] lg:text-[10vw] select-none">
            <span className="text-gradient-cool">ENERGY</span>
            <span className="text-cyan-400">.</span>
            <br />
            SUPPLIER
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative h-14 w-14 logo-glow shrink-0">
                <Image
                  src="/logo.png"
                  alt="Energy Supplier"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-display text-base tracking-tightest text-white">
                  ENERGY SUPPLIER
                </span>
                <span className="display-mono text-[9px] mt-1">
                  {t.hero.meta} · {t.hero.place}
                </span>
              </div>
            </div>
            <p className="text-silver-400 text-sm leading-relaxed max-w-sm mb-8">
              {t.footer.brandDesc}
            </p>
            <a
              href={defaultWhatsappUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary group"
            >
              {t.footer.cta}
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </a>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {cols.map((c) => (
              <div key={c.title}>
                <div className="display-mono text-cyan-400 mb-5">/ {c.title}</div>
                <ul className="space-y-3">
                  {c.items.map((it) => {
                    const href = linkFor(it);
                    return (
                      <li key={it}>
                        {href ? (
                          <a
                            href={href}
                            target={href.startsWith("http") ? "_blank" : undefined}
                            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="text-sm text-silver-400 hover:text-cyan-300 transition-colors break-words"
                          >
                            {it}
                          </a>
                        ) : (
                          <span className="text-sm text-silver-400 hover:text-white transition-colors break-words cursor-default">
                            {it}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="display-mono text-steel-700">
            {t.footer.rights.replace("{year}", new Date().getFullYear())}
          </div>
          <div className="flex items-center gap-6 flex-wrap">
            <span className="display-mono">{t.footer.privacy}</span>
            <span className="display-mono">{t.footer.terms}</span>
            <span className="display-mono">{t.footer.compliance}</span>
            <span className="display-mono inline-flex items-center">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 mr-2 animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
              {t.footer.status}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function linkFor(value) {
  if (typeof value !== "string") return null;
  if (value.includes("@")) return `mailto:${value}`;
  if (value.startsWith("+")) return TEL_HREF;
  return null;
}
