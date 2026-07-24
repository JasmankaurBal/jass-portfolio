"use client";

import {
  motion,
} from "framer-motion";

import {
  Building2,
  CalendarDays,
} from "lucide-react";

import StageShell from
  "@/components/portfolio-scroll/StageShell";

const experienceItems = [
  {
    role: "Full-stack Developer Intern",
    company: "GSECL",
    duration: "Internship",
    description:
      "Worked on an internal power-generation platform using React, FastAPI and MySQL, including dashboards, authentication, analytics and protected APIs.",
  },
  {
    role: "Independent Developer",
    company: "Personal Projects",
    duration: "2024 — Present",
    description:
      "Designed and developed complete applications across travel, e-commerce, personal records and business workflow domains.",
  },
  {
    role: "B.Tech Computer Science",
    company:
      "Dr. Kiran and Pallavi Patel Global University",
    duration: "2022 — 2026",
    description:
      "Built strong foundations in programming, databases, web development, software engineering and computer science fundamentals.",
  },
];

export default function ExperienceStage() {
  return (
    <StageShell
      eyebrow="Journey"
      title="Experience and growth."
      description="The work, education and hands-on building that shaped my development journey."
    >
      <motion.div
        initial={{
          opacity: 0,
          y: 45,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          scale: 0.78,
          filter: "blur(18px)",
        }}
        transition={{
          duration: 0.7,
        }}
        className="
          relative mt-8
          flex w-full
          min-h-0 flex-1
          flex-col
          justify-center
        "
      >
        <div
          className="
            absolute bottom-6
            left-[19px] top-6
            w-px
            bg-gradient-to-b
            from-[#d8b36a]/60
            via-white/10
            to-transparent
          "
        />

        <div className="space-y-4">
          {experienceItems.map(
            (item, index) => (
              <motion.article
                key={`${item.role}-${item.company}`}
                initial={{
                  opacity: 0,
                  x: 50,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: index * 0.12,
                  duration: 0.55,
                }}
                className="
                  relative grid
                  grid-cols-[40px_1fr]
                  gap-4
                "
              >
                <div
                  className="
                    relative z-10
                    mt-5
                    flex h-10 w-10
                    items-center
                    justify-center
                    rounded-full
                    border border-[#d8b36a]/25
                    bg-[#111118]
                    text-[#d8b36a]
                    shadow-[0_0_24px_rgba(216,179,106,0.08)]
                  "
                >
                  <Building2 size={16} />
                </div>

                <div
                  className="
                    rounded-[22px]
                    border border-white/[0.065]
                    bg-white/[0.023]
                    p-5
                    backdrop-blur-xl
                    transition-all
                    duration-300
                    hover:border-[#d8b36a]/15
                    hover:bg-white/[0.033]
                  "
                >
                  <div
                    className="
                      flex flex-col
                      justify-between
                      gap-2
                      sm:flex-row
                      sm:items-start
                    "
                  >
                    <div>
                      <h3
                        className="
                          text-lg
                          font-medium
                          text-[#eee8de]
                        "
                      >
                        {item.role}
                      </h3>

                      <p
                        className="
                          mt-1 text-xs
                          text-[#c3aa7d]
                        "
                      >
                        {item.company}
                      </p>
                    </div>

                    <div
                      className="
                        flex items-center
                        gap-2 text-[10px]
                        text-white/25
                      "
                    >
                      <CalendarDays
                        size={13}
                      />

                      {item.duration}
                    </div>
                  </div>

                  <p
                    className="
                      mt-3 text-sm
                      leading-6
                      text-white/35
                    "
                  >
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ),
          )}
        </div>
      </motion.div>
    </StageShell>
  );
}