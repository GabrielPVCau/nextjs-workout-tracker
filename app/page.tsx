"use client"

/**
 * Main Application Dashboard
 * 
 * Logic:
 * 1. Entry point for the user.
 * 2. Implements a Mode Selection pattern ('Menu' -> 'Workout' | 'Stretching').
 * 3. Fetches data from Zustand store (Local-First).
 * 4. Renders the vertical list of workouts.
 * 
 * Key Components:
 * - Mode Selection: Simple conditional rendering based on `mode` state.
 * - Reset Data: Critical for Local-First apps to allow users to restore initial state.
 * - Vertical Layout: Chosen for better mobile/desktop readability of linear workout progression.
 */

import { useWorkoutStore } from "@/store/useWorkoutStore"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useEffect, useState, useMemo } from "react"
import { Dumbbell, Home as HomeIcon, Building2, Calendar, Sparkles, Database, Download } from "lucide-react"
import { exportWorkoutToMarkdown } from "@/lib/data-export"
import { DataManagement } from "@/components/workout/DataManagement"

// Stretching exercises data
const stretchingExercises = [
  {
    exercise: "1. Chin Tucks",
    subtitle: "(Reset Cervical)",
    alternatives: "• Deitado (Supino)\n• Contra a parede\n• No carro (encosto)",
    seriesReps: {
      preTreino: "1x 10 reps",
      emCasa: "3x 10 reps (a cada 2h)"
    },
    wrongWay: "Olhar para baixo (queixo no peito) ou inclinar a cabeça para trás.",
    rightWay: "Olhe fixo p/ horizonte. Recue o queixo horizontalmente (gaveta fechando). Crie uma \"papada\" forçada. O topo da cabeça cresce p/ teto."
  },
  {
    exercise: "2. Sciatic Sliders",
    subtitle: "(Fio Dental Neural)",
    alternatives: "• Deitado (Perna p/ cima)\n• Slump Slider (Na beirada da cama)",
    seriesReps: {
      preTreino: "1x 10-12 (Suave)",
      emCasa: "2x 15 (Manhã/Noite)"
    },
    wrongWay: "Tensioner: Esticar perna e baixar cabeça ao mesmo tempo (Irrita a escoliose!).",
    rightWay: "Gangorra Sincronizada: Chute o pé p/ frente ENQUANTO olha p/ teto. Dobre o joelho ENQUANTO olha p/ chão. Fluido, sem trancos."
  },
  {
    exercise: "3. Y-W-T Raises",
    exerciseAcademia: "3. Face Pulls",
    subtitle: "(Foco no \"W\")",
    subtitleAcademia: "(Retração Escapular)",
    alternatives: "• Face Pulls (Melhor opção na academia)\n• Band Pull-Aparts\n• Blackburns",
    alternativesAcademia: "• Y-W-T Raises (Sem equipamento)\n• Band Pull-Aparts\n• Blackburns",
    seriesReps: {
      preTreino: "2x 15 reps",
      emCasa: "3x 15 reps"
    },
    wrongWay: "Encolher os ombros p/ as orelhas (tenciona trapézio superior).",
    rightWay: "Deitado de bruços. Puxe cotovelos p/ costelas (\"W\"). Esmague uma noz no meio das costas e empurre os ombros p/ longe das orelhas (p/ baixo).",
    rightWayAcademia: "Use a corda no cabo alto. Puxe p/ o rosto separando as mãos (rotação externa). Cotovelos altos. Esmague uma noz no meio das costas. Segure 1s no final."
  },
  {
    exercise: "4. Glute Bridge",
    subtitle: "(Acordar Glúteo)",
    alternatives: "• Cook Hip Lift (Abraça um joelho)\n• Ponte Unilateral\n• Frog Pump",
    seriesReps: {
      preTreino: "2x 10s (Iso)",
      emCasa: "3x 10s (Iso)"
    },
    wrongWay: "Arquear a lombar (barriga p/ cima) ou deixar os joelhos caírem p/ dentro.",
    rightWay: "Suba até alinhar quadril/joelho. Cutuque a bunda (tem que estar dura). Empurre o chão com calcanhares e force levemente os joelhos p/ fora."
  },
  {
    exercise: "5. Bird-Dog",
    subtitle: "(Estabilidade)",
    alternatives: "• Dead Bug (Deitado)\n• Prancha c/ toque no ombro (Avançado)",
    seriesReps: {
      preTreino: "2x 5 cada lado",
      emCasa: "3x 6-8 cada lado"
    },
    wrongWay: "Girar o quadril (derrubar a taça imaginária) ou prender a respiração.",
    rightWay: "Mão em punho, chute o calcanhar p/ longe. Respiração: Enquanto segura, solte o ar c/ força pelos dentes (\"Tss Tss\") p/ travar o abdômen."
  }
]

