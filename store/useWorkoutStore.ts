import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Exercise, WorkoutSession, Log, ActiveWorkoutState, RestTimerConfig, SetTemplate } from '@/types';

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
 * - activeWorkout: Current workout session state with pre-defined sets.
 * - Actions: Encapsulate all state mutations (CRUD).
 */
import { INITIAL_WORKOUTS, EXERCISE_DATABASE } from '@/constants/initial-data';

interface WorkoutState {
    hasHydrated: boolean;
    exerciseDatabase: Record<string, Exercise>;
    workoutPlans: WorkoutSession[];
    logs: Log[];

    // Active workout session (Strong-style)
    activeWorkout: ActiveWorkoutState | null;

    // Rest timer config
    restTimerConfig: RestTimerConfig;

    // Actions
    setHasHydrated: (state: boolean) => void;
    resetToDefaults: () => void;
    swapExercise: (workoutId: string, slotId: string, newExerciseId: string) => void;
    updateExercise: (id: string, data: Partial<Exercise>) => void;
    logSet: (log: Log) => void;
    deleteLog: (logId: string) => void;

    // New actions for Strong-style UX
    startWorkout: (workoutId: string) => void;
    endWorkout: () => void;
    completeSet: (slotId: string, setNumber: number, weight: number, reps: number, rir?: number) => void;
    uncompleteSet: (slotId: string, setNumber: number) => void;
    updateSetValues: (slotId: string, setNumber: number, weight?: number, reps?: number) => void;
    setRestTimer: (seconds: number) => void;
    clearRestTimer: () => void;
    updateRestTimerConfig: (config: Partial<RestTimerConfig>) => void;

    // History helpers
    getExerciseHistory: (exerciseId: string, workoutId: string) => { setNumber: number; weight: number; reps: number }[];
    getLastWorkoutDate: (exerciseId: string) => number | null;
    getWorkoutDates: () => Date[];
    getLogsByDate: (date: Date) => Log[];

    // Data import/export
    getLogs: () => Log[];
    importLogs: (logs: Log[], merge?: boolean) => void;
}

