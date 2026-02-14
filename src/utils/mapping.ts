import { TOTAL_BATTERIES, type PhotoMapping } from './types';

/**
 * Extracts the first numeric sequence from a filename.
 * Used for heuristic sorting.
 */
function extractNumber(filename: string): number | null {
    const match = filename.match(/(\d+)/);
    if (match) {
        return parseInt(match[1], 10);
    }
    return null;
}

/**
 * Suggests an initial mapping based on file names.
 * Tries to place "Battery-01.jpg" into index 0.
 * Fallback: Sorts by filename number and fills sequentially.
 */
export function suggestMapping(files: File[]): PhotoMapping {
    const mapping: PhotoMapping = {};

    // Initialize with nulls
    for (let i = 0; i < TOTAL_BATTERIES; i++) {
        mapping[i] = null;
    }

    // Heuristic: Check if filenames contain explicit indices 1..32
    // We use a set of used numbers to avoid collision
    const usedIndices = new Set<number>();
    const unassignedFiles: File[] = [];

    // First pass: Direct index matching
    files.forEach(file => {
        const num = extractNumber(file.name);
        // If number is within 1..32 range and slot is free
        if (num !== null && num >= 1 && num <= TOTAL_BATTERIES && !usedIndices.has(num - 1)) {
            mapping[num - 1] = file;
            usedIndices.add(num - 1);
        } else {
            unassignedFiles.push(file);
        }
    });

    // Second pass: Fill remaining slots sequentially with unassigned files
    // Only if the user didn't have explicit numbering for everything
    if (unassignedFiles.length > 0) {
        // Sort unassigned files just in case (e.g. upload order or name)
        unassignedFiles.sort((a, b) => {
            const nA = extractNumber(a.name) || 0;
            const nB = extractNumber(b.name) || 0;
            return nA - nB;
        });

        let fileIdx = 0;
        for (let i = 0; i < TOTAL_BATTERIES; i++) {
            if (mapping[i] === null && fileIdx < unassignedFiles.length) {
                mapping[i] = unassignedFiles[fileIdx];
                fileIdx++;
            }
        }
    }

    return mapping;
}

/**
 * Example usage:
 * const mapping = suggestMapping(files);
 * setPhotoMapping(mapping);
 */
