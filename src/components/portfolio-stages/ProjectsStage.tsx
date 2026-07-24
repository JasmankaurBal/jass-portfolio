"use client";

import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

import StageShell from
  "@/components/portfolio-scroll/StageShell";

/* =========================================================
   TYPES
========================================================= */

type Project = {
  id: string;

  title: string;

  description: string;

  stack: string[];

  /*
   * OPTIONAL MEDIA
   *
   * image:
   * "/projects/coco.png"
   *
   * video:
   * "/projects/coco-demo.mp4"
   *
   * You can give:
   * image only
   * video only
   * neither
   */
  image?: string;
  video?: string;

  /*
   * OPTIONAL LINKS
   */
  liveUrl?: string;
  githubUrl?: string;

  featured?: boolean;
};

/* =========================================================
   PROJECT DATA

   FUTURE MEIN BAS IS ARRAY MEIN OBJECT ADD KARNA.
========================================================= */

const projects: Project[] = [
  {
    id: "coco-trip-planner",

    title: "Coco — AI Trip Planner",

    description:
      "An AI-powered full-stack travel companion that creates personalized itineraries, integrates maps, authentication and intelligent travel recommendations.",

    stack: [
      "React",
      "Node.js",
      "MongoDB",
      "Gemini",
      "Framer Motion",
    ],

    /*
     * Put file here:
     * public/projects/coco.png
     */
    image:
      "/projects/coco.png",

    liveUrl:
      "https://your-live-link.com",

    githubUrl:
      "https://github.com/YOUR_USERNAME/YOUR_REPOSITORY",

    featured: true,
  },

  {
    id: "lifevault",

    title: "LifeVault",

    description:
      "A secure personal archive platform for documents, health records, finance, career information and digital legacy management.",

    stack: [
      "React",
      "FastAPI",
      "MySQL",
      "JWT",
    ],

    /*
     * Example video.
     *
     * Put:
     * public/projects/lifevault.mp4
     */
    video:
      "/projects/lifevault.mp4",

    githubUrl:
      "https://github.com/YOUR_USERNAME/YOUR_REPOSITORY",
  },

  {
    id: "vendohub",

    title: "VendoHub",

    description:
      "A complete e-commerce platform with authentication, shopping cart, checkout, admin management, inventory and product management.",

    stack: [
      "PHP",
      "MySQL",
      "JavaScript",
      "Bootstrap",
    ],

    /*
     * NO IMAGE
     * NO VIDEO
     * NO LIVE URL
     *
     * Still completely valid.
     */

    githubUrl:
      "https://github.com/YOUR_USERNAME/YOUR_REPOSITORY",
  },
];

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function ProjectsStage() {
  return (
    <StageShell
      eyebrow="Selected work"
      title="Things I've brought to life."
      description="Projects where design, development and problem-solving come together."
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
            "blur(18px)",
        }}
        transition={{
          duration: 0.65,
        }}
        className="
          relative
          mt-10
          w-full
          pb-16
        "
      >
        {/* background glow */}

        <div
          className="
            pointer-events-none
            absolute
            left-1/2
            top-[35%]
            h-[600px]
            w-[600px]
            -translate-x-1/2
            rounded-full
            bg-[#d8b36a]/[0.025]
            blur-[150px]
          "
        />

        {/* =================================================
            PROJECT LIST
        ================================================== */}

        <div
          className="
            relative
            z-10
            space-y-10
          "
        >
          {projects.map(
            (
              project,
              index,
            ) => (
              <ProjectItem
                key={
                  project.id
                }
                project={
                  project
                }
                index={
                  index
                }
              />
            ),
          )}
        </div>
      </motion.div>
    </StageShell>
  );
}

/* =========================================================
   PROJECT ITEM
========================================================= */

type ProjectItemProps = {
  project: Project;
  index: number;
};

