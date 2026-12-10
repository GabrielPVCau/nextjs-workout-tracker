<p align="right">
  <a href="README.md"><strong>🇺🇸 English</strong></a> · <a href="README.pt-BR.md">🇧🇷 Português</a>
</p>

# Next.js Workout Tracker

**Local-first workout tracking, structured training programs, calendar history, and JSON/Markdown export built with Next.js 16, React 19, TypeScript, Tailwind CSS, and Zustand.**

<p>
  <a href="https://github.com/GabrielPVCau/nextjs-workout-tracker/actions/workflows/ci.yml"><img src="https://github.com/GabrielPVCau/nextjs-workout-tracker/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <img src="https://img.shields.io/badge/Next.js-16.1-000000?style=flat&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19.2-61DAFB?style=flat&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Zustand-5.0-443E38?style=flat" alt="Zustand" />
</p>

---

## Architecture

```mermaid
flowchart LR
    UI["App Router Pages<br/>app/page.tsx · app/calendar · app/workout/[id]"] --> Components["Workout Components<br/>ExerciseCard · WorkoutDayReport · DataManagement"]
    Components --> Store["Zustand Store<br/>store/useWorkoutStore.ts"]
    Store --> Seed["Initial Programs<br/>constants/initial-data.ts"]
    Components --> Export["Import / Export<br/>lib/data-export.ts (JSON & Markdown)"]
    Store --> Local["Browser LocalStorage<br/>Local-first persistence"]
```

---

## Features

- **Structured Training Routines:** Preloaded workout programs and per-exercise tracking (`app/workout/[id]/page.tsx`, `components/workout/ExerciseCard.tsx`).
- **Calendar & Day Reports:** Visual workout calendar and daily summary reports (`app/calendar/page.tsx`, `components/workout/WorkoutDayReport.tsx`).
- **Local-First State:** Persistent client-side state powered by **Zustand** (`store/useWorkoutStore.ts`) with zero backend dependencies.
- **Data Portability:** Full import/export support for **JSON** backups and **Markdown** workout reports (`components/workout/DataManagement.tsx`, `lib/data-export.ts`).
- **Accessible UI:** Built with **Radix UI** primitives (`Dialog`, `DropdownMenu`, `ScrollArea`), **Tailwind CSS**, and **Lucide** icons.

---

## Project Structure

```text
nextjs-workout-tracker/
├── app/
│   ├── page.tsx                 # Main dashboard & program overview
│   ├── calendar/page.tsx        # Workout calendar & history view
│   └── workout/[id]/page.tsx    # Active workout session view
├── components/
│   └── workout/                 # ExerciseCard, DataManagement, WorkoutDayReport
├── constants/
│   └── initial-data.ts          # Default workout programs & exercises
├── lib/
│   └── data-export.ts           # JSON & Markdown import/export utilities
├── store/
│   └── useWorkoutStore.ts       # Zustand state management
├── types/                       # TypeScript domain types
└── package.json
```

---

## Quickstart

```bash
git clone https://github.com/GabrielPVCau/nextjs-workout-tracker.git
cd nextjs-workout-tracker
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Useful Scripts

- `npm run dev` — Start development server
- `npm run build` — Create production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
