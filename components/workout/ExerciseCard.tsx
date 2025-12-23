"use client"

import { useState } from "react"
import { useWorkoutStore } from "@/store/useWorkoutStore"
import { Exercise, WorkoutSession } from "@/types"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input" // Need to Create standard Input? Or use default
import { Badge } from "@/components/ui/badge"
import { ArrowRightLeft, Check, Plus, Trash2 } from "lucide-react"
import { SafetyCallout } from "./SafetyCallout"
import { EditExerciseDialog } from "./EditExerciseDialog"
import { SwapDialog } from "./SwapDialog"
import { Pencil } from "lucide-react"

// Minimal inline Input component to avoid another file creation if not needed, 
// strictly we should use shadcn input but standard html input with tailwind is faster for now 
// if I want to save steps. Check task... I should probably create components/ui/input.tsx for consistency.
// I will just use standard input with className for speed in this file.

interface ExerciseCardProps {
    workoutId: string
    slot: WorkoutSession['exercises'][0]
}

export function ExerciseCard({ workoutId, slot }: ExerciseCardProps) {
    const { exerciseDatabase, logs, logSet, deleteLog } = useWorkoutStore()
    const [isSwapOpen, setSwapOpen] = useState(false)
    const [isEditOpen, setEditOpen] = useState(false)

    // Logger State
    const [weight, setWeight] = useState("")
    const [reps, setReps] = useState("")
    const [rir, setRir] = useState("")

    const exercise = exerciseDatabase[slot.primaryExerciseId]
    if (!exercise) return <div className="p-4 text-red-500">Exercise not found: {slot.primaryExerciseId}</div>

    // Filter logs for this specific exercise TODAY
    // In a real app we'd compare dates properly (start of day)
    const today = new Date().toDateString()
    const exerciseLogs = logs.filter(l =>
        l.exerciseId === exercise.id &&
        l.workoutId === workoutId &&
        new Date(l.date).toDateString() === today
    )

    const handleSave = () => {
        if (!weight || !reps) return // Basic validation

        logSet({
            id: crypto.randomUUID(),
            date: Date.now(),
            workoutId,
            exerciseId: exercise.id,
            setNumber: exerciseLogs.length + 1,
            weight: Number(weight),
            reps: Number(reps),
            rir: Number(rir) || 0,
        })

        // Optional: Clear inputs? Keep weight for next set?
        // setReps("") 
    }

    return (
        <Card className="scroll-mt-4">
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                        <div className="text-xs font-semibold text-primary uppercase tracking-wider">
                            {slot.title}
                        </div>
                        <CardTitle className="text-xl lg:text-2xl">{exercise.name}</CardTitle>
                    </div>
                    <div className="flex gap-1">
                        <Button variant="ghost" size="icon" onClick={() => setEditOpen(true)} title="Edit Text">
                            <Pencil className="h-4 w-4 text-muted-foreground" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => setSwapOpen(true)} title="Swap Exercise">
                            <ArrowRightLeft className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                {/* Justification - Only show if exists */}
                {exercise.justification && (
                    <p className="text-sm text-slate-600 dark:text-slate-400 italic bg-slate-100 dark:bg-slate-800 p-3 rounded-md mt-2 border-l-4 border-primary/50">
                        "{exercise.justification}"
                    </p>
                )}
            </CardHeader>

            <CardContent className="space-y-6">

                {/* Safety First */}
                <SafetyCallout text={exercise.safety_notes} />

                {/* Instructions */}
                <div className="space-y-2">
                    <h4 className="text-sm font-medium text-slate-900 dark:text-slate-100">Como fazer:</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {exercise.instructions}
                    </p>
                    {slot.notes && (
                        <p className="text-sm font-medium text-amber-600 dark:text-amber-400 mt-1">
                            Nota: {slot.notes}
                        </p>
                    )}
                </div>

                {/* Options / Swaps List */}
                {slot.availableExerciseIds.length > 1 && (
                    <div className="rounded-md bg-slate-100 p-3 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                        <span className="font-semibold text-slate-900 dark:text-slate-200">Opções: </span>
                        {slot.availableExerciseIds
                            .filter(id => id !== exercise.id)
                            .map(id => exerciseDatabase[id]?.name)
                            .join(", ")}
                    </div>
                )}

                {/* Logger */}
                <div className="rounded-lg border bg-slate-50/50 dark:bg-slate-950/50">
                    <div className="grid grid-cols-4 gap-2 border-b p-3 text-xs font-medium text-muted-foreground text-center">
                        <div>KG</div>
                        <div>REPS</div>
                        <div>RIR</div>
                        <div>AÇÃO</div>
                    </div>

                    {/* History Rows */}
                    <div className="divide-y">
                        {exerciseLogs.map((log, i) => (
                            <div key={log.id} className="grid grid-cols-4 gap-2 p-3 items-center text-center text-sm">
                                <div className="font-medium">{log.weight}</div>
                                <div>{log.reps}</div>
                                <div className="text-slate-500">{log.rir}</div>
                                <div className="flex justify-center">
                                    <Button variant="ghost" size="icon" className="h-6 w-6 text-red-400 hover:text-red-600" onClick={() => deleteLog(log.id)}>
                                        <Trash2 className="h-3 w-3" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Input Row */}
                    <div className="grid grid-cols-4 gap-2 p-3 items-center bg-white dark:bg-slate-900 border-t">
                        <input
                            type="number"
                            placeholder="kg"
                            className="w-full rounded border p-1 text-center text-sm"
                            value={weight}
                            onChange={e => setWeight(e.target.value)}
                        />
                        <input
                            type="number"
                            placeholder="reps"
                            className="w-full rounded border p-1 text-center text-sm"
                            value={reps}
                            onChange={e => setReps(e.target.value)}
                        />
                        <input
                            type="number"
                            placeholder="rir"
                            className="w-full rounded border p-1 text-center text-sm"
                            value={rir}
                            onChange={e => setRir(e.target.value)}
                        />
                        <Button size="sm" onClick={handleSave} className="h-8 w-full px-0">
                            <Check className="h-4 w-4" />
                        </Button>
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