function ProjectItem({
  project,
  index,
}: ProjectItemProps) {
  const reverse =
    index % 2 !== 0;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 55,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.7,
        delay:
          index * 0.12,
        ease: [
          0.22,
          1,
          0.36,
          1,
        ],
      }}
      className={`
        grid
        items-center
        gap-6

        lg:grid-cols-2
        lg:gap-10
      `}
    >
      {/* ===============================================
          MEDIA
      ================================================ */}

      <motion.div
        whileHover={{
          scale: 1.01,
        }}
        className={`
          relative

          ${
            reverse
              ? "lg:order-2"
              : ""
          }
        `}
      >
        <ProjectMedia
          project={
            project
          }
          index={index}
        />
      </motion.div>

      {/* ===============================================
          CONTENT
      ================================================ */}

      <div
        className={`
          ${
            reverse
              ? "lg:order-1"
              : ""
          }
        `}
      >
        {/* project number */}

        <div
          className="
            flex
            items-center
            gap-3
          "
        >
          <span
            className="
              text-[9px]
              uppercase
              tracking-[0.28em]
              text-[#d8b36a]/65
            "
          >
            Project{" "}
            {String(
              index + 1,
            ).padStart(
              2,
              "0",
            )}
          </span>

          {project.featured && (
            <>
              <span
                className="
                  h-px
                  w-5
                  bg-[#d8b36a]/30
                "
              />

              <span
                className="
                  flex
                  items-center
                  gap-1.5

                  text-[8px]
                  uppercase
                  tracking-[0.18em]
                  text-[#d8b36a]/45
                "
              >
                <Icon
                  icon="solar:stars-minimalistic-bold-duotone"
                  width={12}
                />

                Featured
              </span>
            </>
          )}
        </div>

        {/* title */}

        <h3
          className="
            mt-4
            text-3xl
            font-medium
            leading-[1.05]
            tracking-[-0.04em]
            text-[#eee8de]

            sm:text-4xl
          "
        >
          {project.title}
        </h3>

        {/* description */}

        <p
          className="
            mt-5
            max-w-xl
            text-sm
            leading-7
            text-white/34
          "
        >
          {
            project.description
          }
        </p>

        {/* stack */}

        <div
          className="
            mt-6
            flex
            flex-wrap
            gap-2
          "
        >
          {project.stack.map(
            (technology) => (
              <span
                key={
                  technology
                }
                className="
                  rounded-full

                  border
                  border-white/[0.06]

                  bg-white/[0.02]

                  px-3
                  py-1.5

                  text-[8px]
                  uppercase
                  tracking-[0.14em]
                  text-white/30
                "
              >
                {technology}
              </span>
            ),
          )}
        </div>

        {/* =============================================
            LINKS

            Important:
            Only renders if URL exists.
        ============================================== */}

        {(project.liveUrl ||
          project.githubUrl) && (
          <div
            className="
              mt-7
              flex
              flex-wrap
              gap-3
            "
          >
            {/* LIVE WEBSITE */}

            {project.liveUrl && (
              <motion.a
                href={
                  project.liveUrl
                }
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  y: -3,
                }}
                whileTap={{
                  scale:
                    0.97,
                }}
                className="
                  group

                  flex
                  h-11
                  items-center
                  gap-2

                  rounded-[14px]

                  border
                  border-[#d8b36a]/20

                  bg-[#d8b36a]/[0.065]

                  px-4

                  text-[9px]
                  font-medium
                  text-[#d8b36a]

                  transition-all

                  hover:border-[#d8b36a]/35
                  hover:bg-[#d8b36a]/10
                "
              >
                <Icon
                  icon="solar:global-linear"
                  width={16}
                />

                Live project

                <Icon
                  icon="solar:arrow-right-up-linear"
                  width={13}
                  className="
                    transition-transform
                    group-hover:
                    -translate-y-0.5
                    group-hover:
                    translate-x-0.5
                  "
                />
              </motion.a>
            )}

            {/* GITHUB */}

            {project.githubUrl && (
              <motion.a
                href={
                  project.githubUrl
                }
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  y: -3,
                }}
                whileTap={{
                  scale:
                    0.97,
                }}
                className="
                  group

                  flex
                  h-11
                  items-center
                  gap-2

                  rounded-[14px]

                  border
                  border-white/[0.07]

                  bg-white/[0.022]

                  px-4

                  text-[9px]
                  text-white/45

                  transition-all

                  hover:border-white/[0.14]
                  hover:bg-white/[0.045]
                  hover:text-white/80
                "
              >
                <Icon
                  icon="mdi:github"
                  width={17}
                />

                Source code

                <Icon
                  icon="solar:arrow-right-up-linear"
                  width={13}
                  className="
                    transition-transform

                    group-hover:
                    -translate-y-0.5

                    group-hover:
                    translate-x-0.5
                  "
                />
              </motion.a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

/* =========================================================
   PROJECT MEDIA

   Priority:
   1. VIDEO
   2. IMAGE
   3. PLACEHOLDER

   Therefore missing image/video NEVER causes error.
========================================================= */

type ProjectMediaProps = {
  project: Project;
  index: number;
};

function ProjectMedia({
  project,
  index,
}: ProjectMediaProps) {
  return (
    <div
      className="
        group
        relative

        aspect-[16/10]

        overflow-hidden

        rounded-[28px]

        border
        border-white/[0.07]

        bg-[#0e0e14]

        shadow-[0_30px_90px_rgba(0,0,0,0.32)]
      "
    >
      {/* =================================================
          VIDEO EXISTS
      ================================================== */}

      {project.video ? (
        <video
          src={
            project.video
          }
          muted
          loop
          playsInline
          controls
          preload="metadata"
          className="
            h-full
            w-full
            object-cover
          "
        />
      ) : project.image ? (
        /*
         * ===============================================
         * IMAGE EXISTS
         *
         * Normal img intentionally used:
         * local + external URL both work without
         * next.config image domain configuration.
         * =============================================
         */

        <img
          src={
            project.image
          }
          alt={
            project.title
          }
          loading="lazy"
          className="
            h-full
            w-full
            object-cover

            transition-transform
            duration-700

            group-hover:
            scale-[1.035]
          "
        />
      ) : (
        /*
         * ===============================================
         * NO MEDIA
         *
         * Elegant fallback instead of error/broken image.
         * =============================================
         */

        <ProjectPlaceholder
          project={
            project
          }
          index={index}
        />
      )}

      {/* overlay */}

      {(project.image ||
        project.video) && (
        <div
          className="
            pointer-events-none

            absolute
            inset-0

            bg-gradient-to-t

            from-black/35
            via-transparent
            to-white/[0.025]
          "
        />
      )}

      {/* top project badge */}

      <div
        className="
          pointer-events-none

          absolute
          left-4
          top-4

          flex
          items-center
          gap-2

          rounded-full

          border
          border-white/[0.08]

          bg-[#0b0b10]/65

          px-3
          py-1.5

          backdrop-blur-xl
        "
      >
        <span
          className="
            h-1.5
            w-1.5

            rounded-full

            bg-[#d8b36a]

            shadow-[0_0_8px_rgba(216,179,106,0.7)]
          "
        />

        <span
          className="
            text-[8px]
            uppercase
            tracking-[0.18em]
            text-white/40
          "
        >
          {project.video
            ? "Demo"
            : project.image
              ? "Preview"
              : "Project"}
        </span>
      </div>
    </div>
  );
}

/* =========================================================
   PLACEHOLDER

   Used when project has:
   no image
   no video
========================================================= */

type ProjectPlaceholderProps = {
  project: Project;
  index: number;
};

function ProjectPlaceholder({
  project,
  index,
}: ProjectPlaceholderProps) {
  return (
    <div
      className="
        relative
        flex
        h-full
        w-full
        items-center
        justify-center

        overflow-hidden
      "
    >
      {/* glow */}

      <motion.div
        className="
          absolute

          h-[250px]
          w-[250px]

          rounded-full

          bg-[#d8b36a]/[0.07]

          blur-[80px]
        "
        animate={{
          scale: [
            0.85,
            1.12,
            0.85,
          ],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* rings */}

      <motion.div
        className="
          absolute

          h-[180px]
          w-[180px]

          rounded-full

          border
          border-[#d8b36a]/10
        "
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <span
          className="
            absolute
            left-1/2
            top-[-3px]

            h-2
            w-2

            -translate-x-1/2

            rounded-full

            bg-[#d8b36a]

            shadow-[0_0_15px_rgba(216,179,106,0.7)]
          "
        />
      </motion.div>

      {/* center */}

      <div
        className="
          relative
          z-10

          flex
          max-w-[240px]
          flex-col
          items-center

          text-center
        "
      >
        <div
          className="
            flex
            h-14
            w-14
            items-center
            justify-center

            rounded-[18px]

            border
            border-[#d8b36a]/15

            bg-[#d8b36a]/[0.065]

            text-[#d8b36a]
          "
        >
          <Icon
            icon="solar:code-square-bold-duotone"
            width={27}
          />
        </div>

        <p
          className="
            mt-5

            text-[8px]
            uppercase
            tracking-[0.24em]
            text-white/20
          "
        >
          Project{" "}
          {String(
            index + 1,
          ).padStart(
            2,
            "0",
          )}
        </p>

        <p
          className="
            mt-2

            text-lg
            font-medium
            text-[#e5dfd5]
          "
        >
          {
            project.title
          }
        </p>

        <p
          className="
            mt-2

            text-[10px]
            leading-5
            text-white/22
          "
        >
          Preview coming soon
        </p>
      </div>
    </div>
  );
}