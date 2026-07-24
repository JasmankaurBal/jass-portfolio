"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

type PortfolioIntroProps = {
  onComplete?: () => void;
};

type IntroStage =
  | "entering"
  | "opening"
  | "reading"
  | "closing"
  | "leaving";

export default function PortfolioIntro({
  onComplete,
}: PortfolioIntroProps) {
  const [stage, setStage] = useState<IntroStage>("entering");
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timers: number[] = [];

    // Ball reaches the center.
    timers.push(
      window.setTimeout(() => {
        setStage("opening");
      }, 1400)
    );

    // Introduction emerges.
    timers.push(
      window.setTimeout(() => {
        setStage("reading");
      }, 2800)
    );

    // Keep introduction visible for reading.
    timers.push(
      window.setTimeout(() => {
        setStage("closing");
      }, 8500)
    );

    // Orb closes and starts leaving.
    timers.push(
      window.setTimeout(() => {
        setStage("leaving");
      }, 10100)
    );

    // Remove intro completely.
    timers.push(
      window.setTimeout(() => {
        setIsVisible(false);
      }, 11600)
    );

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const isOpening =
    stage === "opening" ||
    stage === "reading" ||
    stage === "closing";

  const showContent = stage === "reading";

  return (
    <AnimatePresence
      onExitComplete={() => {
        onComplete?.();
      }}
    >
      {isVisible && (
        <motion.section
          className="fixed inset-0 z-[9999] overflow-hidden bg-[#070509]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Magical background */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            style={{
              background:
                "radial-gradient(circle at center, rgba(96,72,145,0.18), transparent 38%), linear-gradient(135deg, #050407 0%, #0d0912 50%, #050407 100%)",
            }}
          />

          {/* Background stars */}
          <div className="pointer-events-none absolute inset-0">
            {Array.from({ length: 32 }).map((_, index) => (
              <motion.span
                key={index}
                className="absolute rounded-full bg-[#fff4ce]"
                style={{
                  width: `${index % 3 === 0 ? 3 : 2}px`,
                  height: `${index % 3 === 0 ? 3 : 2}px`,
                  left: `${4 + ((index * 17) % 92)}%`,
                  top: `${5 + ((index * 23) % 88)}%`,
                }}
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0.08, 0.75, 0.15],
                  scale: [0.7, 1.4, 0.8],
                }}
                transition={{
                  duration: 2.4 + (index % 4) * 0.5,
                  delay: (index % 10) * 0.15,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          {/* Moving light trail behind orb */}
          <AnimatePresence>
            {(stage === "entering" || stage === "leaving") && (
              <motion.div
                className="absolute top-1/2 h-1 w-56 -translate-y-1/2 rounded-full blur-md"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,224,154,0.2), rgba(255,244,210,0.9))",
                }}
                initial={{
                  left: stage === "entering" ? "-20%" : "48%",
                  opacity: 0,
                  scaleX: 0.3,
                }}
                animate={{
                  left: stage === "entering" ? "38%" : "110%",
                  opacity: [0, 1, 0],
                  scaleX: [0.3, 1, 0.5],
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: stage === "entering" ? 1.4 : 1.5,
                  ease: [0.65, 0, 0.35, 1],
                }}
              />
            )}
          </AnimatePresence>

          {/* Main orb wrapper */}
          <motion.div
            className="absolute left-1/2 top-1/2 flex items-center justify-center"
            initial={{
              x: "-125vw",
              y: "-50%",
              scale: 0.15,
              rotate: -150,
            }}
            animate={
              stage === "entering"
                ? {
                    x: "-50%",
                    y: "-50%",
                    scale: 1,
                    rotate: 0,
                  }
                : stage === "leaving"
                  ? {
                      x: "125vw",
                      y: "-65%",
                      scale: 0.15,
                      rotate: 180,
                    }
                  : {
                      x: "-50%",
                      y: "-50%",
                      scale: 1,
                      rotate: 0,
                    }
            }
            transition={{
              duration:
                stage === "entering"
                  ? 1.4
                  : stage === "leaving"
                    ? 1.5
                    : 0.8,
              ease: [0.65, 0, 0.35, 1],
            }}
          >
            {/* Outer magical glow */}
            <motion.div
              className="absolute rounded-full bg-amber-200/20 blur-[70px]"
              animate={{
                width: isOpening ? 650 : 110,
                height: isOpening ? 650 : 110,
                opacity:
                  stage === "closing" || stage === "leaving"
                    ? 0.25
                    : 0.65,
              }}
              transition={{
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            />

            {/* Expanding portal */}
            <motion.div
              className="relative flex items-center justify-center overflow-hidden rounded-full border border-amber-100/50"
              animate={{
                width: isOpening ? "min(88vw, 820px)" : 90,
                height: isOpening ? "min(78vh, 600px)" : 90,
                borderRadius: isOpening ? "32px" : "9999px",
                boxShadow: isOpening
                  ? "0 0 40px rgba(255,221,153,0.35), inset 0 0 65px rgba(255,235,195,0.12)"
                  : "0 0 35px rgba(255,222,160,0.75), inset 0 0 22px rgba(255,255,255,0.45)",
              }}
              transition={{
                duration: stage === "closing" ? 1.45 : 1.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                background:
                  "radial-gradient(circle at 40% 30%, rgba(255,249,223,0.32), rgba(84,57,105,0.28) 36%, rgba(12,8,18,0.96) 76%)",
              }}
            >
              {/* Rotating light ring */}
              <motion.div
                className="absolute inset-2 rounded-[inherit] border border-dashed border-amber-100/35"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 13,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              <motion.div
                className="absolute inset-5 rounded-[inherit] border border-purple-200/20"
                animate={{ rotate: -360 }}
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              {/* Orb core while closed */}
              <motion.div
                className="absolute rounded-full"
                animate={{
                  width: isOpening ? 180 : 50,
                  height: isOpening ? 180 : 50,
                  opacity: showContent ? 0.08 : 1,
                  scale: showContent ? 3 : [0.85, 1.15, 0.85],
                }}
                transition={{
                  scale: {
                    duration: 1.6,
                    repeat: showContent ? 0 : Infinity,
                    ease: "easeInOut",
                  },
                  opacity: { duration: 0.7 },
                }}
                style={{
                  background:
                    "radial-gradient(circle, #fffdf0 0%, #ffe2a2 28%, #b984d4 60%, transparent 75%)",
                  filter: "blur(1px)",
                }}
              />

              {/* Magical light sweep */}
              {isOpening && (
                <motion.div
                  className="absolute inset-y-0 w-28 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent blur-xl"
                  initial={{ left: "-30%" }}
                  animate={{ left: "120%" }}
                  transition={{
                    duration: 2,
                    delay: 0.25,
                    ease: "easeInOut",
                  }}
                />
              )}

              {/* Introduction content */}
              <AnimatePresence>
                {showContent && (
                  <motion.div
                    className="relative z-20 flex w-full max-w-2xl flex-col items-center px-6 py-10 text-center sm:px-12"
                    initial={{
                      opacity: 0,
                      scale: 0.35,
                      filter: "blur(18px)",
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      filter: "blur(0px)",
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.2,
                      filter: "blur(20px)",
                    }}
                    transition={{
                      duration: 1.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {/* Profile photo */}
                    <motion.div
                      className="relative mb-5"
                      initial={{ opacity: 0, y: 25, scale: 0.7 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        delay: 0.2,
                        duration: 0.8,
                        ease: "easeOut",
                      }}
                    >
                      <motion.div
                        className="absolute -inset-3 rounded-full border border-amber-200/30"
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 10,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />

                      <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-amber-100/60 shadow-[0_0_40px_rgba(255,221,153,0.28)] sm:h-32 sm:w-32">
                        <Image
                          src="/profile.jpg"
                          alt="Jasmankaur Bal"
                          fill
                          priority
                          sizes="128px"
                          className="object-cover"
                        />
                      </div>
                    </motion.div>

                    <motion.p
                      className="mb-3 text-xs uppercase tracking-[0.4em] text-amber-200/70"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                    >
                      The creator behind the library
                    </motion.p>

                    <motion.h1
                      className="font-serif text-4xl font-semibold text-[#fff9e9] sm:text-5xl md:text-6xl"
                      initial={{
                        opacity: 0,
                        y: 20,
                        letterSpacing: "0.18em",
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        letterSpacing: "-0.02em",
                      }}
                      transition={{
                        delay: 0.55,
                        duration: 0.9,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      Jasmankaur Bal
                    </motion.h1>

                    <motion.p
                      className="mt-4 max-w-xl text-sm leading-7 text-[#dfd2c0] sm:text-base"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8, duration: 0.7 }}
                    >
                      A full-stack developer creating thoughtful,
                      interactive and magical digital experiences.
                    </motion.p>

                    <motion.a
                      href="mailto:jasmanbal13@gmail.com"
                      className="mt-4 text-sm tracking-wide text-amber-200/85 transition-colors hover:text-amber-100"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1, duration: 0.6 }}
                    >
                      jasmanbal13@gmail.com
                    </motion.a>

                    <motion.div
                      className="mt-7 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/35"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.2, duration: 0.6 }}
                    >
                      <span className="h-px w-8 bg-amber-100/20" />
                      Entering the library
                      <span className="h-px w-8 bg-amber-100/20" />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Orbiting particles */}
            {Array.from({ length: 10 }).map((_, index) => (
              <motion.span
                key={index}
                className="absolute h-2 w-2 rounded-full bg-amber-100 shadow-[0_0_14px_rgba(255,235,190,0.9)]"
                animate={{
                  rotate: 360,
                  x: isOpening
                    ? Math.cos((index / 10) * Math.PI * 2) * 370
                    : Math.cos((index / 10) * Math.PI * 2) * 65,
                  y: isOpening
                    ? Math.sin((index / 10) * Math.PI * 2) * 260
                    : Math.sin((index / 10) * Math.PI * 2) * 65,
                  opacity: [0.25, 1, 0.25],
                  scale: [0.6, 1.2, 0.6],
                }}
                transition={{
                  rotate: {
                    duration: 8 + index,
                    repeat: Infinity,
                    ease: "linear",
                  },
                  x: { duration: 1.2 },
                  y: { duration: 1.2 },
                  opacity: {
                    duration: 1.8,
                    delay: index * 0.12,
                    repeat: Infinity,
                  },
                  scale: {
                    duration: 1.8,
                    delay: index * 0.12,
                    repeat: Infinity,
                  },
                }}
              />
            ))}
          </motion.div>

          {/* Skip button */}
          <button
            type="button"
            onClick={() => setIsVisible(false)}
            className="absolute bottom-6 right-6 z-50 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs uppercase tracking-[0.22em] text-white/40 backdrop-blur-md transition hover:border-amber-100/30 hover:text-amber-100"
          >
            Skip intro
          </button>
        </motion.section>
      )}
    </AnimatePresence>
  );
}