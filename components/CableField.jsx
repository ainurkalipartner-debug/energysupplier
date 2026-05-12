"use client";

import { motion } from "framer-motion";

export default function CableField() {
  const lines = Array.from({ length: 14 });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-b from-graphite-900 via-transparent to-graphite-900" />

      <div className="absolute right-0 top-0 h-full w-1/2 opacity-70">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(34,211,238,0.22),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_75%,rgba(251,146,60,0.16),transparent_55%)]" />
      </div>

      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="cableBase" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3a4150" stopOpacity="0" />
            <stop offset="50%" stopColor="#3a4150" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#3a4150" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="nodeGlow">
            <stop offset="0%" stopColor="#67e8f9" stopOpacity="1" />
            <stop offset="100%" stopColor="#67e8f9" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="nodeWarm">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="1" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </radialGradient>
        </defs>

        {lines.map((_, i) => {
          const y = 80 + i * 56;
          const wave = 20 + (i % 3) * 10;
          return (
            <path
              key={`base-${i}`}
              d={`M -50 ${y} Q 360 ${y - wave}, 720 ${y} T 1490 ${y}`}
              stroke="url(#cableBase)"
              strokeWidth="1"
              fill="none"
            />
          );
        })}

        {lines.map((_, i) => {
          const y = 80 + i * 56;
          const wave = 20 + (i % 3) * 10;
          const dur = 6 + (i % 5);
          const delay = (i * 0.4) % 5;
          const warm = i % 5 === 0;
          return (
            <g key={`pulse-${i}`}>
              <path
                id={`p-${i}`}
                d={`M -50 ${y} Q 360 ${y - wave}, 720 ${y} T 1490 ${y}`}
                fill="none"
                stroke="none"
              />
              <circle
                r="2.4"
                fill={warm ? "#fbbf24" : "#67e8f9"}
                className="wire-glow"
              >
                <animateMotion
                  dur={`${dur}s`}
                  repeatCount="indefinite"
                  begin={`${delay}s`}
                >
                  <mpath href={`#p-${i}`} />
                </animateMotion>
              </circle>
            </g>
          );
        })}

        {[
          [220, 180, false],
          [580, 360, false],
          [980, 240, true],
          [1180, 540, false],
          [320, 620, false],
          [820, 720, true],
        ].map(([cx, cy, warm], i) => (
          <g key={`n-${i}`}>
            <circle
              cx={cx}
              cy={cy}
              r="24"
              fill={warm ? "url(#nodeWarm)" : "url(#nodeGlow)"}
              opacity="0.7"
            >
              <animate
                attributeName="opacity"
                values="0.25;0.85;0.25"
                dur="4s"
                begin={`${i * 0.6}s`}
                repeatCount="indefinite"
              />
            </circle>
            <circle
              cx={cx}
              cy={cy}
              r="3"
              fill={warm ? "#fbbf24" : "#67e8f9"}
              className="wire-glow"
            />
            <circle
              cx={cx}
              cy={cy}
              r="8"
              fill="none"
              stroke={warm ? "#fbbf24" : "#22d3ee"}
              strokeOpacity="0.5"
            >
              <animate
                attributeName="r"
                values="6;20;6"
                dur="4s"
                begin={`${i * 0.6}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="stroke-opacity"
                values="0.6;0;0.6"
                dur="4s"
                begin={`${i * 0.6}s`}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        ))}
      </svg>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1.6 }}
        className="absolute inset-y-0 right-[8%] w-px bg-gradient-to-b from-transparent via-cyan-400/40 to-transparent hidden md:block"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1.6 }}
        className="absolute inset-y-0 right-[22%] w-px bg-gradient-to-b from-transparent via-white/8 to-transparent hidden md:block"
      />
    </div>
  );
}
