"use client";

import { motion } from "framer-motion";

export default function SectionLabel({
  index,
  name,
  titleLines = [],
  accentLast = false,
  subtitle,
}) {
  return (
    <div className="mb-14 md:mb-20 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center gap-3 mb-6 flex-wrap"
      >
        <span className="h-px w-12 bg-gradient-to-r from-cyan-400 to-electric-500 shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
        <span className="display-mono text-cyan-400">{index}</span>
        <span className="display-mono">{name}</span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="headline text-white text-[2.25rem] sm:text-5xl md:text-[3.5rem] lg:text-[4.25rem] xl:text-[5rem]"
      >
        {titleLines.map((line, i) => {
          const isLast = i === titleLines.length - 1;
          return (
            <span
              key={i}
              className={`block ${
                accentLast && isLast ? "text-gradient-energy" : ""
              }`}
            >
              {line}
            </span>
          );
        })}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.15, duration: 0.9 }}
          className="text-silver-300 mt-6 max-w-2xl text-base md:text-lg leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
