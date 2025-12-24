"use client"

import { useWorkoutStore } from "@/store/useWorkoutStore"
import { ExerciseCard } from "@/components/workout/ExerciseCard"
import { Button } from "@/components/ui/button"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react"
import { useEffect, useState } from "react"
import Link from "next/link"

export default function WorkoutPage() {
    const params = useParams()
    const router = useRouter()
    const { workoutPlans, hasHydrated } = useWorkoutStore()
    const [mounted, setMounted] = useState(false)
    const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted || !hasHydrated) return <div className="p-8">Loading session...</div>

    const workoutId = params.id as string
    const plan = workoutPlans.find(p => p.id === workoutId)

    if (!plan) {
        return (
            <div className="p-8 text-center">
                <h2 className="text-xl font-bold">Workout Not Found</h2>
                <Button asChild className="mt-4">
                    <Link href="/">Back Home</Link>
                </Button>
            </div>
        )
    }

    const totalExercises = plan.exercises.length
    const currentSlot = plan.exercises[currentExerciseIndex]
    const isLastExercise = currentExerciseIndex === totalExercises - 1
    const isFirstExercise = currentExerciseIndex === 0

    const handleNextExercise = () => {
        if (!isLastExercise) {
            setCurrentExerciseIndex(prev => prev + 1)
            // Scroll to top when changing exercise
            window.scrollTo({ top: 0, behavior: 'smooth' })
        }
    }

    const handlePreviousExercise = () => {
        if (!isFirstExercise) {
            setCurrentExerciseIndex(prev => prev - 1)
            window.scrollTo({ top: 0, behavior: 'smooth' })
        }
    }

    const handleFinishWorkout = () => {
        router.push('/')
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
            {/* Header */}
            <header className="sticky top-0 z-10 border-b bg-white/80 px-4 py-3 backdrop-blur dark:bg-slate-900/80">
                <div className="mx-auto flex max-w-2xl items-center justify-between">
                    <Button variant="ghost" size="sm" onClick={() => router.back()}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Voltar
                    </Button>
                    <div className="text-center">
                        <h1 className="text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-white">
                            {plan.name}
                        </h1>
                        <p className="text-xs text-muted-foreground">
                            Exercício {currentExerciseIndex + 1} de {totalExercises}
                        </p>
                    </div>
                    <div className="w-16" /> {/* Spacer for centering */}
                </div>

                {/* Progress Bar */}
                <div className="mx-auto max-w-2xl mt-2">
                    <div className="h-1 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-primary transition-all duration-300"
                            style={{ width: `${((currentExerciseIndex + 1) / totalExercises) * 100}%` }}
                        />
                    </div>
                </div>
            </header>

            {/* Content */}
            <main className="mx-auto max-w-2xl p-4 space-y-6">
                <p className="text-sm text-slate-500 dark:text-slate-400 text-center mb-6">
                    {plan.description}
                </p>

                {/* Single Exercise Card */}
                <ExerciseCard
                    key={currentSlot.slotId}
                    workoutId={plan.id}
                    slot={currentSlot}
                />

                {/* Navigation Buttons */}
                <div className="pt-4 space-y-3">
                    {/* Previous / Next Row */}
                    <div className="flex gap-3">
                        {!isFirstExercise && (
                            <Button
                                variant="outline"
                                className="flex-1 h-12"
                                onClick={handlePreviousExercise}
                            >
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Anterior
                            </Button>
                        )}

                        {!isLastExercise ? (
                            <Button
                                className="flex-1 h-12 text-base"
                                onClick={handleNextExercise}
                            >
                                Próximo Exercício
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        ) : (
                            <Button
                                className="flex-1 h-14 text-lg bg-green-600 hover:bg-green-700"
                                size="lg"
                                onClick={handleFinishWorkout}
                            >
                                <CheckCircle2 className="mr-2 h-6 w-6" />
                                Finalizar Treino
                            </Button>
                        )}
                    </div>

                    <p className="text-center text-xs text-muted-foreground">
                        Os logs são salvos automaticamente ao adicionar cada série.
                    </p>
                </div>
            </main>
        </div>
    )
}

