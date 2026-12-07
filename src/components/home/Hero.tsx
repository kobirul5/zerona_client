"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { HERO_DATA } from "./data/furnitureData";
import { fadeUp, LUXURY_EASE, staggerContainer } from "./motion/variants";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[600px] h-[85vh] max-h-[860px] w-full items-center overflow-hidden bg-[#1F1E1C]"
    >
      {/* Background Interior Image with subtle scale reveal */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.25, ease: LUXURY_EASE }}
        className="absolute inset-0"
      >
        <Image
          src={HERO_DATA.image}
          alt={HERO_DATA.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Directional contrast scrim for crisp white typography */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/25"
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 pt-16 sm:px-8 lg:px-12">
        <motion.div
          variants={staggerContainer(0.12, 0.15)}
          initial="hidden"
          animate="visible"
          className="max-w-xl"
        >
          <motion.h1
            variants={fadeUp}
            className="text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-white sm:text-5xl lg:text-[54px]"
          >
            {HERO_DATA.headlineTop}
            <br />
            {HERO_DATA.headlineBottom}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-md text-xs leading-relaxed text-white/80 sm:mt-5 sm:text-sm"
          >
            {HERO_DATA.description}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8"
          >
            <Link
              href={HERO_DATA.primaryCta.href}
              className="inline-flex items-center justify-center bg-white px-6 py-3 text-[11px] font-medium tracking-[0.12em] text-[#1A1A1A] uppercase transition-colors hover:bg-neutral-100"
            >
              {HERO_DATA.primaryCta.label}
            </Link>
            <Link
              href={HERO_DATA.secondaryCta.href}
              className="inline-flex items-center justify-center border border-white/80 px-7 py-3 text-[11px] font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-white/10"
            >
              {HERO_DATA.secondaryCta.label}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
