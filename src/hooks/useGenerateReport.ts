import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { compressImagesBatch } from '../utils/compression';

export function useGenerateReport() {
    const { state, dispatch } = useApp();
    const [isGenerating, setIsGenerating] = useState(false);
    const [progress, setProgress] = useState(0);

    const generate = async () => {
        // 1. Validation (Gate)
        const photoCount = Object.values(state.photoMapping).filter(Boolean).length;

        if (photoCount < 32) {
            if (!confirm(`WARNING: Only ${photoCount}/32 photos mapped. The report may be incomplete. Continue anyway?`)) {
                return;
            }
        }

        setIsGenerating(true);
        dispatch({ type: 'SET_GENERATING', payload: true });

        try {
            // 2. Memory Cleanup: Revoke old compressed images
            // This is crucial for the "Performance Budget"
            Object.values(state.compressedImages).forEach(url => {
                if (url) URL.revokeObjectURL(url);
            });

            // 3. Compression Pipeline
            const mapping = state.photoMapping;

            const compressedMap = await compressImagesBatch(mapping, (done, total) => {
                const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                setProgress(pct);
            });

            // 4. Update State
            // Dispatch individually or batch? Batch is better for renders, but our reducer is simple.
            // Let's just dispatch.
            Object.entries(compressedMap).forEach(([idx, url]) => {
                dispatch({
                    type: 'SET_COMPRESSED_IMAGE',
                    payload: { index: Number(idx), url }
                });
            });

            // 5. Trigger Print
            setTimeout(() => {
                setIsGenerating(false);
                dispatch({ type: 'SET_GENERATING', payload: false });
                window.print();
            }, 1000);

        } catch (error) {
            console.error("Generation Failed", error);
            alert("Generation Failed: " + (error as Error).message);
            setIsGenerating(false);
            dispatch({ type: 'SET_GENERATING', payload: false });
        }
    };

    return { generate, isGenerating, progress };
}
