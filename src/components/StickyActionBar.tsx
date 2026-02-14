import React, { useRef } from 'react';
import { useApp } from '../context/AppContext';
import { useSession } from '../hooks/useSession';
import { useGenerateReport } from '../hooks/useGenerateReport';
import { Button } from './ui/button';
import { Printer, RotateCcw, Save, Upload, Loader2 } from 'lucide-react';

export function StickyActionBar() {
    const { dispatch } = useApp();
    const { exportSession, importSession } = useSession();
    const { generate, isGenerating, progress } = useGenerateReport();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleReset = () => {
        if (confirm("Reset entire session? This cannot be undone.")) {
            dispatch({ type: 'RESET_STATE' });
        }
    };

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            importSession(e.target.files[0]);
            e.target.value = '';
        }
    };

    return (
        <div className="fixed bottom-0 left-0 md:left-64 right-0 p-2 md:p-4 bg-background/95 backdrop-blur-md border-t border-border z-50 flex flex-col-reverse md:flex-row items-center justify-between gap-2 md:gap-4 no-print shadow-[0_-5px_20px_rgba(0,0,0,0.5)] transition-all duration-300">
            <div className="hidden md:flex w-full md:w-auto gap-2 items-center justify-between md:justify-start">
                <Button variant="ghost" size="sm" onClick={handleReset} disabled={isGenerating} className="text-muted-foreground hover:text-destructive gap-2 h-10 px-2 md:px-4">
                    <RotateCcw className="w-4 h-4" /> <span className="inline md:inline">Reset</span>
                </Button>

                <div className="w-px h-8 bg-border mx-2 hidden md:block"></div>

                <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={exportSession} disabled={isGenerating} className="gap-2 flex-1 md:flex-none h-10 border-dashed hover:border-solid hover:border-primary/50">
                        <Save className="w-4 h-4" /> <span className="hidden sm:inline">Export</span>
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleImportClick} disabled={isGenerating} className="gap-2 flex-1 md:flex-none h-10 border-dashed hover:border-solid hover:border-primary/50">
                        <Upload className="w-4 h-4" /> <span className="hidden sm:inline">Import</span>
                    </Button>
                </div>

                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept=".json"
                    onChange={handleFileChange}
                />
            </div>

            <Button
                size="lg"
                variant="acid"
                onClick={generate}
                disabled={isGenerating}
                className="shadow-[0_0_20px_rgba(182,255,59,0.2)] hover:shadow-[0_0_30px_rgba(182,255,59,0.4)] transition-all hover:scale-105 active:scale-95 font-bold tracking-wide text-black w-full md:w-48 h-12"
            >
                {isGenerating ? (
                    <>
                        <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                        {progress}%
                    </>
                ) : (
                    <>
                        <Printer className="mr-2 w-5 h-5" /> GENERATE
                    </>
                )}
            </Button>
        </div>
    );
}
