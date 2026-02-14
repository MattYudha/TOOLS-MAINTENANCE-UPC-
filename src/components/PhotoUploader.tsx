import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { TOTAL_BATTERIES } from '../utils/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Upload, X } from 'lucide-react';

export function PhotoUploader() {
    const { state, dispatch } = useApp();
    const { photoMapping } = state;
    const [previews, setPreviews] = useState<Record<number, string>>({});

    // --- PREVIEW MANAGEMENT ---
    useEffect(() => {
        const newPreviews: Record<number, string> = {};
        const slots = Object.keys(photoMapping).map(Number);

        // Create new URLs for current mapping
        slots.forEach(i => {
            const file = photoMapping[i];
            if (file) {
                newPreviews[i] = URL.createObjectURL(file);
            }
        });

        setPreviews(newPreviews);

        // Cleanup function revokes URLs when component unmounts or mapping changes
        return () => {
            Object.values(newPreviews).forEach(url => URL.revokeObjectURL(url));
        };
    }, [photoMapping]);

    // --- HANDLERS ---
    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            // Convert FileList to Array
            const filesArray = Array.from(e.target.files);
            dispatch({ type: 'UPLOAD_PHOTOS', payload: filesArray });
            // Reset input value to allow re-uploading same file if needed
            e.target.value = '';
        }
    };

    const handleRemove = (index: number) => {
        dispatch({ type: 'UPDATE_MAPPING', payload: { index, file: null } });
    };

    const filledCount = Object.values(photoMapping).filter(Boolean).length;

    return (
        <Card className="w-full">
            <CardHeader className="border-b border-border/50 bg-secondary/10 pb-4">
                <div className="flex items-center justify-between">
                    <CardTitle className="tracking-tight">Photo Documentation</CardTitle>
                    {/* Mobile Counter */}
                    <div className="md:hidden">
                        <span className={`text-xl font-mono font-bold ${filledCount === 32 ? 'text-accent-acid' : filledCount === 0 ? 'text-muted-foreground' : 'text-primary'}`}>
                            {String(filledCount).padStart(2, '0')}<span className="text-muted-foreground/30 text-sm">/</span>{TOTAL_BATTERIES}
                        </span>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-2">
                    <p className="text-xs md:text-sm text-muted-foreground font-mono">
                        Target: Upload 32 battery photos. Standardize filenames for auto-mapping.
                    </p>
                    {/* Desktop Counter */}
                    <div className="hidden md:block text-right">
                        <span className={`text-3xl font-mono font-bold ${filledCount === 32 ? 'text-accent-acid' : filledCount === 0 ? 'text-muted-foreground' : 'text-primary'}`}>
                            {String(filledCount).padStart(2, '0')}<span className="text-muted-foreground/30 text-lg">/</span>{TOTAL_BATTERIES}
                        </span>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="pt-6">
                {/* ACTION BAR */}
                <div className="mb-6">
                    <div className="relative group cursor-pointer border-2 border-dashed border-border hover:border-accent-acid/50 hover:bg-accent-acid/5 transition-all rounded-lg p-4 md:p-8 text-center">
                        <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={handleFileSelect}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <div className="flex flex-col items-center gap-3">
                            <div className="bg-secondary p-3 rounded-full group-hover:bg-accent-acid group-hover:text-black transition-colors">
                                <Upload className="w-6 h-6" />
                            </div>
                            <div>
                                <div className="font-bold text-lg text-foreground group-hover:text-accent-acid transition-colors">Click or Drag Files Here</div>
                                <div className="text-xs text-muted-foreground font-mono mt-1">Supports JPG/PNG • Max 32 Files</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* GRID */}
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-8 gap-2 md:gap-3">
                    {Array.from({ length: TOTAL_BATTERIES }).map((_, i) => {
                        const file = photoMapping[i];
                        const hasFile = !!file;
                        const previewUrl = previews[i];

                        return (
                            <div
                                key={i}
                                className={`
                    relative group aspect-square rounded-md border transition-all overflow-hidden
                    ${hasFile
                                        ? 'border-transparent shadow-[0_0_10px_rgba(0,0,0,0.5)]'
                                        : 'border-border/30 bg-secondary/20 hover:border-primary/30'}
                `}
                            >
                                {/* Index Badge */}
                                <div className={`
                    absolute top-1 left-1 z-10 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold pointer-events-none
                    ${hasFile ? 'bg-black/60 text-white backdrop-blur-sm' : 'text-muted-foreground/40'}
                 `}>
                                    {String(i + 1).padStart(2, '0')}
                                </div>

                                {hasFile && previewUrl ? (
                                    <>
                                        <img
                                            src={previewUrl}
                                            alt={`Slot ${i + 1}`}
                                            className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700 ease-out"
                                        />
                                        {/* Overlay Actions */}
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                            <Button
                                                variant="destructive"
                                                size="icon"
                                                className="h-8 w-8 rounded-full shadow-lg"
                                                onClick={() => handleRemove(i)}
                                            >
                                                <X className="w-4 h-4" />
                                            </Button>
                                        </div>
                                        {/* Filename Chip */}
                                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent pt-4 pb-1.5 px-2">
                                            <p className="text-[10px] text-white/90 font-mono truncate text-center">
                                                {file.name}
                                            </p>
                                        </div>
                                    </>
                                ) : (
                                    // Empty State
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span className="text-[10px] font-mono font-bold text-primary tracking-widest">+ ADD</span>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
