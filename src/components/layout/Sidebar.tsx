"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  Icon,
} from "@iconify/react";

import {
  portfolioStages,
} from "@/data/portfolioStages";

import {
  navigateToPortfolioStage,
  PORTFOLIO_STAGE_CHANGE_EVENT,
  type PortfolioNavigateDetail,
} from "@/lib/portfolioNavigation";

/* =========================================================
   CONFIG
========================================================= */

const resumePath =
  "/resume/jasmankaurbal1111.pdf";

/*
 * Stage icons.
 *
 * Education + Contact automatically work
 * when ids are:
 *
 * education
 * contact
 */
const stageIcons: Record<
  string,
  string
> = {
  home:
    "solar:home-2-bold-duotone",

  about:
    "solar:user-circle-bold-duotone",

  skills:
    "solar:code-square-bold-duotone",

  projects:
    "solar:folder-with-files-bold-duotone",

  experience:
    "solar:case-round-bold-duotone",

  education:
    "solar:square-academic-cap-bold-duotone",

  contact:
    "solar:letter-bold-duotone",
};

/* =========================================================
   COMPONENT
========================================================= */

export default function Sidebar() {
  const [
    open,
    setOpen,
  ] = useState(false);

  const [
    activeId,
    setActiveId,
  ] = useState("home");

  /* =======================================================
     CURRENT STAGE LISTENER
  ======================================================== */

  useEffect(() => {
    function handleStageChange(
      event: Event,
    ) {
      const customEvent =
        event as CustomEvent<PortfolioNavigateDetail>;

      const id =
        customEvent.detail?.id;

      if (!id) return;

      setActiveId(id);
    }

    window.addEventListener(
      PORTFOLIO_STAGE_CHANGE_EVENT,
      handleStageChange,
    );

    return () => {
      window.removeEventListener(
        PORTFOLIO_STAGE_CHANGE_EVENT,
        handleStageChange,
      );
    };
  }, []);

  /* =======================================================
     NAVIGATION
  ======================================================== */

  function navigate(
    id: string,
  ) {
    setActiveId(id);

    navigateToPortfolioStage(
      id,
    );

    setOpen(false);
  }

  return (
    <>
      {/* ===================================================
          HAMBURGER

          ALWAYS TOP RIGHT
      ==================================================== */}

      <AnimatePresence>
        {!open && (
          <motion.button
            key="open-menu"
            type="button"
            aria-label="Open navigation"
            onClick={() =>
              setOpen(true)
            }
            initial={{
              opacity: 0,
              scale: 0.8,
              y: -10,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.8,
            }}
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.92,
            }}
            className="
              fixed
              right-4
              top-4
              z-[250]

              flex
              h-12
              w-12
              items-center
              justify-center

              rounded-[16px]

              border
              border-white/[0.08]

              bg-[#101016]/80

              text-white/55

              shadow-[0_14px_45px_rgba(0,0,0,0.35)]

              backdrop-blur-2xl

              transition-colors
              duration-300

              hover:border-[#d8b36a]/20
              hover:bg-[#d8b36a]/[0.06]
              hover:text-[#d8b36a]

              sm:right-5
              sm:top-5
            "
          >
            <Icon
              icon="solar:hamburger-menu-linear"
              width={23}
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* ===================================================
          DRAWER
      ==================================================== */}

      <AnimatePresence>
        {open && (
          <>
            {/* backdrop */}

            <motion.button
              type="button"
              aria-label="Close navigation"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              onClick={() =>
                setOpen(false)
              }
              className="
                fixed
                inset-0
                z-[230]

                cursor-default

                bg-black/55
                backdrop-blur-[3px]
              "
            />

            {/* actual sidebar */}

            <motion.aside
              initial={{
                x: "105%",
                opacity: 0,
              }}
              animate={{
                x: 0,
                opacity: 1,
              }}
              exit={{
                x: "105%",
                opacity: 0,
              }}
              transition={{
                duration: 0.42,
                ease: [
                  0.22,
                  1,
                  0.36,
                  1,
                ],
              }}
              className="
                fixed
                bottom-3
                right-3
                top-3

                z-[260]

                flex
                w-[290px]
                max-w-[calc(100vw-24px)]
                flex-col

                overflow-hidden

                rounded-[28px]

                border
                border-white/[0.08]

                bg-[#0c0c12]/95

                shadow-[-30px_0_100px_rgba(0,0,0,0.48)]

                backdrop-blur-2xl

                sm:bottom-4
                sm:right-4
                sm:top-4

                sm:w-[320px]
              "
            >
              {/* ===========================================
                  HEADER
              ============================================ */}

              <div
                className="
                  relative
                  flex
                  items-center
                  justify-between
                  px-5
                  pb-5
                  pt-5
                "
              >
                <div
                  className="
                    pointer-events-none
                    absolute
                    -left-14
                    -top-16
                    h-36
                    w-36
                    rounded-full
                    bg-[#d8b36a]/10
                    blur-[45px]
                  "
                />

                <div
                  className="
                    relative
                    z-10
                    flex
                    items-center
                    gap-3
                  "
                >
                  <motion.div
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      duration: 18,
                      repeat:
                        Infinity,
                      ease:
                        "linear",
                    }}
                    className="
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center

                      rounded-[15px]

                      border
                      border-[#d8b36a]/20

                      bg-[#d8b36a]/[0.07]

                      text-[#d8b36a]
                    "
                  >
                    <Icon
                      icon="solar:stars-minimalistic-bold-duotone"
                      width={21}
                    />
                  </motion.div>

                  <div>
                    <p
                      className="
                        text-sm
                        font-medium
                        tracking-[-0.01em]
                        text-[#eee8de]
                      "
                    >
                      Explore
                    </p>

                    <p
                      className="
                        mt-1
                        text-[8px]
                        uppercase
                        tracking-[0.24em]
                        text-[#d8b36a]/60
                      "
                    >
                      Jasmankaur&apos;s
                      portfolio
                    </p>
                  </div>
                </div>

                <motion.button
                  type="button"
                  aria-label="Close navigation"
                  onClick={() =>
                    setOpen(false)
                  }
                  whileHover={{
                    rotate: 90,
                  }}
                  whileTap={{
                    scale: 0.9,
                  }}
                  className="
                    relative
                    z-10

                    flex
                    h-10
                    w-10
                    items-center
                    justify-center

                    rounded-[13px]

                    border
                    border-white/[0.07]

                    bg-white/[0.025]

                    text-white/35

                    transition-colors

                    hover:bg-white/[0.05]
                    hover:text-white/70
                  "
                >
                  <Icon
                    icon="solar:close-circle-linear"
                    width={21}
                  />
                </motion.button>
              </div>

              <div
                className="
                  mx-5
                  h-px
                  bg-gradient-to-r
                  from-transparent
                  via-white/[0.08]
                  to-transparent
                "
              />

              {/* ===========================================
                  NAVIGATION
              ============================================ */}

              <nav
                className="
                  flex-1
                  overflow-y-auto

                  px-3
                  py-4

                  [scrollbar-width:none]
                  [&::-webkit-scrollbar]:hidden
                "
              >
                <div className="space-y-1.5">
                  {portfolioStages.map(
                    (
                      stage,
                      index,
                    ) => {
                      const active =
                        activeId ===
                        stage.id;

                      const icon =
                        stageIcons[
                          stage.id
                        ] ??
                        "solar:widget-2-bold-duotone";

                      return (
                        <motion.button
                          key={
                            stage.id
                          }
                          type="button"
                          onClick={() =>
                            navigate(
                              stage.id,
                            )
                          }
                          whileTap={{
                            scale:
                              0.985,
                          }}
                          className={`
                            group
                            relative

                            flex
                            min-h-[58px]
                            w-full
                            items-center
                            gap-3

                            overflow-hidden

                            rounded-[17px]

                            border

                            px-3
                            py-2.5

                            text-left

                            transition-all
                            duration-300

                            ${
                              active
                                ? `
                                  border-[#d8b36a]/18
                                  bg-[#d8b36a]/[0.075]
                                `
                                : `
                                  border-transparent
                                  bg-transparent
                                  hover:border-white/[0.055]
                                  hover:bg-white/[0.025]
                                `
                            }
                          `}
                        >
                          {/* active glow */}

                          {active && (
                            <motion.div
                              layoutId="drawer-active-background"
                              className="
                                pointer-events-none
                                absolute
                                inset-0

                                bg-gradient-to-r
                                from-[#d8b36a]/[0.075]
                                to-transparent
                              "
                            />
                          )}

                          {/* active line */}

                          {active && (
                            <motion.span
                              layoutId="drawer-active-line"
                              className="
                                absolute
                                bottom-3
                                left-0
                                top-3

                                w-[2px]

                                rounded-full

                                bg-[#d8b36a]

                                shadow-[0_0_12px_rgba(216,179,106,0.7)]
                              "
                            />
                          )}

                          {/* icon */}

                          <div
                            className={`
                              relative
                              z-10

                              flex
                              h-10
                              w-10
                              shrink-0
                              items-center
                              justify-center

                              rounded-[13px]

                              border

                              transition-all
                              duration-300

                              ${
                                active
                                  ? `
                                    border-[#d8b36a]/20
                                    bg-[#d8b36a]/10
                                    text-[#d8b36a]
                                  `
                                  : `
                                    border-white/[0.055]
                                    bg-white/[0.018]
                                    text-white/30
                                    group-hover:text-white/60
                                  `
                              }
                            `}
                          >
                            <Icon
                              icon={
                                icon
                              }
                              width={
                                19
                              }
                            />
                          </div>

                          {/* text */}

                          <div
                            className="
                              relative
                              z-10

                              min-w-0
                              flex-1
                            "
                          >
                            <p
                              className={`
                                text-[11px]
                                font-medium
                                transition-colors

                                ${
                                  active
                                    ? "text-[#e6c98d]"
                                    : "text-white/55 group-hover:text-white/80"
                                }
                              `}
                            >
                              {
                                stage.label
                              }
                            </p>

                            <p
                              className="
                                mt-1
                                truncate

                                text-[8px]

                                tracking-[0.02em]

                                text-white/20
                              "
                            >
                              {
                                stage.description
                              }
                            </p>
                          </div>

                          {/* number */}

                          <span
                            className="
                              relative
                              z-10

                              text-[8px]
                              tracking-[0.12em]
                              text-white/13
                            "
                          >
                            {String(
                              index +
                                1,
                            ).padStart(
                              2,
                              "0",
                            )}
                          </span>
                        </motion.button>
                      );
                    },
                  )}
                </div>

                {/* =========================================
                    RESUME

                    Not a stage.
                ========================================== */}

                <div
                  className="
                    my-4
                    h-px
                    bg-white/[0.055]
                  "
                />

                <p
                  className="
                    mb-2
                    px-3
                    text-[7px]
                    uppercase
                    tracking-[0.24em]
                    text-white/16
                  "
                >
                  Resume
                </p>

                <div
                  className="
                    grid
                    grid-cols-2
                    gap-2
                  "
                >
                  <motion.a
                    href={
                      resumePath
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{
                      y: -2,
                    }}
                    whileTap={{
                      scale:
                        0.97,
                    }}
                    className="
                      flex
                      min-h-[55px]
                      items-center
                      justify-center
                      gap-2

                      rounded-[16px]

                      border
                      border-white/[0.065]

                      bg-white/[0.02]

                      text-[9px]
                      text-white/40

                      transition-colors

                      hover:border-white/[0.12]
                      hover:bg-white/[0.04]
                      hover:text-white/75
                    "
                  >
                    <Icon
                      icon="solar:eye-linear"
                      width={16}
                    />

                    View
                  </motion.a>

                  <motion.a
                    href={
                      resumePath
                    }
                    download
                    whileHover={{
                      y: -2,
                    }}
                    whileTap={{
                      scale:
                        0.97,
                    }}
                    className="
                      flex
                      min-h-[55px]
                      items-center
                      justify-center
                      gap-2

                      rounded-[16px]

                      border
                      border-[#d8b36a]/18

                      bg-[#d8b36a]/[0.065]

                      text-[9px]
                      text-[#d8b36a]

                      transition-colors

                      hover:border-[#d8b36a]/30
                      hover:bg-[#d8b36a]/10
                    "
                  >
                    <Icon
                      icon="solar:download-minimalistic-linear"
                      width={16}
                    />

                    Download
                  </motion.a>
                </div>
              </nav>

              {/* ===========================================
                  FOOTER
              ============================================ */}

              <div
                className="
                  border-t
                  border-white/[0.055]

                  px-5
                  py-4
                "
              >
                <div
                  className="
                    flex
                    items-center
                    justify-between
                    gap-3
                  "
                >
                  <div
                    className="
                      flex
                      items-center
                      gap-2
                    "
                  >
                    <span
                      className="
                        h-1.5
                        w-1.5

                        rounded-full

                        bg-emerald-400

                        shadow-[0_0_8px_rgba(52,211,153,0.55)]
                      "
                    />

                    <span
                      className="
                        text-[8px]
                        uppercase
                        tracking-[0.16em]
                        text-white/20
                      "
                    >
                      Open to
                      opportunities
                    </span>
                  </div>

                  <Icon
                    icon="solar:heart-angle-linear"
                    width={15}
                    className="
                      text-[#d8b36a]/35
                    "
                  />
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}