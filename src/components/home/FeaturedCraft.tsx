"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { FEATURED_CRAFT_SLIDES } from "./data/furnitureData";
import {
  DEFAULT_VIEWPORT,
  fadeUp,
  LUXURY_EASE,
  slideFromLeft,
  slideFromRight,
} from "./motion/variants";

export default function FeaturedCraft() {
  const [activeSlide, setActiveSlide] = useState(0);
  const current = FEATURED_CRAFT_SLIDES[activeSlide];

  return (
    <section id="craft" className="bg-white py-8 sm:py-12 lg:py-16">
      <div className="mx-auto grid w-full max-w-[1380px] grid-cols-1 items-start gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        {/* Left Tall Feature Image */}
        <motion.div
          variants={slideFromLeft}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="relative aspect-[4/4.7] w-full overflow-hidden bg-[#F4F2EF] lg:col-span-6"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id + "-main"}
              initial={{ opacity: 0.4, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.55, ease: LUXURY_EASE }}
              className="absolute inset-0"
            >
              <Image
                src={current.mainImage}
                alt={current.mainAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Subtle Slide Indicator Dots */}
          <div
            className="absolute left-4 top-4 z-10 flex items-center gap-1.5 rounded-full bg-black/25 px-2.5 py-1.5 backdrop-blur-sm"
            role="tablist"
            aria-label="Craft showcase slides"
          >
            {FEATURED_CRAFT_SLIDES.map((slide, index) => {
              const isSelected = index === activeSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`View craft highlight ${index + 1}`}
                  onClick={() => setActiveSlide(index)}
                  className={`size-2 rounded-full transition-all ${
                    isSelected
                      ? "bg-white scale-110"
                      : "border border-white/80 bg-transparent hover:bg-white/40"
                  }`}
                />
              );
            })}
          </div>
        </motion.div>

        {/* Right Editorial Column */}
        <div className="flex flex-col lg:col-span-6">
          <motion.div
            variants={slideFromRight}
            initial="hidden"
            whileInView="visible"
            viewport={DEFAULT_VIEWPORT}
            className="relative aspect-[16/11.5] w-full overflow-hidden bg-[#F4F2EF]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id + "-secondary"}
                initial={{ opacity: 0.4, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.55, ease: LUXURY_EASE }}
                className="absolute inset-0"
              >
                <Image
                  src={current.secondaryImage}
                  alt={current.secondaryAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={DEFAULT_VIEWPORT}
            className="pt-7 sm:pt-9 lg:pt-10"
          >
            <h2 className="text-xl font-normal tracking-[-0.015em] text-[#1A1A1A] sm:text-2xl">
              Where Craft Meets Luxury
            </h2>
            <p className="mt-3 max-w-lg text-xs leading-relaxed text-[#6E6C68] sm:text-sm">
              Every silhouette is sculpted by master cabinetmakers using
              responsibly harvested timber, tactile European upholstery, and
              mortise-and-tenon joinery built to mature gracefully for decades.
            </p>
            <Link
              href="#new-season"
              className="mt-6 inline-flex items-center justify-center bg-[#1A1A1A] px-7 py-3 text-[11px] font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-neutral-800"
            >
              Shop Now
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
