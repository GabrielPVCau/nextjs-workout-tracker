"use client"

import { useWorkoutStore } from "@/store/useWorkoutStore"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useEffect, useState } from "react"
import { Dumbbell } from "lucide-react"

export default function Home() {
  const { workoutPlans, hasHydrated } = useWorkoutStore()
  // Hydration fix for Persist middleware to avoid mismatch
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !hasHydrated) return <div className="p-8">Loading workouts...</div>

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-8 dark:bg-slate-950">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Orthopedic Workout Tracker
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            Safety-first training adapted for Scoliosis & Double Crush.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {workoutPlans.map((plan) => (
            <Card key={plan.id} className="transition-all hover:shadow-md border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/10 text-primary">
                    <Dumbbell className="h-4 w-4" />
                  </div>
                  {plan.name}
                </CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="mb-6 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {plan.exercises.map((ex, i) => (
                    <li key={ex.slotId} className="flex items-center gap-2">
                      <span className="text-xs font-medium text-slate-400">
                        {i + 1}.
                      </span>
                      <span className="truncate">
                        {/* We need to look up the name in the DB, but for now use the Title from the slot */}
                        {/* Actually the slot title is generic like "First Exercise". We want the Exercise Name. */}
                        {/* We can access the store's exercise DB or just showing the generic title is fine for summary */}
                        {/* Better: Show the generic title for now to save lookup complexity in this view */}
                        {ex.title.split('(')[0]}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="w-full">
                  <Link href={`/workout/${plan.id}`}>Start Workout</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  )
}
