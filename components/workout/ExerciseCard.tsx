"use client"

import { useState } from "react"
import { useWorkoutStore } from "@/store/useWorkoutStore"
import { Exercise, WorkoutSession } from "@/types"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ArrowRightLeft, Check, Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react"
import { SafetyCallout } from "./SafetyCallout"
import { EditExerciseDialog } from "./EditExerciseDialog"
import { SwapDialog } from "./SwapDialog"
import { Pencil } from "lucide-react"

interface ExerciseCardProps {
    workoutId: string
    slot: WorkoutSession['exercises'][0]
}

interface SetData {
    repsAtual: string
    kgAtual: string
    saved: boolean
}

function buildSetLogEntry(
    workoutId: string,
    exerciseId: string,
    setNumber: number,
    weight: number,
    reps: number
) {
    return {
        id: crypto.randomUUID(),
        date: Date.now(),
        workoutId,
        exerciseId,
        setNumber,
        weight,
        reps,
        rir: 0,
    }
}

export function ExerciseCard({ workoutId, slot }: ExerciseCardProps) {
    const { exerciseDatabase, logs, logSet, deleteLog } = useWorkoutStore()
    const [isSwapOpen, setSwapOpen] = useState(false)
    const [isEditOpen, setEditOpen] = useState(false)
    const [showDetails, setShowDetails] = useState(false)

    const exercise = exerciseDatabase[slot.primaryExerciseId]

    // Get ALL previous logs for this exercise (sorted by date, most recent first)
    const allLogs = logs
        .filter(l =>
            l.exerciseId === exercise?.id &&
            l.workoutId === workoutId
        )
        .sort((a, b) => b.date - a.date) // Most recent first

    // Get unique logs per setNumber (only the most recent one for each set)
    // This creates a map: setNumber -> most recent log for that set
    const latestLogPerSet = new Map<number, typeof allLogs[0]>()
    for (const log of allLogs) {
        if (!latestLogPerSet.has(log.setNumber)) {
            latestLogPerSet.set(log.setNumber, log)
        }
    }

    // Convert to array sorted by setNumber for display in "Anterior"
    const lastSessionLogs = Array.from(latestLogPerSet.values())
        .sort((a, b) => a.setNumber - b.setNumber)

    // Initialize sets based on targetSets - ALWAYS start empty
    const targetSets = slot.targetSets || 3
    const [sets, setSets] = useState<SetData[]>(() => {
        return Array.from({ length: targetSets }, () => ({
            repsAtual: "",
            kgAtual: "",
            saved: false
        }))
    })

    if (!exercise) return <div className="p-4 text-red-500">Exercise not found: {slot.primaryExerciseId}</div>

    const handleSaveSet = (setIndex: number) => {
        const setData = sets[setIndex]
        if (!setData.kgAtual || !setData.repsAtual) return

        logSet(
            buildSetLogEntry(
                workoutId,
                exercise.id,
                setIndex + 1,
                Number(setData.kgAtual),
                Number(setData.repsAtual)
            )
        )

        // Mark as saved
        setSets(prev => prev.map((set, i) =>
            i === setIndex ? { ...set, saved: true } : set
        ))
    }

    const updateSet = (setIndex: number, field: 'repsAtual' | 'kgAtual', value: string) => {
        setSets(prev => prev.map((set, i) =>
            i === setIndex ? { ...set, [field]: value, saved: false } : set
        ))
    }

    return (
        <Card className="scroll-mt-4">
            <CardHeader className="pb-2 pt-4 px-4">
                <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5 flex-1">
                        <div className="text-[10px] font-semibold text-primary uppercase tracking-wider">
                            {slot.title}
                        </div>
                        <CardTitle className="text-lg lg:text-xl leading-tight">{exercise.name}</CardTitle>
                    </div>
                    <div className="flex gap-0.5">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setEditOpen(true)} title="Editar">
                            <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setSwapOpen(true)} title="Trocar">
                            <ArrowRightLeft className="h-3.5 w-3.5" />
                        </Button>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="space-y-3 px-4 pb-4">

                {/* Safety Alert - Always visible, compact */}
                <SafetyCallout text={exercise.safety_notes} />

                {/* Expandable Details Section */}
                <button
                    type="button"
                    onClick={() => setShowDetails(!showDetails)}
                    className="w-full flex items-center justify-between px-2 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 rounded hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                    <span>📖 Ver instruções e opções</span>
                    {showDetails ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                </button>

                {showDetails && (
                    <div className="space-y-2 text-sm animate-slide-down">
                        {/* Justification */}
                        {exercise.justification && (
                            <p className="text-slate-600 dark:text-slate-400 text-xs bg-slate-50 dark:bg-slate-900 p-2 rounded border-l-2 border-primary/50">
                                &ldquo;{exercise.justification}&rdquo;
                            </p>
                        )}

                        {/* Instructions */}
                        <div>
                            <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Como fazer:</p>
                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                                {exercise.instructions}
                            </p>
                            {slot.notes && (
                                <p className="text-xs font-medium text-amber-600 dark:text-amber-400 mt-1">
                                    ⚠️ {slot.notes}
                                </p>
                            )}
                        </div>

                        {/* Options */}
                        {slot.availableExerciseIds.length > 1 && (
                            <div className="text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900 p-2 rounded">
                                <span className="font-medium">Opções: </span>
                                {slot.availableExerciseIds
                                    .filter(id => id !== exercise.id)
                                    .map(id => exerciseDatabase[id]?.name)
                                    .join(", ")}
                            </div>
                        )}
                    </div>
                )}

                {/* Logger Table - Compact */}
                <div className="rounded-lg border bg-slate-50/50 dark:bg-slate-950/50 overflow-hidden">
                    {/* Header */}
                    <div className="grid grid-cols-5 gap-1 border-b p-2 text-[10px] font-medium text-muted-foreground text-center uppercase">
                        <div>Set</div>
                        <div>Reps Ant.</div>
                        <div>Reps Atual</div>
                        <div>KG Ant.</div>
                        <div>KG Atual</div>
                    </div>

                    {/* Set Rows */}
                    <div className="divide-y">
                        {sets.map((set, i) => {
                            const setNumber = i + 1
                            const previousSet = latestLogPerSet.get(setNumber)
                            const isSaved = set.saved

                            return (
                                <div
                                    key={i}
                                    className={`grid grid-cols-5 gap-1 p-2 items-center text-center text-sm ${isSaved ? 'bg-green-50 dark:bg-green-900/20' : 'bg-white dark:bg-slate-900'}`}
                                >
                                    {/* Set Number */}
                                    <div className="font-bold text-slate-500">{i + 1}</div>

                                    {/* Reps Anterior (read-only) */}
                                    <div className="text-slate-400 text-xs">
                                        {previousSet?.reps ?? '-'}
                                    </div>

                                    {/* Reps Atual (editable) */}
                                    <input
                                        type="number"
                                        placeholder={slot.targetReps || "reps"}
                                        className="w-full rounded border p-1 text-center text-sm bg-white dark:bg-slate-800"
                                        value={set.repsAtual}
                                        onChange={e => updateSet(i, 'repsAtual', e.target.value)}
                                        onBlur={() => set.repsAtual && set.kgAtual && handleSaveSet(i)}
                                    />

                                    {/* KG Anterior (read-only) */}
                                    <div className="text-slate-400 text-xs">
                                        {previousSet?.weight ?? '-'}
                                    </div>

                                    {/* KG Atual (editable) */}
                                    <input
                                        type="number"
                                        placeholder="kg"
                                        className="w-full rounded border p-1 text-center text-sm bg-white dark:bg-slate-800"
                                        value={set.kgAtual}
                                        onChange={e => updateSet(i, 'kgAtual', e.target.value)}
                                        onBlur={() => set.repsAtual && set.kgAtual && handleSaveSet(i)}
                                    />
                                </div>
                            )
                        })}
                    </div>
                </div>

                <div className="flex justify-between text-xs text-muted-foreground px-1">
                    <span>Meta: {slot.targetSets} sets x {slot.targetReps} reps</span>
                    {slot.targetRir && <Badge variant="outline" className="text-[10px] h-5">RIR {slot.targetRir}</Badge>}
                </div>

            </CardContent>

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
        </Card>
    )
}
