# AI Context & Architecture Guide

## 1. Stack & Technology

- **Framework**: Next.js 15 (App Router).
- **Styling**: Tailwind CSS (v3 syntax).
- **State Management**: Zustand (+ `persist` middleware for LocalStorage).
- **Icons**: Lucide React.
- **UI Lib**: Shadcn UI (Radix primitives).

## 2. Directory Structure

```
treino-app/
├── app/
│   ├── page.tsx              # Main dashboard (Mode selection: Menu → Workout | Stretching | Facial)
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Design tokens & custom CSS
│   ├── calendar/
│   │   └── page.tsx          # Workout calendar view (shows training history by date)
│   └── workout/
│       └── [id]/
│           └── page.tsx      # Dynamic workout session page
├── components/
│   ├── ui/                   # Shadcn UI components
│   │   ├── alert.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   └── input.tsx
│   └── workout/              # Workout-specific components
│       ├── DataManagement.tsx     # Export/Import workout data (JSON)
│       ├── EditExerciseDialog.tsx # Edit exercise details dialog
│       ├── ExerciseCard.tsx       # Exercise logging card (Strong-style sets)
│       ├── ExerciseMenu.tsx       # Exercise options dropdown
│       ├── RestTimer.tsx          # Rest timer between sets
│       ├── SafetyCallout.tsx      # Safety alerts for risky exercises
│       ├── SetRow.tsx             # Individual set row (Ant/Atual columns)
│       ├── SwapDialog.tsx         # Swap exercise dialog
│       └── WorkoutDayReport.tsx   # Detailed report for a workout day
├── constants/
│   └── initial-data.ts       # Static exercise database (Scoliosis + Standard workouts)
├── lib/
│   ├── data-export.ts        # Export/Import utilities (JSON validation)
│   └── utils.ts              # Utility helpers (cn function)
├── store/
│   └── useWorkoutStore.ts    # Central Zustand store (all state & actions)
└── types/
    └── index.ts              # TypeScript types (Exercise, Log, WorkoutSlot, etc.)
```

## 3. Types (Key Interfaces)

- **Exercise**: Exercise definition with id, name, instructions, safety_notes, options (substitutes).
- **WorkoutSlot**: Slot in a workout with primaryExerciseId, availableExerciseIds, targetSets, targetReps, targetRir.
- **WorkoutSession**: Workout plan with id, name, description, exercises (WorkoutSlot[]).
- **Log**: Set log entry (id, date, workoutId, exerciseId, setNumber, weight, reps, rir).
- **SetTemplate**: Pre-defined set for Strong-style logging (setNumber, targetReps, completed, weight, reps, rir).
- **ActiveWorkoutState**: Current workout session state with sets by slotId.
- **RestTimerConfig**: Timer settings (defaultSeconds, autoStart, soundEnabled).
- **ExerciseHistory**: Aggregated history for "Anterior" (last time) values.

## 4. Store Actions (useWorkoutStore)

- `resetToDefaults()`: Kill switch to restore from initial-data.ts.
- `startWorkout(workoutId)`: Initialize workout session with pre-defined sets.
- `endWorkout()`: Clear active workout.
- `completeSet(slotId, setNumber, weight, reps, rir)`: Log a set as completed.
- `uncompleteSet(slotId, setNumber)`: Undo set completion.
- `updateSetValues(slotId, setNumber, weight, reps)`: Update set values (Atual).
- `getExerciseHistory(exerciseId, workoutId)`: Get last workout's values (Anterior).
- `getWorkoutDates()`: Get all dates with workouts (for calendar).
- `getLogsByDate(date)`: Get logs for a specific date.
- `getLogs()`: Get all logs for export.
- `importLogs(logs, merge)`: Import logs from backup.
- `swapExercise(workoutId, slotId, newExerciseId)`: Swap to pre-approved substitute.
- `setRestTimer(seconds)` / `clearRestTimer()`: Rest timer control.

## 5. Business Rules (CRITICAL)

1. **Local-First / Zero Backend**: User data NEVER leaves the device. All persistence in `localStorage`.
2. **Orthopedic Safety**: App designed for Scoliosis/Double Crush.
   - Safety "Alerts" (Red Badges) are mandatory for risky exercises.
   - Swapping logic acts as a whitelist: Users can ONLY swap to pre-approved substitutions.
3. **Token Efficiency**: Keep components focused. Avoid over-engineering.
4. **Strong-Style Logging**: Pre-defined sets per exercise. Checkbox to mark complete.
5. **Anterior/Atual Pattern**: Show last workout values (read-only) vs current values (editable).

## 6. Key Features

- **Workout Categories**:
  - "Treino Hipertrofia" (Standard: std_upper_a, std_lower_a, std_upper_b, std_lower_b)
  - "Treino Hipertrofia para quem possui escoliose" (Scoliosis: upper_a, lower_a, upper_b, lower_b)
- **Next Workout Suggestion**: Badge shows next workout in rotation (based on last completed).
- **Calendar View**: View training history by date with detailed reports.
- **Export/Import**: Backup and restore workout logs as JSON files.
- **Rest Timer**: Auto-start timer after completing sets (configurable duration, sound).
- **Stretching Mode**: Static stretching exercises table (Chin Tucks, Y-W-T Raises, etc.).
- **Facial Exercises**: Separate category for facial exercises (Cheek Lift, Tongue Press).

## 7. Mode Selection Flow

`app/page.tsx` implements:

1. **Menu View**: Choose between workout categories, stretching, or facial exercises.
2. **List View**: Show available workouts in selected category.
3. **Workout View**: Active workout session with exercise cards.
4. **Navigation**: Home icon returns to menu. Calendar icon opens calendar view.
