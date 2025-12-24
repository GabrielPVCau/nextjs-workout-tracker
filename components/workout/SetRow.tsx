"use client"

import { useState, useEffect, useRef } from "react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface SetRowProps {
    setNumber: number
    previousWeight?: number
    previousReps?: number
    targetReps: string
    completed: boolean
    weight?: number
    reps?: number
    onComplete: (weight: number, reps: number) => void
    onUncomplete: () => void
    onValuesChange: (weight?: number, reps?: number) => void
}

export function SetRow({
    setNumber,
    previousWeight,
    previousReps,
    targetReps,
    completed,
    weight,
    reps,
    onComplete,
    onUncomplete,
    onValuesChange,
}: SetRowProps) {
    const [localWeight, setLocalWeight] = useState(weight?.toString() ?? "")
    const [localReps, setLocalReps] = useState(reps?.toString() ?? "")
    const weightInputRef = useRef<HTMLInputElement>(null)

    // Sync from props when they change externally
    useEffect(() => {
        if (weight !== undefined) setLocalWeight(weight.toString())
        if (reps !== undefined) setLocalReps(reps.toString())
    }, [weight, reps])

    // Auto-fill with previous values if empty and there's history
    useEffect(() => {
        if (!completed && localWeight === "" && previousWeight !== undefined) {
            setLocalWeight(previousWeight.toString())
        }
        if (!completed && localReps === "" && previousReps !== undefined) {
            setLocalReps(previousReps.toString())
        }
    }, [previousWeight, previousReps, completed])

    const handleComplete = () => {
        if (completed) {
            onUncomplete()
            return
        }

        const w = parseFloat(localWeight) || 0
        const r = parseInt(localReps) || 0

        if (r > 0) {
            onComplete(w, r)
        }
    }

    const handleWeightChange = (value: string) => {
        setLocalWeight(value)
        onValuesChange(parseFloat(value) || undefined, reps)
    }

    const handleRepsChange = (value: string) => {
        setLocalReps(value)
        onValuesChange(weight, parseInt(value) || undefined)
    }

    const hasPrevious = previousWeight !== undefined && previousReps !== undefined

    return (
        <div className={cn(
            "log-table-row",
            completed && "completed"
        )}>
            {/* Set Number */}
            <div className="flex items-center justify-center">
                <span className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold",
                    completed
                        ? "bg-[hsl(var(--set-complete))] text-white"
                        : "bg-[hsl(var(--set-pending))] text-white"
                )}>
                    {setNumber}
                </span>
            </div>

            {/* Previous (history reference) */}
            <div className="flex items-center justify-center">
                {hasPrevious ? (
                    <span className="previous-set">
                        {previousWeight} × {previousReps}
                    </span>
                ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                )}
            </div>

            {/* Weight Input */}
            <div className="flex items-center justify-center">
                <input
                    ref={weightInputRef}
                    type="number"
                    inputMode="decimal"
                    placeholder="kg"
                    className={cn(
                        "set-input",
                        completed && "bg-transparent border-transparent"
                    )}
                    value={localWeight}
                    onChange={(e) => handleWeightChange(e.target.value)}
                    disabled={completed}
                />
            </div>

            {/* Reps Input */}
            <div className="flex items-center justify-center">
                <input
                    type="number"
                    inputMode="numeric"
                    placeholder={targetReps.split("-")[0]}
                    className={cn(
                        "set-input",
                        completed && "bg-transparent border-transparent"
                    )}
                    value={localReps}
                    onChange={(e) => handleRepsChange(e.target.value)}
                    disabled={completed}
                />
            </div>

            {/* Complete Checkbox */}
            <div className="flex items-center justify-center">
                <button
                    type="button"
                    onClick={handleComplete}
                    className={cn(
                        "set-checkbox",
                        completed && "checked"
                    )}
                    disabled={!completed && !localReps}
                >
                    {completed && <Check className="h-4 w-4 text-white" />}
                </button>
            </div>
        </div>
    )
}
