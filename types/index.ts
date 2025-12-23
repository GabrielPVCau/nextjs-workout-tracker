export type Exercise = {
    id: string;
    name: string;
    justification?: string;
    instructions: string;
    safety_notes: string; // "Como NÃO fazer"
    options: Exercise[]; // Substitutes
    video_url?: string;
};

export type WorkoutPlanExercise = {
    exerciseId: string;
    isPrimary: boolean; // True originally, but if user swaps, this might change in the session logic
    sets: number;
    reps_range: string;
    rir_target?: string;
    notes?: string;
    groupId: string; // Identifies which "slot" this belongs to (e.g., "First Exercise")
};

export type WorkoutSession = {
    id: string; // e.g., "upper_a"
    name: string;
    description: string;
    exercises: {
        slotId: string; // Unique ID for this slot in the workout (e.g., "slot_1")
        title: string; // "First Exercise (Warm-up...)"
        primaryExerciseId: string; // The currently selected exercise ID
        availableExerciseIds: string[]; // Options for this slot
        targetSets: number;
        targetReps: string;
        targetRir?: string;
        notes?: string;
    }[];
};

export type Log = {
    id: string;
    date: number; // Timestamp
    workoutId: string;
    exerciseId: string;
    setNumber: number;
    weight: number;
    reps: number;
    rir: number;
    painLevel?: number; // 0-10
};
