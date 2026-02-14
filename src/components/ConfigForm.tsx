import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useApp } from "../context/AppContext";
import type { Config } from "../utils/types";
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';

export function ConfigForm() {
    const { state, dispatch } = useApp();
    const { register, watch, formState: { errors } } = useForm<Config>({
        // Removed resolver to prevent any validation blocking. Data is synced raw.
        defaultValues: state.config,
        mode: 'onChange'
    });

    // Watch all fields to update state on change
    const values = watch();

    useEffect(() => {
        // Dispatch update whenever values change.
        // Cast values to Config because watch() returns Partial<Config> 
        // but we want to treat it as the config source of truth.
        // Since we initialized with defaultValues, it should be mostly complete.
        if (values) {
            dispatch({ type: 'SET_CONFIG', payload: values as Config });
        }
    }, [values, dispatch]);

    return (
        <Card className="w-full max-w-full mx-auto border-border bg-card shadow-sm">
            <CardHeader className="border-b border-border/50 pb-4">
                <CardTitle>Report Metadata</CardTitle>
                <p className="text-sm text-muted-foreground font-mono">
                    Target Location & Unit Identification
                </p>
            </CardHeader>
            <CardContent className="pt-6">
                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="lokasi">Location / Branch</Label>
                        <Input id="lokasi" {...register('lokasi')} placeholder="e.g. BRANCH TANGERANG" />
                        {errors.lokasi && <span className="text-destructive text-xs">{errors.lokasi.message}</span>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="unitName">Unit Identifier</Label>
                        <Input id="unitName" {...register('unitName')} placeholder="e.g. UPS 10 KVA" />
                        {errors.unitName && <span className="text-destructive text-xs">{errors.unitName.message}</span>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="specs">Specs Device</Label>
                        <Input id="specs" {...register('specs')} placeholder="e.g. 10 KVA (12V 9AH)" />
                        {errors.specs && <span className="text-destructive text-xs">{errors.specs.message}</span>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="tanggal">Inspection Date</Label>
                        <Input id="tanggal" {...register('tanggal')} placeholder="e.g. 14 FEBRUARI 2026" />
                        {errors.tanggal && <span className="text-destructive text-xs">{errors.tanggal.message}</span>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="logo">Report Logo (Optional)</Label>
                        <div className="flex items-center gap-4">
                            <Input
                                id="logo"
                                type="file"
                                accept="image/*"
                                className="cursor-pointer"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        const reader = new FileReader();
                                        reader.onload = (ev) => {
                                            dispatch({ type: 'SET_LOGO', payload: ev.target?.result as string });
                                        };
                                        reader.readAsDataURL(file);
                                    }
                                }}
                            />
                            {state.logoDataUrl && (
                                <div className="h-10 w-10 relative border rounded overflow-hidden">
                                    <img src={state.logoDataUrl} alt="Logo" className="object-contain w-full h-full" />
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="md:col-span-2 space-y-2">
                        <Label htmlFor="team">Technician Team</Label>
                        <Input id="team" {...register('team')} placeholder="e.g. ALWI & PARTNER" />
                        {errors.team && <span className="text-destructive text-xs">{errors.team.message}</span>}
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
