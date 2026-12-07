"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { SIGNATURE_COLLECTIONS } from "./data/furnitureData";
import {
  DEFAULT_VIEWPORT,
  fadeUp,
  LUXURY_EASE,
  staggerContainer,
} from "./motion/variants";

export default function SignatureCollections() {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollTrack(direction: "prev" | "next") {
    const container = trackRef.current;
    if (!container) return;
    const step = Math.round(container.clientWidth * 0.65);
    container.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  }

  return (
    <section
      id="collections"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="mb-8 flex items-center justify-between sm:mb-10"
        >
          <h2 className="text-xl font-normal tracking-[-0.015em] text-[#1A1A1A] sm:text-2xl">
            Our Signature Collections
          </h2>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTrack("prev")}
              aria-label="Previous collections"
              className="inline-grid size-8 place-items-center text-neutral-400 transition-colors hover:text-[#1A1A1A]"
            >
              <ArrowLeft className="size-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("next")}
              aria-label="Next collections"
              className="inline-grid size-8 place-items-center text-[#1A1A1A] transition-opacity hover:opacity-70"
            >
              <ArrowRight className="size-4" strokeWidth={1.6} />
            </button>
          </div>
        </motion.div>

        <motion.div
          ref={trackRef}
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] sm:gap-5 [&::-webkit-scrollbar]:hidden"
        >
          {SIGNATURE_COLLECTIONS.map((item, index) => (
            <motion.div
              key={item.id}
              variants={fadeUp}
              className="w-[74%] shrink-0 snap-start sm:w-[46%] lg:w-[30.8%]"
            >
              <Link href={item.href} className="group block">
                <div className="relative aspect-[420/557] w-full overflow-hidden bg-[#F4F2EF]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 74vw, (max-width: 1024px) 46vw, 31vw"
                    className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                      item.cropTop ? "object-top" : "object-center"
                    }`}
                  />

                  <div
                    className={`absolute inset-0 transition-colors duration-300 ${
                      index === 0
                        ? "bg-black/20 group-hover:bg-black/30"
                        : "bg-black/0 group-hover:bg-black/25"
                    }`}
                  />

                  <motion.span
                    aria-hidden="true"
                    transition={{ duration: 0.3, ease: LUXURY_EASE }}
                    className={`absolute left-1/2 top-1/2 inline-grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#1A1A1A] shadow-md transition-all duration-300 ${
                      index === 0
                        ? "scale-100 opacity-100 group-hover:scale-105"
                        : "scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100"
                    }`}
                  >
                    <ArrowUpRight className="size-5" strokeWidth={1.6} />
                  </motion.span>
                </div>

                <h3 className="mt-3 text-sm font-normal text-[#1A1A1A] transition-colors group-hover:text-neutral-600">
                  {item.title}
                </h3>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
