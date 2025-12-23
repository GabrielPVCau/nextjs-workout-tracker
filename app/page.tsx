"use client"

/**
 * Main Application Dashboard - Strong/Hevy Style
 * 
 * Follows Jakob's Law: Users expect workout apps to behave like Strong, Hevy, FitNotes.
 * - Tab-based navigation (Treinos | Alongamento)
 * - Compact workout cards with exercise preview
 * - Direct start button without extra menu layer
 */

import { useWorkoutStore } from "@/store/useWorkoutStore"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useEffect, useState } from "react"
import { Dumbbell, Sparkles, RotateCcw, ChevronRight, Calendar, Target } from "lucide-react"
import { cn } from "@/lib/utils"

type TabType = 'workout' | 'stretching'

export default function Home() {
  const { workoutPlans, hasHydrated, resetToDefaults, exerciseDatabase, logs } = useWorkoutStore()
  const [mounted, setMounted] = useState(false)
  const [activeTab, setActiveTab] = useState<TabType>('workout')

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || !hasHydrated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-2">
          <div className="animate-pulse">
            <Dumbbell className="h-8 w-8 mx-auto text-primary" />
          </div>
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      </div>
    )
  }

  // Filter plans based on active tab
  const visiblePlans = workoutPlans.filter(plan => {
    if (activeTab === 'workout') return plan.id !== 'stretching'
    if (activeTab === 'stretching') return plan.id === 'stretching'
    return false
  })

  // Get last workout info
  const getLastWorkoutInfo = (planId: string) => {
    const planLogs = logs.filter(l => l.workoutId === planId)
    if (planLogs.length === 0) return null

    const lastLog = planLogs.sort((a, b) => b.date - a.date)[0]
    const daysSince = Math.floor((Date.now() - lastLog.date) / (1000 * 60 * 60 * 24))

    return {
      date: new Date(lastLog.date).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'short'
      }),
      daysSince,
    }
  }

  // Determine workout type for coloring
  const getWorkoutColor = (id: string) => {
    if (id.includes('upper')) return 'upper'
    if (id.includes('lower')) return 'lower'
    if (id.includes('stretch')) return 'stretch'
    return 'upper'
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-10">
        <div className="mx-auto max-w-2xl px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-xl font-bold tracking-tight">
                Ortopedia & Treino
              </h1>
              <p className="text-sm text-muted-foreground">
                {new Date().toLocaleDateString('pt-BR', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long'
                })}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                <Target className="w-3 h-3 mr-1" />
                {logs.length} sets
              </Badge>
            </div>
          </div>

          {/* Tab Bar */}
          <div className="tab-bar">
            <button
              className={cn("tab-item", activeTab === 'workout' && "active")}
              onClick={() => setActiveTab('workout')}
            >
              <Dumbbell className="w-4 h-4 inline mr-1.5" />
              Treinos
            </button>
            <button
              className={cn("tab-item", activeTab === 'stretching' && "active")}
              onClick={() => setActiveTab('stretching')}
            >
              <Sparkles className="w-4 h-4 inline mr-1.5" />
              Mobilidade
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-2xl p-4 space-y-3 pb-20">
        {visiblePlans.map((plan) => {
          const lastWorkout = getLastWorkoutInfo(plan.id)
          const workoutColor = getWorkoutColor(plan.id)

          return (
            <Link
              key={plan.id}
              href={`/workout/${plan.id}`}
              className="block"
            >
              <Card className="workout-card group">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    {/* Icon */}
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105",
                      workoutColor === 'upper' && "bg-[hsl(var(--upper-soft))]",
                      workoutColor === 'lower' && "bg-[hsl(var(--lower-soft))]",
                      workoutColor === 'stretch' && "bg-[hsl(var(--stretch-soft))]",
                    )}>
                      {workoutColor === 'stretch' ? (
                        <span className="text-xl">🧘</span>
                      ) : (
                        <Dumbbell className={cn(
                          "w-5 h-5",
                          workoutColor === 'upper' && "text-[hsl(var(--upper))]",
                          workoutColor === 'lower' && "text-[hsl(var(--lower))]",
                        )} />
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">
                        {plan.name.replace('WORKOUT ', '').replace(':', ' -')}
                      </h3>
                      <p className="text-sm text-muted-foreground truncate">
                        {plan.description}
                      </p>

                      {/* Exercise Preview */}
                      <div className="flex flex-wrap gap-1 mt-2">
                        {plan.exercises.slice(0, 3).map((ex, i) => (
                          <span
                            key={ex.slotId}
                            className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground"
                          >
                            {exerciseDatabase[ex.primaryExerciseId]?.name?.split(' ')[0] ?? 'Ex'}
                          </span>
                        ))}
                        {plan.exercises.length > 3 && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                            +{plan.exercises.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Last Workout Badge & Arrow */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {lastWorkout && (
                        <div className="text-right hidden sm:block">
                          <div className="text-xs text-muted-foreground flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {lastWorkout.daysSince === 0
                              ? "Hoje"
                              : lastWorkout.daysSince === 1
                                ? "Ontem"
                                : `${lastWorkout.daysSince}d atrás`
                            }
                          </div>
                        </div>
                      )}
                      <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          )
        })}

        {/* Empty State for Stretching */}
        {activeTab === 'stretching' && visiblePlans.length === 0 && (
          <div className="text-center py-12">
            <Sparkles className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">Nenhuma rotina de mobilidade encontrada.</p>
          </div>
        )}
      </main>

      {/* Footer with Reset */}
      <footer className="fixed bottom-0 left-0 right-0 border-t bg-background/95 backdrop-blur p-4">
        <div className="mx-auto max-w-2xl flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Dados salvos localmente no navegador
          </p>
          <Button
            variant="ghost"
            size="sm"
            className="text-xs text-muted-foreground hover:text-destructive"
            onClick={() => {
              if (confirm("Tem certeza? Isso apagará TODO o histórico e reverterá edições para o padrão original.")) {
                resetToDefaults()
                window.location.reload()
              }
            }}
          >
            <RotateCcw className="w-3 h-3 mr-1" />
            Resetar Dados
          </Button>
        </div>
      </footer>
    </div>
  )
}
