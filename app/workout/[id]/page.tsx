"use client"

import { useWorkoutStore } from "@/store/useWorkoutStore"
import { ExerciseCard } from "@/components/workout/ExerciseCard"
import { Button } from "@/components/ui/button"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import { useEffect, useState } from "react"
import Link from "next/link"

export default function WorkoutPage() {
    const params = useParams()
    const router = useRouter()
    const { workoutPlans, hasHydrated } = useWorkoutStore()
    const [mounted, setMounted] = useState(false)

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

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
            {/* Header */}
            <header className="sticky top-0 z-10 border-b bg-white/80 px-4 py-3 backdrop-blur dark:bg-slate-900/80">
                <div className="mx-auto flex max-w-2xl items-center justify-between">
                    <Button variant="ghost" size="sm" onClick={() => router.back()}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back
                    </Button>
                    <h1 className="text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-white">
                        {plan.name}
                    </h1>
                    <div className="w-16" /> {/* Spacer for centering */}
                </div>
            </header>

            {/* Content */}
            <main className="mx-auto max-w-2xl p-4 space-y-6">
                <p className="text-sm text-slate-500 dark:text-slate-400 text-center mb-6">
                    {plan.description}
                </p>

                {plan.exercises.map((slot) => (
                    <ExerciseCard
                        key={slot.slotId}
                        workoutId={plan.id}
                        slot={slot}
                    />
                ))}

                <div className="pt-8 pb-12">
                    <Button className="w-full h-14 text-lg" size="lg" onClick={() => router.push('/')}>
                        <CheckCircle2 className="mr-2 h-6 w-6" />
                        Finish Workout
                    </Button>
                    <p className="text-center text-xs text-muted-foreground mt-4">
                        Logs are saved automatically.
                    </p>
                </div>
            </main>
        </div>
    )
}
