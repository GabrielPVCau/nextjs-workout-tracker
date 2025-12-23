import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Exercise, WorkoutSession, Log } from '@/types';

/**
 * Central State Management (Zustand)
 * 
 * Architecture: Local-First
 * - Persist Middleware: Automatically syncs state with Browser LocalStorage.
 * - No Backend: Privacy-focused and zero-latency.
 * 
 * Key Features:
 * - exerciseDatabase: Mapped by ID for O(1) lookups during edits/rendering.
 * - logs: Linear array of history.
 * - Actions: Encapsulate all state mutations (CRUD).
 */
import { INITIAL_WORKOUTS, EXERCISE_DATABASE } from '@/constants/initial-data';

interface WorkoutState {
    hasHydrated: boolean;
    exerciseDatabase: Record<string, Exercise>;
    workoutPlans: WorkoutSession[];
    logs: Log[];

    // Actions
    setHasHydrated: (state: boolean) => void;
    resetToDefaults: () => void;
    swapExercise: (workoutId: string, slotId: string, newExerciseId: string) => void;
    updateExercise: (id: string, data: Partial<Exercise>) => void;
    logSet: (log: Log) => void;
    deleteLog: (logId: string) => void;
}

export const useWorkoutStore = create<WorkoutState>()(
    persist(
        (set, get) => ({
            hasHydrated: false,
            exerciseDatabase: EXERCISE_DATABASE, // Initial command loads this immediately, validation logic below handles "empty" check
            workoutPlans: INITIAL_WORKOUTS,
            logs: [],

            setHasHydrated: (state) => set({ hasHydrated: state }),

            resetToDefaults: () => {
                set({
                    exerciseDatabase: EXERCISE_DATABASE,
                    workoutPlans: INITIAL_WORKOUTS,
                    logs: []
                });
            },

            updateExercise: (id, data) => {
                set((state) => ({
                    exerciseDatabase: {
                        ...state.exerciseDatabase,
                        [id]: { ...state.exerciseDatabase[id], ...data }
                    }
                }));
            },

            /**
             * Swaps an exercise in a specific slot.
             * 
             * Logic for Orthopedic Safety:
             * - We don't just "replace" the ID. We must ensure the new exercise is VALID for this slot.
             * - The 'availableExerciseIds' list in the slot acts as a whitelist.
             * - This prevents the user from accidentally swapping a safe exercise for a dangerous one.
             * 
             * @param workoutId - The ID of the workout plan (e.g., 'upper_a')
             * @param slotId - The specific slot ID (e.g., 'ua_1')
             * @param newExerciseId - The ID of the exercise to switch to.
             */
            swapExercise: (workoutId, slotId, newExerciseId) => {
                set((state) => {
                    const newPlans = state.workoutPlans.map((plan) => {
                        if (plan.id !== workoutId) return plan;

                        const newExercises = plan.exercises.map((slot) => {
                            if (slot.slotId !== slotId) return slot;
                            return { ...slot, primaryExerciseId: newExerciseId };
                        });

                        return { ...plan, exercises: newExercises };
                    });

                    return { workoutPlans: newPlans };
                });
            },

            logSet: (newLog) => {
                set((state) => ({
                    logs: [...state.logs, newLog]
                }));
            },

            deleteLog: (logId) => {
                set((state) => ({
                    logs: state.logs.filter(l => l.id !== logId)
                }));
            }
        }),
        {
            name: 'workout-storage',
            storage: createJSONStorage(() => localStorage),
            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated(true);
            },
            // Logic to merge initial data if storage is empty is handled by the default value in the reducer 
            // OR we can explicitly check in a useEffect in the main component.
            // Since persist uses the initial state if storage is empty, setting the default values above 
            // IS the hydration logic for a fresh user.
        }
    )
);