// Facial exercises data (only for home)
const facialExercises = [
  {
    exercise: "1. High-Resistance Cheek Lift",
    subtitle: "(Volume do Terço Médio)",
    seriesReps: "2 séries x 15 repetições\n60s de descanso entre séries",
    wrongWay: "Não faça rápido. Sem o tempo sob tensão (5s), é apenas aeróbico facial (queima gordura). Não deixe a testa franzir. Se a testa mexer, você falhou. Não faça todos os dias. O volume vem da recuperação.",
    rightWay: "Faça um 'O' longo com a boca, cobrindo os dentes com os lábios. Ancore os dedos indicadores nos cantos externos dos olhos (para impedir pés de galinha). Sorria com as bochechas levantando os cantos da boca para cima (vertical), não para os lados. Carga: Use a base da palma da mão ou os polegares para empurrar as bochechas para baixo enquanto você tenta levantá-las. É uma batalha de força. Segure a contração máxima por 5 segundos.",
    image: "/cheek-lift-exercise.png"
  },
  {
    exercise: "2. Palatal Tongue Press",
    subtitle: "(Definição de Mandíbula e Papada)",
    seriesReps: "3 séries x 10 repetições\n30s de descanso entre séries",
    wrongWay: "Não empurre a língua contra os dentes da frente (isso entorta os dentes). A pressão é para cima (vertical). Não use os dentes para morder enquanto faz força. O maxilar deve estar solto, apenas a língua trabalha. Não contraia o pescoço visivelmente (aquelas 'cordas' verticais não devem saltar).",
    rightWay: "Feche a boca e relaxe os lábios. Pressione toda a superfície da língua (principalmente a parte de trás, não só a ponta) contra o céu da boca com força máxima. Mantenha a pressão por 5 a 10 segundos. Você deve sentir uma tensão profunda sob o queixo (músculo digástrico e milo-hióideo). Solte e repita. Este exercício substitui movimentos arriscados de pescoço que podem criar bandas no platisma."
  }
]

// Workout rotation order for suggestions
const SCOLIOSIS_WORKOUT_ORDER = ['upper_a', 'lower_a', 'upper_b', 'lower_b']
const STANDARD_WORKOUT_ORDER = ['std_upper_a', 'std_lower_a', 'std_upper_b', 'std_lower_b']
const V2_WORKOUT_ORDER = ['v2_upper_a', 'v2_lower_a', 'v2_upper_b', 'v2_lower_b']

// Get next suggested workout based on the last completed workout
function getNextSuggestedWorkout(logs: { workoutId: string, date: number }[], workoutOrder: string[]): string | null {
  if (logs.length === 0) {
    return workoutOrder[0]
  }

  const relevantLogs = logs
    .filter(l => workoutOrder.includes(l.workoutId))
    .sort((a, b) => b.date - a.date)

  if (relevantLogs.length === 0) {
    return workoutOrder[0]
  }

  const lastWorkoutId = relevantLogs[0].workoutId
  const lastIndex = workoutOrder.indexOf(lastWorkoutId)
  const nextIndex = (lastIndex + 1) % workoutOrder.length
  return workoutOrder[nextIndex]
}

