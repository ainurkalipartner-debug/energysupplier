"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { TEL_HREF, COMPANY } from "@/lib/whatsapp";

const NAV = [
  { label: "Каталог", href: "/catalog" },
  { label: "О компании", href: "/about" },
  { label: "Доставка", href: "/delivery" },
  { label: "Бренды", href: "/brands" },
  { label: "Контакты", href: "/contacts" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div
          className={`mx-3 md:mx-8 transition-all duration-500 ${
            scrolled
              ? "glass-strong shadow-[0_8px_40px_-12px_rgba(34,211,238,0.18)]"
              : "bg-transparent"
          }`}
        >
          <div className="flex items-center justify-between px-3 md:px-6 h-16 gap-4">
            <Link href="/" className="flex items-center gap-3 group shrink-0" aria-label="ELECTROCITY">
              <div className="relative h-10 w-10 md:h-11 md:w-11 rounded-lg bg-white p-1 logo-glow shrink-0">
                <Image
                  src="/logo-mark.png"
                  alt="ELECTROCITY"
                  fill
                  sizes="44px"
                  className="object-contain p-0.5 group-hover:scale-110 transition-transform duration-500"
                  priority
                />
              </div>
              <span className="hidden sm:flex font-display text-lg tracking-tightest text-white">
                ELECTRO<span className="text-cyan-400">CITY</span>
              </span>
            </Link>

            <nav className="hidden xl:flex items-center gap-7">
              {NAV.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="display-mono text-[10.5px] text-silver-400 hover:text-cyan-400 link-underline transition-colors whitespace-nowrap"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <form action="/search" method="GET" className="hidden lg:flex items-center relative">
                <Search size={13} className="absolute left-3 text-steel-500 pointer-events-none" />
                <input
                  type="text"
                  name="q"
                  placeholder="Поиск по каталогу…"
                  className="w-44 bg-graphite-900/40 border border-white/10 focus:border-cyan-400/50 outline-none text-xs text-silver-200 placeholder:text-steel-600 pl-8 pr-3 py-2 transition-colors"
                />
              </form>

              <a
                href={TEL_HREF}
                className="hidden md:inline-flex items-center gap-2 display-mono text-[10.5px] text-silver-300 hover:text-cyan-300 transition-colors"
                aria-label="Позвонить"
              >
                <Phone size={12} className="text-cyan-400" />
                {COMPANY.phoneDisplay}
              </a>

              <Link href="/quote" className="btn btn-primary !py-2.5 !px-4 text-[10px] hidden md:inline-flex">
                Запросить КП
              </Link>

              <button
                aria-label="Меню"
                onClick={() => setOpen(true)}
                className="xl:hidden text-silver-300 hover:text-cyan-300 p-2"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] glass-strong overflow-y-auto"
          >
            <div className="flex items-center justify-between p-6">
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-10 rounded-lg bg-white p-1 logo-glow shrink-0">
                  <Image src="/logo-mark.png" alt="ELECTROCITY" fill sizes="40px" className="object-contain p-0.5" />
                </div>
                <span className="font-display text-base tracking-tightest text-white">Меню</span>
              </div>
              <button aria-label="Закрыть" onClick={() => setOpen(false)} className="text-silver-300 hover:text-cyan-300 p-2">
                <X size={24} />
              </button>
            </div>
            <motion.nav
              initial="hidden"
              animate="visible"
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
              className="px-6 mt-4 flex flex-col gap-5 pb-10"
            >
              {NAV.map((item) => (
                <motion.div
                  key={item.label}
                  variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-3xl sm:text-4xl tracking-tightest text-white hover:text-cyan-300 transition-colors"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}

              <form action="/search" method="GET" className="flex items-center relative mt-2">
                <Search size={14} className="absolute left-3 text-steel-500 pointer-events-none" />
                <input
                  type="text"
                  name="q"
                  placeholder="Поиск по каталогу…"
                  className="w-full bg-graphite-900/60 border border-white/10 focus:border-cyan-400/50 outline-none text-sm text-silver-200 placeholder:text-steel-600 pl-9 pr-3 py-3 transition-colors"
                />
              </form>

              <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-3">
                <Link href="/quote" onClick={() => setOpen(false)} className="btn btn-primary w-fit">
                  Запросить КП
                </Link>
                <a href={TEL_HREF} className="display-mono text-silver-300 hover:text-cyan-300">
                  {COMPANY.phoneDisplay}
                </a>
                <a href={`mailto:${COMPANY.email}`} className="display-mono text-silver-300 hover:text-cyan-300">
                  {COMPANY.email}
                </a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
