"use client";

import {
  motion,
} from "framer-motion";

import {
  Code2,
  Heart,
  MapPin,
  Sparkles,
} from "lucide-react";

import StageShell from
  "@/components/portfolio-scroll/StageShell";

const details = [
  {
    label: "Based in",
    value: "Vadodara, Gujarat",
    icon: MapPin,
  },
  {
    label: "Focus",
    value: "Full-stack development",
    icon: Code2,
  },
  {
    label: "Approach",
    value: "Human-friendly products",
    icon: Heart,
  },
];

export default function AboutStage() {
  return (
    <StageShell>
      <div
        className="
          grid h-full w-full
          grid-cols-1
          items-center
          gap-8
          lg:grid-cols-[0.85fr_1.15fr]
          lg:gap-16
        "
      >
        {/* Left */}
        <motion.div
          initial={{
            opacity: 0,
            x: -70,
            scale: 0.92,
          }}
          animate={{
            opacity: 1,
            x: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            x: -90,
            scale: 0.72,
            filter: "blur(18px)",
          }}
          transition={{
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div
            className="
              mb-5 flex
              items-center gap-3
            "
          >
            <span
              className="
                flex h-9 w-9
                items-center justify-center
                rounded-full
                border border-[#d8b36a]/20
                bg-[#d8b36a]/10
                text-[#d8b36a]
              "
            >
              <Sparkles size={15} />
            </span>

            <p
              className="
                text-[10px]
                uppercase
                tracking-[0.32em]
                text-[#c7aa73]
              "
            >
              About me
            </p>
          </div>

          <h2
            className="
              max-w-xl
              text-4xl
              font-medium
              leading-[1.06]
              tracking-[-0.045em]
              text-[#eee8de]
              sm:text-5xl
              lg:text-6xl
            "
          >
            I turn ideas into
            thoughtful digital
            experiences.
          </h2>

          <div
            className="
              mt-7 h-px w-28
              bg-gradient-to-r
              from-[#d8b36a]
              to-transparent
            "
          />
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{
            opacity: 0,
            x: 70,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          exit={{
            opacity: 0,
            x: 100,
            scale: 0.8,
            filter: "blur(16px)",
          }}
          transition={{
            duration: 0.75,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            rounded-[28px]
            border border-white/[0.07]
            bg-white/[0.025]
            p-5
            shadow-[0_30px_90px_rgba(0,0,0,0.25)]
            backdrop-blur-2xl
            sm:p-7
          "
        >
          <p
            className="
              text-sm leading-7
              text-[#aaa39a]
              sm:text-base
              sm:leading-8
            "
          >
            I&apos;m Jasmankaur, a
            full-stack developer who enjoys
            building interfaces that feel
            elegant, expressive and easy to
            use. I combine frontend design,
            backend development and
            meaningful animations to create
            complete digital products.
          </p>

          <p
            className="
              mt-4 text-sm
              leading-7
              text-white/32
            "
          >
            I believe technology should feel
            natural and memorable—not
            mechanical or confusing.
          </p>

          <div
            className="
              mt-7 grid
              grid-cols-1 gap-3
              sm:grid-cols-3
            "
          >
            {details.map(
              (detail, index) => {
                const Icon =
                  detail.icon;

                return (
                  <motion.div
                    key={detail.label}
                    initial={{
                      opacity: 0,
                      y: 20,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay:
                        0.25 +
                        index * 0.08,
                      duration: 0.5,
                    }}
                    className="
                      rounded-2xl
                      border border-white/[0.06]
                      bg-black/10
                      p-4
                    "
                  >
                    <Icon
                      size={17}
                      className="text-[#d8b36a]"
                    />

                    <p
                      className="
                        mt-3 text-[9px]
                        uppercase
                        tracking-[0.18em]
                        text-white/25
                      "
                    >
                      {detail.label}
                    </p>

                    <p
                      className="
                        mt-1 text-xs
                        leading-5
                        text-[#d8d2c8]
                      "
                    >
                      {detail.value}
                    </p>
                  </motion.div>
                );
              },
            )}
          </div>
        </motion.div>
      </div>
    </StageShell>
  );
}