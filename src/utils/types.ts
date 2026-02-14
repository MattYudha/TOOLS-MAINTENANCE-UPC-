import { z } from 'zod';

export const TOTAL_BATTERIES = 32;
export const PHOTOS_PER_PAGE = 4;
export const DEFAULT_RATED_A = 120;

export const ErrorLevel = {
    INFO: 'info',
    WARN: 'warn',
    CRITICAL: 'critical',
} as const;

export type ErrorLevel = typeof ErrorLevel[keyof typeof ErrorLevel];

export type HelperVariant = 'info' | 'warning' | 'destructive' | 'default';

export const ConfigSchema = z.object({
    lokasi: z.string().min(1, 'Lokasi wajib diisi'),
    unitName: z.string().min(1, 'Unit Identifier wajib diisi'),
    specs: z.string().min(1, 'Spec Device wajib diisi'),
    tanggal: z.string().min(1, 'Tanggal Inspeksi wajib diisi'),
    team: z.string().min(1, 'Dibuat Oleh wajib diisi'),
});

export type Config = z.infer<typeof ConfigSchema>;

export const BatteryRowSchema = z.object({
    healthy: z.string().default(''),
    charge: z.string().default(''),
    voltage: z.string().default(''),
    cca: z.string().default(''),
    resistance: z.string().default(''),
    rated: z.string().default(String(DEFAULT_RATED_A)),
    status: z.string().default(''),
});

export type BatteryRow = z.infer<typeof BatteryRowSchema>;

export const NormalizedBatteryDataSchema = z.object({
    h_fmt: z.string(),
    c_fmt: z.string(),
    v_fmt: z.string(),
    cca_fmt: z.string(),
    r_fmt: z.string(),
    rated_fmt: z.string(),
    stat: z.string(),
});

export type NormalizedBatteryData = z.infer<typeof NormalizedBatteryDataSchema>;

// Mapping: Index (0-31) -> File Object (or null if missing)
export type PhotoMapping = Record<number, File | null>;

export interface AppState {
    config: Config;
    logoDataUrl: string | null;

    // Raw Inputs
    photoMapping: PhotoMapping;
    batteryRows: BatteryRow[];

    // Artifacts
    compressedImages: Record<number, string>; // Map index -> Blob URL

    // UI State
    isGenerating: boolean;
    activeStep: number;
}
