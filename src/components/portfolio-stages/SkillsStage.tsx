"use client";

import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

import StageShell from
  "@/components/portfolio-scroll/StageShell";

type Skill = {
  name: string;
  icon: string;
  glow: string;
};

type SkillCategory = {
  title: string;
  subtitle: string;
  skills: Skill[];
  alignment:
    | "left"
    | "right"
    | "center";
};

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    subtitle:
      "Interfaces that feel alive",
    alignment: "left",

    skills: [
      {
        name: "HTML5",
        icon: "logos:html-5",
        glow: "#f16529",
      },
      {
        name: "CSS3",
        icon: "logos:css-3",
        glow: "#2965f1",
      },
      {
        name: "JavaScript",
        icon: "logos:javascript",
        glow: "#f7df1e",
      },
      {
        name: "TypeScript",
        icon: "logos:typescript-icon",
        glow: "#3178c6",
      },
      {
        name: "React",
        icon: "logos:react",
        glow: "#61dafb",
      },
      {
        name: "Next.js",
        icon: "logos:nextjs-icon",
        glow: "#ffffff",
      },
      {
        name: "Tailwind",
        icon: "logos:tailwindcss-icon",
        glow: "#38bdf8",
      },
      {
        name: "Framer",
        icon: "logos:framer",
        glow: "#a855f7",
      },
      {
        name: "Bootstrap",
        icon: "logos:bootstrap",
        glow: "#7952b3",
      },
    ],
  },

  {
    title: "Backend",
    subtitle:
      "Logic behind the experience",
    alignment: "right",

    skills: [
      {
        name: "Node.js",
        icon: "logos:nodejs-icon",
        glow: "#68a063",
      },
      
      {
        name: "Python",
        icon: "logos:python",
        glow: "#ffd43b",
      },
      {
        name: "FastAPI",
        icon: "logos:fastapi-icon",
        glow: "#009688",
      },
      
      {
        name: "REST API",
        icon: "carbon:api-1",
        glow: "#c9a7ff",
      },
    ],
  },

  {
    title: "Database",
    subtitle:
      "Where the story of data lives",
    alignment: "left",

    skills: [
      {
        name: "MySQL",
        icon: "logos:mysql-icon",
        glow: "#00758f",
      },
      {
        name: "MongoDB",
        icon: "logos:mongodb-icon",
        glow: "#47a248",
      },
      
    ],
  },

  {
    title: "Tools & DevOps",
    subtitle:
      "From local build to production",
    alignment: "right",

    skills: [
      {
        name: "Git",
        icon: "logos:git-icon",
        glow: "#f05032",
      },
      {
        name: "GitHub",
        icon: "mdi:github",
        glow: "#ffffff",
      },
      {
        name: "Docker",
        icon: "logos:docker-icon",
        glow: "#2496ed",
      },
      {
        name: "Postman",
        icon: "logos:postman-icon",
        glow: "#ff6c37",
      },
      {
        name: "VS Code",
        icon:
          "logos:visual-studio-code",
        glow: "#23a8f2",
      },
      {
        name: "Figma",
        icon: "logos:figma",
        glow: "#f24e1e",
      },
      {
        name: "Vercel",
        icon: "logos:vercel-icon",
        glow: "#ffffff",
      },
      {
        name: "GitHub Actions",
        icon: "logos:github-actions",
        glow: "#2088ff",
      },
      {
        name: "n8n",
        icon: "simple-icons:n8n",
        glow: "#ea4b71",
      },
    ],
  },
];

