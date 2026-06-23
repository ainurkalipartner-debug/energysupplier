const stroke = {
  stroke: "currentColor",
  strokeWidth: 1.2,
  fill: "none",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const wrap = "w-full h-full";

export function IconInsulator() {
  return (
    <svg viewBox="0 0 120 80" className={wrap}>
      <line x1="60" y1="8" x2="60" y2="72" {...stroke} />
      {[18, 30, 42, 54].map((y) => (
        <ellipse key={y} cx="60" cy={y} rx="22" ry="7" {...stroke} />
      ))}
      <line x1="38" y1="18" x2="38" y2="54" {...stroke} opacity="0.5" />
      <line x1="82" y1="18" x2="82" y2="54" {...stroke} opacity="0.5" />
      <rect x="50" y="60" width="20" height="12" {...stroke} />
    </svg>
  );
}

export function IconLineHardware() {
  return (
    <svg viewBox="0 0 120 80" className={wrap}>
      <circle cx="40" cy="22" r="10" {...stroke} />
      <path d="M40 32 L40 50 Q40 60 50 60 L70 60" {...stroke} />
      <path d="M70 52 L86 60 L70 68 Z" {...stroke} />
      <circle cx="40" cy="22" r="3" fill="currentColor" />
    </svg>
  );
}

export function IconSip() {
  return (
    <svg viewBox="0 0 120 80" className={wrap}>
      <path d="M10 30 Q60 14 110 30" {...stroke} />
      <path d="M10 34 Q60 18 110 34" {...stroke} />
      <path d="M10 38 Q60 22 110 38" {...stroke} />
      <rect x="48" y="42" width="24" height="16" {...stroke} />
      <line x1="60" y1="42" x2="60" y2="58" {...stroke} opacity="0.5" />
      <line x1="60" y1="58" x2="60" y2="68" {...stroke} />
    </svg>
  );
}

export function IconAutomation() {
  return (
    <svg viewBox="0 0 120 80" className={wrap}>
      <rect x="40" y="14" width="40" height="52" {...stroke} />
      <line x1="40" y1="28" x2="80" y2="28" {...stroke} />
      <rect x="46" y="34" width="28" height="6" {...stroke} />
      <rect x="46" y="44" width="28" height="6" {...stroke} />
      <rect x="46" y="54" width="28" height="6" {...stroke} />
      <line x1="40" y1="40" x2="14" y2="40" {...stroke} />
      <line x1="80" y1="40" x2="106" y2="40" {...stroke} />
      <circle cx="14" cy="40" r="3" {...stroke} />
      <circle cx="106" cy="40" r="3" {...stroke} />
    </svg>
  );
}

export function IconTraverse() {
  return (
    <svg viewBox="0 0 120 80" className={wrap}>
      <line x1="10" y1="24" x2="110" y2="24" {...stroke} />
      <line x1="60" y1="24" x2="60" y2="72" {...stroke} />
      <line x1="60" y1="24" x2="30" y2="46" {...stroke} opacity="0.6" />
      <line x1="60" y1="24" x2="90" y2="46" {...stroke} opacity="0.6" />
      <circle cx="22" cy="18" r="6" {...stroke} />
      <circle cx="60" cy="18" r="6" {...stroke} />
      <circle cx="98" cy="18" r="6" {...stroke} />
    </svg>
  );
}

export function IconEnsto() {
  return (
    <svg viewBox="0 0 120 80" className={wrap}>
      <path d="M8 40 Q40 20 60 40 T112 40" {...stroke} />
      <rect x="48" y="30" width="24" height="20" rx="3" {...stroke} />
      <line x1="56" y1="30" x2="56" y2="50" {...stroke} opacity="0.5" />
      <line x1="64" y1="30" x2="64" y2="50" {...stroke} opacity="0.5" />
    </svg>
  );
}

export function IconBirdGuard() {
  return (
    <svg viewBox="0 0 120 80" className={wrap}>
      <path d="M30 50 Q60 14 90 50" {...stroke} />
      <line x1="30" y1="50" x2="30" y2="62" {...stroke} />
      <line x1="90" y1="50" x2="90" y2="62" {...stroke} />
      <line x1="20" y1="62" x2="100" y2="62" {...stroke} />
      <line x1="40" y1="46" x2="80" y2="46" {...stroke} opacity="0.5" />
    </svg>
  );
}

export function IconCableJoint() {
  return (
    <svg viewBox="0 0 120 80" className={wrap}>
      <line x1="6" y1="40" x2="40" y2="40" {...stroke} />
      <rect x="40" y="28" width="40" height="24" rx="6" {...stroke} />
      <line x1="80" y1="40" x2="114" y2="40" {...stroke} />
      <line x1="50" y1="28" x2="50" y2="52" {...stroke} opacity="0.4" />
      <line x1="70" y1="28" x2="70" y2="52" {...stroke} opacity="0.4" />
    </svg>
  );
}

export function IconPanel() {
  return (
    <svg viewBox="0 0 120 80" className={wrap}>
      <rect x="6" y="6" width="108" height="68" {...stroke} />
      <line x1="6" y1="20" x2="114" y2="20" {...stroke} />
      <rect x="14" y="28" width="20" height="38" {...stroke} />
      <rect x="40" y="28" width="20" height="38" {...stroke} />
      <rect x="66" y="28" width="20" height="38" {...stroke} />
      <circle cx="24" cy="14" r="2" fill="currentColor" />
      <circle cx="36" cy="14" r="2" fill="currentColor" />
      <line x1="94" y1="30" x2="108" y2="30" {...stroke} />
      <line x1="94" y1="40" x2="108" y2="40" {...stroke} />
      <line x1="94" y1="50" x2="108" y2="50" {...stroke} />
      <line x1="94" y1="60" x2="108" y2="60" {...stroke} />
    </svg>
  );
}

export function IconCapacitor() {
  return (
    <svg viewBox="0 0 120 80" className={wrap}>
      <rect x="30" y="18" width="18" height="48" {...stroke} />
      <rect x="51" y="18" width="18" height="48" {...stroke} />
      <rect x="72" y="18" width="18" height="48" {...stroke} />
      <line x1="39" y1="10" x2="39" y2="18" {...stroke} />
      <line x1="60" y1="10" x2="60" y2="18" {...stroke} />
      <line x1="81" y1="10" x2="81" y2="18" {...stroke} />
      <line x1="20" y1="74" x2="100" y2="74" {...stroke} />
    </svg>
  );
}

export function IconTransformer() {
  return (
    <svg viewBox="0 0 120 80" className={wrap}>
      <rect x="28" y="32" width="64" height="34" rx="3" {...stroke} />
      <line x1="44" y1="32" x2="44" y2="16" {...stroke} />
      <line x1="76" y1="32" x2="76" y2="16" {...stroke} />
      <circle cx="44" cy="12" r="4" {...stroke} />
      <circle cx="76" cy="12" r="4" {...stroke} />
      <line x1="20" y1="40" x2="28" y2="40" {...stroke} />
      <line x1="20" y1="50" x2="28" y2="50" {...stroke} />
      <line x1="92" y1="44" x2="100" y2="44" {...stroke} />
      <line x1="28" y1="66" x2="92" y2="66" {...stroke} opacity="0.4" />
    </svg>
  );
}

export function IconPoleKit() {
  return (
    <svg viewBox="0 0 120 80" className={wrap}>
      <line x1="60" y1="8" x2="60" y2="74" {...stroke} />
      <line x1="30" y1="22" x2="90" y2="22" {...stroke} />
      <circle cx="38" cy="16" r="5" {...stroke} />
      <circle cx="60" cy="16" r="5" {...stroke} />
      <circle cx="82" cy="16" r="5" {...stroke} />
      <line x1="60" y1="74" x2="40" y2="74" {...stroke} opacity="0.5" />
      <line x1="60" y1="74" x2="80" y2="74" {...stroke} opacity="0.5" />
    </svg>
  );
}

export function IconMeter() {
  return (
    <svg viewBox="0 0 120 80" className={wrap}>
      <rect x="32" y="10" width="56" height="60" rx="4" {...stroke} />
      <circle cx="60" cy="42" r="20" {...stroke} />
      <line x1="60" y1="42" x2="68" y2="30" {...stroke} />
      <circle cx="60" cy="42" r="2.5" fill="currentColor" />
      <line x1="44" y1="58" x2="76" y2="58" {...stroke} opacity="0.4" />
    </svg>
  );
}

export const CATEGORY_ICONS = {
  insulator: IconInsulator,
  linehardware: IconLineHardware,
  sip: IconSip,
  automation: IconAutomation,
  traverse: IconTraverse,
  ensto: IconEnsto,
  birdguard: IconBirdGuard,
  cablejoint: IconCableJoint,
  panel: IconPanel,
  capacitor: IconCapacitor,
  transformer: IconTransformer,
  polekit: IconPoleKit,
  meter: IconMeter,
};
