"use client";

import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

import StageShell from
  "@/components/portfolio-scroll/StageShell";

type EducationItem = {
  title: string;
  institution: string;
  duration: string;
  score?: string;
  subject?: string;
  icon: string;
};

const educationItems: EducationItem[] = [
  {
    title:
      "B.Tech in Computer Science & Engineering",

    institution:
      "Dr. Kiran and Pallavi Patel Global University",

    duration:
      "2022 — 2026",

    score:
      "CGPA: 8.35",

    subject:
      "Computer Science & Engineering",

    icon:
      "solar:square-academic-cap-bold-duotone",
  },

  {
    title:
      "Higher Secondary Education — Class XII",

    institution:
      "Saint Basil School",

    duration:
      "2021 — 2022",

    subject:
      "Physics · Chemistry · Mathematics",

    icon:
      "solar:notebook-bookmark-bold-duotone",
  },
];

export default function EducationStage() {
  return (
    <StageShell
      eyebrow="Education"
      title="The foundation behind my journey."
      description="My academic background in science and computer engineering."
    >
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        exit={{
          opacity: 0,
          scale: 0.9,
          filter:
            "blur(16px)",
        }}
        transition={{
          duration: 0.6,
        }}
        className="
          relative
          mt-10
          w-full
          pb-16
        "
      >
        <div
          className="
            absolute
            bottom-20
            left-[25px]
            top-7

            w-px

            bg-gradient-to-b
            from-[#d8b36a]/55
            via-white/10
            to-transparent

            sm:left-[31px]
          "
        />

        <div className="space-y-7">
          {educationItems.map(
            (
              item,
              index,
            ) => (
              <motion.article
                key={
                  item.title
                }
                initial={{
                  opacity: 0,
                  x:
                    index % 2 ===
                    0
                      ? -45
                      : 45,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.6,
                  delay:
                    0.08 +
                    index *
                      0.13,
                  ease: [
                    0.22,
                    1,
                    0.36,
                    1,
                  ],
                }}
                className="
                  relative

                  grid
                  grid-cols-[52px_1fr]
                  gap-4

                  sm:grid-cols-[64px_1fr]
                  sm:gap-5
                "
              >
                {/* timeline icon */}

                <div
                  className="
                    relative
                    z-10

                    flex
                    h-[52px]
                    w-[52px]
                    items-center
                    justify-center

                    rounded-[18px]

                    border
                    border-[#d8b36a]/15

                    bg-[#0e0e14]

                    text-[#d8b36a]

                    shadow-[0_14px_35px_rgba(0,0,0,0.3)]

                    sm:h-[62px]
                    sm:w-[62px]
                  "
                >
                  <Icon
                    icon={item.icon}
                    width={27}
                  />
                </div>

                {/* content */}

                <motion.div
                  whileHover={{
                    y: -4,
                  }}
                  className="
                    rounded-[24px]

                    border
                    border-white/[0.06]

                    bg-white/[0.02]

                    p-5

                    backdrop-blur-xl

                    transition-all
                    duration-300

                    hover:border-[#d8b36a]/14
                    hover:bg-white/[0.03]

                    sm:p-6
                  "
                >
                  <div
                    className="
                      flex
                      flex-col
                      gap-3

                      sm:flex-row
                      sm:items-start
                      sm:justify-between
                    "
                  >
                    <div>
                      <p
                        className="
                          text-[8px]
                          uppercase
                          tracking-[0.22em]
                          text-[#d8b36a]/55
                        "
                      >
                        Academic milestone 0
                        {index + 1}
                      </p>

                      <h3
                        className="
                          mt-2

                          text-xl
                          font-medium
                          leading-7
                          tracking-[-0.025em]
                          text-[#eee8de]

                          sm:text-2xl
                        "
                      >
                        {
                          item.title
                        }
                      </h3>

                      <p
                        className="
                          mt-2
                          text-sm
                          text-[#c7aa73]
                        "
                      >
                        {
                          item.institution
                        }
                      </p>
                    </div>

                    <div
                      className="
                        flex
                        shrink-0
                        items-center
                        gap-2

                        rounded-full

                        border
                        border-white/[0.06]

                        bg-white/[0.02]

                        px-3
                        py-1.5

                        text-[9px]
                        text-white/30
                      "
                    >
                      <Icon
                        icon="solar:calendar-linear"
                        width={13}
                      />

                      {
                        item.duration
                      }
                    </div>
                  </div>

                  <div
                    className="
                      mt-5
                      flex
                      flex-wrap
                      gap-2
                    "
                  >
                    {item.subject && (
                      <div
                        className="
                          flex
                          items-center
                          gap-2

                          rounded-xl

                          border
                          border-white/[0.055]

                          bg-black/10

                          px-3
                          py-2

                          text-[9px]
                          text-white/28
                        "
                      >
                        <Icon
                          icon="solar:book-2-linear"
                          width={14}
                        />

                        {
                          item.subject
                        }
                      </div>
                    )}

                    {item.score && (
                      <div
                        className="
                          flex
                          items-center
                          gap-2

                          rounded-xl

                          border
                          border-[#d8b36a]/15

                          bg-[#d8b36a]/[0.05]

                          px-3
                          py-2

                          text-[9px]
                          text-[#d8b36a]
                        "
                      >
                        <Icon
                          icon="solar:medal-ribbon-star-linear"
                          width={14}
                        />

                        {
                          item.score
                        }
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.article>
            ),
          )}
        </div>
      </motion.div>
    </StageShell>
  );
}