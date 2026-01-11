import { Log } from '@/types';

/**
 * Data Export/Import Utilities
 * 
 * Handles exporting and importing workout data (logs) as JSON files.
 * Uses JSON format to preserve data types and nested structures.
 */

interface ExportData {
    version: 1;
    exportDate: string;
    logs: Log[];
}

/**
 * Validates that the imported data has the correct structure
 */
function validateExportData(data: unknown): data is ExportData {
    if (!data || typeof data !== 'object') return false;

    const obj = data as Record<string, unknown>;

    // Check version
    if (obj.version !== 1) return false;

    // Check exportDate
    if (typeof obj.exportDate !== 'string') return false;

    // Check logs array
    if (!Array.isArray(obj.logs)) return false;

    // Validate each log entry
    for (const log of obj.logs) {
        if (!log || typeof log !== 'object') return false;

        const l = log as Record<string, unknown>;

        if (typeof l.id !== 'string') return false;
        if (typeof l.date !== 'number') return false;
        if (typeof l.workoutId !== 'string') return false;
        if (typeof l.exerciseId !== 'string') return false;
        if (typeof l.setNumber !== 'number') return false;
        if (typeof l.weight !== 'number') return false;
        if (typeof l.reps !== 'number') return false;
        if (typeof l.rir !== 'number') return false;
    }

    return true;
}

/**
 * Creates a downloadable JSON file with all workout logs
 */
export function exportWorkoutData(logs: Log[]): void {
    const exportData: ExportData = {
        version: 1,
        exportDate: new Date().toISOString(),
        logs,
    };

    const jsonString = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    // Create temporary download link
    const link = document.createElement('a');
    link.href = url;
    link.download = `treino-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Clean up the URL
    URL.revokeObjectURL(url);
}

/**
 * Parses and validates an imported JSON file
 * Returns the logs array if valid, or throws an error
 */
export async function importWorkoutData(file: File): Promise<Log[]> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (event) => {
            try {
                const text = event.target?.result as string;
                const data = JSON.parse(text);

                if (!validateExportData(data)) {
                    reject(new Error('Arquivo inválido. O formato não corresponde a um backup de treino válido.'));
                    return;
                }

                resolve(data.logs);
            } catch (error) {
                reject(new Error('Erro ao ler o arquivo. Certifique-se de que é um arquivo JSON válido.'));
            }
        };

        reader.onerror = () => {
            reject(new Error('Erro ao ler o arquivo.'));
        };

        reader.readAsText(file);
    });
}

/**
 * Export a workout plan to Markdown format
 * Includes exercise names, justifications, instructions, and last logged weight/reps
 */
export function exportWorkoutToMarkdown(
    workout: { id: string; name: string; description: string; exercises: { slotId: string; title: string; primaryExerciseId: string; targetSets: number; targetReps: string; targetRir?: string; notes?: string }[] },
    exerciseDatabase: Record<string, { id: string; name: string; justification?: string; instructions: string; safety_notes: string; options?: { id: string; name: string }[] }>,
    logs: Log[]
): void {
    let markdown = `# ${workout.name}\n\n`;
    
    if (workout.description) {
        markdown += `**${workout.description}**\n\n`;
    }

    workout.exercises.forEach((slot, index) => {
        const exercise = exerciseDatabase[slot.primaryExerciseId];
        if (!exercise) return;

        markdown += `**${slot.title}**\n\n`;
        markdown += `* **[${exercise.name}]**\n`;
        
        if (exercise.justification) {
            markdown += `* **Justificativa:** ${exercise.justification}\n`;
        }
        
        markdown += `* **Como fazer:** ${exercise.instructions}\n`;
        
        if (exercise.safety_notes) {
            markdown += `* **Como NÃO fazer:** ${exercise.safety_notes}\n`;
        }
        
        if (exercise.options && exercise.options.length > 0) {
            markdown += `* *Opções:* ${exercise.options.map(o => o.name).join(', ')}\n`;
        }
        markdown += `\n`;

        // Get last logged data for this exercise
        const exerciseLogs = logs
            .filter(l => l.exerciseId === slot.primaryExerciseId && l.workoutId === workout.id)
            .sort((a, b) => b.date - a.date);

        // Group by the most recent session (same date)
        const lastSessionLogs: { setNumber: number; weight: number; reps: number; rir: number }[] = [];
        if (exerciseLogs.length > 0) {
            const lastDate = new Date(exerciseLogs[0].date).toDateString();
            exerciseLogs
                .filter(l => new Date(l.date).toDateString() === lastDate)
                .sort((a, b) => a.setNumber - b.setNumber)
                .forEach(l => {
                    lastSessionLogs.push({
                        setNumber: l.setNumber,
                        weight: l.weight,
                        reps: l.reps,
                        rir: l.rir
                    });
                });
        }

        // Generate the set table
        markdown += `| **Set** | **Reps** | **Weight** | **RIR** |\n`;
        markdown += `| --- | --- | --- | --- |\n`;
        
        for (let i = 1; i <= slot.targetSets; i++) {
            const loggedSet = lastSessionLogs.find(s => s.setNumber === i);
            const reps = loggedSet ? loggedSet.reps : '';
            const weight = loggedSet ? loggedSet.weight : '';
            const rir = slot.targetRir || '';
            markdown += `| ${i} | ${reps} | ${weight} | ${rir} |\n`;
        }
        
        markdown += `\n---\n\n`;
    });

    // Create and download the file
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${workout.name.replace(/[^a-zA-Z0-9]/g, '_')}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}
