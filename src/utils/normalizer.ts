import type { BatteryRow, NormalizedBatteryData } from './types';
// TOTAL_BATTERIES unused in this file based on build log

import { cleanNum } from './parser';

export function normalizeBatteryRows(rows: BatteryRow[]): NormalizedBatteryData[] {
    return rows.map(row => {
        // Basic cleaning again just to be safe
        const h = cleanNum(row.healthy);
        const c = cleanNum(row.charge);
        const v = cleanNum(row.voltage);
        const cca = cleanNum(row.cca);
        const r = cleanNum(row.resistance);
        const rated = cleanNum(row.rated);
        const stat = row.status.trim();

        return {
            h_fmt: h ? `${h}%` : '-',
            c_fmt: c ? `${c}%` : '-',
            v_fmt: v ? `${v} V` : '-',
            cca_fmt: cca ? cca : '-',
            r_fmt: r ? `${r} mΩ` : '-',
            rated_fmt: rated ? `${rated} A` : '-',
            stat: stat || '-'
        };
    });
}
