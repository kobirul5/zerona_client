"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  NAV_LINKS,
  NEW_SEASON_PRODUCTS,
} from "@/components/home/data/furnitureData";
import { LUXURY_EASE } from "@/components/home/motion/variants";
import NavbarActions from "./NavbarActions";

interface NavbarProps {
  variant?: "transparent" | "light" | "dark";
}

export default function Navbar({ variant = "transparent" }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (variant !== "transparent") return;
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [variant]);

  const isDarkSurface = variant === "dark";
  const isTransparentHero = variant === "transparent" && !isScrolled;
  const isLightText = isDarkSurface || isTransparentHero;

  const headerTone = isDarkSurface
    ? "border-b border-white/10 bg-[#000000]/90 backdrop-blur-xl"
    : isTransparentHero
      ? "bg-gradient-to-b from-black/45 via-black/20 to-transparent"
      : "border-b border-neutral-200/80 bg-white/95 backdrop-blur-md shadow-[0_6px_24px_rgba(0,0,0,0.04)]";

  const linkTone = isLightText
    ? "text-white/85 hover:text-white"
    : "text-[#4A4843] hover:text-[#1A1A1A]";

  const filteredProducts = query.trim()
    ? NEW_SEASON_PRODUCTS.filter((item) =>
        item.name.toLowerCase().includes(query.trim().toLowerCase()),
      )
    : NEW_SEASON_PRODUCTS.slice(0, 4);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerTone}`}
    >
      <div className="mx-auto grid h-16 w-full max-w-[1380px] grid-cols-[1fr_auto] items-center px-5 sm:h-[76px] sm:px-8 md:grid-cols-[1fr_auto_1fr] lg:px-12">
        {/* Left Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-xs font-normal tracking-[0.04em] transition-colors ${linkTone}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Centered Brand Wordmark */}
        <Link
          href="/"
          aria-label="ZERONA home"
          className={`justify-self-start font-serif text-xl font-medium tracking-[0.2em] uppercase transition-colors md:justify-self-center sm:text-2xl ${
            isLightText ? "text-white" : "text-[#1A1A1A]"
          }`}
        >
          ZERONA
        </Link>

        {/* Right Icons */}
        <NavbarActions
          isLightText={isLightText}
          isSearchOpen={isSearchOpen}
          isMobileMenuOpen={isMobileMenuOpen}
          onToggleSearch={() => {
            setIsMobileMenuOpen(false);
            setIsSearchOpen((prev) => !prev);
          }}
          onToggleMobileMenu={() => {
            setIsSearchOpen(false);
            setIsMobileMenuOpen((prev) => !prev);
          }}
        />
      </div>

      {/* Inline Search Dropdown */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: LUXURY_EASE }}
            className="border-t border-neutral-200 bg-white px-5 py-5 text-[#1A1A1A] shadow-lg sm:px-8 lg:px-12"
            role="search"
          >
            <div className="mx-auto max-w-[680px]">
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search chairs, tables, storage..."
                aria-label="Search furniture catalog"
                autoFocus
                className="w-full border-b border-neutral-300 bg-transparent py-2.5 text-sm text-[#1A1A1A] placeholder:text-neutral-400 focus:border-[#1A1A1A] focus:outline-none"
              />
              <ul className="mt-3 grid grid-cols-1 gap-1 sm:grid-cols-2">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <li key={product.id}>
                      <Link
                        href="#new-season"
                        onClick={() => setIsSearchOpen(false)}
                        className="flex items-center justify-between px-1 py-2 text-xs text-neutral-600 transition-colors hover:text-[#1A1A1A]"
                      >
                        <span>{product.name}</span>
                        <span className="font-medium text-[#1A1A1A]">
                          ${product.price.toFixed(2)}
                        </span>
                      </Link>
                    </li>
                  ))
                ) : (
                  <li className="px-1 py-2 text-xs text-neutral-500">
                    No matching pieces found.
                  </li>
                )}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: LUXURY_EASE }}
            aria-label="Mobile navigation"
            className={`border-b px-5 pb-6 pt-3 backdrop-blur-xl md:hidden ${
              isDarkSurface
                ? "border-white/10 bg-black/95 text-white"
                : "border-neutral-200 bg-white/98 text-[#1A1A1A]"
            }`}
          >
            <div className="flex flex-col">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`border-b py-3.5 text-sm transition-colors ${
                    isDarkSurface
                      ? "border-white/10 text-white/85 hover:text-white"
                      : "border-neutral-100 text-neutral-700 hover:text-[#1A1A1A]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/coming-soon"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 inline-flex items-center justify-center bg-[#1A1A1A] px-5 py-3 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-neutral-800"
              >
                Account
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
