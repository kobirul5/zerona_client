"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { NEW_SEASON_PRODUCTS } from "./data/furnitureData";
import {
  DEFAULT_VIEWPORT,
  fadeUp,
  staggerContainer,
} from "./motion/variants";
import ProductCard from "./ProductCard";

export default function NewSeason() {
  return (
    <section
      id="new-season"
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
            New This Season
          </h2>

          <Link
            href="/coming-soon"
            className="inline-flex items-center gap-3 text-xs text-[#6E6C68] transition-colors hover:text-[#1A1A1A]"
          >
            <span>View All</span>
            <span aria-hidden="true" className="h-4 w-px bg-neutral-400" />
          </Link>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {NEW_SEASON_PRODUCTS.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              highlighted={index === 0}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
