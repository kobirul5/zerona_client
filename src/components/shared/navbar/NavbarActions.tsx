"use client";

import Link from "next/link";
import { Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";

interface NavbarActionsProps {
  isLightText: boolean;
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  onToggleSearch: () => void;
  onToggleMobileMenu: () => void;
}

export default function NavbarActions({
  isLightText,
  isSearchOpen,
  isMobileMenuOpen,
  onToggleSearch,
  onToggleMobileMenu,
}: NavbarActionsProps) {
  const toneClass = isLightText
    ? "text-white/90 hover:text-white"
    : "text-[#1A1A1A]/85 hover:text-[#1A1A1A]";

  return (
    <div className="flex items-center justify-end gap-3 sm:gap-5">
      <button
        type="button"
        onClick={onToggleSearch}
        aria-label={isSearchOpen ? "Close search" : "Search furniture"}
        aria-expanded={isSearchOpen}
        className={`inline-grid size-8 place-items-center transition-colors ${toneClass}`}
      >
        {isSearchOpen ? (
          <X className="size-4" strokeWidth={1.6} />
        ) : (
          <Search className="size-4" strokeWidth={1.6} />
        )}
      </button>

      <Link
        href="/coming-soon"
        aria-label="Your account"
        className={`hidden size-8 place-items-center transition-colors sm:inline-grid ${toneClass}`}
      >
        <UserRound className="size-4" strokeWidth={1.6} />
      </Link>

      <Link
        href="#new-season"
        aria-label="Shopping bag"
        className={`inline-grid size-8 place-items-center transition-colors ${toneClass}`}
      >
        <ShoppingBag className="size-4" strokeWidth={1.6} />
      </Link>

      <button
        type="button"
        onClick={onToggleMobileMenu}
        aria-expanded={isMobileMenuOpen}
        aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        className={`inline-grid size-8 place-items-center transition-colors md:hidden ${toneClass}`}
      >
        {isMobileMenuOpen ? (
          <X className="size-[18px]" strokeWidth={1.6} />
        ) : (
          <Menu className="size-[18px]" strokeWidth={1.6} />
        )}
      </button>
    </div>
  );
}
