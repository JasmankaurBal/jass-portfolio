"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";

import {
  useEffect,
} from "react";

type Props = {
  stageId: string;
};

type Theme = {
  primary: string;
  secondary: string;
  accent: string;

  primaryRgb: string;
  secondaryRgb: string;
};

const themes: Record<string, Theme> = {
  home: {
    primary: "#d8b36a",
    secondary: "#7c5cff",
    accent: "#ffffff",

    primaryRgb: "216,179,106",
    secondaryRgb: "124,92,255",
  },

  about: {
    primary: "#c59bd8",
    secondary: "#d8b36a",
    accent: "#ffdfc4",

    primaryRgb: "197,155,216",
    secondaryRgb: "216,179,106",
  },

  skills: {
    primary: "#4fc3f7",
    secondary: "#9b6cff",
    accent: "#64ffda",

    primaryRgb: "79,195,247",
    secondaryRgb: "155,108,255",
  },

  projects: {
    primary: "#6fa8ff",
    secondary: "#d8b36a",
    accent: "#8fe3ff",

    primaryRgb: "111,168,255",
    secondaryRgb: "216,179,106",
  },

  experience: {
    primary: "#d8b36a",
    secondary: "#ff8b7a",
    accent: "#f5d99d",

    primaryRgb: "216,179,106",
    secondaryRgb: "255,139,122",
  },

  education: {
    primary: "#9f8cff",
    secondary: "#67d7c4",
    accent: "#d8b36a",

    primaryRgb: "159,140,255",
    secondaryRgb: "103,215,196",
  },

  contact: {
    primary: "#d8b36a",
    secondary: "#7d5cff",
    accent: "#25d366",

    primaryRgb: "216,179,106",
    secondaryRgb: "125,92,255",
  },
};

export default function ReactivePortfolioBackground({
  stageId,
}: Props) {
  const theme =
    themes[stageId] ??
    themes.home;

  /*
   * Raw mouse values
   */
  const mouseX = useMotionValue(0);
const mouseY = useMotionValue(0);
const glowOpacity = useMotionValue(0);

  /*
   * Smooth mouse motion
   */
  const smoothX =
    useSpring(
      mouseX,
      {
        stiffness: 65,
        damping: 22,
        mass: 0.4,
      },
    );

  const smoothY =
    useSpring(
      mouseY,
      {
        stiffness: 65,
        damping: 22,
        mass: 0.4,
      },
    );

  const cursorGlow =
    useMotionTemplate`
      radial-gradient(
        420px circle at ${smoothX}px ${smoothY}px,
        rgba(${theme.primaryRgb},0.13),
        rgba(${theme.primaryRgb},0.045) 35%,
        transparent 72%
      )
    `;

  useEffect(() => {
  /*
   * IMPORTANT:
   *
   * Server aur first client render dono 0,0 se start karte hain.
   * Actual browser size sirf hydration complete hone ke baad set hota hai.
   *
   * Isse Next.js hydration mismatch nahi aayega.
   */

  mouseX.set(
    window.innerWidth / 2,
  );

  mouseY.set(
    window.innerHeight / 2,
  );

  glowOpacity.set(1);

  function handleMouseMove(
    event: MouseEvent,
  ) {
    mouseX.set(
      event.clientX,
    );

    mouseY.set(
      event.clientY,
    );
  }

  window.addEventListener(
    "mousemove",
    handleMouseMove,
    {
      passive: true,
    },
  );

  return () => {
    window.removeEventListener(
      "mousemove",
      handleMouseMove,
    );
  };
}, [
  mouseX,
  mouseY,
  glowOpacity,
]);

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
      {/* ==========================================
          BASE GRADIENT
      =========================================== */}

      <motion.div
        key={`base-${stageId}`}
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 1.2,
        }}
        className="
          absolute
          inset-0
        "
        style={{
          background: `
            radial-gradient(
              circle at 18% 20%,
              rgba(${theme.primaryRgb},0.09),
              transparent 34%
            ),

            radial-gradient(
              circle at 82% 76%,
              rgba(${theme.secondaryRgb},0.08),
              transparent 38%
            ),

            linear-gradient(
              145deg,
              #07070b 0%,
              #0a0a11 45%,
              #07070b 100%
            )
          `,
        }}
      />

      {/* ==========================================
          CURSOR REACTIVE GLOW
      =========================================== */}

     <motion.div
  className="
    absolute
    inset-0
  "
  style={{
    background:
      cursorGlow,

    opacity:
      glowOpacity,
  }}
