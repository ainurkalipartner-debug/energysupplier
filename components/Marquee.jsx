const TAGS = [
  "ИЗОЛЯТОРЫ И АРМАТУРА",
  "СИЛОВЫЕ ТРАНСФОРМАТОРЫ",
  "АВТОМАТИЧЕСКИЕ ВЫКЛЮЧАТЕЛИ",
  "ТРАВЕРСЫ И ОПОРЫ ЛЭП",
  "КАБЕЛЬНЫЕ МУФТЫ",
  "ПТИЦЕЗАЩИТНЫЕ УСТРОЙСТВА",
  "КОНДЕНСАТОРНЫЕ УСТАНОВКИ",
  "СЧЁТЧИКИ ЭЛЕКТРОЭНЕРГИИ",
];

export default function Marquee() {
  const loop = [...TAGS, ...TAGS];
  return (
    <div className="relative border-y border-white/10 bg-graphite-800 overflow-hidden">
      <div className="marquee-track py-5">
        {loop.map((label, i) => (
          <div key={i} className="flex items-center gap-10 px-10 whitespace-nowrap">
            <span className="font-display text-2xl md:text-3xl tracking-tightest text-silver-400 hover:text-white transition-colors">
              {label}
            </span>
            <Spark />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-graphite-800 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-graphite-800 to-transparent" />
    </div>
  );
}

function Spark() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" className="text-cyan-400 wire-glow">
      <path d="M12 2 L13.5 9.5 L21 11 L13.5 12.5 L12 20 L10.5 12.5 L3 11 L10.5 9.5 Z" fill="currentColor" />
    </svg>
  );
}
