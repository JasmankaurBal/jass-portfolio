"use client";

import Image from "next/image";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  Download,
  ExternalLink,
  Sparkles,
} from "lucide-react";

type ProfileOrbitProps = {
  activeIndex: number;
  activeStageLabel?: string;
};

export default function ProfileOrbit({
  activeIndex,
  activeStageLabel = "Home",
}: ProfileOrbitProps) {
  const isHome = activeIndex === 0;

  // Later just replace this.
  const resumePath =
    "/resume/jasmankaurbal1111.pdf";

  return (
    <>
      {/* =====================================================
          HOME CINEMATIC ORBIT
      ====================================================== */}

      <AnimatePresence mode="wait">
        {isHome && (
          <motion.div
            key="home-orbit"
            className="
              pointer-events-none
              fixed inset-0
              z-[60]
              overflow-hidden
            "
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.45,
            }}
          >
            {/* BLACK CINEMATIC BACKGROUND */}

            <div
              className="
                absolute inset-0
                bg-[#07070b]
              "
            />

            {/* soft central atmosphere */}

            <motion.div
              className="
                absolute
                left-1/2
                top-1/2
                h-[550px]
                w-[550px]
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                bg-[#d8b36a]/[0.07]
                blur-[150px]
              "
              initial={{
                opacity: 0,
                scale: 0.25,
              }}
              animate={{
                opacity: [
                  0,
                  0.6,
                  0.35,
                ],
                scale: [
                  0.25,
                  1,
                  1.08,
                ],
              }}
              transition={{
                duration: 2.3,
                ease: [0.22, 1, 0.36, 1],
              }}
            />

            {/* stars */}

            <Stars />

            {/* =================================================
                ORBIT SYSTEM
            ================================================== */}

            <div
              className="
                absolute
                left-1/2
                top-[44%]
                -translate-x-1/2
                -translate-y-1/2
              "
            >
              {/* OUTER ORBIT */}

              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.1,
                  rotate: -120,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.25,
                  y: -280,
                }}
                transition={{
                  duration: 1.5,
                  delay: 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="
                  absolute
                  left-1/2
                  top-1/2
                  h-[330px]
                  w-[330px]
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-full
                  sm:h-[420px]
                  sm:w-[420px]
                "
              >
                <motion.div
                  className="
                    absolute inset-0
                    rounded-full
                    border
                    border-[#d8b36a]/20
                  "
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 28,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  {/* golden planet */}

                  <motion.span
                    className="
                      absolute
                      left-1/2
                      top-[-5px]
                      h-[10px]
                      w-[10px]
                      -translate-x-1/2
                      rounded-full
                      bg-[#d8b36a]
                      shadow-[0_0_10px_#d8b36a,0_0_30px_rgba(216,179,106,0.8)]
                    "
                    animate={{
                      scale: [0.8, 1.4, 0.8],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  />

                  <span
                    className="
                      absolute
                      bottom-[18%]
                      right-[4%]
                      h-[6px]
                      w-[6px]
                      rounded-full
                      bg-[#b78cc9]
                      shadow-[0_0_20px_rgba(183,140,201,0.9)]
                    "
                  />
                </motion.div>
              </motion.div>

              {/* SECOND ORBIT */}

              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.15,
                  rotate: 100,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                }}
                transition={{
                  duration: 1.4,
                  delay: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="
                  absolute
                  left-1/2
                  top-1/2
                  h-[280px]
                  w-[280px]
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-full
                  sm:h-[355px]
                  sm:w-[355px]
                "
              >
                <motion.div
                  className="
                    absolute inset-0
                    rounded-full
                    border
                    border-dashed
                    border-white/[0.12]
                  "
                  animate={{
                    rotate: -360,
                  }}
                  transition={{
                    duration: 35,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <span
                    className="
                      absolute
                      left-[10%]
                      top-[24%]
                      h-[5px]
                      w-[5px]
                      rounded-full
                      bg-white/80
                      shadow-[0_0_15px_white]
                    "
                  />
                </motion.div>
              </motion.div>

              {/* THIRD ORBIT */}

              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.1,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  duration: 1.25,
                  delay: 0.9,
                }}
                className="
                  absolute
                  left-1/2
                  top-1/2
                  h-[235px]
                  w-[235px]
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-full
                  border
                  border-[#d8b36a]/10
                  sm:h-[295px]
                  sm:w-[295px]
                "
              />

              {/* ENERGY CORE */}

              <motion.div
                className="
                  absolute
                  left-1/2
                  top-1/2
                  h-[215px]
                  w-[215px]
                  -translate-x-1/2
                  -translate-y-1/2
                  rounded-full
                  bg-[#d8b36a]/10
                  blur-[45px]
                  sm:h-[270px]
                  sm:w-[270px]
                "
                initial={{
                  scale: 0,
                  opacity: 0,
                }}
                animate={{
                  scale: [0, 1.2, 1],
                  opacity: [0, 0.8, 0.4],
                }}
                transition={{
                  duration: 1.25,
                  delay: 1.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />

              {/* =================================================
                  PROFILE "OPENING"
              ================================================== */}

              <motion.div
                className="
                  pointer-events-auto
                  relative
                  z-20
                  h-[185px]
                  w-[185px]
                  sm:h-[235px]
                  sm:w-[235px]
                "
                initial={{
                  opacity: 0,
                  scale: 0.05,
                  rotate: -8,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.25,
                  y: -260,
                  filter: "blur(10px)",
                }}
                transition={{
                  duration: 1.25,
                  delay: 1.3,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {/* outer profile ring */}

                <motion.div
                  className="
                    absolute
                    -inset-[8px]
                    rounded-full
                    border
                    border-[#d8b36a]/35
                  "
                  initial={{
                    scale: 0,
                  }}
                  animate={{
                    scale: 1,
                  }}
                  transition={{
                    duration: 0.8,
                    delay: 1.4,
                  }}
                />

                {/* opening shutter effect */}

                <motion.div
                  initial={{
                    clipPath:
                      "circle(0% at 50% 50%)",
                  }}
                  animate={{
                    clipPath:
                      "circle(52% at 50% 50%)",
                  }}
                  transition={{
                    duration: 1.25,
                    delay: 1.6,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="
                    relative
                    h-full
                    w-full
                    overflow-hidden
                    rounded-full
                    border
                    border-white/[0.13]
                    bg-[#16161d]
                    shadow-[0_25px_80px_rgba(0,0,0,0.6)]
                  "
                >
                  <Image
                    src="/profile.jpg"
                    alt="Jasmankaur Bal"
                    fill
                    priority
                    sizes="235px"
                    className="
                      object-cover
                      object-center
                    "
                  />

                  <div
                    className="
                      absolute inset-0
                      bg-gradient-to-t
                      from-black/25
                      via-transparent
                      to-white/[0.07]
                    "
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* =================================================
                NAME REVEAL
            ================================================== */}

            <motion.div
              className="
                absolute
                bottom-[11%]
                left-1/2
                z-30
                w-full
                max-w-3xl
                -translate-x-1/2
                px-5
                text-center
              "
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
                scale: 0.75,
              }}
              transition={{
                duration: 0.8,
                delay: 2.3,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.div
                className="
                  mx-auto mb-3
                  flex w-fit
                  items-center gap-2
                  rounded-full
                  border
                  border-[#d8b36a]/15
                  bg-[#d8b36a]/[0.06]
                  px-3 py-1.5
                  text-[#d8b36a]
                  backdrop-blur-xl
                "
              >
                <Sparkles size={11} />

                <span
                  className="
                    text-[8px]
                    uppercase
                    tracking-[0.25em]
                  "
                >
                  Welcome to my universe
                </span>
              </motion.div>

              <h1
                className="
                  text-4xl
                  font-medium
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
                  mx-auto
                  mt-3
                  max-w-xl
                  text-xs
                  leading-6
                  text-white/40
                  sm:text-sm
                "
              >
                Full-stack developer building
                thoughtful digital experiences.
              </p>

              {/* scroll cue */}

              <motion.div
                className="
                  mt-5
                  flex flex-col
                  items-center gap-2
                  text-white/20
                "
                animate={{
                  y: [0, 5, 0],
                }}
                transition={{
                  duration: 1.7,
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
                  scroll to explore
                </span>

                <div
                  className="
                    relative
                    h-7
                    w-[1px]
                    overflow-hidden
                    bg-white/10
                  "
                >
                  <motion.span
                    className="
                      absolute
                      left-0
                      top-0
                      h-3
                      w-full
                      bg-[#d8b36a]
                    "
                    animate={{
                      y: [-12, 28],
                    }}
                    transition={{
                      duration: 1.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================
          MINI NAVBAR AFTER HOME
      ====================================================== */}

      <AnimatePresence>
        {!isHome && (
          <motion.header
            key="portfolio-topbar"
            className="
              pointer-events-auto
              fixed
              left-1/2
              top-4
              z-[100]
              w-[calc(100%-28px)]
              max-w-5xl
              -translate-x-1/2
            "
            initial={{
              opacity: 0,
              y: -90,
              scale: 0.88,
              filter: "blur(18px)",
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
            }}
            exit={{
              opacity: 0,
              y: -70,
              scale: 0.85,
            }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div
              className="
                relative
                flex
                min-h-[68px]
                items-center
                justify-between
                gap-3
                overflow-hidden
                rounded-[22px]
                border
                border-white/[0.08]
                bg-[#0e0e14]/80
                px-3
                py-2.5
                shadow-[0_20px_60px_rgba(0,0,0,0.35)]
                backdrop-blur-2xl
                sm:px-4
              "
            >
              <div
                className="
                  pointer-events-none
                  absolute inset-0
                  bg-gradient-to-r
                  from-[#d8b36a]/[0.06]
                  via-transparent
                  to-[#b68bca]/[0.05]
                "
              />

              {/* PROFILE */}

              <div
                className="
                  relative z-10
                  flex
                  min-w-0
                  items-center
                  gap-3
                "
              >
                <div
                  className="
                    relative
                    flex
                    h-12
                    w-12
                    shrink-0
                    items-center
                    justify-center
                  "
                >
                  <motion.div
                    className="
                      absolute inset-0
                      rounded-full
                      border
                      border-[#d8b36a]/30
                    "
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <span
                      className="
                        absolute
                        left-1/2
                        top-[-2px]
                        h-1.5
                        w-1.5
                        -translate-x-1/2
                        rounded-full
                        bg-[#d8b36a]
                        shadow-[0_0_10px_#d8b36a]
                      "
                    />
                  </motion.div>

                  <div
                    className="
                      relative
                      h-[42px]
                      w-[42px]
                      overflow-hidden
                      rounded-full
                      border
                      border-white/10
                    "
                  >
                    <Image
                      src="/profile.jpg"
                      alt="Jasmankaur Bal"
                      fill
                      sizes="42px"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="min-w-0">
                  <p
                    className="
                      truncate
                      text-sm
                      font-medium
                      text-[#eee8de]
                      sm:text-base
                    "
                  >
                    Jasmankaur Bal
                  </p>

                  <p
                    className="
                      truncate
                      text-[8px]
                      uppercase
                      tracking-[0.18em]
                      text-white/30
                      sm:text-[9px]
                    "
                  >
                    Full-stack developer
                  </p>
                </div>
              </div>

              {/* CURRENT PAGE */}

              <div
                className="
                  relative z-10
                  hidden
                  items-center
                  gap-2
                  md:flex
                "
              >
                <span
                  className="
                    text-[8px]
                    uppercase
                    tracking-[0.2em]
                    text-white/20
                  "
                >
                  exploring
                </span>

                <span
                  className="
                    rounded-full
                    border
                    border-[#d8b36a]/15
                    bg-[#d8b36a]/[0.05]
                    px-3
                    py-1
                    text-[9px]
                    text-[#d8b36a]
                  "
                >
                  {activeStageLabel}
                </span>
              </div>

              {/* RESUME */}

              <div
                className="
                  relative z-10
                  flex
                  shrink-0
                  items-center
                  gap-2
                "
              >
                <a
                  href={resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    hidden
                    h-9
                    items-center
                    gap-2
                    rounded-xl
                    border
                    border-white/[0.08]
                    bg-white/[0.025]
                    px-3
                    text-[9px]
                    text-white/50
                    transition
                    hover:bg-white/[0.06]
                    hover:text-white
                    sm:flex
                  "
                >
                  <ExternalLink size={13} />

                  View Resume
                </a>

                <a
                  href={resumePath}
                  download
                  className="
                    flex
                    h-9
                    items-center
                    gap-2
                    rounded-xl
                    border
                    border-[#d8b36a]/25
                    bg-[#d8b36a]/10
                    px-3
                    text-[9px]
                    text-[#d8b36a]
                    transition
                    hover:bg-[#d8b36a]/15
                  "
                >
                  <Download size={13} />

                  <span
                    className="
                      hidden sm:inline
                    "
                  >
                    Download
                  </span>

                  <span className="sm:hidden">
                    CV
                  </span>
                </a>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>
    </>
  );
}

/* =========================================================
   RANDOM STAR FIELD
========================================================= */

function Stars() {
  const stars = [
    [12, 18, 1],
    [21, 72, 2],
    [32, 28, 1],
    [44, 12, 1],
    [56, 25, 2],
    [68, 14, 1],
    [82, 31, 1],
    [91, 68, 2],
    [76, 82, 1],
    [61, 74, 1],
    [47, 87, 2],
    [29, 80, 1],
    [8, 55, 1],
    [88, 52, 1],
  ];

  return (
    <div
      className="
        pointer-events-none
        absolute inset-0
      "
    >
      {stars.map(
        ([left, top, size], index) => (
          <motion.span
            key={index}
            className="
              absolute
              rounded-full
              bg-white
            "
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
            }}
            animate={{
              opacity: [
                0.1,
                0.8,
                0.1,
              ],
              scale: [1, 1.7, 1],
            }}
            transition={{
              duration:
                2 + (index % 4),
              delay:
                (index % 5) * 0.35,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ),
      )}
    </div>
  );
}