"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { DEFAULT_VIEWPORT, fadeIn } from "@/components/home/motion/variants";
import FooterColumns from "./components/FooterColumns";

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "/coming-soon",
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "/coming-soon",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.5" y="5" width="19" height="14" rx="4" />
        <polygon points="10 9.5 15.5 12 10 14.5 10 9.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Pinterest",
    href: "/coming-soon",
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 19 11 13m0 0c-.6-1.2-.2-3 1.4-3.3 1.5-.3 2.4.8 2.1 2.2-.3 1.4-1.2 2.4-2.2 2.1-.6-.2-1-.7-1.3-1Z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "/coming-soon",
    icon: (
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 4l16 16M20 4 4 20" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-neutral-200 bg-white text-[#1A1A1A]"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <FooterColumns />

        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="flex flex-col items-start justify-between gap-4 border-t border-neutral-100 py-6 text-[11px] text-[#787570] sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className="inline-grid size-7 place-items-center text-[#4A4843] transition-colors hover:text-[#1A1A1A]"
              >
                {item.icon}
              </Link>
            ))}
          </div>

          <p>© 2026 ZERONA. All rights reserved.</p>

          <div className="flex items-center gap-5">
            <Link
              href="/coming-soon"
              className="transition-colors hover:text-[#1A1A1A]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/coming-soon"
              className="transition-colors hover:text-[#1A1A1A]"
            >
              Terms of Service
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
