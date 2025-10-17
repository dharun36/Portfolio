## Portfolio (Next.js App Router)

Professional portfolio built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, and GSAP.

### Tech Stack
- Next.js 15 (App Router) + React 19
- TypeScript
- Tailwind CSS
- Framer Motion + GSAP
- Radix UI + custom components

### Scripts
- dev: Run the development server
- build: Build the app for production
- start: Start the production server
- lint: Lint the codebase
- lint:fix: Lint and auto-fix
- typecheck: TypeScript checks without emitting
- format: Format the repository with Prettier

### Project Structure
```
my-next-app/
├─ app/                      # App Router routes and UI sections
│  ├─ api/                   # Route handlers (API)
│  ├─ components/            # Page-scoped components (about, certs, contact)
│  ├─ data/                  # JSON content used by pages
│  ├─ (sections)             # Top-level sections rendered in page.tsx
│  ├─ globals.css            # Global styles
│  └─ layout.tsx             # Root layout
├─ components/               # Shared, reusable UI components
│  ├─ motion-primitives/     # Animation primitives (infinite slider, etc.)
│  └─ ui/                    # UI building blocks (buttons, badges, etc.)
├─ lib/                      # Utilities
├─ public/                   # Static assets
├─ .eslintrc.json            # ESLint configuration
├─ .prettierrc.json          # Prettier configuration
└─ tsconfig.json             # TypeScript config and path aliases
```

### Conventions
- Import aliases: use `@/` for absolute imports (configured in `tsconfig.json`)
- Keep shared UI in `components/`, section-specific UI in `app/components/`
- Add tests and stories close to components when possible

### Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000 to view the site.

### Lint, Typecheck and Format

```bash
npm run lint
npm run typecheck
npm run format
```

### Deployment
Follow Next.js deployment docs or deploy to Vercel.
