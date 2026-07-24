"use client";

import { FormEvent, useState } from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

import StageShell from "@/components/portfolio-scroll/StageShell";

const contactDetails = {
  email: "jasmanbal13@gmail.com",
  whatsappNumber: "91XXXXXXXXXX",
  github: "https://github.com/jasmankaurbal",
  linkedin: "https://www.linkedin.com/in/jasmankaur1904/",
};

export default function ContactStage() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Message failed");
      }

      setStatus("success");
      form.reset();

      setTimeout(() => {
        setStatus("idle");
      }, 4000);
    } catch (error) {
      console.error(error);

      setStatus("error");
    }
  }

  const whatsappMessage = encodeURIComponent(
    "Hi Jasmankaur! I found your portfolio and would like to connect.",
  );

  const whatsappLink =
    `https://wa.me/${contactDetails.whatsappNumber}?text=${whatsappMessage}`;

  return (
    <StageShell
      eyebrow="Let's connect"
      title="Have something in mind?"
      description="Send me a message, or find me through any of the links below."
    >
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
          scale: 0.94,
          filter: "blur(14px)",
        }}
        transition={{
          duration: 0.6,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          mt-9
          grid
          w-full
          gap-5
          pb-16
          lg:grid-cols-[1.25fr_0.75fr]
        "
      >
        {/* =================================================
            MESSAGE FORM
        ================================================= */}

        <div
          className="
            relative
            overflow-hidden
            rounded-[26px]
            border
            border-white/[0.07]
            bg-white/[0.02]
            p-5
            backdrop-blur-xl

            sm:p-7
          "
        >
          {/* glow */}

          <div
            className="
              pointer-events-none
              absolute
              -left-24
              -top-24
              h-64
              w-64
              rounded-full
              bg-[#d8b36a]/[0.06]
              blur-[90px]
            "
          />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-[15px]
                  border
                  border-[#d8b36a]/15
                  bg-[#d8b36a]/[0.06]
                  text-[#d8b36a]
                "
              >
                <Icon
                  icon="solar:chat-round-dots-bold-duotone"
                  width={21}
                />
              </div>

              <div>
                <h3
                  className="
                    text-lg
                    font-medium
                    text-[#eee8de]
                  "
                >
                  Write me a message
                </h3>

                <p
                  className="
                    mt-1
                    text-[9px]
                    text-white/25
                  "
                >
                  I&apos;ll get back to you as soon as I can.
                </p>
              </div>
            </div>

            {/* FORM */}

            <form
              onSubmit={handleSubmit}
              className="mt-7 space-y-4"
            >
              {/* NAME + EMAIL */}

              <div
                className="
                  grid
                  gap-4
                  sm:grid-cols-2
                "
              >
                <Field
                  label="Your name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  icon="solar:user-linear"
                />

                <Field
                  label="Your email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  icon="solar:letter-linear"
                />
              </div>

              {/* MESSAGE */}

              <div>
                <label
                  htmlFor="message"
                  className="
                    mb-2
                    block
                    text-[8px]
                    uppercase
                    tracking-[0.18em]
                    text-white/25
                  "
                >
                  Message
                </label>

                <div className="relative">
                  <Icon
                    icon="solar:chat-line-linear"
                    width={16}
                    className="
                      absolute
                      left-4
                      top-4
                      text-white/20
                    "
                  />

                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your idea, opportunity or project..."
                    className="
                      w-full
                      resize-none
                      rounded-[18px]
                      border
                      border-white/[0.065]
                      bg-black/10
                      py-4
                      pl-11
                      pr-4
                      text-sm
                      leading-6
                      text-[#eee8de]
                      outline-none
                      transition-all

                      placeholder:text-white/15

                      focus:border-[#d8b36a]/30
                      focus:bg-[#d8b36a]/[0.025]
                      focus:shadow-[0_0_0_3px_rgba(216,179,106,0.035)]
                    "
                  />
                </div>
              </div>

              {/* SUBMIT */}

              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={
                  status !== "sending"
                    ? { y: -2 }
                    : undefined
                }
                whileTap={
                  status !== "sending"
                    ? { scale: 0.98 }
                    : undefined
                }
                className="
                  group
                  flex
                  h-12
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-[16px]
                  border
                  border-[#d8b36a]/20
                  bg-[#d8b36a]/[0.08]
                  text-[10px]
                  font-medium
                  text-[#d8b36a]
                  transition-all

                  hover:border-[#d8b36a]/35
                  hover:bg-[#d8b36a]/[0.12]

                  disabled:cursor-wait
                  disabled:opacity-50
                "
              >
                {status === "sending" ? (
                  <>
                    <Icon
                      icon="svg-spinners:ring-resize"
                      width={17}
                    />

                    Sending...
                  </>
                ) : status === "success" ? (
                  <>
                    <Icon
                      icon="solar:check-circle-bold-duotone"
                      width={17}
                    />

                    Message sent
                  </>
                ) : (
                  <>
                    Send message

                    <Icon
                      icon="solar:plain-2-bold-duotone"
                      width={16}
                      className="
                        transition-transform
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                      "
                    />
                  </>
                )}
              </motion.button>

              {status === "error" && (
                <p
                  className="
                    text-center
                    text-[10px]
                    text-red-400/80
                  "
                >
                  Couldn&apos;t send the message. Please try
                  email or WhatsApp instead.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* =================================================
            CONTACT LINKS
        ================================================= */}

        <div className="flex flex-col gap-3">
          <ContactLink
            label="Email"
            value={contactDetails.email}
            href={`mailto:${contactDetails.email}`}
            icon="solar:letter-bold-duotone"
          />

          <ContactLink
            label="WhatsApp"
            value="Send a quick message"
            href={whatsappLink}
            icon="logos:whatsapp-icon"
            external
          />

          <ContactLink
            label="GitHub"
            value="jasmankaurbal"
            href={contactDetails.github}
            icon="mdi:github"
            external
          />

          <ContactLink
            label="LinkedIn"
            value="jasmankaur1904"
            href={contactDetails.linkedin}
            icon="logos:linkedin-icon"
            external
          />
        </div>
      </motion.div>
    </StageShell>
  );
}

/* =========================================================
   INPUT
========================================================= */

function Field({
  label,
  name,
  type,
  placeholder,
  icon,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  icon: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="
          mb-2
          block
          text-[8px]
          uppercase
          tracking-[0.18em]
          text-white/25
        "
      >
        {label}
      </label>

      <div className="relative">
        <Icon
          icon={icon}
          width={15}
          className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-white/20
          "
        />

        <input
          id={name}
          name={name}
          type={type}
          required
          placeholder={placeholder}
          className="
            h-12
            w-full
            rounded-[15px]
            border
            border-white/[0.065]
            bg-black/10
            pl-11
            pr-4
            text-sm
            text-[#eee8de]
            outline-none
            transition-all

            placeholder:text-white/15

            focus:border-[#d8b36a]/30
            focus:bg-[#d8b36a]/[0.025]
          "
        />
      </div>
    </div>
  );
}

/* =========================================================
   CONTACT LINK
========================================================= */

function ContactLink({
  label,
  value,
  href,
  icon,
  external = false,
}: {
  label: string;
  value: string;
  href: string;
  icon: string;
  external?: boolean;
}) {
  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      whileHover={{
        x: 4,
      }}
      className="
        group
        flex
        min-h-[82px]
        items-center
        gap-4
        rounded-[20px]
        border
        border-white/[0.06]
        bg-white/[0.018]
        p-4
        transition-all

        hover:border-[#d8b36a]/15
        hover:bg-white/[0.03]
      "
    >
      <div
        className="
          flex
          h-11
          w-11
          shrink-0
          items-center
          justify-center
          rounded-[14px]
          border
          border-white/[0.06]
          bg-black/10
        "
      >
        <Icon
          icon={icon}
          width={21}
        />
      </div>

      <div className="min-w-0 flex-1">
        <p
          className="
            text-[8px]
            uppercase
            tracking-[0.18em]
            text-white/20
          "
        >
          {label}
        </p>

        <p
          className="
            mt-1.5
            truncate
            text-[11px]
            text-white/55
            transition-colors
            group-hover:text-[#d8b36a]
          "
        >
          {value}
        </p>
      </div>

      <Icon
        icon="solar:arrow-right-up-linear"
        width={15}
        className="
          text-white/15
          transition-all
          group-hover:-translate-y-0.5
          group-hover:translate-x-0.5
          group-hover:text-[#d8b36a]
        "
      />
    </motion.a>
  );
}