"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/lib/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { defaultWhatsappUrl, TEL_HREF, COMPANY } from "@/lib/whatsapp";

export default function Navbar() {
  const { t, lang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const nav = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.products, href: "#products" },
    { label: t.nav.why, href: "#why" },
    { label: t.nav.industries, href: "#industries" },
    { label: t.nav.partners, href: "#partners" },
    { label: t.nav.contact, href: "#contact" },
  ];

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
            <Link
              href="#"
              className="flex items-center gap-3 group shrink-0"
              aria-label="Energy Supplier"
            >
              <div className="relative h-11 w-11 md:h-12 md:w-12 logo-glow">
                <Image
                  src="/logo.png"
                  alt="Energy Supplier"
                  fill
                  sizes="56px"
                  className="object-contain group-hover:scale-110 transition-transform duration-500"
                  priority
                />
              </div>
            </Link>

            <nav className="hidden xl:flex items-center gap-8">
              {nav.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="display-mono text-[10.5px] text-silver-400 hover:text-cyan-400 link-underline transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <span className="display-mono text-[10px] text-steel-500 hidden lg:inline-flex items-center">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 mr-2 align-middle animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                {t.nav.supply247}
              </span>

              <a
                href={TEL_HREF}
                className="hidden md:inline-flex items-center gap-2 display-mono text-[10.5px] text-silver-300 hover:text-cyan-300 transition-colors"
                aria-label={t.common.callUs}
              >
                <Phone size={12} className="text-cyan-400" />
                {COMPANY.phoneDisplay}
              </a>

              <LanguageSwitcher className="hidden sm:inline-flex" />

              <a
                href={defaultWhatsappUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary !py-2.5 !px-4 text-[10px] hidden md:inline-flex"
              >
                {t.nav.requestQuote}
              </a>

              <button
                aria-label={t.nav.menu}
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
                <div className="relative h-10 w-10 logo-glow">
                  <Image
                    src="/logo.png"
                    alt="Energy Supplier"
                    fill
                    sizes="40px"
                    className="object-contain"
                  />
                </div>
                <span className="font-display text-base tracking-tightest text-white">
                  {t.nav.menu}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <LanguageSwitcher />
                <button
                  aria-label="Close"
                  onClick={() => setOpen(false)}
                  className="text-silver-300 hover:text-cyan-300 p-2"
                >
                  <X size={24} />
                </button>
              </div>
            </div>
            <motion.nav
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.06 } },
              }}
              className="px-6 mt-4 flex flex-col gap-5 pb-10"
            >
              {nav.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="font-display text-3xl sm:text-4xl tracking-tightest text-white hover:text-cyan-300 transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}

              <div className="pt-4 mt-4 border-t border-white/10 flex flex-col gap-3">
                <a
                  href={defaultWhatsappUrl(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="btn btn-primary w-fit"
                >
                  {t.nav.requestQuote}
                </a>
                <a
                  href={TEL_HREF}
                  className="display-mono text-silver-300 hover:text-cyan-300"
                >
                  {COMPANY.phoneDisplay}
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="display-mono text-silver-300 hover:text-cyan-300"
                >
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
