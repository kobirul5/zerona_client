"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SHOWCASE_HOTSPOTS, SHOWCASE_SCENE } from "./data/furnitureData";
import {
  DEFAULT_VIEWPORT,
  fadeUp,
  imageReveal,
  LUXURY_EASE,
} from "./motion/variants";

export default function FeaturedShowcase() {
  const [activeHotspotId, setActiveHotspotId] = useState(
    SHOWCASE_HOTSPOTS[0].id,
  );

  const activeItem =
    SHOWCASE_HOTSPOTS.find((item) => item.id === activeHotspotId) ??
    SHOWCASE_HOTSPOTS[0];

  return (
    <section className="relative h-[460px] w-full overflow-hidden bg-[#1D1B19] sm:h-[540px] lg:h-[620px]">
      <motion.div
        variants={imageReveal}
        initial="hidden"
        whileInView="visible"
        viewport={DEFAULT_VIEWPORT}
        className="absolute inset-0"
      >
        <Image
          src={SHOWCASE_SCENE.image}
          alt={SHOWCASE_SCENE.alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/25"
        />
      </motion.div>

      {/* Interactive Hotspots */}
      <div className="relative mx-auto h-full w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {SHOWCASE_HOTSPOTS.map((hotspot) => {
          const isActive = hotspot.id === activeHotspotId;
          return (
            <button
              key={hotspot.id}
              type="button"
              onClick={() => setActiveHotspotId(hotspot.id)}
              aria-label={`Inspect ${hotspot.name}`}
              aria-pressed={isActive}
              style={{
                left: `${hotspot.xPercent}%`,
                top: `${hotspot.yPercent}%`,
              }}
              className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 p-2"
            >
              <span
                className={`block size-3 rounded-full border-2 border-white transition-transform duration-300 ${
                  isActive
                    ? "scale-125 bg-white shadow-[0_0_0_6px_rgba(255,255,255,0.28)]"
                    : "bg-white/75 group-hover:scale-110 group-hover:bg-white"
                }`}
              />
            </button>
          );
        })}

        {/* Floating Product Card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="absolute bottom-8 left-5 z-20 w-[210px] bg-white p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.25)] sm:bottom-12 sm:left-1/2 sm:w-[232px] sm:-translate-x-1/2"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F2EF]">
                <Image
                  src={activeItem.image}
                  alt={activeItem.alt}
                  fill
                  sizes="232px"
                  className="object-cover"
                />
              </div>

              <div className="mt-3 flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-xs font-medium text-[#1A1A1A]">
                    {activeItem.name}
                  </h3>
                  <p className="mt-0.5 text-[10px] text-[#787570]">
                    {activeItem.subtitle}
                  </p>
                </div>
                <Link
                  href="#new-season"
                  aria-label={`View ${activeItem.name}`}
                  className="inline-grid size-6 shrink-0 place-items-center text-[#1A1A1A] transition-transform hover:translate-x-0.5 hover:-translate-y-0.5"
                >
                  <ArrowUpRight className="size-3.5" strokeWidth={1.6} />
                </Link>
              </div>

              <p className="mt-2 text-xs font-semibold tabular-nums text-[#1A1A1A]">
                ${activeItem.price}
              </p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