export const useWorkoutStore = create<WorkoutState>()(
    persist(
        (set, get) => ({
            hasHydrated: false,
            exerciseDatabase: EXERCISE_DATABASE,
            workoutPlans: INITIAL_WORKOUTS,
            logs: [],
            activeWorkout: null,
            restTimerConfig: {
                defaultSeconds: 90,
                autoStart: true,
                soundEnabled: true,
            },

            setHasHydrated: (state) => set({ hasHydrated: state }),

            resetToDefaults: () => {
                set({
                    exerciseDatabase: EXERCISE_DATABASE,
                    workoutPlans: INITIAL_WORKOUTS,
                    logs: [],
                    activeWorkout: null,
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
            },

            // Initialize a workout session with pre-defined sets
            startWorkout: (workoutId) => {
                const { workoutPlans } = get();
                const plan = workoutPlans.find(p => p.id === workoutId);
                if (!plan) return;

                const sets: { [slotId: string]: SetTemplate[] } = {};

                plan.exercises.forEach(slot => {
                    sets[slot.slotId] = Array.from({ length: slot.targetSets }, (_, i) => ({
                        setNumber: i + 1,
                        targetReps: slot.targetReps,
                        completed: false,
                    }));
                });

                set({
                    activeWorkout: {
                        workoutId,
                        startTime: Date.now(),
                        currentExerciseIndex: 0,
                        sets,
                    }
                });
            },

            endWorkout: () => {
                set({ activeWorkout: null });
            },

            completeSet: (slotId, setNumber, weight, reps, rir) => {
                const { activeWorkout, workoutPlans, exerciseDatabase, logs } = get();
                if (!activeWorkout) return;

                const plan = workoutPlans.find(p => p.id === activeWorkout.workoutId);
                if (!plan) return;

                const slot = plan.exercises.find(s => s.slotId === slotId);
                if (!slot) return;
                if (!activeWorkout.sets[slotId]) return; // Guard against undefined

                // Update the set template
                const updatedSets = { ...activeWorkout.sets };
                updatedSets[slotId] = updatedSets[slotId].map(s =>
                    s.setNumber === setNumber
                        ? { ...s, completed: true, weight, reps, rir }
                        : s
                );

                // Create a log entry
                const newLog: Log = {
                    id: crypto.randomUUID(),
                    date: Date.now(),
                    workoutId: activeWorkout.workoutId,
                    exerciseId: slot.primaryExerciseId,
                    setNumber,
                    weight,
                    reps,
                    rir: rir || 0,
                };

                set({
                    activeWorkout: { ...activeWorkout, sets: updatedSets },
                    logs: [...logs, newLog],
                });
            },

            uncompleteSet: (slotId, setNumber) => {
                const { activeWorkout, logs } = get();
                if (!activeWorkout) return;
                if (!activeWorkout.sets[slotId]) return; // Guard against undefined

                // Update the set template
                const updatedSets = { ...activeWorkout.sets };
                updatedSets[slotId] = updatedSets[slotId].map(s =>
                    s.setNumber === setNumber
                        ? { ...s, completed: false, weight: undefined, reps: undefined, rir: undefined }
                        : s
                );

                // Remove the corresponding log (most recent matching entry)
                const today = new Date().toDateString();
                const logsToKeep = [...logs];
                const indexToRemove = logsToKeep.findLastIndex(l =>
                    l.workoutId === activeWorkout.workoutId &&
                    l.setNumber === setNumber &&
                    new Date(l.date).toDateString() === today
                );

                if (indexToRemove >= 0) {
                    logsToKeep.splice(indexToRemove, 1);
                }

                set({
                    activeWorkout: { ...activeWorkout, sets: updatedSets },
                    logs: logsToKeep,
                });
            },

            updateSetValues: (slotId, setNumber, weight, reps) => {
                const { activeWorkout } = get();
                if (!activeWorkout) return;
                if (!activeWorkout.sets[slotId]) return; // Guard against undefined

                const updatedSets = { ...activeWorkout.sets };
                updatedSets[slotId] = updatedSets[slotId].map(s =>
                    s.setNumber === setNumber
                        ? { ...s, weight: weight ?? s.weight, reps: reps ?? s.reps }
                        : s
                );

                set({
                    activeWorkout: { ...activeWorkout, sets: updatedSets },
                });
            },

            setRestTimer: (seconds) => {
                const { activeWorkout } = get();
                if (!activeWorkout) return;

                set({
                    activeWorkout: {
                        ...activeWorkout,
                        restTimerEndTime: Date.now() + (seconds * 1000),
                    },
                });
            },

            clearRestTimer: () => {
                const { activeWorkout } = get();
                if (!activeWorkout) return;

                set({
                    activeWorkout: {
                        ...activeWorkout,
                        restTimerEndTime: undefined,
                    },
                });
            },

            updateRestTimerConfig: (config) => {
                set((state) => ({
                    restTimerConfig: { ...state.restTimerConfig, ...config },
                }));
            },

            // Get the history for an exercise from the last workout
            getExerciseHistory: (exerciseId, workoutId) => {
                const { logs } = get();

                // Get all logs for this exercise, sorted by date descending
                const exerciseLogs = logs
                    .filter(l => l.exerciseId === exerciseId && l.workoutId === workoutId)
                    .sort((a, b) => b.date - a.date);

                if (exerciseLogs.length === 0) return [];

                // Get the last workout session's date  
                const lastSessionDate = new Date(exerciseLogs[0].date).toDateString();
                const today = new Date().toDateString();

                // Strategy: 
                // 1. Try to get logs from a previous day (not today) - ideal for comparison
                // 2. If no previous day exists, use the most recent session (even if today) as reference
                let targetDate = lastSessionDate;

                if (lastSessionDate === today) {
                    // Find the most recent session before today
                    const previousLog = exerciseLogs.find(l =>
                        new Date(l.date).toDateString() !== today
                    );
                    if (previousLog) {
                        targetDate = new Date(previousLog.date).toDateString();
                    } else {
                        // No previous day history - use most recent logs as reference
                        // This helps users see their recent sets even on first workout
                        targetDate = lastSessionDate;
                    }
                }

                // Get all logs from that session
                return exerciseLogs
                    .filter(l => new Date(l.date).toDateString() === targetDate)
                    .sort((a, b) => a.setNumber - b.setNumber)
                    .map(l => ({
                        setNumber: l.setNumber,
                        weight: l.weight,
                        reps: l.reps,
                    }));
            },

            getLastWorkoutDate: (exerciseId) => {
                const { logs } = get();
                const today = new Date().toDateString();

                const previousLog = logs
                    .filter(l => l.exerciseId === exerciseId)
                    .filter(l => new Date(l.date).toDateString() !== today)
                    .sort((a, b) => b.date - a.date)[0];

                return previousLog?.date ?? null;
            },

            // Get all unique dates that have workouts
            getWorkoutDates: () => {
                const { logs } = get();
                const uniqueDates = new Set<string>();
                logs.forEach(log => {
                    uniqueDates.add(new Date(log.date).toDateString());
                });
                return Array.from(uniqueDates).map(d => new Date(d));
            },

            // Get all logs for a specific date
            getLogsByDate: (date: Date) => {
                const { logs } = get();
                const targetDateStr = date.toDateString();
                return logs.filter(l => new Date(l.date).toDateString() === targetDateStr);
            },

            // Get all logs for export
            getLogs: () => {
                return get().logs;
            },

            // Import logs from backup
            importLogs: (newLogs, merge = false) => {
                set((state) => ({
                    logs: merge
                        ? [...state.logs, ...newLogs.filter(nl => !state.logs.some(l => l.id === nl.id))]
                        : newLogs,
                }));
            },
        }),
        {
            name: 'workout-storage',
            storage: createJSONStorage(() => localStorage),
            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated(true);
            },
        }
    )
);
