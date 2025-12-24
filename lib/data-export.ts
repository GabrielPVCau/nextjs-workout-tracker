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
