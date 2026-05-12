"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { defaultWhatsappUrl } from "@/lib/whatsapp";

export default function WhatsAppFloat() {
  const { lang, t } = useLang();
  const [show, setShow] = useState(false);
  const [tip, setTip] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 240);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const tipTimer = setTimeout(() => setTip(true), 2200);
    const hideTimer = setTimeout(() => setTip(false), 8000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(tipTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  const label =
    lang === "kz"
      ? "WhatsApp арқылы жазу"
      : "Написать в WhatsApp";

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.9 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 right-5 md:bottom-8 md:right-8 z-50 flex items-end gap-3"
        >
          <AnimatePresence>
            {tip && (
              <motion.a
                href={defaultWhatsappUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.4 }}
                onClick={() => setTip(false)}
                className="hidden sm:flex glass-strong border border-white/10 px-4 py-3 max-w-[260px] mb-1"
              >
                <div>
                  <div className="display-mono text-cyan-400 mb-1">
                    WhatsApp · Online
                  </div>
                  <div className="text-xs text-silver-300 leading-snug">
                    {lang === "kz"
                      ? "Сұрағыңыз бар ма? 1 минут ішінде жауап береміз."
                      : "Есть вопрос? Ответим в течение 1 минуты."}
                  </div>
                </div>
              </motion.a>
            )}
          </AnimatePresence>

          <motion.a
            href={defaultWhatsappUrl(lang)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] text-white shadow-[0_10px_40px_rgba(37,211,102,0.35)] border border-white/10 group"
          >
            <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping" />
            <span className="absolute inset-[-6px] rounded-full border border-[#25D366]/30 group-hover:border-[#25D366]/60 transition-colors" />
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M19.11 17.36c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.58-1.59-.95-.85-1.6-1.9-1.78-2.22-.18-.32-.02-.5.14-.66.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.55-.08-.16-.71-1.71-.97-2.34-.26-.61-.52-.53-.71-.54l-.61-.01c-.21 0-.55.08-.84.4-.29.32-1.1 1.07-1.1 2.61 0 1.54 1.13 3.03 1.29 3.24.16.21 2.22 3.4 5.39 4.77 3.16 1.37 3.16.91 3.73.85.57-.05 1.89-.77 2.16-1.51.27-.74.27-1.37.18-1.51-.08-.13-.29-.21-.61-.37zM16.05 5.33c-5.91 0-10.71 4.78-10.72 10.66 0 1.88.49 3.71 1.41 5.32L5 27l5.83-1.7a10.7 10.7 0 005.21 1.32h.01c5.9 0 10.7-4.78 10.71-10.66 0-2.85-1.12-5.52-3.14-7.53a10.65 10.65 0 00-7.57-3.1zm0 19.55h-.01a8.85 8.85 0 01-4.51-1.23l-.32-.19-3.46 1 .94-3.36-.21-.34a8.83 8.83 0 011.36-11.06 8.9 8.9 0 016.21-2.56c2.35 0 4.56.91 6.21 2.57a8.71 8.71 0 012.58 6.18c0 4.86-3.98 8.81-8.79 8.81z" />
            </svg>
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
