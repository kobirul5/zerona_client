"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { GALLERY_ITEMS } from "./data/furnitureData";
import {
  DEFAULT_VIEWPORT,
  fadeUp,
  slideFromLeft,
  slideFromRight,
  staggerContainer,
} from "./motion/variants";

export default function InteriorGallery() {
  const [primary, topRight, bottomLeft, bottomRight] = GALLERY_ITEMS;

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1380px] grid-cols-1 gap-4 px-5 sm:px-8 md:grid-cols-12 lg:gap-5 lg:px-12">
        {/* Left Square Anchor Image (640x640) */}
        <motion.div
          variants={slideFromLeft}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="group relative aspect-square w-full overflow-hidden bg-[#F4F2EF] md:col-span-6"
        >
          <Image
            src={primary.image}
            alt={primary.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </motion.div>

        {/* Right Asymmetric Stack (640x310 + two 310x310) */}
        <motion.div
          variants={staggerContainer(0.1, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="grid grid-cols-2 gap-4 md:col-span-6 lg:gap-5"
        >
          <motion.div
            variants={slideFromRight}
            className="group relative col-span-2 aspect-[640/310] w-full overflow-hidden bg-[#F4F2EF]"
          >
            <Image
              src={topRight.image}
              alt={topRight.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="group relative col-span-1 aspect-square w-full overflow-hidden bg-[#F4F2EF]"
          >
            <Image
              src={bottomLeft.image}
              alt={bottomLeft.alt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="group relative col-span-1 aspect-square w-full overflow-hidden bg-[#F4F2EF]"
          >
            <Image
              src={bottomRight.image}
              alt={bottomRight.alt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
