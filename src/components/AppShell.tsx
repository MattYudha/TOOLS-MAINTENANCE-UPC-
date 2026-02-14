import React, { useRef } from 'react';
import { Menu, RotateCcw, Save, Upload } from 'lucide-react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { useApp } from '../context/AppContext';
import { useSession } from '../hooks/useSession';

interface AppShellProps {
    children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
    const { dispatch } = useApp();
    const { exportSession, importSession } = useSession();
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
        <div className="flex min-h-screen bg-background text-foreground font-serif">
            {/* Sidebar Rail (Desktop) - Hidden on Print */}
            <aside className="w-64 border-r border-border bg-card hidden md:flex flex-col no-print fixed top-0 bottom-0 left-0 z-10">
                <div className="h-16 flex items-center justify-center border-b border-border">
                    <span className="font-sans font-bold text-xl text-primary">UPS</span>
                </div>
                <nav className="flex-1 p-4">
                    <div className="text-muted-foreground text-sm font-mono mb-2">MENU</div>
                    <ul className="space-y-2">
                        <li>
                            <a href="#" className="block px-3 py-2 rounded-md hover:bg-primary/10 text-sm font-medium transition-colors text-primary bg-secondary/50">
                                Report Generator
                            </a>
                        </li>
                    </ul>
                </nav>
            </aside>

            {/* Mobile Header */}
            <div className="md:hidden fixed top-0 left-0 right-0 h-16 border-b border-border bg-card z-50 flex items-center justify-between px-4 no-print shadow-sm">
                <span className="font-sans font-bold text-xl text-primary">UPS</span>
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <Menu className="h-6 w-6" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-[85%] sm:w-[300px] bg-card border-r border-border">
                        <SheetHeader className="border-b border-border pb-4">
                            <SheetTitle className="text-left font-sans text-xl text-primary">UPS ReportGen</SheetTitle>
                        </SheetHeader>
                        <nav className="flex-1 mt-6 space-y-6">
                            <div>
                                <div className="text-muted-foreground text-xs font-mono mb-3 uppercase tracking-wider">Navigation</div>
                                <ul className="space-y-2">
                                    <li>
                                        <a href="#" className="block px-3 py-2 rounded-md bg-secondary/50 text-sm font-medium transition-colors text-primary border border-primary/10">
                                            Report Generator
                                        </a>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <div className="text-muted-foreground text-xs font-mono mb-3 uppercase tracking-wider">Actions</div>
                                <div className="grid grid-cols-2 gap-3">
                                    <Button variant="outline" size="sm" onClick={exportSession} className="justify-start gap-2 h-10 border-border/50 bg-secondary/20">
                                        <Save className="w-4 h-4" /> Export
                                    </Button>
                                    <Button variant="outline" size="sm" onClick={handleImportClick} className="justify-start gap-2 h-10 border-border/50 bg-secondary/20">
                                        <Upload className="w-4 h-4" /> Import
                                    </Button>
                                    <Button variant="ghost" size="sm" onClick={handleReset} className="col-span-2 justify-start gap-2 h-10 text-muted-foreground hover:text-destructive hover:bg-destructive/10">
                                        <RotateCcw className="w-4 h-4" /> Reset Session
                                    </Button>
                                </div>
                                {/* Hidden Input for Import */}
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    className="hidden"
                                    accept=".json"
                                    onChange={handleFileChange}
                                />
                            </div>
                        </nav>
                    </SheetContent>
                </Sheet>
            </div>

            {/* Main Content Area */}
            <main className="flex-1 md:ml-64 p-4 md:p-8 no-print min-h-screen pt-20 md:pt-8 pb-32">
                <div className="max-w-7xl mx-auto">
                    {children}
                </div>
            </main>

            {/* Print Container */}
            <div id="print-root" className="print-only hidden"></div>
        </div>
    );
}
