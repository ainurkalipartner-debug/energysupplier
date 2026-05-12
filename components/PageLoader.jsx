"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/lib/i18n";

export default function PageLoader() {
  const { t } = useLang();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 1300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] bg-graphite-900 flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-hero-spot opacity-90" />
          <div className="absolute inset-0 bg-tech-grid-sm opacity-20" />
          <span className="orb orb-cyan w-[40rem] h-[40rem] -top-40 left-1/2 -translate-x-1/2 animate-glow-pulse" />

          <div className="relative text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-28 w-28 mx-auto mb-6 animate-logo-pulse"
            >
              <Image
                src="/logo.png"
                alt="Energy Supplier"
                fill
                sizes="112px"
                priority
                className="object-contain"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="display-mono text-cyan-400 mb-5"
            >
              ENERGY SUPPLIER
            </motion.div>
            <div className="relative w-64 h-px bg-white/10 overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-electric-400 to-electric-500 shadow-[0_0_24px_rgba(34,211,238,0.7)]"
              />
            </div>
            <div className="display-mono mt-4 text-steel-500">{t.loader}</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