export default function SkillsStage() {
  return (
    <StageShell
      eyebrow="My technical universe"
      title="Technologies I build with."
      description="Different tools, one workflow — from interface and logic to data and deployment."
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
          filter: "blur(18px)",
        }}
        transition={{
          duration: 0.7,
        }}
        className="
          relative
          mt-10
          w-full
          pb-16
        "
      >
        {/* CENTRAL SOFT LIGHT */}

        <motion.div
          className="
            pointer-events-none
            absolute
            left-1/2
            top-1/2
            h-[520px]
            w-[520px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[#d8b36a]/[0.035]
            blur-[140px]
          "
          animate={{
            scale: [
              0.9,
              1.08,
              0.9,
            ],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div
          className="
            relative
            z-10
            space-y-12
            sm:space-y-14
            lg:space-y-16
          "
        >
          {skillCategories.map(
            (
              category,
              categoryIndex,
            ) => (
              <SkillConstellation
                key={
                  category.title
                }
                category={
                  category
                }
                index={
                  categoryIndex
                }
              />
            ),
          )}
        </div>
      </motion.div>
    </StageShell>
  );
}

type SkillConstellationProps = {
  category: SkillCategory;
  index: number;
};

function SkillConstellation({
  category,
  index,
}: SkillConstellationProps) {
  const right =
    category.alignment ===
    "right";

  const center =
    category.alignment ===
    "center";

  return (
    <motion.section
      initial={{
        opacity: 0,
        x: right
          ? 60
          : -60,
        y: 20,
      }}
      animate={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      transition={{
        duration: 0.65,
        delay:
          0.08 +
          index * 0.12,
        ease: [
          0.22,
          1,
          0.36,
          1,
        ],
      }}
      className={`
        relative

        ${
          right
            ? `
              ml-auto
              lg:w-[82%]
            `
            : center
              ? `
                mx-auto
                lg:w-[88%]
              `
              : `
                mr-auto
                lg:w-[88%]
              `
        }
      `}
    >
      {/* CATEGORY TITLE */}

      <div
        className={`
          mb-5
          flex
          items-end
          gap-4

          ${
            right
              ? `
                flex-row-reverse
                text-right
              `
              : ""
          }
        `}
      >
        <div>
          <p
            className="
              text-[9px]
              uppercase
              tracking-[0.28em]
              text-[#d8b36a]/60
            "
          >
            0
            {index + 1}
          </p>

          <h3
            className="
              mt-1
              text-2xl
              font-medium
              tracking-[-0.03em]
              text-[#eee8de]
              sm:text-3xl
            "
          >
            {
              category.title
            }
          </h3>

          <p
            className="
              mt-1
              text-[10px]
              tracking-wide
              text-white/25
            "
          >
            {
              category.subtitle
            }
          </p>
        </div>

        <div
          className="
            mb-[11px]
            h-px
            flex-1
            bg-gradient-to-r
            from-[#d8b36a]/20
            to-transparent
          "
        />
      </div>

      {/* FLOATING SKILLS */}

      <div
        className={`
          flex
          flex-wrap
          gap-3
          sm:gap-4

          ${
            right
              ? "justify-end"
              : center
                ? "justify-center"
                : "justify-start"
          }
        `}
      >
        {category.skills.map(
          (
            skill,
            skillIndex,
          ) => (
            <SkillBubble
              key={
                skill.name
              }
              skill={
                skill
              }
              index={
                skillIndex
              }
            />
          ),
        )}
      </div>
    </motion.section>
  );
}

type SkillBubbleProps = {
  skill: Skill;
  index: number;
};

function SkillBubble({
  skill,
  index,
}: SkillBubbleProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.75,
        y: 15,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      transition={{
        delay:
          0.2 +
          index * 0.035,
        duration: 0.45,
      }}
      whileHover={{
        y: -7,
        scale: 1.06,
      }}
      className="
        group
        relative
        flex
        min-w-[82px]
        cursor-default
        flex-col
        items-center
        justify-center
        gap-2.5
        rounded-[18px]
        border
        border-white/[0.055]
        bg-white/[0.018]
        px-4
        py-4
        backdrop-blur-lg
        transition-colors
        duration-300

        hover:border-white/[0.13]
        hover:bg-white/[0.045]
      "
    >
      {/* glow */}

      <div
        className="
          pointer-events-none
          absolute
          inset-2
          rounded-full
          opacity-0
          blur-[22px]
          transition-opacity
          duration-300
          group-hover:opacity-20
        "
        style={{
          background:
            skill.glow,
        }}
      />

      <Icon
        icon={skill.icon}
        width={30}
        height={30}
        className="
          relative
          z-10
          transition-transform
          duration-300
          group-hover:scale-110
        "
      />

      <span
        className="
          relative
          z-10
          whitespace-nowrap
          text-[10px]
          font-medium
          text-white/45
          transition-colors
          duration-300
          group-hover:text-white/85
        "
      >
        {skill.name}
      </span>
    </motion.div>
  );
}