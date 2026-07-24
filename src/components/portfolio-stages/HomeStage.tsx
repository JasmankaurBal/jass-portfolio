"use client";

import {
  motion,
} from "framer-motion";

import {
  ArrowDown,
} from "lucide-react";

import StageShell from
  "@/components/portfolio-scroll/StageShell";

export default function HomeStage() {
  return (
    <StageShell
      align="center"
      className="isolate"
    >
      {/* Background ambience */}
      <motion.div
        className="
          pointer-events-none
          absolute left-1/2 top-[43%]
          h-[520px] w-[520px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#d8b36a]/[0.04]
          blur-[130px]
        "
        animate={{
          scale: [
            0.9,
            1.1,
            0.9,
          ],
          opacity: [
            0.35,
            0.65,
            0.35,
          ],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Name below profile */}
      <motion.div
        initial={{
          opacity: 0,
          y: 35,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          y: -80,
          scale: 0.8,
          filter: "blur(16px)",
        }}
        transition={{
          duration: 0.75,
          delay: 0.25,
          ease: [
            0.22,
            1,
            0.36,
            1,
          ],
        }}
        className="
          pointer-events-none
          absolute bottom-[70px]
          left-1/2
          z-20
          w-full
          max-w-3xl
          -translate-x-1/2
          px-5
          text-center
          sm:bottom-[58px]
        "
      >
        <p
          className="
            text-[9px]
            uppercase
            tracking-[0.32em]
            text-[#d8b36a]
            sm:text-[10px]
          "
        >
          Hello, I&apos;m
        </p>

        <h1
          className="
            mt-2
            text-4xl
            font-medium
            leading-none
            tracking-[-0.05em]
            text-[#eee8de]
            sm:text-5xl
            lg:text-6xl
          "
        >
          Jasmankaur Bal
        </h1>

        <p
          className="
            mx-auto mt-3
            max-w-xl
            text-xs leading-6
            text-white/38
            sm:text-sm
          "
        >
          Full-stack developer crafting
          thoughtful, elegant and
          human-friendly digital products.
        </p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="
          pointer-events-none
          absolute bottom-4
          left-1/2
          z-30
          flex -translate-x-1/2
          flex-col items-center
          gap-1
          text-white/25
        "
        animate={{
          y: [
            0,
            5,
            0,
          ],
        }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <span
          className="
            text-[8px]
            uppercase
            tracking-[0.22em]
          "
        >
          Scroll once
        </span>

        <ArrowDown size={14} />
      </motion.div>
    </StageShell>
  );
}