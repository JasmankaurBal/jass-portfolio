"use client";

import type { ReactNode } from "react";

type StageShellProps = {
  children: ReactNode;
  eyebrow?: string;
  title?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export default function StageShell({
  children,
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: StageShellProps) {
  const centered = align === "center";

  return (
    <section
      className={`
        relative
        flex
        min-h-[100dvh]
        w-full
        flex-col
        

        px-5
        pb-16
        pt-24

        sm:px-8
        sm:pb-20
        sm:pt-28

        lg:px-14
        lg:pb-16
        lg:pt-28

        ${className}
      `}
    >
      {/* Background */}
      
      {/* subtle top line */}
      <div
        className="
          pointer-events-none
          fixed
          left-1/2
          top-[88px]
          h-px
          w-[72%]
          max-w-5xl
          -translate-x-1/2
          bg-gradient-to-r
          from-transparent
          via-white/[0.055]
          to-transparent
        "
      />

      <div
        className={`
          relative z-10
          mx-auto
          flex w-full
          max-w-7xl
          flex-1
          flex-col

          ${
            centered
              ? "items-center justify-center text-center"
              : ""
          }
        `}
      >
        {(eyebrow || title || description) && (
          <header
            className={`
              shrink-0

              ${
                centered
                  ? "mx-auto max-w-3xl text-center"
                  : "max-w-3xl"
              }
            `}
          >
            {eyebrow && (
              <div
                className={`
                  mb-4
                  flex
                  items-center
                  gap-3

                  ${centered ? "justify-center" : ""}
                `}
              >
                <span
                  className="
                    h-px
                    w-8
                    bg-[#d8b36a]/65
                  "
                />

                <p
                  className="
                    text-[9px]
                    uppercase
                    tracking-[0.3em]
                    text-[#d8b36a]
                    sm:text-[10px]
                  "
                >
                  {eyebrow}
                </p>

                {centered && (
                  <span
                    className="
                      h-px
                      w-8
                      bg-[#d8b36a]/65
                    "
                  />
                )}
              </div>
            )}

            {title && (
              <h2
                className="
                  text-[2.15rem]
                  font-medium
                  leading-[1.07]
                  tracking-[-0.045em]
                  text-[#eee8de]

                  sm:text-5xl
                  lg:text-6xl
                "
              >
                {title}
              </h2>
            )}

            {description && (
              <p
                className="
                  mt-4
                  max-w-2xl
                  text-sm
                  leading-7
                  text-white/40

                  sm:text-base
                "
              >
                {description}
              </p>
            )}
          </header>
        )}

        {children}
      </div>
    </section>
  );
}