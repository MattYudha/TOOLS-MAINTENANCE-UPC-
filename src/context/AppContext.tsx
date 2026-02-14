
import React, { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { AppState, Config, BatteryRow, PhotoMapping } from '../utils/types';
import { TOTAL_BATTERIES, DEFAULT_RATED_A } from '../utils/types';
import { suggestMapping } from '../utils/mapping';

// --- INITIAL STATE ---
const initialState: AppState = {
    config: {
        lokasi: '',
        unitName: '',
        specs: '',
        tanggal: '',
        team: '',
    },
    logoDataUrl: null,
    photoMapping: Array(TOTAL_BATTERIES).fill(null).reduce((acc, _, i) => ({ ...acc, [i]: null }), {} as PhotoMapping),
    batteryRows: Array(TOTAL_BATTERIES).fill(null).map(() => ({
        healthy: '', charge: '', voltage: '', cca: '', resistance: '', rated: String(DEFAULT_RATED_A), status: ''
    })),
    compressedImages: {},
    isGenerating: false,
    activeStep: 0,
};

// --- ACTIONS ---
type Action =
    | { type: 'SET_CONFIG'; payload: Partial<Config> }
    | { type: 'SET_LOGO'; payload: string | null }
    | { type: 'UPLOAD_PHOTOS'; payload: File[] }
    | { type: 'UPDATE_MAPPING'; payload: { index: number; file: File | null } }
    | { type: 'UPDATE_BATTERY_ROW'; payload: { index: number; row: Partial<BatteryRow> } }
    | { type: 'SET_BATTERY_ROWS'; payload: BatteryRow[] }
    | { type: 'SET_COMPRESSED_IMAGE'; payload: { index: number; url: string } }
    | { type: 'SET_GENERATING'; payload: boolean }
    | { type: 'SET_STEP'; payload: number }
    | { type: 'RESET_STATE' };

// --- REDUCER ---
function appReducer(state: AppState, action: Action): AppState {
    switch (action.type) {
        case 'SET_CONFIG':
            return { ...state, config: { ...state.config, ...action.payload } };
        case 'SET_LOGO':
            return { ...state, logoDataUrl: action.payload };
        case 'UPLOAD_PHOTOS': {
            // Auto-suggest mapping for new files
            // Note: This replaces existing mapping if we want a fresh start, 
            // or we could merge. For now, let's merge with existing if empty.
            // But the requirement says "resolvePhotoMapping" is authoritative.
            // We'll use the helper to suggest mapping for the *new* files combined with *existing* values?
            // Simpler: Just resolve mapping for the input files.
            // Actually, typically users upload a batch.
            const newMapping = suggestMapping(action.payload);
            return { ...state, photoMapping: newMapping };
        }
        case 'UPDATE_MAPPING':
            return {
                ...state,
                photoMapping: {
                    ...state.photoMapping,
                    [action.payload.index]: action.payload.file,
                },
            };
        case 'UPDATE_BATTERY_ROW': {
            const newRows = [...state.batteryRows];
            newRows[action.payload.index] = { ...newRows[action.payload.index], ...action.payload.row };
            return { ...state, batteryRows: newRows };
        }
        case 'SET_BATTERY_ROWS':
            return { ...state, batteryRows: action.payload };
        case 'SET_COMPRESSED_IMAGE':
            return {
                ...state,
                compressedImages: {
                    ...state.compressedImages,
                    [action.payload.index]: action.payload.url
                }
            };
        case 'SET_GENERATING':
            return { ...state, isGenerating: action.payload };
        case 'SET_STEP':
            return { ...state, activeStep: action.payload };
        case 'RESET_STATE':
            return initialState;
        default:
            return state;
    }
}

// --- CONTEXT ---
interface AppContextType {
    state: AppState;
    dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(appReducer, initialState);

    return (
        <AppContext.Provider value={{ state, dispatch }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
}
