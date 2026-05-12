"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

export default function LanguageSwitcher({ className = "" }) {
  const { lang, setLang } = useLang();

  return (
    <div
      className={`relative inline-flex items-center border border-white/15 bg-graphite-900/40 backdrop-blur ${className}`}
      role="group"
      aria-label="Language switcher"
    >
      {["ru", "kz"].map((l) => {
        const active = lang === l;
        return (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={active}
            aria-label={l === "ru" ? "Русский" : "Қазақша"}
            className={`relative z-10 px-3 py-1.5 display-mono text-[10.5px] tracking-[0.2em] transition-colors duration-300 ${
              active ? "text-graphite-900" : "text-silver-400 hover:text-cyan-300"
            }`}
          >
            {l === "ru" ? "РУС" : "ҚАЗ"}
            {active && (
              <motion.span
                layoutId="lang-pill"
                className="absolute inset-0 -z-10 bg-gradient-to-r from-cyan-300 via-cyan-400 to-electric-400 shadow-[0_0_18px_rgba(34,211,238,0.6)]"
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
