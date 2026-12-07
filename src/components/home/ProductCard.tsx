"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Check, ShoppingBag } from "lucide-react";
import type { ProductItem } from "./data/furnitureData";
import { fadeUp } from "./motion/variants";

interface ProductCardProps {
  product: ProductItem;
  highlighted?: boolean;
}

export default function ProductCard({
  product,
  highlighted = false,
}: ProductCardProps) {
  const [added, setAdded] = useState(false);

  function handleAddToBag() {
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <motion.article
      variants={fadeUp}
      className={`group flex flex-col transition-colors duration-300 ${
        highlighted
          ? "bg-[#D5D3CF] hover:bg-[#CAC7C2]"
          : "bg-[#F4F2EF] hover:bg-[#E7E4DF]"
      }`}
    >
      <div className="relative aspect-[4/3.6] w-full overflow-hidden">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={
            product.cutout
              ? "object-contain p-7 mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              : "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          }
        />

        <button
          type="button"
          onClick={handleAddToBag}
          aria-label={`Add ${product.name} to bag`}
          className={`absolute left-1/2 top-1/2 inline-grid size-13 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#1A1A1A] shadow-md transition-all duration-300 ${
            highlighted || added
              ? "scale-100 opacity-100 hover:scale-105"
              : "scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100"
          }`}
        >
          {added ? (
            <Check className="size-4 text-[#1A1A1A]" strokeWidth={1.8} />
          ) : (
            <ShoppingBag className="size-4 text-[#1A1A1A]" strokeWidth={1.6} />
          )}
        </button>
      </div>

      <div className="flex items-center justify-between gap-4 px-5 py-4 text-xs sm:text-[13px]">
        <h3 className="font-normal text-[#1A1A1A]">{product.name}</h3>
        <span className="shrink-0 font-normal tabular-nums text-[#1A1A1A]">
          ${product.price.toFixed(2)}
        </span>
      </div>
    </motion.article>
  );
}
