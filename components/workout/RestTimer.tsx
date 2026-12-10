"use client"

import { useState, useEffect, useCallback } from "react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Play, Pause, RotateCcw, X, Plus, Minus } from "lucide-react"
import { useWorkoutStore } from "@/store/useWorkoutStore"
import * as VisuallyHidden from "@radix-ui/react-visually-hidden"

interface RestTimerProps {
    isOpen: boolean
    onClose: () => void
    initialSeconds?: number
    onTimerComplete?: () => void
}

export function RestTimer({ isOpen, onClose, initialSeconds, onTimerComplete }: RestTimerProps) {
    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-sm p-0 overflow-hidden">
                <VisuallyHidden.Root>
                    <DialogTitle>Timer de Descanso</DialogTitle>
                </VisuallyHidden.Root>
                {isOpen && (
                    <RestTimerContent
                        key={initialSeconds ?? "default"}
                        onClose={onClose}
                        initialSeconds={initialSeconds}
                        onTimerComplete={onTimerComplete}
                    />
                )}
            </DialogContent>
        </Dialog>
    )
}

function RestTimerContent({
    onClose,
    initialSeconds,
    onTimerComplete,
}: Omit<RestTimerProps, "isOpen">) {
    const { restTimerConfig, updateRestTimerConfig } = useWorkoutStore()
    const defaultTime = initialSeconds ?? restTimerConfig.defaultSeconds

    const [timeLeft, setTimeLeft] = useState(defaultTime)
    const [isRunning, setIsRunning] = useState(restTimerConfig.autoStart)
    const [customTime, setCustomTime] = useState(defaultTime)

    // Countdown logic
    useEffect(() => {
        if (!isRunning || timeLeft <= 0) return

        const interval = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    setIsRunning(false)
                    if (restTimerConfig.soundEnabled) {
                        // Play a simple beep using Web Audio API
                        try {
                            const AudioContextCtor =
                                window.AudioContext ||
                                (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
                            if (AudioContextCtor) {
                                const audioContext = new AudioContextCtor()
                                const oscillator = audioContext.createOscillator()
                                const gainNode = audioContext.createGain()
                                oscillator.connect(gainNode)
                                gainNode.connect(audioContext.destination)
                                oscillator.frequency.value = 800
                                oscillator.type = "sine"
                                gainNode.gain.value = 0.3
                                oscillator.start()
                                setTimeout(() => oscillator.stop(), 200)
                            }
                        } catch {
                            console.log("Audio not available")
                        }
                    }
                    onTimerComplete?.()
                    return 0
                }
                return prev - 1
            })
        }, 1000)

        return () => clearInterval(interval)
    }, [isRunning, timeLeft, restTimerConfig.soundEnabled, onTimerComplete])

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins}:${secs.toString().padStart(2, "0")}`
    }

    const handleAddTime = (delta: number) => {
        setTimeLeft((prev) => Math.max(0, prev + delta))
    }

    const handleReset = () => {
        setTimeLeft(customTime)
        setIsRunning(true)
    }

    const handleSetDefault = (seconds: number) => {
        updateRestTimerConfig({ defaultSeconds: seconds })
    }

    const progress = timeLeft / customTime
    const circumference = 2 * Math.PI * 45 // radius = 45

    const quickTimes = [60, 90, 120, 180]

    return (
        <div className="flex flex-col items-center p-6 space-y-6">
                    {/* Header */}
                    <div className="flex w-full justify-between items-center">
                        <h3 className="text-lg font-semibold">Descanso</h3>
                        <Button variant="ghost" size="icon" onClick={onClose}>
                            <X className="h-4 w-4" />
                        </Button>
                    </div>

                    {/* Timer Circle */}
                    <div className="relative w-40 h-40">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                            {/* Background circle */}
                            <circle
                                cx="50"
                                cy="50"
                                r="45"
                                className="stroke-muted"
                                strokeWidth="8"
                                fill="none"
                            />
                            {/* Progress circle */}
                            <circle
                                cx="50"
                                cy="50"
                                r="45"
                                className="timer-ring"
                                style={{
                                    stroke: timeLeft > 0 ? "hsl(var(--primary))" : "hsl(var(--success))",
                                    strokeDasharray: circumference,
                                    strokeDashoffset: circumference * (1 - progress),
                                }}
                            />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="timer-display">{formatTime(timeLeft)}</span>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center gap-4">
                        <Button
                            variant="outline"
                            size="icon"
                            className="h-12 w-12 rounded-full"
                            onClick={() => handleAddTime(-15)}
                        >
                            <Minus className="h-5 w-5" />
                        </Button>

                        <Button
                            variant={isRunning ? "secondary" : "default"}
                            size="icon"
                            className="h-16 w-16 rounded-full"
                            onClick={() => setIsRunning(!isRunning)}
                        >
                            {isRunning ? (
                                <Pause className="h-6 w-6" />
                            ) : (
                                <Play className="h-6 w-6 ml-1" />
                            )}
                        </Button>

                        <Button
                            variant="outline"
                            size="icon"
                            className="h-12 w-12 rounded-full"
                            onClick={() => handleAddTime(15)}
                        >
                            <Plus className="h-5 w-5" />
                        </Button>
                    </div>

                    {/* Reset */}
                    <Button variant="ghost" size="sm" onClick={handleReset}>
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Reiniciar
                    </Button>

                    {/* Quick time buttons */}
                    <div className="flex gap-2">
                        {quickTimes.map((seconds) => (
                            <Button
                                key={seconds}
                                variant={customTime === seconds ? "default" : "outline"}
                                size="sm"
                                className="text-xs"
                                onClick={() => {
                                    setCustomTime(seconds)
                                    setTimeLeft(seconds)
                                    handleSetDefault(seconds)
                                }}
                            >
                                {formatTime(seconds)}
                            </Button>
                        ))}
                    </div>

                    {/* Skip button */}
                    <Button
                        variant="ghost"
                        className="w-full"
                        onClick={onClose}
                    >
                        Pular descanso
                    </Button>
                </div>
    )
}
