"use client"

/**
 * Workout Day Report Component
 * 
 * Modal that displays detailed workout information for a selected date.
 * Shows: workout name, all exercises with sets, reps, and weights.
 */

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { useWorkoutStore } from "@/store/useWorkoutStore"
import { Log } from "@/types"

interface WorkoutDayReportProps {
    date: Date | null
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function WorkoutDayReport({ date, open, onOpenChange }: WorkoutDayReportProps) {
    const { getLogsByDate, exerciseDatabase, workoutPlans } = useWorkoutStore()

    if (!date) return null

    const logs = getLogsByDate(date)

    // Group logs by workout and exercise
    const groupedByWorkout: Record<string, Log[]> = {}
    logs.forEach(log => {
        if (!groupedByWorkout[log.workoutId]) {
            groupedByWorkout[log.workoutId] = []
        }
        groupedByWorkout[log.workoutId].push(log)
    })

    const formatDate = (d: Date) => {
        return d.toLocaleDateString('pt-BR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        })
    }

    const getWorkoutName = (workoutId: string) => {
        const plan = workoutPlans.find(p => p.id === workoutId)
        return plan?.name ?? workoutId
    }

    const getExerciseName = (exerciseId: string) => {
        return exerciseDatabase[exerciseId]?.name ?? exerciseId
    }

    // Group logs by exercise within each workout
    const groupLogsByExercise = (workoutLogs: Log[]) => {
        const byExercise: Record<string, Log[]> = {}
        workoutLogs.forEach(log => {
            if (!byExercise[log.exerciseId]) {
                byExercise[log.exerciseId] = []
            }
            byExercise[log.exerciseId].push(log)
        })
        // Sort each exercise's logs by set number
        Object.values(byExercise).forEach(logs => {
            logs.sort((a, b) => a.setNumber - b.setNumber)
        })
        return byExercise
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-xl">📋 Relatório do Treino</DialogTitle>
                    <DialogDescription className="text-base capitalize">
                        {formatDate(date)}
                    </DialogDescription>
                </DialogHeader>

                {Object.keys(groupedByWorkout).length === 0 ? (
                    <div className="py-8 text-center text-muted-foreground">
                        Nenhum treino registrado neste dia.
                    </div>
                ) : (
                    <div className="space-y-6 mt-4">
                        {Object.entries(groupedByWorkout).map(([workoutId, workoutLogs]) => {
                            const byExercise = groupLogsByExercise(workoutLogs)

                            return (
                                <div key={workoutId} className="space-y-4">
                                    <h3 className="text-lg font-bold text-primary border-b pb-2">
                                        🏋️ {getWorkoutName(workoutId)}
                                    </h3>

                                    {Object.entries(byExercise).map(([exerciseId, exerciseLogs]) => (
                                        <div key={exerciseId} className="bg-slate-50 dark:bg-slate-900 rounded-lg p-4">
                                            <h4 className="font-semibold text-sm mb-3 text-slate-700 dark:text-slate-300">
                                                {getExerciseName(exerciseId)}
                                            </h4>
                                            <table className="w-full text-sm">
                                                <thead>
                                                    <tr className="text-muted-foreground border-b">
                                                        <th className="text-left py-2 font-medium">Set</th>
                                                        <th className="text-center py-2 font-medium">Reps</th>
                                                        <th className="text-center py-2 font-medium">Peso (kg)</th>
                                                        <th className="text-center py-2 font-medium">RIR</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {exerciseLogs.map((log) => (
                                                        <tr key={log.id} className="border-b border-slate-200 dark:border-slate-700 last:border-0">
                                                            <td className="py-2 text-left font-medium">{log.setNumber}</td>
                                                            <td className="py-2 text-center">{log.reps}</td>
                                                            <td className="py-2 text-center font-semibold">{log.weight}</td>
                                                            <td className="py-2 text-center text-muted-foreground">{log.rir}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    ))}
                                </div>
                            )
                        })}
                    </div>
                )}
            </DialogContent>
        </Dialog>
    )
}
