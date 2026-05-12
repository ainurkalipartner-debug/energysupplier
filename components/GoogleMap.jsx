"use client";

import { useLang } from "@/lib/i18n";
import { ArrowUpRight } from "lucide-react";

const EMBED_SRC =
  "https://maps.google.com/maps?width=100%25&height=100%25&hl=ru&q=Atyrau%2C%20Makhambet%20street%20122&t=&z=15&ie=UTF8&iwloc=B&output=embed";

const MAPS_LINK =
  "https://www.google.com/maps?q=Atyrau,+Makhambet+street+122";

export default function GoogleMap() {
  const { t } = useLang();
  return (
    <div className="relative aspect-square w-full border border-white/10 glass overflow-hidden group">
      <span className="tick tick-tl" />
      <span className="tick tick-tr" />
      <span className="tick tick-bl" />
      <span className="tick tick-br" />

      <iframe
        title={t.contact.map.title}
        src={EMBED_SRC}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 w-full h-full grayscale contrast-[1.05] brightness-[0.55] saturate-[0.4] [filter:invert(0.92)_hue-rotate(180deg)_brightness(0.95)_contrast(0.95)] group-hover:[filter:invert(0.88)_hue-rotate(180deg)_brightness(1)_contrast(1)] transition-all duration-700"
      />

      {/* Top overlay label */}
      <div className="pointer-events-none absolute top-0 inset-x-0 p-4 flex items-start justify-between">
        <div className="display-mono text-cyan-400 bg-graphite-900/70 backdrop-blur px-2 py-1 border border-white/10">
          / {t.contact.map.title}
        </div>
        <div className="display-mono bg-graphite-900/70 backdrop-blur px-2 py-1 border border-white/10">
          51.88° N · 51.92° E
        </div>
      </div>

      {/* Bottom overlay + CTA */}
      <a
        href={MAPS_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-graphite-900 via-graphite-900/85 to-transparent flex items-end justify-between gap-4"
      >
        <div>
          <div className="display-mono mb-1 text-cyan-400">
            / {t.contact.info.addressLabel}
          </div>
          <div className="font-display text-lg md:text-xl text-white tracking-tightest leading-tight">
            {t.contact.map.caption}
          </div>
        </div>
        <span className="btn btn-ghost !py-2 !px-3 text-[10px] shrink-0 hidden sm:inline-flex">
          {t.contact.map.openInMaps}
          <ArrowUpRight size={12} />
        </span>
      </a>
    </div>
  );
}
