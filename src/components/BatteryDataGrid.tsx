import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle } from './ui/card';
import type { BatteryRow } from '../utils/types';
import { MobileBatteryCard } from './MobileBatteryCard';
import { BatteryInput } from './BatteryInput';

export function BatteryDataGrid() {
    const { state, dispatch } = useApp();
    const { batteryRows } = state;

    const handleChange = (index: number, field: keyof BatteryRow, value: string) => {
        dispatch({
            type: 'UPDATE_BATTERY_ROW',
            payload: { index, row: { [field]: value } }
        });
    };

    return (
        <div className="w-full space-y-4">
            <Card className="w-full">
                <CardHeader className="bg-secondary/30 pb-4 border-b border-border">
                    <CardTitle>Battery Data Grid</CardTitle>
                    <p className="text-sm text-muted-foreground font-mono">
                        Manual Review & Edit (32 Batteries)
                    </p>
                </CardHeader>

                {/* DESKTOP VIEW: Table */}
                <div className="hidden md:block w-full overflow-x-auto pb-2">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-muted-foreground uppercase bg-black border-b border-border font-mono">
                            <tr>
                                <th className="px-4 py-3 text-center w-12">#</th>
                                <th className="px-4 py-3">Healthy %</th>
                                <th className="px-4 py-3">Charge %</th>
                                <th className="px-4 py-3">Volts (V)</th>
                                <th className="px-4 py-3">CCA</th>
                                <th className="px-4 py-3">Res (mΩ)</th>
                                <th className="px-4 py-3">Rated (A)</th>
                                <th className="px-4 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/30 bg-card/50">
                            {batteryRows.map((row, index) => {
                                const isGood = row.status.toUpperCase().includes('GOOD');
                                const isReplace = row.status.toUpperCase().includes('REPLACE') || row.status.toUpperCase().includes('BAD');

                                return (
                                    <tr key={index} className="hover:bg-secondary/40 transition-colors">
                                        <td className="px-2 py-2 text-center font-mono text-muted-foreground border-r border-border/30">
                                            {String(index + 1).padStart(2, '0')}
                                        </td>
                                        <td className="p-2 border-r border-border/30">
                                            <BatteryInput
                                                value={row.healthy}
                                                onChange={e => handleChange(index, 'healthy', e.target.value)}
                                                unit="%"
                                                className="h-9 text-sm" // Desktop optimized
                                            />
                                        </td>
                                        <td className="p-2 border-r border-border/30">
                                            <BatteryInput
                                                value={row.charge}
                                                onChange={e => handleChange(index, 'charge', e.target.value)}
                                                unit="%"
                                                className="h-9 text-sm"
                                            />
                                        </td>
                                        <td className="p-2 border-r border-border/30">
                                            <BatteryInput
                                                value={row.voltage}
                                                onChange={e => handleChange(index, 'voltage', e.target.value)}
                                                unit="V"
                                                className="h-9 text-sm"
                                            />
                                        </td>
                                        <td className="p-2 border-r border-border/30">
                                            <BatteryInput
                                                value={row.cca}
                                                onChange={e => handleChange(index, 'cca', e.target.value)}
                                                className="h-9 text-sm"
                                            />
                                        </td>
                                        <td className="p-2 border-r border-border/30">
                                            <BatteryInput
                                                value={row.resistance}
                                                onChange={e => handleChange(index, 'resistance', e.target.value)}
                                                unit="mΩ"
                                                className="h-9 text-sm"
                                            />
                                        </td>
                                        <td className="p-2 border-r border-border/30">
                                            <BatteryInput
                                                value={row.rated}
                                                onChange={e => handleChange(index, 'rated', e.target.value)}
                                                unit="A"
                                                className="h-9 text-sm"
                                            />
                                        </td>
                                        <td className="p-2 relative">
                                            <BatteryInput
                                                type="text"
                                                value={row.status}
                                                onChange={e => handleChange(index, 'status', e.target.value)}
                                                className={`h-9 text-sm font-bold ${isGood ? 'text-accent-acid' : isReplace ? 'text-destructive' : 'text-foreground'}`}
                                            />
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* MOBILE VIEW: Card Deck */}
            <div className="md:hidden space-y-3">
                {batteryRows.map((row, index) => (
                    <MobileBatteryCard
                        key={index}
                        row={row}
                        index={index}
                        onChange={handleChange}
                    />
                ))}
            </div>
        </div>
    );
}
