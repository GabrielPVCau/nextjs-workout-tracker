'use client';

import { useState, useRef } from 'react';
import { Download, Upload, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useWorkoutStore } from '@/store/useWorkoutStore';
import { exportWorkoutData, importWorkoutData } from '@/lib/data-export';

type ImportMode = 'replace' | 'merge';

export function DataManagement() {
    const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
    const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);
    const [importMode, setImportMode] = useState<ImportMode>('replace');
    const [pendingFile, setPendingFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const { getLogs, importLogs } = useWorkoutStore();

    const handleExport = () => {
        const logs = getLogs();

        if (logs.length === 0) {
            setFeedback({ type: 'error', message: 'Não há dados para exportar.' });
            setTimeout(() => setFeedback(null), 3000);
            return;
        }

        exportWorkoutData(logs);
        setFeedback({ type: 'success', message: `${logs.length} registros exportados com sucesso!` });
        setTimeout(() => setFeedback(null), 3000);
    };

    const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setPendingFile(file);
            setIsImportDialogOpen(true);
        }
        // Reset input so same file can be selected again
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleImportModeSelect = (mode: ImportMode) => {
        setImportMode(mode);
        setIsImportDialogOpen(false);
        setIsConfirmDialogOpen(true);
    };

    const handleConfirmImport = async () => {
        if (!pendingFile) return;

        setIsLoading(true);
        try {
            const logs = await importWorkoutData(pendingFile);
            importLogs(logs, importMode === 'merge');

            setFeedback({
                type: 'success',
                message: `${logs.length} registros ${importMode === 'merge' ? 'adicionados' : 'importados'} com sucesso!`
            });
        } catch (error) {
            setFeedback({
                type: 'error',
                message: error instanceof Error ? error.message : 'Erro ao importar arquivo.'
            });
        } finally {
            setIsLoading(false);
            setIsConfirmDialogOpen(false);
            setPendingFile(null);
            setTimeout(() => setFeedback(null), 5000);
        }
    };

    const handleCancelImport = () => {
        setIsImportDialogOpen(false);
        setIsConfirmDialogOpen(false);
        setPendingFile(null);
    };

    return (
        <div className="space-y-4">
            {/* Feedback Alert */}
            {feedback && (
                <Alert variant={feedback.type === 'error' ? 'destructive' : 'default'} className={feedback.type === 'success' ? 'border-green-500 text-green-700 dark:text-green-400' : ''}>
                    {feedback.type === 'success' ? (
                        <CheckCircle2 className="h-4 w-4" />
                    ) : (
                        <AlertCircle className="h-4 w-4" />
                    )}
                    <AlertTitle>{feedback.type === 'success' ? 'Sucesso' : 'Erro'}</AlertTitle>
                    <AlertDescription>{feedback.message}</AlertDescription>
                </Alert>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
                <Button
                    variant="outline"
                    onClick={handleExport}
                    className="flex-1"
                >
                    <Download className="mr-2 h-4 w-4" />
                    Exportar Dados
                </Button>

                <Button
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1"
                >
                    <Upload className="mr-2 h-4 w-4" />
                    Importar Dados
                </Button>

                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json"
                    onChange={handleFileSelect}
                    className="hidden"
                />
            </div>

            {/* Import Mode Selection Dialog */}
            <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Como deseja importar?</DialogTitle>
                        <DialogDescription>
                            Escolha como os dados importados devem ser tratados.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-3 py-4">
                        <Button
                            variant="outline"
                            className="w-full justify-start h-auto py-3"
                            onClick={() => handleImportModeSelect('replace')}
                        >
                            <div className="text-left">
                                <div className="font-medium">Substituir todos os dados</div>
                                <div className="text-sm text-muted-foreground">
                                    Remove todos os dados atuais e usa apenas os do arquivo.
                                </div>
                            </div>
                        </Button>

                        <Button
                            variant="outline"
                            className="w-full justify-start h-auto py-3"
                            onClick={() => handleImportModeSelect('merge')}
                        >
                            <div className="text-left">
                                <div className="font-medium">Mesclar com dados existentes</div>
                                <div className="text-sm text-muted-foreground">
                                    Mantém os dados atuais e adiciona os novos (sem duplicatas).
                                </div>
                            </div>
                        </Button>
                    </div>

                    <DialogFooter>
                        <Button variant="ghost" onClick={handleCancelImport}>
                            Cancelar
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Confirm Import Dialog */}
            <Dialog open={isConfirmDialogOpen} onOpenChange={setIsConfirmDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Confirmar Importação</DialogTitle>
                        <DialogDescription>
                            {importMode === 'replace'
                                ? 'Tem certeza que deseja substituir todos os seus dados? Esta ação não pode ser desfeita.'
                                : 'Os dados do arquivo serão adicionados aos seus dados existentes.'}
                        </DialogDescription>
                    </DialogHeader>

                    <DialogFooter className="gap-2 sm:gap-0">
                        <Button variant="ghost" onClick={handleCancelImport} disabled={isLoading}>
                            Cancelar
                        </Button>
                        <Button
                            variant={importMode === 'replace' ? 'destructive' : 'default'}
                            onClick={handleConfirmImport}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Importando...
                                </>
                            ) : (
                                'Confirmar'
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