export default function Home() {
  const { workoutPlans, hasHydrated, resetToDefaults, exerciseDatabase, logs } = useWorkoutStore()
  const [mounted, setMounted] = useState(false)
  const [mode, setMode] = useState<'menu' | 'workout' | 'workout-standard' | 'workout-v2' | 'stretching' | 'stretching-location' | 'dados'>('menu')
  const [stretchingLocation, setStretchingLocation] = useState<'casa' | 'academia' | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Calculate suggested workouts
  const suggestedScoliosisWorkout = useMemo(() => {
    return getNextSuggestedWorkout(logs, SCOLIOSIS_WORKOUT_ORDER)
  }, [logs])

  const suggestedStandardWorkout = useMemo(() => {
    return getNextSuggestedWorkout(logs, STANDARD_WORKOUT_ORDER)
  }, [logs])

  const suggestedV2Workout = useMemo(() => {
    return getNextSuggestedWorkout(logs, V2_WORKOUT_ORDER)
  }, [logs])

  if (!mounted || !hasHydrated) return <div className="p-8">Loading...</div>

  // Filter plans based on mode
  const visiblePlans = workoutPlans.filter(plan => {
    if (mode === 'workout') {
      // Scoliosis workouts (original): upper_a, lower_a, upper_b, lower_b (not std_* or v2_*)
      return ['upper_a', 'lower_a', 'upper_b', 'lower_b'].includes(plan.id)
    }
    if (mode === 'workout-standard') {
      // Standard hypertrophy workouts: std_upper_a, std_lower_a, etc.
      return plan.id.startsWith('std_')
    }
    if (mode === 'workout-v2') {
      // Escoliose v2 workouts: v2_upper_a, v2_lower_a, etc.
      return plan.id.startsWith('v2_')
    }
    if (mode === 'stretching') return plan.id === 'stretching'
    return false
  })

  // Get the suggested workout ID for current mode
  const suggestedWorkoutId = mode === 'workout'
    ? suggestedScoliosisWorkout
    : mode === 'workout-standard'
      ? suggestedStandardWorkout
      : mode === 'workout-v2'
        ? suggestedV2Workout
        : null

  // MENU VIEW
  if (mode === 'menu') {
    return (
      <main className="min-h-screen bg-slate-50 p-4 md:p-8 dark:bg-slate-950 flex flex-col items-center justify-center">
        <div className="max-w-md w-full space-y-8 text-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Ortopedia & Treino
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              O que vamos fazer hoje?
            </p>
          </div>

          <div className="grid gap-4">
            {/* Standard Hypertrophy - NEW */}
            <Card
              className="hover:border-primary cursor-pointer transition-all hover:shadow-lg group"
              onClick={() => setMode('workout-standard' as typeof mode)}
            >
              <CardHeader className="flex flex-row items-center gap-4 py-8">
                <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                  <Dumbbell className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <CardTitle>Treino Hipertrofia</CardTitle>
                  <CardDescription>Rotina A/B Upper/Lower</CardDescription>
                </div>
              </CardHeader>
            </Card>

            {/* Scoliosis-Specific (Renamed) */}
            <Card
              className="hover:border-amber-500 cursor-pointer transition-all hover:shadow-lg group"
              onClick={() => setMode('workout' as typeof mode)}
            >
              <CardHeader className="flex flex-row items-center gap-4 py-8">
                <div className="h-12 w-12 rounded-full bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform">
                  <Dumbbell className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <CardTitle>Treino Hipertrofia (Escoliose)</CardTitle>
                  <CardDescription>Rotina A/B Ortopédica</CardDescription>
                </div>
              </CardHeader>
            </Card>

            {/* Scoliosis v2 */}
            <Card
              className="hover:border-emerald-500 cursor-pointer transition-all hover:shadow-lg group"
              onClick={() => setMode('workout-v2' as typeof mode)}
            >
              <CardHeader className="flex flex-row items-center gap-4 py-8">
                <div className="h-12 w-12 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                  <Dumbbell className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <CardTitle>Treino Hipertrofia (Escoliose v2)</CardTitle>
                  <CardDescription>Rotina A/B Ortopédica Atualizada</CardDescription>
                </div>
              </CardHeader>
            </Card>

            <Card
              className="hover:border-green-500 cursor-pointer transition-all hover:shadow-lg group"
              onClick={() => setMode('stretching-location')}
            >
              <CardHeader className="flex flex-row items-center gap-4 py-8">
                <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform">
                  <div className="h-6 w-6">🧘</div>
                </div>
                <div className="text-left">
                  <CardTitle>Alongamento / Mobilidade</CardTitle>
                  <CardDescription>Alívio de dor e correções</CardDescription>
                </div>
              </CardHeader>
            </Card>

            {/* Calendário */}
            <Link href="/calendar">
              <Card
                className="hover:border-purple-500 cursor-pointer transition-all hover:shadow-lg group"
              >
                <CardHeader className="flex flex-row items-center gap-4 py-8">
                  <div className="h-12 w-12 rounded-full bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div className="text-left">
                    <CardTitle>Calendário</CardTitle>
                    <CardDescription>Histórico de treinos</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            </Link>

            {/* Dados */}
            <Card
              className="hover:border-cyan-500 cursor-pointer transition-all hover:shadow-lg group"
              onClick={() => setMode('dados')}
            >
              <CardHeader className="flex flex-row items-center gap-4 py-8">
                <div className="h-12 w-12 rounded-full bg-cyan-100 dark:bg-cyan-900/50 flex items-center justify-center text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform">
                  <Database className="h-6 w-6" />
                </div>
                <div className="text-left">
                  <CardTitle>Dados</CardTitle>
                  <CardDescription>Exportar / Importar backup</CardDescription>
                </div>
              </CardHeader>
            </Card>
          </div>
        </div>
      </main>
    )
  }

  // DATA MANAGEMENT VIEW
  if (mode === 'dados') {
    return (
      <main className="min-h-screen bg-slate-50 p-4 md:p-8 dark:bg-slate-950">
        <div className="mx-auto max-w-md space-y-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => setMode('menu')}>
              ← Voltar
            </Button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Gerenciar Dados
              </h1>
              <p className="text-slate-500 dark:text-slate-400">
                Exportar ou importar backup dos treinos
              </p>
            </div>
          </div>

          <DataManagement />

          <div className="text-sm text-muted-foreground space-y-2 p-4 bg-slate-100 dark:bg-slate-900 rounded-lg">
            <p><strong>💡 Dica:</strong></p>
            <ul className="list-disc list-inside space-y-1">
              <li>Use <strong>Exportar</strong> para fazer backup dos seus treinos</li>
              <li>Use <strong>Importar</strong> para restaurar um backup</li>
              <li>Os dados são salvos em formato JSON</li>
            </ul>
          </div>
        </div>
      </main>
    )
  }

  // STRETCHING LOCATION SELECTION VIEW
  if (mode === 'stretching-location') {
    return (
      <main className="min-h-screen bg-slate-50 p-4 md:p-8 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => { setMode('menu'); setStretchingLocation(null); }}>
              ← Voltar
            </Button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Alongamento / Mobilidade
              </h1>
              <p className="text-slate-500 dark:text-slate-400">
                Onde você vai fazer?
              </p>
            </div>
          </div>

          {/* Location Selection */}
          {!stretchingLocation && (
            <div className="grid gap-4 md:grid-cols-2 max-w-2xl mx-auto">
              <Card
                className="hover:border-green-500 cursor-pointer transition-all hover:shadow-lg group"
                onClick={() => setStretchingLocation('casa')}
              >
                <CardHeader className="flex flex-row items-center gap-4 py-8">
                  <div className="h-12 w-12 rounded-full bg-orange-100 dark:bg-orange-900/50 flex items-center justify-center text-orange-600 dark:text-orange-400 group-hover:scale-110 transition-transform">
                    <HomeIcon className="h-6 w-6" />
                  </div>
                  <div className="text-left">
                    <CardTitle>Em Casa</CardTitle>
                    <CardDescription>Rotina para fazer em casa</CardDescription>
                  </div>
                </CardHeader>
              </Card>

              <Card
                className="hover:border-green-500 cursor-pointer transition-all hover:shadow-lg group"
                onClick={() => setStretchingLocation('academia')}
              >
                <CardHeader className="flex flex-row items-center gap-4 py-8">
                  <div className="h-12 w-12 rounded-full bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <div className="text-left">
                    <CardTitle>Academia</CardTitle>
                    <CardDescription>Rotina pré-treino na academia</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            </div>
          )}

          {/* Stretching Table */}
          {stretchingLocation && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {stretchingLocation === 'casa' ? '🏠 Rotina Em Casa' : '🏋️ Rotina Pré-Treino (Academia)'}
                </h2>
                <Button variant="outline" size="sm" onClick={() => setStretchingLocation(null)}>
                  Trocar local
                </Button>
              </div>

              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800">
                      <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700">
                        Exercício
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700">
                        Opções (Se não puder fazer o principal)
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700">
                        Séries & Reps (O Ajuste de Ouro)
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700">
                        <span className="text-red-600 dark:text-red-400">Como NUNCA fazer (O Erro)</span>
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700">
                        <span className="text-green-600 dark:text-green-400">Como FAZER (Técnica SOTA)</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {stretchingExercises.map((exercise, index) => {
                      // Use academia-specific values if available
                      const isAcademia = stretchingLocation === 'academia'
                      const displayExercise = isAcademia && exercise.exerciseAcademia ? exercise.exerciseAcademia : exercise.exercise
                      const displaySubtitle = isAcademia && exercise.subtitleAcademia ? exercise.subtitleAcademia : exercise.subtitle
                      const displayAlternatives = isAcademia && exercise.alternativesAcademia ? exercise.alternativesAcademia : exercise.alternatives
                      const displayRightWay = isAcademia && exercise.rightWayAcademia ? exercise.rightWayAcademia : exercise.rightWay

                      return (
                        <tr
                          key={index}
                          className={`${index % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50 dark:bg-slate-850'} hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors`}
                        >
                          <td className="px-4 py-4 border-b border-slate-200 dark:border-slate-700 align-top">
                            <div className="font-bold text-slate-900 dark:text-white">{displayExercise}</div>
                            <div className="text-xs text-slate-500 dark:text-slate-400 italic">{displaySubtitle}</div>
                          </td>
                          <td className="px-4 py-4 border-b border-slate-200 dark:border-slate-700 align-top whitespace-pre-line text-slate-600 dark:text-slate-300">
                            {displayAlternatives}
                          </td>
                          <td className="px-4 py-4 border-b border-slate-200 dark:border-slate-700 align-top">
                            <div className="space-y-1">
                              <div>
                                <span className="font-semibold text-blue-600 dark:text-blue-400">
                                  {stretchingLocation === 'academia' ? 'Pré-Treino:' : 'Em Casa:'}
                                </span>
                                <span className="ml-1 text-slate-700 dark:text-slate-300">
                                  {stretchingLocation === 'academia' ? exercise.seriesReps.preTreino : exercise.seriesReps.emCasa}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 border-b border-slate-200 dark:border-slate-700 align-top">
                            <div className="text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-2 rounded">
                              {exercise.wrongWay}
                            </div>
                          </td>
                          <td className="px-4 py-4 border-b border-slate-200 dark:border-slate-700 align-top">
                            <div className="text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 p-2 rounded">
                              {displayRightWay}
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {/* Facial Exercises Table - Only for Casa */}
              {stretchingLocation === 'casa' && (
                <div className="mt-8 space-y-4">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    😊 Exercícios Faciais (Em Casa)
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Exercícios para volume e definição facial. Não faça todos os dias - o volume vem da recuperação.
                  </p>
                  <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-100 dark:bg-slate-800">
                          <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700">
                            Exercício
                          </th>
                          <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700">
                            Séries & Reps
                          </th>
                          <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700">
                            <span className="text-red-600 dark:text-red-400">Como NÃO fazer</span>
                          </th>
                          <th className="px-4 py-3 text-left font-semibold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700">
                            <span className="text-green-600 dark:text-green-400">Como FAZER</span>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {facialExercises.map((exercise, index) => (
                          <tr
                            key={index}
                            className={`${index % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50 dark:bg-slate-850'} hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors`}
                          >
                            <td className="px-4 py-4 border-b border-slate-200 dark:border-slate-700 align-top">
                              <div className="font-bold text-slate-900 dark:text-white">{exercise.exercise}</div>
                              <div className="text-xs text-slate-500 dark:text-slate-400 italic">{exercise.subtitle}</div>
                              {exercise.image && (
                                <img
                                  src={exercise.image}
                                  alt={exercise.exercise}
                                  className="mt-3 rounded-lg max-w-[200px] border border-slate-200 dark:border-slate-700"
                                />
                              )}
                            </td>
                            <td className="px-4 py-4 border-b border-slate-200 dark:border-slate-700 align-top whitespace-pre-line">
                              <span className="font-semibold text-blue-600 dark:text-blue-400">
                                {exercise.seriesReps}
                              </span>
                            </td>
                            <td className="px-4 py-4 border-b border-slate-200 dark:border-slate-700 align-top">
                              <div className="text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-2 rounded">
                                {exercise.wrongWay}
                              </div>
                            </td>
                            <td className="px-4 py-4 border-b border-slate-200 dark:border-slate-700 align-top">
                              <div className="text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 p-2 rounded">
                                {exercise.rightWay}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    )
  }

  // LIST VIEW (Workout or Stretching)
  const getListTitle = () => {
    if (mode === 'workout') return 'Treinos (Escoliose)'
    if (mode === 'workout-standard') return 'Treinos'
    if (mode === 'workout-v2') return 'Treinos (Escoliose v2)'
    return 'Mobilidade'
  }

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-8 dark:bg-slate-950">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => setMode('menu')}>
            ← Voltar
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {getListTitle()}
            </h1>
          </div>
        </div>

        <div className="space-y-8 pb-20">
          {visiblePlans.map((plan, index) => {
            const isSuggested = plan.id === suggestedWorkoutId

            return (
              <div key={plan.id} className="space-y-2">
                <div className="flex items-center gap-2 pl-1">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wide">
                    {plan.name} <span className="text-muted-foreground font-normal normal-case">({plan.description})</span>
                  </h3>
                  {isSuggested && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/30 animate-pulse">
                      <Sparkles className="h-3 w-3" />
                      Sugerido
                    </span>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-auto"
                    onClick={(e) => {
                      e.stopPropagation();
                      exportWorkoutToMarkdown(plan, exerciseDatabase, logs);
                    }}
                    title="Exportar para Markdown"
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
                <Card className={`transition-all hover:shadow-md ${isSuggested
                  ? 'ring-2 ring-primary ring-offset-2 border-primary/50 shadow-lg'
                  : 'border-slate-200 dark:border-slate-800'
                  }`}>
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
                    <Button asChild className={`w-full ${isSuggested ? 'bg-primary hover:bg-primary/90' : ''}`} size="lg">
                      <Link href={`/workout/${plan.id}`}>
                        {isSuggested ? '✨ ' : ''}Iniciar {(mode === 'workout' || mode === 'workout-standard' || mode === 'workout-v2') ? 'Treino' : 'Rotina'}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )
          })}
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
