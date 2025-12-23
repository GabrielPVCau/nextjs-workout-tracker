"use client"

import { useWorkoutStore } from "@/store/useWorkoutStore"
import { ExerciseCard } from "@/components/workout/ExerciseCard"
import { Button } from "@/components/ui/button"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, CheckCircle2, Clock } from "lucide-react"
import { useEffect, useState, useMemo } from "react"
import Link from "next/link"

export default function WorkoutPage() {
    const params = useParams()
    const router = useRouter()
    const {
        workoutPlans,
        hasHydrated,
        activeWorkout,
        startWorkout,
        endWorkout
    } = useWorkoutStore()
    const [mounted, setMounted] = useState(false)
    const [elapsedTime, setElapsedTime] = useState(0)

    useEffect(() => {
        setMounted(true)
    }, [])

    const workoutId = params.id as string
    const plan = workoutPlans.find(p => p.id === workoutId)

    // Start workout session when page loads
    useEffect(() => {
        if (mounted && hasHydrated && plan && !activeWorkout) {
            startWorkout(workoutId)
        }
    }, [mounted, hasHydrated, plan, activeWorkout, workoutId, startWorkout])

    // Timer for elapsed time
    useEffect(() => {
        if (!activeWorkout) return

        const interval = setInterval(() => {
            setElapsedTime(Math.floor((Date.now() - activeWorkout.startTime) / 1000))
        }, 1000)

        return () => clearInterval(interval)
    }, [activeWorkout])

    if (!mounted || !hasHydrated) return <div className="p-8 text-center">Carregando sessão...</div>

    if (!plan) {
        return (
            <div className="p-8 text-center">
                <h2 className="text-xl font-bold">Treino não encontrado</h2>
                <Button asChild className="mt-4">
                    <Link href="/">Voltar ao Início</Link>
                </Button>
            </div>
        )
    }

    // Calculate progress
    const totalSets = plan.exercises.reduce((acc, ex) => acc + ex.targetSets, 0)
    const completedSets = activeWorkout
        ? Object.values(activeWorkout.sets).flat().filter(s => s.completed).length
        : 0
    const progress = totalSets > 0 ? (completedSets / totalSets) * 100 : 0

    // Determine workout type for coloring
    const getWorkoutType = (id: string): 'upper' | 'lower' | 'stretch' => {
        if (id.includes('upper')) return 'upper'
        if (id.includes('lower')) return 'lower'
        if (id.includes('stretch')) return 'stretch'
        return 'upper'
    }
    const workoutType = getWorkoutType(plan.id)

    // Format elapsed time
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins}:${secs.toString().padStart(2, "0")}`
    }

    const handleFinish = () => {
        endWorkout()
        router.push('/')
    }

    const isComplete = progress === 100

    return (
        <div className="min-h-screen bg-background pb-24">
            {/* Sticky Header with Progress */}
            <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="mx-auto max-w-2xl">
                    {/* Top Bar */}
                    <div className="flex items-center justify-between px-4 py-3">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                                if (confirm("Tem certeza que deseja sair? O progresso será salvo.")) {
                                    router.push('/')
                                }
                            }}
                        >
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Sair
                        </Button>

                        <div className="text-center">
                            <h1 className="text-sm font-bold uppercase tracking-wide">
                                {plan.name.replace('WORKOUT ', 'W').replace(': ', ' - ')}
                            </h1>
                            <p className="text-xs text-muted-foreground">
                                {plan.description}
                            </p>
                        </div>

                        <div className="flex items-center gap-1 text-sm font-mono text-muted-foreground">
                            <Clock className="h-3.5 w-3.5" />
                            {formatTime(elapsedTime)}
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="px-4 pb-3">
                        <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                            <span>{completedSets} / {totalSets} sets completos</span>
                            <span>{Math.round(progress)}%</span>
                        </div>
                        <div className="progress-bar">
                            <div
                                className="progress-bar-fill"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                </div>
            </header>

            {/* Content */}
            <main className="mx-auto max-w-2xl p-4 space-y-4">
                {plan.exercises.map((slot, index) => (
                    <ExerciseCard
                        key={slot.slotId}
                        workoutId={plan.id}
                        slot={slot}
                        exerciseIndex={index}
                        workoutType={workoutType}
                    />
                ))}

                {/* Finish Button */}
                <div className="pt-4 pb-8">
                    <Button
                        className={`w-full h-14 text-lg ${isComplete ? 'animate-pulse-success' : ''}`}
                        size="lg"
                        onClick={handleFinish}
                        variant={isComplete ? "default" : "outline"}
                    >
                        <CheckCircle2 className="mr-2 h-6 w-6" />
                        {isComplete ? "🎉 Treino Completo!" : "Finalizar Treino"}
                    </Button>
                    <p className="text-center text-xs text-muted-foreground mt-3">
                        {isComplete
                            ? "Parabéns! Todos os sets foram registrados."
                            : "Os logs são salvos automaticamente."}
                    </p>
                </div>
            </main>
        </div>
    )
}
