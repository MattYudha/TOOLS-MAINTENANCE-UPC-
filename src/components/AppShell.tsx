import React from 'react';
import { Menu } from 'lucide-react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';

interface AppShellProps {
    children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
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
                            <a href="#" className="block px-3 py-2 rounded-md hover:bg-secondary text-sm font-medium transition-colors text-primary">
                                Report Generator
                            </a>
                        </li>
                    </ul>
                </nav>
            </aside>

            {/* Mobile Header */}
            <div className="md:hidden fixed top-0 left-0 right-0 h-16 border-b border-border bg-card z-50 flex items-center justify-between px-4 no-print">
                <span className="font-sans font-bold text-xl text-primary">UPS</span>
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <Menu className="h-6 w-6" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-[80%] sm:w-[300px]">
                        <SheetHeader>
                            <SheetTitle>UPS ReportGen</SheetTitle>
                        </SheetHeader>
                        <nav className="flex-1 mt-8">
                            <div className="text-muted-foreground text-sm font-mono mb-2">MENU</div>
                            <ul className="space-y-2">
                                <li>
                                    <a href="#" className="block px-3 py-2 rounded-md bg-secondary/50 text-sm font-medium transition-colors text-primary">
                                        Report Generator
                                    </a>
                                </li>
                            </ul>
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
