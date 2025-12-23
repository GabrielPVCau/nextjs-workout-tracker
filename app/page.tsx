"use client"

import { useWorkoutStore } from "@/store/useWorkoutStore"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useEffect, useState } from "react"
import { Dumbbell } from "lucide-react"

export default function Home() {
  const { workoutPlans, hasHydrated, resetToDefaults, exerciseDatabase } = useWorkoutStore()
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

        <div className="space-y-8 pb-20">
          {workoutPlans.map((plan, index) => (
            <div key={plan.id} className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wide pl-1">
                Dia {index + 1} - {plan.name} <span className="text-muted-foreground font-normal normal-case">({plan.description})</span>
              </h3>
              <Card className="transition-all hover:shadow-md border-slate-200 dark:border-slate-800">
                <CardContent className="pt-6">
                  <ul className="mb-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                    {plan.exercises.map((ex, i) => (
                      <li key={ex.slotId} className="flex items-start gap-3 p-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-900/50">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400 mt-0.5">
                          {i + 1}
                        </span>
                        <div className="flex flex-col">
                          <span className="font-medium leading-tight">
                            {exerciseDatabase[ex.primaryExerciseId]?.name ?? ex.title}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {ex.title}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="w-full" size="lg">
                    <Link href={`/workout/${plan.id}`}>Iniciar Treino</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t pt-8 text-center pb-8">
          <Button
            variant="destructive"
            onClick={() => {
              if (confirm("Tem certeza? Isso apagará TODO o histórico e reverterá edições nos exercícios para o padrão original.")) {
                resetToDefaults()
                window.location.reload()
              }
            }}
          >
            Resetar tudo para o padrão (Limpar Dados)
          </Button>
          <p className="text-xs text-muted-foreground mt-2">
            Isso apaga o histórico e as edições salvas no navegador.
          </p>
        </div>
      </div>
    </main>
  )
}
