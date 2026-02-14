import { useCallback } from 'react';
import { useApp } from '../context/AppContext';
import type { Config, BatteryRow } from '../utils/types';

export function useSession() {
    const { state, dispatch } = useApp();

    const exportSession = useCallback(() => {
        const sessionData = {
            version: '1.0',
            timestamp: new Date().toISOString(),
            config: state.config,
            batteryRows: state.batteryRows,
        };

        const blob = new Blob([JSON.stringify(sessionData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `ups-report-${state.config.unitName.replace(/\s+/g, '_') || 'session'}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }, [state.config, state.batteryRows]);

    const importSession = (file: File) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const json = JSON.parse(e.target?.result as string);

                if (!json.config || !json.batteryRows) {
                    throw new Error("Invalid session file format.");
                }

                if (confirm("Importing session will overwrite current data. Continue?")) {
                    dispatch({ type: 'SET_CONFIG', payload: json.config as Config });
                    dispatch({ type: 'SET_BATTERY_ROWS', payload: json.batteryRows as BatteryRow[] });
                    alert("Session imported successfully! Note: Photos must be re-uploaded.");
                }

            } catch (err) {
                alert("Failed to import session: " + (err as Error).message);
            }
        };
        reader.readAsText(file);
    };

    return { exportSession, importSession };
}
