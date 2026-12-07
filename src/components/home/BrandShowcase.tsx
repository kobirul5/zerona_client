"use client";

import { motion } from "motion/react";
import { DEFAULT_VIEWPORT, fadeUp } from "./motion/variants";

export default function BrandShowcase() {
  return (
    <section
      aria-label="ZERONA brand showcase"
      className="overflow-hidden bg-white pt-4 pb-6 sm:pt-8 sm:pb-10"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="select-none text-center font-serif text-[19vw] font-normal leading-[0.82] tracking-[0.06em] text-[#ECEBF0] uppercase xl:text-[235px]"
        >
          ZERONA
        </motion.p>
      </div>
    </section>
  );
}
