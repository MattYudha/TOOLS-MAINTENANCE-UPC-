import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { parseArrData } from '../utils/parser';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { UploadCloud, Copy, FileText, AlertTriangle } from 'lucide-react';

export function AiParser() {
    const { dispatch } = useApp();
    const [rawText, setRawText] = useState('');
    const [error, setError] = useState<string | null>(null);

    const handleParse = () => {
        if (!rawText.trim()) {
            setError('Please paste data first.');
            return;
        }

        try {
            const rows = parseArrData(rawText);
            // Basic validation: count how many rows have data
            const validRows = rows.filter(r => r.voltage || r.resistance).length;

            if (validRows === 0) {
                setError('No valid battery data found. Check format.');
                return;
            }

            dispatch({ type: 'SET_BATTERY_ROWS', payload: rows });
            setError(null);
            setRawText(''); // Clear on success? Or keep for reference? Let's clear to show it worked.
            // Maybe show a success toast in future
            alert(`Successfully parsed ${validRows} rows!`);
        } catch (e) {
            setError('Failed to parse data.');
        }
    };

    const copyPrompt = () => {
        const promptText = `Bray, ini file PDF isinya 32 foto hasil test baterai UPS. Tolong OCR semua halaman berurutan (Page 1 s/d 32).\n\nEkstrak datanya dan susun jadi format raw data buat tools HTML:\narrData(index) = "Healthy%|Charge%|Voltage V|CCA|Resistance mOhm|Rated A|Status"\n\nRules:\n1. Mulai dari arrData(0) s/d arrData(31).\n2. Koreksi Typo: m2/m0hm -> mOhm, 1208 -> 120 A.\n3. Jika gagal baca, tulis: ERROR|0|0|0|0|0|Check Manual\n\nLangsung output code saja.`;
        navigator.clipboard.writeText(promptText);
        alert('Prompt copied to clipboard!');
    };

    return (
        <Card className="border-accent-acid/20">
            <CardHeader className="bg-secondary/20 pb-4">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex flex-col md:flex-row items-center gap-2 text-center md:text-left">
                        <div className="p-2 rounded bg-accent-acid/10 text-accent-acid">
                            <FileText className="w-5 h-5" />
                        </div>
                        <div>
                            <CardTitle className="text-lg">AI Data Ingestion</CardTitle>
                            <p className="text-xs text-muted-foreground font-mono">Paste OCR output from Gemini/GPT</p>
                        </div>
                    </div>
                    <Button variant="outline" size="sm" onClick={copyPrompt} className="gap-2 text-xs h-8 w-full md:w-auto">
                        <Copy className="w-3 h-3" /> Copy Prompt
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
                <textarea
                    value={rawText}
                    onChange={(e) => setRawText(e.target.value)}
                    placeholder='Paste data here... e.g. arrData(0)="100%|100%|13.6|..."'
                    className="w-full h-32 bg-black border border-input rounded-md p-3 font-mono text-xs text-accent-acid focus:ring-1 focus:ring-accent-acid focus:border-accent-acid outline-none resize-y"
                />

                {error && (
                    <div className="flex items-center gap-2 text-destructive text-sm bg-destructive/10 p-2 rounded">
                        <AlertTriangle className="w-4 h-4" />
                        {error}
                    </div>
                )}

                <Button onClick={handleParse} className="w-full gap-2 font-bold" variant="acid">
                    <UploadCloud className="w-4 h-4" />
                    PROCESS DATA
                </Button>
            </CardContent>
        </Card>
    );
}
