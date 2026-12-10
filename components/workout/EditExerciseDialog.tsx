import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useWorkoutStore } from "@/store/useWorkoutStore"
import { useState } from "react"
import { Exercise } from "@/types"

interface EditExerciseDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    exerciseId: string
}

// Simple label+textarea helper
function AreaField({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) {
    return (
        <div className="space-y-1">
            <label className="text-xs font-semibold uppercase text-muted-foreground">{label}</label>
            <textarea
                className="w-full rounded-md border p-2 text-sm bg-background min-h-[80px]"
                value={value}
                onChange={e => onChange(e.target.value)}
            />
        </div>
    )
}

interface EditExerciseFormProps {
    exercise: Exercise
    onSave: (data: Partial<Exercise>) => void
    onCancel: () => void
}

function EditExerciseForm({ exercise, onSave, onCancel }: EditExerciseFormProps) {
    const [formData, setFormData] = useState<Partial<Exercise>>(() => ({
        name: exercise.name,
        justification: exercise.justification || "",
        instructions: exercise.instructions,
        safety_notes: exercise.safety_notes
    }))

    return (
        <>
            <div className="grid gap-4 py-4">
                <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase text-muted-foreground">Nome</label>
                    <Input value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                </div>

                <AreaField
                    label="Justificativa (Por que?)"
                    value={formData.justification || ""}
                    onChange={v => setFormData({ ...formData, justification: v })}
                />

                <AreaField
                    label="Instruções (Como fazer?)"
                    value={formData.instructions || ""}
                    onChange={v => setFormData({ ...formData, instructions: v })}
                />

                <AreaField
                    label="Alertas de Segurança (Como NÃO fazer)"
                    value={formData.safety_notes || ""}
                    onChange={v => setFormData({ ...formData, safety_notes: v })}
                />
            </div>

            <DialogFooter>
                <Button variant="outline" onClick={onCancel}>Cancelar</Button>
                <Button onClick={() => onSave(formData)}>Salvar Alterações</Button>
            </DialogFooter>
        </>
    )
}

export function EditExerciseDialog({ open, onOpenChange, exerciseId }: EditExerciseDialogProps) {
    const { exerciseDatabase, updateExercise } = useWorkoutStore()
    const exercise = exerciseDatabase[exerciseId]

    if (!exercise) return null

    const handleSave = (formData: Partial<Exercise>) => {
        updateExercise(exerciseId, formData)
        onOpenChange(false)
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
                <DialogHeader>
                    <DialogTitle>Editar Exercício</DialogTitle>
                    <DialogDescription>
                        Personalize os textos. As mudanças são salvas apenas no seu navegador.
                    </DialogDescription>
                </DialogHeader>

                {open && (
                    <EditExerciseForm
                        key={exerciseId}
                        exercise={exercise}
                        onSave={handleSave}
                        onCancel={() => onOpenChange(false)}
                    />
                )}
            </DialogContent>
        </Dialog>
    )
}
