# AI Context & Architecture Guide

## 1. Stack & Technology
- **Framework**: Next.js 15 (App Router).
- **Styling**: Tailwind CSS (v3 syntax, configured via v4 compilation).
- **State Management**: Zustand (+ `persist` middleware for LocalStorage).
- **Icons**: Lucide React.
- **UI Lib**: Shadcn UI (Radix primitives).

## 2. Directory Structure
- `app/`: Page router. `page.tsx` is the main dashboard (Vertical List).
- `store/useWorkoutStore.ts`: **Central Truth**. All state (Workouts, Exercises, Logs) lives here. No DB.
- `constants/initial-data.ts`: **Static Truth**. Contains the full orthopedic exercise database.
- `components/workout/`: specialized components (`ExerciseCard`, `EditExerciseDialog`).

## 3. Business Rules (CRITICAL)
1.  **Local-First / Zero Backend**: User data must NEVER leave the device. All persistence handles in `localStorage`.
2.  **Orthopedic Safety**: The app is designed for Scoliosis/Double Crush.
    - Safety "Alerts" (Red Badges) are mandatory for risky exercises.
    - Swapping logic acts as a whitelist: Users can ONLY swap to pre-approved substitutions.
3.  **Token Efficiency**: Keep components focused. Avoid over-engineering. Use standard HTML/CSS if Shadcn is overkill.

## 4. Key Logic
- **Mode Selection**: `app/page.tsx` decides between 'Hypertrophy' and 'Stretching' via local state filtering.
- **Data Reset**: `resetToDefaults()` in store is the "Kill Switch" to fix corrupted data or restore new updates from `initial-data.ts`.
