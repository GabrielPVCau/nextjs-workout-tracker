"use client"

import { useState } from "react"
import { MoreVertical, Pencil, ArrowRightLeft, Info, History, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

interface ExerciseMenuProps {
    onEdit: () => void
    onSwap: () => void
    onToggleInstructions: () => void
    onToggleHistory?: () => void
    showInstructions: boolean
    hasHistory?: boolean
}

export function ExerciseMenu({
    onEdit,
    onSwap,
    onToggleInstructions,
    onToggleHistory,
    showInstructions,
    hasHistory = false,
}: ExerciseMenuProps) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={onToggleInstructions}>
                    {showInstructions ? (
                        <ChevronUp className="mr-2 h-4 w-4" />
                    ) : (
                        <Info className="mr-2 h-4 w-4" />
                    )}
                    {showInstructions ? "Ocultar instruções" : "Ver instruções"}
                </DropdownMenuItem>

                <DropdownMenuItem onClick={onSwap}>
                    <ArrowRightLeft className="mr-2 h-4 w-4" />
                    Trocar exercício
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={onEdit}>
                    <Pencil className="mr-2 h-4 w-4" />
                    Editar textos
                </DropdownMenuItem>

                {hasHistory && onToggleHistory && (
                    <DropdownMenuItem onClick={onToggleHistory}>
                        <History className="mr-2 h-4 w-4" />
                        Ver histórico completo
                    </DropdownMenuItem>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