/>
      {/* ==========================================
          HUGE FLOATING ORB 1
      =========================================== */}

      <motion.div
        key={`orb-one-${stageId}`}
        initial={{
          opacity: 0,
          scale: 0.7,
        }}
        animate={{
          opacity: [
            0.25,
            0.5,
            0.25,
          ],

          scale: [
            0.9,
            1.15,
            0.9,
          ],

          x: [
            "-4%",
            "6%",
            "-4%",
          ],

          y: [
            "-3%",
            "7%",
            "-3%",
          ],
        }}
        transition={{
          opacity: {
            duration: 8,
            repeat: Infinity,
          },

          scale: {
            duration: 10,
            repeat: Infinity,
            ease:
              "easeInOut",
          },

          x: {
            duration: 16,
            repeat: Infinity,
            ease:
              "easeInOut",
          },

          y: {
            duration: 13,
            repeat: Infinity,
            ease:
              "easeInOut",
          },
        }}
        className="
          absolute
          -left-[12%]
          top-[8%]

          h-[520px]
          w-[520px]

          rounded-full

          blur-[135px]
        "
        style={{
          backgroundColor:
            theme.primary,
        }}
      />

      {/* ==========================================
          ORB 2
      =========================================== */}

      <motion.div
        key={`orb-two-${stageId}`}
        animate={{
          opacity: [
            0.14,
            0.33,
            0.14,
          ],

          scale: [
            1,
            1.2,
            1,
          ],

          x: [
            "5%",
            "-7%",
            "5%",
          ],

          y: [
            "4%",
            "-8%",
            "4%",
          ],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease:
            "easeInOut",
        }}
        className="
          absolute
          -right-[10%]
          bottom-[4%]

          h-[580px]
          w-[580px]

          rounded-full

          blur-[155px]
        "
        style={{
          backgroundColor:
            theme.secondary,
        }}
      />

      {/* ==========================================
          CENTER ENERGY FIELD
      =========================================== */}

      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 55,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          absolute
          left-1/2
          top-1/2

          h-[680px]
          w-[680px]

          -translate-x-1/2
          -translate-y-1/2

          rounded-full
        "
        style={{
          background: `
            conic-gradient(
              from 0deg,
              transparent,
              rgba(${theme.primaryRgb},0.04),
              transparent,
              rgba(${theme.secondaryRgb},0.04),
              transparent
            )
          `,
        }}
      />

      {/* ==========================================
          TECH GRID

          More visible on Skills / Projects
      =========================================== */}

      <motion.div
        animate={{
          backgroundPosition:
            [
              "0px 0px",
              "42px 42px",
            ],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className={`
          absolute
          inset-0

          ${
            stageId ===
              "skills" ||
            stageId ===
              "projects"
              ? "opacity-[0.16]"
              : "opacity-[0.045]"
          }
        `}
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(${theme.primaryRgb},0.18) 1px,
              transparent 1px
            ),

            linear-gradient(
              90deg,
              rgba(${theme.primaryRgb},0.18) 1px,
              transparent 1px
            )
          `,

          backgroundSize:
            "42px 42px",

          maskImage:
            "radial-gradient(circle at center, black 20%, transparent 80%)",
        }}
      />

      {/* ==========================================
          ENERGY LINES
      =========================================== */}

      <EnergyLines
        theme={
          theme
        }
        stageId={
          stageId
        }
      />

      {/* ==========================================
          PARTICLES
      =========================================== */}

      <Particles
        theme={theme}
      />

      {/* ==========================================
          GRAIN
      =========================================== */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.025]
          mix-blend-screen
        "
        style={{
          backgroundImage: `
            repeating-radial-gradient(
              circle at 0 0,
              rgba(255,255,255,0.55) 0,
              rgba(255,255,255,0.55) 1px,
              transparent 1px,
              transparent 3px
            )
          `,
        }}
      />

      {/* ==========================================
          VIGNETTE
      =========================================== */}

      <div
        className="
          absolute
          inset-0
        "
        style={{
          background: `
            radial-gradient(
              circle at center,
              transparent 38%,
              rgba(0,0,0,0.18) 70%,
              rgba(0,0,0,0.58) 100%
            )
          `,
        }}
      />
    </div>
  );
}

/* =========================================================
   PARTICLES
========================================================= */

function Particles({
  theme,
}: {
  theme: Theme;
}) {
  const particles = [
    [8, 18, 2],
    [14, 67, 1],
    [22, 36, 2],
    [30, 82, 1],
    [37, 17, 1],
    [44, 58, 2],
    [52, 31, 1],
    [61, 76, 1],
    [68, 21, 2],
    [73, 55, 1],
    [81, 86, 2],
    [88, 29, 1],
    [93, 66, 2],
    [48, 91, 1],
    [4, 47, 1],
    [96, 11, 1],
  ];

  return (
    <div
      className="
        absolute
        inset-0
      "
    >
      {particles.map(
        (
          [
            left,
            top,
            size,
          ],
          index,
        ) => (
          <motion.span
            key={index}
            className="
              absolute
              rounded-full
            "
            style={{
              left:
                `${left}%`,

              top:
                `${top}%`,

              width:
                size,

              height:
                size,

              backgroundColor:
                index % 3 ===
                0
                  ? theme.secondary
                  : theme.primary,

              boxShadow:
                `0 0 12px ${theme.primary}`,
            }}
            animate={{
              opacity: [
                0.1,
                0.75,
                0.1,
              ],

              y: [
                0,
                -12 -
                  (index %
                    4) *
                    4,
                0,
              ],

              scale: [
                0.8,
                1.5,
                0.8,
              ],
            }}
            transition={{
              duration:
                3 +
                (index %
                  5),

              delay:
                index *
                0.18,

              repeat:
                Infinity,

              ease:
                "easeInOut",
            }}
          />
        ),
      )}
    </div>
  );
}

/* =========================================================
   ENERGY LINES
========================================================= */

function EnergyLines({
  theme,
  stageId,
}: {
  theme: Theme;
  stageId: string;
}) {
  return (
    <>
      <motion.div
        animate={{
          x: [
            "-20%",
            "120%",
          ],
        }}
        transition={{
          duration:
            stageId ===
            "skills"
              ? 10
              : 18,

          repeat:
            Infinity,

          ease:
            "linear",
        }}
        className="
          absolute
          top-[28%]

          h-px
          w-[35%]

          opacity-40
        "
        style={{
          background: `
            linear-gradient(
              90deg,
              transparent,
              ${theme.primary},
              transparent
            )
          `,
        }}
      />

      <motion.div
        animate={{
          x: [
            "120%",
            "-30%",
          ],
        }}
        transition={{
          duration: 22,
          repeat:
            Infinity,
          ease:
            "linear",
        }}
        className="
          absolute
          top-[72%]

          h-px
          w-[45%]

          opacity-20
        "
        style={{
          background: `
            linear-gradient(
              90deg,
              transparent,
              ${theme.secondary},
              transparent
            )
          `,
        }}
      />
    </>
  );
}