"use client"

/**
 * Calendar Page
 * 
 * Displays a monthly calendar view showing workout history.
 * Days with workouts are highlighted and clickable to show details.
 */

import { useState, useEffect } from "react"
import { useWorkoutStore } from "@/store/useWorkoutStore"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Home } from "lucide-react"
import Link from "next/link"
import { WorkoutDayReport } from "@/components/workout/WorkoutDayReport"

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const MONTHS = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
]

export default function CalendarPage() {
    const { hasHydrated, getWorkoutDates, logs } = useWorkoutStore()
    const [mounted, setMounted] = useState(false)
    const [currentDate, setCurrentDate] = useState(new Date())
    const [selectedDate, setSelectedDate] = useState<Date | null>(null)
    const [reportOpen, setReportOpen] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted || !hasHydrated) {
        return <div className="p-8">Loading...</div>
    }

    const workoutDates = getWorkoutDates()
    const workoutDateStrings = new Set(workoutDates.map(d => d.toDateString()))

    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()

    // Get first day of the month and total days
    const firstDayOfMonth = new Date(year, month, 1)
    const lastDayOfMonth = new Date(year, month + 1, 0)
    const daysInMonth = lastDayOfMonth.getDate()
    const startingDayOfWeek = firstDayOfMonth.getDay()

    // Build the calendar grid
    const calendarDays: (number | null)[] = []

    // Add empty slots for days before the first of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
        calendarDays.push(null)
    }

    // Add the days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        calendarDays.push(day)
    }

    const goToPreviousMonth = () => {
        setCurrentDate(new Date(year, month - 1, 1))
    }

    const goToNextMonth = () => {
        setCurrentDate(new Date(year, month + 1, 1))
    }

    const goToToday = () => {
        setCurrentDate(new Date())
    }

    const handleDayClick = (day: number) => {
        const clickedDate = new Date(year, month, day)
        const dateStr = clickedDate.toDateString()

        if (workoutDateStrings.has(dateStr)) {
            setSelectedDate(clickedDate)
            setReportOpen(true)
        }
    }

    const isToday = (day: number) => {
        const today = new Date()
        return day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
    }

    const hasWorkout = (day: number) => {
        const dateStr = new Date(year, month, day).toDateString()
        return workoutDateStrings.has(dateStr)
    }

    const getWorkoutCount = (day: number) => {
        const dateStr = new Date(year, month, day).toDateString()
        const dayLogs = logs.filter(l => new Date(l.date).toDateString() === dateStr)
        const uniqueWorkouts = new Set(dayLogs.map(l => l.workoutId))
        return uniqueWorkouts.size
    }

    return (
        <main className="min-h-screen bg-slate-50 p-4 md:p-8 dark:bg-slate-950">
            <div className="mx-auto max-w-4xl space-y-6">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <Button variant="ghost" asChild>
                        <Link href="/">← Voltar</Link>
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                            📅 Calendário de Treinos
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Clique em um dia com treino para ver os detalhes
                        </p>
                    </div>
                </div>

                {/* Calendar Card */}
                <Card>
                    <CardContent className="p-6">
                        {/* Month Navigation */}
                        <div className="flex items-center justify-between mb-6">
                            <Button variant="outline" size="icon" onClick={goToPreviousMonth}>
                                <ChevronLeft className="h-4 w-4" />
                            </Button>

                            <div className="flex items-center gap-4">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                                    {MONTHS[month]} {year}
                                </h2>
                                <Button variant="outline" size="sm" onClick={goToToday}>
                                    <Home className="h-4 w-4 mr-1" />
                                    Hoje
                                </Button>
                            </div>

                            <Button variant="outline" size="icon" onClick={goToNextMonth}>
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>

                        {/* Weekday Headers */}
                        <div className="grid grid-cols-7 gap-1 mb-2">
                            {WEEKDAYS.map((day) => (
                                <div
                                    key={day}
                                    className="text-center text-sm font-semibold text-muted-foreground py-2"
                                >
                                    {day}
                                </div>
                            ))}
                        </div>

                        {/* Calendar Grid */}
                        <div className="grid grid-cols-7 gap-1">
                            {calendarDays.map((day, index) => (
                                <div
                                    key={index}
                                    className={`
                                        aspect-square p-1 flex flex-col items-center justify-center rounded-lg
                                        text-sm transition-all relative
                                        ${!day ? 'bg-transparent' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'}
                                        ${day && hasWorkout(day)
                                            ? 'cursor-pointer hover:border-primary hover:shadow-md bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700'
                                            : ''
                                        }
                                        ${day && isToday(day)
                                            ? 'ring-2 ring-primary ring-offset-2'
                                            : ''
                                        }
                                    `}
                                    onClick={() => day && handleDayClick(day)}
                                >
                                    {day && (
                                        <>
                                            <span className={`
                                                font-medium
                                                ${hasWorkout(day) ? 'text-green-700 dark:text-green-400' : 'text-slate-700 dark:text-slate-300'}
                                                ${isToday(day) ? 'font-bold' : ''}
                                            `}>
                                                {day}
                                            </span>
                                            {hasWorkout(day) && (
                                                <div className="flex gap-0.5 mt-1">
                                                    {Array.from({ length: Math.min(getWorkoutCount(day), 3) }).map((_, i) => (
                                                        <div
                                                            key={i}
                                                            className="w-1.5 h-1.5 rounded-full bg-green-500"
                                                        />
                                                    ))}
                                                </div>
                                            )}
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Legend */}
                        <div className="mt-6 pt-4 border-t flex items-center gap-6 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded bg-green-50 dark:bg-green-900/20 border border-green-300 dark:border-green-700" />
                                <span>Dia com treino</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded bg-white dark:bg-slate-900 ring-2 ring-primary ring-offset-1" />
                                <span>Hoje</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="flex gap-0.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                </div>
                                <span>Múltiplos treinos</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Stats Summary */}
                <Card>
                    <CardContent className="p-6">
                        <h3 className="font-bold text-lg mb-4">📊 Resumo</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div className="bg-slate-100 dark:bg-slate-800 rounded-lg p-4 text-center">
                                <div className="text-3xl font-bold text-primary">{workoutDates.length}</div>
                                <div className="text-sm text-muted-foreground">Dias treinados</div>
                            </div>
                            <div className="bg-slate-100 dark:bg-slate-800 rounded-lg p-4 text-center">
                                <div className="text-3xl font-bold text-primary">{logs.length}</div>
                                <div className="text-sm text-muted-foreground">Sets registrados</div>
                            </div>
                            <div className="bg-slate-100 dark:bg-slate-800 rounded-lg p-4 text-center">
                                <div className="text-3xl font-bold text-primary">
                                    {new Set(logs.map(l => l.exerciseId)).size}
                                </div>
                                <div className="text-sm text-muted-foreground">Exercícios diferentes</div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Day Report Modal */}
            <WorkoutDayReport
                date={selectedDate}
                open={reportOpen}
                onOpenChange={setReportOpen}
            />
        </main>
    )
}
