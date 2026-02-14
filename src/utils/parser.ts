import { TOTAL_BATTERIES, DEFAULT_RATED_A } from './types';
import type { BatteryRow } from './types';

/**
 * Cleans numeric strings:
 * - Replaces ',' with '.'
 * - Removes non-numeric characters (except dot)
 * - Heuristic fixes (e.g., "1208" -> "120" if likely rated)
 */
export function cleanNum(str: string, isRated = false): string {
    if (!str) return "";

    let cleaned = str.replace(',', '.').replace(/[^0-9.]/g, '');

    // Heuristic: '1208' -> '120' typically happens in OCR for 120A
    if (isRated && cleaned === '1208') {
        return '120';
    }

    return cleaned;
}

/**
 * Parses raw text from AI OCR output.
 * Targeted Format: arrData(index) = "Healthy%|Charge%|Voltage V|CCA|Resistance mOhm|Rated A|Status"
 */
export function parseArrData(rawText: string): BatteryRow[] {
    const rows: BatteryRow[] = Array(TOTAL_BATTERIES).fill(null).map(() => ({
        healthy: '', charge: '', voltage: '', cca: '', resistance: '', rated: String(DEFAULT_RATED_A), status: ''
    }));

    if (!rawText) return rows;

    // Regex to find arrData(X) = "..."
    // Group 1: Index
    // Group 2: Content
    const regex = /arrData\((\d+)\)\s*=\s*"([^"]*)"/g;
    let match;
    let foundMatches = false;

    while ((match = regex.exec(rawText)) !== null) {
        foundMatches = true;
        const idx = parseInt(match[1], 10);
        const content = match[2];

        if (idx >= 0 && idx < TOTAL_BATTERIES) {
            const parts = content.split('|');
            // Expected: H | C | V | CCA | R | Rated | Status

            rows[idx] = {
                healthy: cleanNum(parts[0] || ''),
                charge: cleanNum(parts[1] || ''),
                voltage: cleanNum(parts[2] || ''),
                cca: cleanNum(parts[3] || ''),
                resistance: cleanNum(parts[4] || ''),
                rated: cleanNum(parts[5] || '', true) || String(DEFAULT_RATED_A),
                status: (parts[6] || 'GOOD BATTERY').trim()
            };
        }
    }

    // Fallback: If no "arrData" pattern found, try line-by-line generic split pipe
    // This supports pasting just the content without the variable assignment
    if (!foundMatches) {
        const lines = rawText.split('\n');
        let currentRow = 0;

        for (const line of lines) {
            if (line.includes('|') && currentRow < TOTAL_BATTERIES) {
                const parts = line.split('|');
                // Basic heuristic validation: needs at least 3 parts to be considered data
                if (parts.length >= 3) {
                    rows[currentRow] = {
                        healthy: cleanNum(parts[0] || ''),
                        charge: cleanNum(parts[1] || ''),
                        voltage: cleanNum(parts[2] || ''),
                        cca: cleanNum(parts[3] || ''),
                        resistance: cleanNum(parts[4] || ''),
                        rated: cleanNum(parts[5] || '', true) || String(DEFAULT_RATED_A),
                        status: (parts[6] || 'GOOD BATTERY').trim()
                    };
                    currentRow++;
                }
            }
        }
    }

    return rows;
}
