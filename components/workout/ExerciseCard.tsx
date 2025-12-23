"use client"

import { useState, useMemo } from "react"
import { useWorkoutStore } from "@/store/useWorkoutStore"
import { WorkoutSlot } from "@/types"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { ChevronDown, ChevronUp } from "lucide-react"
import { SafetyCallout } from "./SafetyCallout"
import { EditExerciseDialog } from "./EditExerciseDialog"
import { SwapDialog } from "./SwapDialog"
import { ExerciseMenu } from "./ExerciseMenu"
import { SetRow } from "./SetRow"
import { RestTimer } from "./RestTimer"

interface ExerciseCardProps {
    workoutId: string
    slot: WorkoutSlot
    exerciseIndex: number
    workoutType?: 'upper' | 'lower' | 'stretch'
}

export function ExerciseCard({ workoutId, slot, exerciseIndex, workoutType = 'upper' }: ExerciseCardProps) {
    const {
        exerciseDatabase,
        activeWorkout,
        completeSet,
        uncompleteSet,
        updateSetValues,
        getExerciseHistory,
        restTimerConfig,
    } = useWorkoutStore()

    const [isSwapOpen, setSwapOpen] = useState(false)
    const [isEditOpen, setEditOpen] = useState(false)
    const [showInstructions, setShowInstructions] = useState(false)
    const [showRestTimer, setShowRestTimer] = useState(false)

    const exercise = exerciseDatabase[slot.primaryExerciseId]
    if (!exercise) return <div className="p-4 text-red-500">Exercício não encontrado: {slot.primaryExerciseId}</div>

    // Get sets from active workout
    const sets = activeWorkout?.sets[slot.slotId] ?? []
    const completedSets = sets.filter(s => s.completed).length
    const totalSets = sets.length || slot.targetSets

    // Get history from last workout
    const history = useMemo(() =>
        getExerciseHistory(exercise.id, workoutId),
        [exercise.id, workoutId, getExerciseHistory]
    )

    const handleCompleteSet = (setNumber: number, weight: number, reps: number) => {
        completeSet(slot.slotId, setNumber, weight, reps)

        // Show rest timer if enabled
        if (restTimerConfig.autoStart) {
            setShowRestTimer(true)
        }
    }

    const handleUncompleteSet = (setNumber: number) => {
        uncompleteSet(slot.slotId, setNumber)
    }

    const handleValuesChange = (setNumber: number, weight?: number, reps?: number) => {
        updateSetValues(slot.slotId, setNumber, weight, reps)
    }

    // Has available swaps?
    const hasSwaps = slot.availableExerciseIds.length > 1

    return (
        <>
            <Card className="overflow-hidden">
                <CardHeader className="pb-3">
                    <div className="flex items-start gap-3">
                        {/* Exercise Number Badge */}
                        <div className={cn("exercise-number", workoutType)}>
                            {exerciseIndex + 1}
                        </div>

                        {/* Title and Meta */}
                        <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-semibold leading-tight truncate">
                                {exercise.name}
                            </h3>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs text-muted-foreground">
                                    {slot.targetSets} × {slot.targetReps}
                                </span>
                                {slot.targetRir && (
                                    <Badge variant="outline" className="text-[10px] h-4 px-1.5">
                                        RIR {slot.targetRir}
                                    </Badge>
                                )}
                                {completedSets > 0 && (
                                    <Badge variant="secondary" className="text-[10px] h-4 px-1.5 bg-[hsl(var(--success-soft))] text-[hsl(var(--success))]">
                                        {completedSets}/{totalSets} ✓
                                    </Badge>
                                )}
                            </div>
                        </div>

                        {/* Menu */}
                        <ExerciseMenu
                            onEdit={() => setEditOpen(true)}
                            onSwap={() => setSwapOpen(true)}
                            onToggleInstructions={() => setShowInstructions(!showInstructions)}
                            showInstructions={showInstructions}
                            hasHistory={history.length > 0}
                        />
                    </div>

                    {/* Justification (collapsible with instructions) */}
                    {showInstructions && exercise.justification && (
                        <p className="text-sm text-muted-foreground italic bg-muted/50 p-3 rounded-md mt-3 border-l-4 border-primary/50 animate-slide-down">
                            "{exercise.justification}"
                        </p>
                    )}
                </CardHeader>

                <CardContent className="space-y-4 pt-0">
                    {/* Safety Callout (collapsible) */}
                    <SafetyCallout text={exercise.safety_notes} />

                    {/* Instructions (collapsible) */}
                    {showInstructions && (
                        <div className="space-y-2 p-3 bg-muted/30 rounded-lg animate-slide-down">
                            <h4 className="text-sm font-medium">Como fazer:</h4>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                {exercise.instructions}
                            </p>
                            {slot.notes && (
                                <p className="text-sm font-medium text-amber-600 dark:text-amber-400">
                                    📝 {slot.notes}
                                </p>
                            )}
                        </div>
                    )}

                    {/* Swap Options Hint */}
                    {hasSwaps && !showInstructions && (
                        <button
                            type="button"
                            onClick={() => setSwapOpen(true)}
                            className="w-full text-left text-xs text-muted-foreground hover:text-foreground transition-colors p-2 rounded-md hover:bg-muted/50"
                        >
                            <span className="font-medium">Opções:</span>{" "}
                            {slot.availableExerciseIds
                                .filter(id => id !== exercise.id)
                                .slice(0, 2)
                                .map(id => exerciseDatabase[id]?.name)
                                .join(", ")}
                            {slot.availableExerciseIds.length > 3 && "..."}
                        </button>
                    )}

                    {/* Log Table (Strong Style) */}
                    <div className="log-table">
                        {/* Header */}
                        <div className="log-table-header">
                            <div className="text-center">SET</div>
                            <div className="text-center">ANTERIOR</div>
                            <div className="text-center">KG</div>
                            <div className="text-center">REPS</div>
                            <div className="text-center">✓</div>
                        </div>

                        {/* Rows */}
                        {(sets.length > 0 ? sets : Array.from({ length: slot.targetSets }, (_, i) => ({
                            setNumber: i + 1,
                            targetReps: slot.targetReps,
                            completed: false,
                            weight: undefined as number | undefined,
                            reps: undefined as number | undefined,
                        }))).map((set) => {
                            const historySet = history.find(h => h.setNumber === set.setNumber)

                            return (
                                <SetRow
                                    key={set.setNumber}
                                    setNumber={set.setNumber}
                                    previousWeight={historySet?.weight}
                                    previousReps={historySet?.reps}
                                    targetReps={slot.targetReps}
                                    completed={set.completed}
                                    weight={set.weight}
                                    reps={set.reps}
                                    onComplete={(weight, reps) => handleCompleteSet(set.setNumber, weight, reps)}
                                    onUncomplete={() => handleUncompleteSet(set.setNumber)}
                                    onValuesChange={(weight, reps) => handleValuesChange(set.setNumber, weight, reps)}
                                />
                            )
                        })}
                    </div>


                    {/* Target Reference */}
                    <div className="flex justify-between text-xs text-muted-foreground px-1">
                        <span>Meta: {slot.targetSets} sets × {slot.targetReps} reps</span>
                        {history.length > 0 && (
                            <span className="text-[hsl(var(--success))]">
                                Última vez: {history[0]?.weight}kg
                            </span>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Dialogs */}
            <SwapDialog
                open={isSwapOpen}
                onOpenChange={setSwapOpen}
                workoutId={workoutId}
                slotId={slot.slotId}
                currentExerciseId={slot.primaryExerciseId}
                availableIds={slot.availableExerciseIds}
            />

            <EditExerciseDialog
                open={isEditOpen}
                onOpenChange={setEditOpen}
                exerciseId={exercise.id}
            />

            <RestTimer
                isOpen={showRestTimer}
                onClose={() => setShowRestTimer(false)}
            />
        </>
    )
}
