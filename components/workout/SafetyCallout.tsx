"use client"

import { useState } from "react"
import { AlertTriangle, ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"

interface SafetyCalloutProps {
    text: string
    defaultOpen?: boolean
}

export function SafetyCallout({ text, defaultOpen = false }: SafetyCalloutProps) {
    const [isOpen, setIsOpen] = useState(defaultOpen)

    if (!text) return null

    return (
        <div className="safety-panel">
            <button
                type="button"
                className="safety-panel-trigger"
                onClick={() => setIsOpen(!isOpen)}
            >
                <AlertTriangle className="h-4 w-4 flex-shrink-0" />
                <span className="flex-1 text-left">
                    {isOpen ? "Ocultar alertas" : "⚠️ Ver alertas de segurança"}
                </span>
                {isOpen ? (
                    <ChevronUp className="h-4 w-4" />
                ) : (
                    <ChevronDown className="h-4 w-4" />
                )}
            </button>

            {isOpen && (
                <div className="safety-panel-content animate-slide-down">
                    <p className="font-semibold mb-1">Como NÃO fazer:</p>
                    <p>{text}</p>
                </div>
            )}
        </div>
    )
}
