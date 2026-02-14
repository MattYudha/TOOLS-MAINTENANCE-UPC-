import { PHOTOS_PER_PAGE } from './types';

const MAX_WIDTH = 1500;
const QUALITY = 0.8;
const BATCH_SIZE = PHOTOS_PER_PAGE; // Compress 4 at a time

export interface CompressionResult {
    index: number;
    blobUrl: string;
}

/**
 * Compresses a single image file using Canvas.
 * Returns a Promise that resolves to a Blob URL.
 */
function compressSingle(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (event) => {
            const img = new Image();
            img.src = event.target?.result as string;
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                if (width > MAX_WIDTH) {
                    height *= MAX_WIDTH / width;
                    width = MAX_WIDTH;
                }

                canvas.width = width;
                canvas.height = height;

                const ctx = canvas.getContext('2d');
                if (!ctx) {
                    reject(new Error('Canvas context failed'));
                    return;
                }
                ctx.drawImage(img, 0, 0, width, height);

                canvas.toBlob((blob) => {
                    if (blob) {
                        resolve(URL.createObjectURL(blob));
                    } else {
                        reject(new Error('Compression failed'));
                    }
                }, 'image/jpeg', QUALITY);
            };
            img.onerror = (err) => reject(err);
        };
        reader.onerror = (err) => reject(err);
    });
}

/**
 * Compresses multiple images with batching and yielding to keep UI responsive.
 * @param filesMap Mapping of index -> File
 * @param onProgress Callback (completedCount, totalCount)
 */
export async function compressImagesBatch(
    filesMap: Record<number, File | null>,
    onProgress: (completed: number, total: number) => void
): Promise<Record<number, string>> {
    const indices = Object.keys(filesMap).map(Number).filter(i => filesMap[i] !== null);
    const total = indices.length;
    let completed = 0;
    const results: Record<number, string> = {};

    // Process in chunks
    for (let i = 0; i < total; i += BATCH_SIZE) {
        const chunkIndices = indices.slice(i, i + BATCH_SIZE);

        // Process chunk in parallel
        const promises = chunkIndices.map(async (idx) => {
            const file = filesMap[idx]!;
            try {
                const blobUrl = await compressSingle(file);
                return { idx, blobUrl };
            } catch (e) {
                console.error(`Failed to compress image ${idx}`, e);
                return { idx, blobUrl: '' }; // Handle error gracefully
            }
        });

        const chunkResults = await Promise.all(promises);
        chunkResults.forEach(res => {
            if (res.blobUrl) results[res.idx] = res.blobUrl;
        });

        completed += chunkIndices.length;
        onProgress(completed, total);

        // Yield to main thread
        await new Promise(resolve => setTimeout(resolve, 0));
    }

    return results;
}
