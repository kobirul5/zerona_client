"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  DEFAULT_VIEWPORT,
  fadeUp,
  staggerContainer,
} from "@/components/home/motion/variants";

export default function FooterColumns() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  }

  return (
    <motion.div
      variants={staggerContainer(0.08, 0.05)}
      initial="hidden"
      whileInView="visible"
      viewport={DEFAULT_VIEWPORT}
      className="grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.35fr] lg:gap-10 lg:py-16"
    >
      <motion.div variants={fadeUp}>
        <h3 className="text-[11px] font-semibold tracking-[0.14em] text-[#1A1A1A] uppercase">
          Location
        </h3>
        <p className="mt-3 text-xs leading-relaxed text-[#6E6C68]">
          742 Mercer Street, Suite 4B
          <br />
          SoHo, New York, NY 10013
        </p>
      </motion.div>

      <motion.div variants={fadeUp}>
        <h3 className="text-[11px] font-semibold tracking-[0.14em] text-[#1A1A1A] uppercase">
          Contact
        </h3>
        <p className="mt-3 text-xs leading-relaxed text-[#6E6C68]">
          <a
            href="tel:+12125550194"
            className="transition-colors hover:text-[#1A1A1A]"
          >
            +1 (212) 555-0194
          </a>
          <br />
          Mon – Sat, 10am – 7pm EST
        </p>
      </motion.div>

      <motion.div variants={fadeUp}>
        <h3 className="text-[11px] font-semibold tracking-[0.14em] text-[#1A1A1A] uppercase">
          Email
        </h3>
        <p className="mt-3 text-xs leading-relaxed text-[#6E6C68]">
          <a
            href="mailto:concierge@zerona.studio"
            className="transition-colors hover:text-[#1A1A1A]"
          >
            concierge@zerona.studio
          </a>
          <br />
          <a
            href="mailto:press@zerona.studio"
            className="transition-colors hover:text-[#1A1A1A]"
          >
            press@zerona.studio
          </a>
        </p>
      </motion.div>

      <motion.div variants={fadeUp}>
        <h3 className="text-[11px] font-semibold tracking-[0.14em] text-[#1A1A1A] uppercase">
          Stay Connected
        </h3>
        <form
          onSubmit={handleSubscribe}
          className="mt-3 flex w-full max-w-md items-stretch border border-neutral-300 bg-white focus-within:border-[#1A1A1A]"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            aria-label="Email address for newsletter"
            className="min-w-0 flex-1 bg-transparent px-3.5 py-2.5 text-xs text-[#1A1A1A] placeholder:text-neutral-400 focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 bg-[#1A1A1A] px-5 py-2.5 text-[10px] font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-neutral-800"
          >
            {subscribed ? "Joined" : "Subscribe"}
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
}
