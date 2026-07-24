"use client";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import Sidebar from
  "@/components/layout/Sidebar";

import ProfileOrbit from
  "@/components/layout/ProfileOrbit";

import {
  portfolioStages,
} from "@/data/portfolioStages";

import ReactivePortfolioBackground from "@/components/background/ReactivePortfolioBackground";



import {
  announcePortfolioStage,
  PORTFOLIO_NAVIGATE_EVENT,
  type PortfolioNavigateDetail,
} from "@/lib/portfolioNavigation";

/*
|--------------------------------------------------------------------------
| SETTINGS
|--------------------------------------------------------------------------
*/

const TRANSITION_LOCK = 760;

/*
 * Desktop wheel sensitivity.
 *
 * Trackpad ka tiny movement accidentally
 * next chapter nahi karega.
 */
const EDGE_WHEEL_THRESHOLD = 45;

/*
 * Mobile swipe minimum distance.
 */
const SWIPE_THRESHOLD = 45;

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function PortfolioScroll() {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const [direction, setDirection] =
    useState<1 | -1>(1);

  const activeIndexRef =
    useRef(0);

  const stageScrollRef =
    useRef<HTMLDivElement | null>(null);

  const lockedRef =
    useRef(false);

  const unlockTimerRef =
    useRef<ReturnType<typeof setTimeout> | null>(
      null,
    );

  const edgeWheelRef =
    useRef(0);

  /*
   * Mobile swipe information.
   */
  const touchStartYRef =
    useRef<number | null>(null);

  const touchStartedAtTopRef =
    useRef(false);

  const touchStartedAtBottomRef =
    useRef(false);

  const activeStage =
    portfolioStages[activeIndex];

  /*
|--------------------------------------------------------------------------
| HELPERS
|--------------------------------------------------------------------------
*/

  const isAtTop = useCallback(() => {
    const element =
      stageScrollRef.current;

    if (!element) return true;

    return element.scrollTop <= 2;
  }, []);

  const isAtBottom = useCallback(() => {
    const element =
      stageScrollRef.current;

    if (!element) return true;

    return (
      element.scrollTop +
        element.clientHeight >=
      element.scrollHeight - 3
    );
  }, []);

  const hasInternalScroll =
    useCallback(() => {
      const element =
        stageScrollRef.current;

      if (!element) return false;

      return (
        element.scrollHeight >
        element.clientHeight + 4
      );
    }, []);

  /*
|--------------------------------------------------------------------------
| TRANSITION LOCK
|--------------------------------------------------------------------------
*/

  const lockTransition =
    useCallback(() => {
      lockedRef.current = true;

      edgeWheelRef.current = 0;

      if (unlockTimerRef.current) {
        clearTimeout(
          unlockTimerRef.current,
        );
      }

      unlockTimerRef.current =
        setTimeout(() => {
          lockedRef.current =
            false;

          edgeWheelRef.current =
            0;
        }, TRANSITION_LOCK);
    }, []);

  /*
|--------------------------------------------------------------------------
| NAVIGATE
|--------------------------------------------------------------------------
*/

  const goToIndex = useCallback(
    (nextIndex: number) => {
      const safeIndex =
        Math.max(
          0,
          Math.min(
            nextIndex,
            portfolioStages.length - 1,
          ),
        );

      const current =
        activeIndexRef.current;

      if (current === safeIndex) {
        return;
      }

      setDirection(
        safeIndex > current
          ? 1
          : -1,
      );

      activeIndexRef.current =
        safeIndex;

      setActiveIndex(safeIndex);

      lockTransition();
    },
    [lockTransition],
  );

  const moveStage = useCallback(
    (moveDirection: 1 | -1) => {
      if (lockedRef.current) {
        return;
      }

      goToIndex(
        activeIndexRef.current +
          moveDirection,
      );
    },
    [goToIndex],
  );

  /*
|--------------------------------------------------------------------------
| RESET INTERNAL SCROLL WHEN NEW CHAPTER ENTERS
|--------------------------------------------------------------------------
*/

  useEffect(() => {
    requestAnimationFrame(() => {
      const container =
        stageScrollRef.current;

      if (!container) return;

      /*
       * Going forward:
       * new chapter starts from top.
       *
       * Going backwards:
       * previous chapter opens near bottom,
       * which feels natural.
       */
      if (direction > 0) {
        container.scrollTop = 0;
      } else {
        container.scrollTop =
          Math.max(
            0,
            container.scrollHeight -
              container.clientHeight,
          );
      }
    });
  }, [
    activeIndex,
    direction,
  ]);

  /*
|--------------------------------------------------------------------------
| ANNOUNCE STAGE
|--------------------------------------------------------------------------
*/

  useEffect(() => {
    announcePortfolioStage(
      activeStage.id,
    );

    window.history.replaceState(
      null,
      "",
      `#${activeStage.id}`,
    );
  }, [
    activeIndex,
    activeStage.id,
  ]);

  /*
|--------------------------------------------------------------------------
| INITIAL HASH
|--------------------------------------------------------------------------
*/

  useEffect(() => {
    const hash =
      window.location.hash.replace(
        "#",
        "",
      );

    if (!hash) return;

    const index =
      portfolioStages.findIndex(
        (stage) =>
          stage.id === hash,
      );

    if (index >= 0) {
      activeIndexRef.current =
        index;

      setActiveIndex(index);
    }
  }, []);

  /*
|--------------------------------------------------------------------------
| SIDEBAR NAVIGATION
|--------------------------------------------------------------------------
*/

  useEffect(() => {
    function handleNavigation(
      event: Event,
    ) {
      const customEvent =
        event as CustomEvent<PortfolioNavigateDetail>;

      const id =
        customEvent.detail?.id;

      if (!id) return;

      const index =
        portfolioStages.findIndex(
          (stage) =>
            stage.id === id,
        );

      if (index === -1) return;

      goToIndex(index);
    }

    window.addEventListener(
      PORTFOLIO_NAVIGATE_EVENT,
      handleNavigation,
    );

    return () => {
      window.removeEventListener(
        PORTFOLIO_NAVIGATE_EVENT,
        handleNavigation,
      );
    };
  }, [goToIndex]);

  /*
|--------------------------------------------------------------------------
| BODY SCROLL DISABLE
|--------------------------------------------------------------------------
|
| Outer document doesn't scroll.
| Only current chapter scroll container does.
|
*/

  useEffect(() => {
    const oldBody =
      document.body.style.overflow;

    const oldHtml =
      document.documentElement.style
        .overflow;

    document.body.style.overflow =
      "hidden";

    document.documentElement.style.overflow =
      "hidden";

    return () => {
      document.body.style.overflow =
        oldBody;

      document.documentElement.style.overflow =
        oldHtml;
    };
  }, []);

  /*
|--------------------------------------------------------------------------
| DESKTOP WHEEL
|--------------------------------------------------------------------------
|
| IMPORTANT:
|
| current chapter scrollable hai?
|
| YES
| → normally uske andar scroll.
|
| bottom reach ho gaya?
| → NEXT wheel = next chapter.
|
| top reach ho gaya?
| → UP wheel = previous chapter.
|
*/

  useEffect(() => {
    function handleWheel(
      event: WheelEvent,
    ) {
      const container =
        stageScrollRef.current;

      if (!container) return;

      if (lockedRef.current) {
        event.preventDefault();
        return;
      }

      const scrollingDown =
        event.deltaY > 0;

      const scrollingUp =
        event.deltaY < 0;

      const scrollable =
        hasInternalScroll();

      /*
       * ============================
       * CONTENT CAN SCROLL
       * ============================
       */

      if (scrollable) {
        /*
         * Moving down while not
         * at bottom:
         *
         * allow normal inner scroll.
         */
        if (
          scrollingDown &&
          !isAtBottom()
        ) {
          edgeWheelRef.current = 0;
          return;
        }

        /*
         * Moving up while not
         * at top:
         *
         * allow normal inner scroll.
         */
        if (
          scrollingUp &&
          !isAtTop()
        ) {
          edgeWheelRef.current = 0;
          return;
        }
      }

      /*
       * We are at chapter boundary.
       * Prevent browser overscroll.
       */
      event.preventDefault();

      edgeWheelRef.current +=
        event.deltaY;

      if (
        Math.abs(
          edgeWheelRef.current,
        ) <
        EDGE_WHEEL_THRESHOLD
      ) {
        return;
      }

      edgeWheelRef.current = 0;

      if (scrollingDown) {
        moveStage(1);
      }

      if (scrollingUp) {
        moveStage(-1);
      }
    }

    window.addEventListener(
      "wheel",
      handleWheel,
      {
        passive: false,
      },
    );

    return () => {
      window.removeEventListener(
        "wheel",
        handleWheel,
      );
    };
  }, [
    hasInternalScroll,
    isAtBottom,
    isAtTop,
    moveStage,
  ]);

  /*
|--------------------------------------------------------------------------
| MOBILE TOUCH
|--------------------------------------------------------------------------
|
| Native touch scroll remains enabled.
|
| User can touch + drag ANYWHERE.
|
| If they START gesture while already
| at bottom and swipe upward:
| → next chapter.
|
| This prevents:
|
| "I was scrolling About and suddenly
| Skills opened."
|
*/

  useEffect(() => {
    function handleTouchStart(
      event: TouchEvent,
    ) {
      const touch =
        event.touches[0];

      if (!touch) return;

      touchStartYRef.current =
        touch.clientY;

      touchStartedAtTopRef.current =
        isAtTop();

      touchStartedAtBottomRef.current =
        isAtBottom();
    }

    function handleTouchEnd(
      event: TouchEvent,
    ) {
      if (lockedRef.current) {
        touchStartYRef.current =
          null;

        return;
      }

      const startY =
        touchStartYRef.current;

      const touch =
        event.changedTouches[0];

      touchStartYRef.current =
        null;

      if (
        startY === null ||
        !touch
      ) {
        return;
      }

      const deltaY =
        startY -
        touch.clientY;

      /*
       * tiny touch / click ignored.
       */
      if (
        Math.abs(deltaY) <
        SWIPE_THRESHOLD
      ) {
        return;
      }

      /*
       * Finger moves UP:
       * user wants content DOWN.
       */
      if (
        deltaY > 0 &&
        touchStartedAtBottomRef.current
      ) {
        moveStage(1);
        return;
      }

      /*
       * Finger moves DOWN:
       * user wants previous content.
       */
      if (
        deltaY < 0 &&
        touchStartedAtTopRef.current
      ) {
        moveStage(-1);
      }
    }

    window.addEventListener(
      "touchstart",
      handleTouchStart,
      {
        passive: true,
      },
    );

    window.addEventListener(
      "touchend",
      handleTouchEnd,
      {
        passive: true,
      },
    );

    return () => {
      window.removeEventListener(
        "touchstart",
        handleTouchStart,
      );

      window.removeEventListener(
        "touchend",
        handleTouchEnd,
      );
    };
  }, [
    isAtBottom,
    isAtTop,
    moveStage,
  ]);

  /*
|--------------------------------------------------------------------------
| KEYBOARD
|--------------------------------------------------------------------------
*/

  useEffect(() => {
    function handleKeyDown(
      event: KeyboardEvent,
    ) {
      const container =
        stageScrollRef.current;

      if (!container) return;

      if (
        event.key ===
          "ArrowDown" ||
        event.key === "PageDown"
      ) {
        /*
         * Content still exists below.
         * Let browser scroll it.
         */
        if (!isAtBottom()) {
          return;
        }

        event.preventDefault();
        moveStage(1);
      }

      if (
        event.key === "ArrowUp" ||
        event.key === "PageUp"
      ) {
        if (!isAtTop()) {
          return;
        }

        event.preventDefault();
        moveStage(-1);
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [
    isAtBottom,
    isAtTop,
    moveStage,
  ]);

  /*
|--------------------------------------------------------------------------
| CLEANUP
|--------------------------------------------------------------------------
*/

  useEffect(() => {
    return () => {
      if (
        unlockTimerRef.current
      ) {
        clearTimeout(
          unlockTimerRef.current,
        );
      }
    };
  }, []);

  const ActiveComponent =
    activeStage.component;

  /*
|--------------------------------------------------------------------------
| RENDER
|--------------------------------------------------------------------------
*/

  return (
    <main
      className="
        fixed inset-0
        overflow-hidden
        bg-[#07070b]
      "
    >
      {/* SIDEBAR */}
      <ReactivePortfolioBackground
  stageId={activeStage.id}
/>

      <Sidebar />

      {/* PROFILE / NAVBAR */}

      <ProfileOrbit
        activeIndex={activeIndex}
        activeStageLabel={
          activeStage.label
        }
      />

      {/* =========================
          CURRENT CHAPTER
      ========================== */}

      <AnimatePresence
        mode="wait"
        initial={false}
        custom={direction}
      >
        <motion.div
          key={activeStage.id}
          custom={direction}
          variants={{
            enter: (
              dir: number,
            ) => ({
              opacity: 0,

              y:
                dir > 0
                  ? "18%"
                  : "-18%",

              scale: 0.93,

              filter:
                "blur(16px)",
            }),

            center: {
              opacity: 1,
              y: "0%",
              scale: 1,
              filter: "blur(0px)",
            },

            exit: (
              dir: number,
            ) => ({
              opacity: 0,

              y:
                dir > 0
                  ? "-14%"
                  : "14%",

              scale: 0.84,

              filter:
                "blur(18px)",
            }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            duration: 0.65,
            ease: [
              0.22,
              1,
              0.36,
              1,
            ],
          }}
          className="
            absolute inset-0
            h-full
            w-full
          "
        >
          {/*
           * THIS is actual
           * scroll container.
           */}

          <div
            ref={stageScrollRef}
            className="
              h-full
              w-full
              overflow-x-hidden
              overflow-y-auto
              overscroll-contain
              scroll-smooth

              [scrollbar-width:none]

              [&::-webkit-scrollbar]:hidden
            "
            style={{
              WebkitOverflowScrolling:
                "touch",
            }}
          >
            <ActiveComponent />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* =========================
          RIGHT INDICATORS
      ========================== */}

     
      {/* =========================
          PROGRESS BAR
      ========================== */}

      <div
        className="
          pointer-events-none
          fixed
          bottom-0
          left-0
          right-0
          z-[120]
          h-[2px]
          bg-white/[0.03]
        "
      >
        <motion.div
          className="
            h-full
            bg-gradient-to-r
            from-[#d8b36a]
            to-[#b18ac7]
          "
          animate={{
            width: `${
              ((activeIndex + 1) /
                portfolioStages.length) *
              100
            }%`,
          }}
          transition={{
            duration: 0.45,
          }}
        />
      </div>
    </main>
  );
}