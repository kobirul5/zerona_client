# ZERONA — Luxury Furniture Landing Page

**ZERONA** is a modern, editorial furniture e-commerce landing page built with **Next.js App Router**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion (`motion/react`)**. The homepage pairs architectural interior photography, studio product cutouts, interactive hotspots, material swatch exploration, and restrained scroll-triggered animations across every section.

---

## Table of Contents

- [Sections & Features](#sections--features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Routes](#routes)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Styling & Configuration Notes](#styling--configuration-notes)

---

## Sections & Features

### Storefront (`/`)
Composed in `src/components/home/HomePage.tsx`:

1. **Navbar (`src/components/shared/navbar/Navbar.tsx`)**
   - Transparent overlay over the hero (`variant="transparent"`) that transitions to a frosted white surface on scroll.
   - Left navigation links (`Home`, `Shop`, `Explore`, `Story`, `Contact`), centered `ZERONA` serif wordmark, right-aligned Search popover, Account link, Shopping Bag link, and responsive mobile navigation drawer (`NavbarActions.tsx`).

2. **Hero (`src/components/home/Hero.tsx`)**
   - Full-width interior background (`/images/Hero.png`) with subtle scale reveal, directional contrast scrim, headline (`Redefine Luxury Living / With Style That Lasts`), description, and two rectangular CTAs (`Explore Collection`, `Shop Now`).

3. **Our Signature Collections (`src/components/home/SignatureCollections.tsx`)**
   - Horizontal scrollable category cards (`Living Room`, `Bedroom`, `Workspace`, `Dining Room`, `Lounge & Accent`) using local assets (`/images/Group 2.png`, `/images/Frame 40.png`, `/images/Frame 39.png`, `/images/Rectangle 14.png`), interactive previous/next arrow controls, and circular `↗` hover badges.

4. **Featured Craft (`src/components/home/FeaturedCraft.tsx`)**
   - Asymmetric two-column editorial layout pairing `/images/Rectangle 14.png` and `/images/Rectangle 15.png` with an interactive 3-dot slide selector, story copy (`Where Craft Meets Luxury`), and `Shop Now` CTA.

5. **New This Season (`src/components/home/NewSeason.tsx` & `ProductCard.tsx`)**
   - Responsive 3×2 product grid on warm `#F2EDE7` cards with hover-only circular bag actions and studio RGBA product cutouts from `public/images/`:
     - *Cloud Sofa* (`$50.00`) — `/images/34721758_78 1.png`
     - *Marble Dining Table* (`$70.00`) — `/images/20710 1.png`
     - *Lounge Chair* (`$30.00`) — `/images/6795850_16116 1.png`
     - *Oak Bed Frame* (`$20.00`) — `/images/53942 1.png`
     - *Coffee Table* (`$40.00`) — `/images/1062 1.png`
     - *Aurora Bookshelf* (`$80.00`) — `/images/160394 1.png`

6. **Featured Product Showcase (`src/components/home/FeaturedShowcase.tsx`)**
   - Full-width atmospheric interior with interactive furniture hotspots (`Sora Armchair`, `Nori Side Table`, `Vero Lounge Seat`) that animate and update the floating product card.

7. **Materials (`src/components/home/Materials.tsx`)**
   - Warm `#F6F4F0` band featuring four selectable material swatches (*Belgian Bouclé*, *Smoked Walnut*, *Veined Travertine*, *European White Oak*) paired with editorial copy (`Crafted From The Finest Materials`).

8. **Interior Gallery (`src/components/home/InteriorGallery.tsx`)**
   - Balanced asymmetric 4-image collage (`/images/Rectangle 20.png`, `/images/Rectangle 21.png`, `/images/Rectangle 21 (1).png`, `/images/Rectangle 22.png`) with directional scroll reveals.

9. **Brand Showcase (`src/components/home/BrandShowcase.tsx`)**
   - Full-width oversized `ZERONA` serif display typography resting above the footer.

10. **Footer (`src/components/shared/footer/Footer.tsx`)**
    - Structured four-column top row (`Location`, `Contact`, `Email`, `Stay Connected` newsletter form) and bottom bar with social links, copyright, and legal links.

### Coming Soon & Not Found (`/coming-soon`, `*`)
Implemented in `src/components/not-found/NotFoundPage.tsx` and rendered by `src/app/coming-soon/page.tsx` and `src/app/not-found.tsx`, using `<Navbar variant="dark" />`.

---

## Tech Stack

| Package | Version | Purpose |
| --- | --- | --- |
| Next.js | `16.4.6` | App Router, `next/image`, `next/font/google`, Turbopack |
| React / React DOM | `19.3.0` | UI rendering |
| TypeScript | `^5` | Strict type checking (`@/*` path alias) |
| Tailwind CSS | `4.3.3` | Utility styling via `@tailwindcss/turbopack` |
| Motion (`motion/react`) | `^14.14.0` | Scroll-triggered section & interactive transitions |
| Lucide React | `^1.73.0` | Navigation, search, bag, and arrow icons |
| ESLint | `^9` | `eslint-config-next` (`core-web-vitals` + `typescript`) |

---

## Project Structure

```text
public/
└── images/                         # Hero, collections, craft, gallery & RGBA product cutouts
src/
├── app/
│   ├── coming-soon/page.tsx        # Coming Soon route
│   ├── globals.css                 # Tailwind CSS v4 & font theme variables
│   ├── layout.tsx                  # Root layout & Google Fonts (Plus Jakarta Sans, Cormorant Garamond)
│   ├── not-found.tsx               # Not Found route
│   └── page.tsx                    # Homepage entry route (/)
└── components/
    ├── home/
    │   ├── data/furnitureData.ts   # Structured data for collections, products, hotspots, materials & gallery
    │   ├── motion/
    │   │   ├── MotionProvider.tsx  # MotionConfig with reducedMotion="user"
    │   │   └── variants.ts         # Shared Motion variants & LUXURY_EASE presets
    │   ├── BrandShowcase.tsx
    │   ├── FeaturedCraft.tsx
    │   ├── FeaturedShowcase.tsx
    │   ├── Hero.tsx
    │   ├── HomePage.tsx
    │   ├── InteriorGallery.tsx
    │   ├── Materials.tsx
    │   ├── NewSeason.tsx
    │   ├── ProductCard.tsx
    │   └── SignatureCollections.tsx
    ├── not-found/                  # Coming Soon / Not Found page components
    └── shared/
        ├── footer/                 # Shared Footer & FooterColumns
        └── navbar/                 # Shared Navbar & NavbarActions
```

---

## Routes

| Route | Component | Rendering | Notes |
| --- | --- | --- | --- |
| `/` | `HomePage` | Static | Main ZERONA furniture landing page |
| `/coming-soon` | `NotFoundPage` | Static | Placeholder destination for secondary links |
| `*` | `NotFound` (`src/app/not-found.tsx`) | Static | Renders `NotFoundPage` for unmatched routes |

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20.9.0` (verified on `v24.15.0`)
- **Bun** `1.3.12` (declared `packageManager`) or **npm**

### Install & Run Locally

```bash
# Install dependencies
bun install

# Start development server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle with Node.js & Turbopack |
| `npm run start` | Serve the production build (run `build` first) |
| `bun run lint` | Run ESLint across the repository |
| `bunx tsc --noEmit` | Run TypeScript type checking without emitting files |

---

## Styling & Configuration Notes

- **Fonts (`src/app/layout.tsx` & `src/app/globals.css`):** Loads `Plus_Jakarta_Sans` (`--font-sans`) and `Cormorant_Garamond` (`--font-serif`) via `next/font/google` and maps them in Tailwind v4 `@theme inline`.
- **Palette:** Clean `#FFFFFF` primary canvas, `#F2EDE7` product cards, `#F6F4F0` materials surface, `#1A1A1A` primary ink, and `#6E6C68` muted copy.
- **Next.js Config (`next.config.ts`):** Enables `cacheComponents: true`, `partialPrefetching: true`, `@tailwindcss/turbopack` CSS loader rules, and `images.remotePatterns` for `images.unsplash.com`.
