import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { AlertTriangle } from "lucide-react"

interface SafetyCalloutProps {
    text: string
}

export function SafetyCallout({ text }: SafetyCalloutProps) {
    if (!text) return null

    return (
        <Alert variant="destructive" className="border-red-200 bg-red-50 text-red-900 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-200">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Como NÃO fazer</AlertTitle>
            <AlertDescription className="font-medium">
                {text}
            </AlertDescription>
        </Alert>
    )
}
