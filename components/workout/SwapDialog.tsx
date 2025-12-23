import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useWorkoutStore } from "@/store/useWorkoutStore"
import { ArrowRightLeft } from "lucide-react"

interface SwapDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    workoutId: string
    slotId: string
    currentExerciseId: string
    availableIds: string[]
}

export function SwapDialog({ open, onOpenChange, workoutId, slotId, currentExerciseId, availableIds }: SwapDialogProps) {
    const { exerciseDatabase, swapExercise } = useWorkoutStore()

    const handleSwap = (newId: string) => {
        swapExercise(workoutId, slotId, newId)
        onOpenChange(false)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Substituir Exercício</DialogTitle>
                    <DialogDescription>
                        Escolha uma variação segura para este slot.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    {availableIds.map((id) => {
                        const ex = exerciseDatabase[id]
                        if (!ex) return null
                        const isCurrent = id === currentExerciseId

                        return (
                            <div key={id} className="flex items-center justify-between rounded-md border p-4">
                                <div className="space-y-1">
                                    <p className="font-medium leading-none">{ex.name}</p>
                                    {isCurrent && <span className="text-xs text-muted-foreground">(Atual)</span>}
                                </div>
                                {!isCurrent && (
                                    <Button size="sm" variant="outline" onClick={() => handleSwap(id)}>
                                        <ArrowRightLeft className="mr-2 h-3 w-3" />
                                        Trocar
                                    </Button>
                                )}
                            </div>
                        )
                    })}
                </div>
            </DialogContent>
        </Dialog>
    )
}
