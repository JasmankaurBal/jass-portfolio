"use client";

import { motion } from "framer-motion";

type Props = {
  stageId: string;
};

type Theme = {
  primaryRgb: string;
  secondaryRgb: string;
  accentRgb: string;
};

const themes: Record<string, Theme> = {
  home: {
    primaryRgb: "216,179,106",
    secondaryRgb: "124,92,255",
    accentRgb: "255,255,255",
  },

  about: {
    primaryRgb: "197,155,216",
    secondaryRgb: "216,179,106",
    accentRgb: "255,223,196",
  },

  skills: {
    primaryRgb: "79,195,247",
    secondaryRgb: "155,108,255",
    accentRgb: "100,255,218",
  },

  projects: {
    primaryRgb: "111,168,255",
    secondaryRgb: "216,179,106",
    accentRgb: "143,227,255",
  },

  experience: {
    primaryRgb: "216,179,106",
    secondaryRgb: "255,139,122",
    accentRgb: "245,217,157",
  },

  education: {
    primaryRgb: "159,140,255",
    secondaryRgb: "103,215,196",
    accentRgb: "216,179,106",
  },

  contact: {
    primaryRgb: "216,179,106",
    secondaryRgb: "125,92,255",
    accentRgb: "37,211,102",
  },
};

export default function ReactivePortfolioBackground({
  stageId,
}: Props) {
  const theme = themes[stageId] ?? themes.home;

  return (
    <div
      className="
        pointer-events-none
        fixed
        inset-0
        z-0
        overflow-hidden
        bg-[#07070b]
      "
    >
      {/* ================================
          MAIN BACKGROUND
      ================================= */}

      <motion.div
        key={stageId}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(
              circle at 15% 15%,
              rgba(${theme.primaryRgb}, 0.14),
              transparent 38%
            ),

            radial-gradient(
              circle at 85% 85%,
              rgba(${theme.secondaryRgb}, 0.12),
              transparent 42%
            ),

            radial-gradient(
              circle at 50% 50%,
              rgba(${theme.accentRgb}, 0.025),
              transparent 55%
            ),

            linear-gradient(
              145deg,
              #07070b 0%,
              #0b0b12 48%,
              #07070b 100%
            )
          `,
        }}
      />

      {/* ================================
          SOFT TOP GLOW
      ================================= */}

      <div
        className="
          absolute
          -top-[120px]
          left-1/2
          h-[260px]
          w-[80%]
          max-w-[900px]
          -translate-x-1/2
          rounded-full
          blur-[90px]
        "
        style={{
          background: `rgba(${theme.primaryRgb}, 0.07)`,
        }}
      />

      {/* ================================
          VERY SUBTLE GRID
      ================================= */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.025]
        "
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(255,255,255,0.15) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(255,255,255,0.15) 1px,
              transparent 1px
            )
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* ================================
          VIGNETTE
      ================================= */}

      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(
              circle at center,
              transparent 35%,
              rgba(0,0,0,0.15) 70%,
              rgba(0,0,0,0.48) 100%
            )
          `,
        }}
      />
    </div>
  );
}