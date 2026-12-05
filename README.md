# FreeGig Hub – Dynamic Freelance Marketplace UI

FreeGig Hub is a modular, mobile-first freelance marketplace web application built with **React 19**, **Strict TypeScript**, **Tailwind CSS v4**, **Zustand**, **React Hook Form**, and **Zod**, verified with **Vitest**, **Playwright**, and **GitHub Actions**.

## Live Demo

- **Production URL:** https://freegig-hub.vercel.app

## Features

- **Real-Time Search & Multi-Faceted Filtering:** Filter freelance listings live by search keyword, contract type (`hourly` vs. `fixed`), minimum/maximum budget range, experience level (`entry`, `intermediate`, `senior`), required skill tags, and saved/bookmarked status.
- **Role Switching (`Freelancer Mode` / `Client Mode`):** Switch roles from the top navigation bar to browse and submit proposals as a freelancer or publish new job listings directly to the marketplace feed as a client.
- **Validated Proposal Drawer:** Slide-over proposal form powered by `react-hook-form` and `@hookform/resolvers/zod` with field-level error feedback, proposed rate and delivery inputs, optional portfolio URL, and live proposal counter updates.
- **Persistent Client State (`Zustand`):** Persists jobs, bookmarked/saved gigs, submitted proposals, active role, and filter state to `localStorage` under `freegig-hub-storage-v1`.
- **Interactive Analytics Dashboard:** Displays active listings count, average hourly rate, average fixed budget, user activity, and skill demand breakdown bars.
- **Responsive Mobile-First Layout:** Collapsible filter controls on smaller viewports and multi-column desktop layouts.

## Architecture & Tech Stack

- **Frontend & Styling:** React 19, Strict TypeScript (`strict: true`), Tailwind CSS v4 (`@tailwindcss/vite`).
- **State Management:** Zustand (`persist` middleware) in `src/store/useMarketplaceStore.ts` with pure filtering logic in `getFilteredJobs`.
- **Schema & Form Validation:** Zod schemas in `src/schemas/proposalSchema.ts` paired with React Hook Form in `src/components/ProposalDrawer.tsx`.
- **Testing & CI:** Vitest with React Testing Library (`src/App.test.tsx`), Playwright E2E tests (`e2e/marketplace.spec.ts`), and GitHub Actions (`.github/workflows/ci.yml`).

## Project Structure

```text
freegig-hub/
├── .github/workflows/ci.yml
├── e2e/marketplace.spec.ts
├── public/favicon.svg
├── src/
│   ├── components/
│   │   ├── AnalyticsDashboard.tsx
│   │   ├── FilterSidebar.tsx
│   │   ├── JobCard.tsx
│   │   ├── Navbar.tsx
│   │   └── ProposalDrawer.tsx
│   ├── data/jobs.ts
│   ├── schemas/proposalSchema.ts
│   ├── store/useMarketplaceStore.ts
│   ├── test/setup.ts
│   ├── types/marketplace.ts
│   ├── App.tsx
│   ├── App.test.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── playwright.config.ts
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

Getting Started
Prerequisites
Node.js 20+ (Node.js 22 recommended) and npm

Installation
npm install

Development & Production Build

npm run dev
npm run lint
npm run build
npm run preview

Running Tests
Unit & Component Tests (Vitest)

npm test

End-to-End Tests (Playwright)

npx playwright install chromium
npm run test:e2e


CI Pipeline
The GitHub Actions workflow in .github/workflows/ci.yml runs on pushes and pull requests to main:

Installs dependencies cleanly via npm ci

Runs TypeScript typechecking via npm run lint

Runs Vitest unit/component tests via npm test

Installs Playwright Chromium and runs E2E tests via npm run test:e2e

Builds the production bundle via npm run build

