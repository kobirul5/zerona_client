"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { MATERIALS_DATA } from "./data/furnitureData";
import {
  DEFAULT_VIEWPORT,
  fadeUp,
  staggerContainer,
} from "./motion/variants";

export default function Materials() {
  const [selectedId, setSelectedId] = useState(MATERIALS_DATA[0].id);
  const activeMaterial =
    MATERIALS_DATA.find((item) => item.id === selectedId) ?? MATERIALS_DATA[0];

  return (
    <section className="bg-[#F6F4F0] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Swatches Grid */}
        <motion.div
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-8"
        >
          {MATERIALS_DATA.map((material) => {
            const isSelected = material.id === selectedId;
            return (
              <motion.button
                key={material.id}
                type="button"
                variants={fadeUp}
                onMouseEnter={() => setSelectedId(material.id)}
                onClick={() => setSelectedId(material.id)}
                aria-label={`Inspect ${material.name}`}
                aria-pressed={isSelected}
                className={`group relative aspect-[4/3.2] w-full overflow-hidden bg-neutral-200 text-left transition-all duration-300 ${
                  isSelected ? "ring-1 ring-[#1A1A1A] ring-offset-2 ring-offset-[#F6F4F0]" : ""
                }`}
              >
                <Image
                  src={material.image}
                  alt={material.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 18vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </motion.button>
            );
          })}
        </motion.div>

        {/* Editorial Description */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="lg:col-span-4"
        >
          <h2 className="text-xl font-normal leading-snug tracking-[-0.015em] text-[#1A1A1A] sm:text-2xl">
            Crafted From The
            <br />
            Finest Materials
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-[#6E6C68] sm:text-sm">
            We carefully select kiln-dried hardwoods, Italian travertine, and
            natural European weaves that grow richer with every passing year.
          </p>
          <p className="mt-4 border-t border-neutral-300/70 pt-3 text-[11px] text-[#4A4843]">
            <span className="font-medium text-[#1A1A1A]">
              {activeMaterial.name}
            </span>{" "}
            · {activeMaterial.origin} — {activeMaterial.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
