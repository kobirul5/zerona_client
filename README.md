# Next.js Starter

A minimal Next.js App Router, React 19, TypeScript, and Tailwind CSS v4 starting point.

## Tech Stack

- **Next.js** (`16.4.6`) with App Router & Turbopack
- **React** (`19.3.0`)
- **TypeScript** (`^5`)
- **Tailwind CSS** (`4.3.3`) via `@tailwindcss/turbopack`
- **Motion** (`^14.14.0`) & **Lucide React** (`^1.73.0`)
- **ESLint** (`^9`) with `eslint-config-next`

## Project Structure

```text
public/
src/
├── app/
│   ├── coming-soon/page.tsx      # Coming Soon route
│   ├── globals.css               # Tailwind CSS v4 entry
│   ├── layout.tsx                # Root layout
│   ├── not-found.tsx             # Not Found route
│   └── page.tsx                  # Minimal homepage placeholder
└── components/
    ├── not-found/                # Preserved Coming Soon / Not Found components
    └── shared/                   # Preserved Navbar and Footer components
```

## Available Scripts

```bash
bun run dev     # Start the development server
bun run build   # Create a production build
bun run start   # Serve the production build
bun run lint    # Run ESLint
bunx tsc --noEmit
```
