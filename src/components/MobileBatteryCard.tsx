import type { BatteryRow } from '../utils/types';
import { BatteryInput } from './BatteryInput';
import { Card } from './ui/card';

interface MobileBatteryCardProps {
    row: BatteryRow;
    index: number;
    onChange: (index: number, field: keyof BatteryRow, value: string) => void;
}

export function MobileBatteryCard({ row, index, onChange }: MobileBatteryCardProps) {
    const isGood = row.status.toUpperCase().includes('GOOD');
    const isReplace = row.status.toUpperCase().includes('REPLACE') || row.status.toUpperCase().includes('BAD');

    return (
        <Card className="p-4 bg-secondary/10 border-border/50">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-border/30">
                <span className="font-mono text-sm text-muted-foreground">
                    #{String(index + 1).padStart(2, '0')}
                </span>
                <div className={`px-2 py-0.5 rounded text-xs font-bold ${isGood ? 'bg-accent-acid/10 text-accent-acid' : isReplace ? 'bg-destructive/10 text-destructive' : 'bg-secondary text-muted-foreground'}`}>
                    {row.status || 'UNKNOWN'}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {/* Row 1: Voltage & CCA (Critical) */}
                <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold pl-1">Voltage</label>
                    <BatteryInput
                        value={row.voltage}
                        onChange={e => onChange(index, 'voltage', e.target.value)}
                        unit="V"
                        placeholder="0.0"
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold pl-1">CCA</label>
                    <BatteryInput
                        value={row.cca}
                        onChange={e => onChange(index, 'cca', e.target.value)}
                        placeholder="0"
                    />
                </div>

                {/* Row 2: Resistance & Rated */}
                <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold pl-1">Resist</label>
                    <BatteryInput
                        value={row.resistance}
                        onChange={e => onChange(index, 'resistance', e.target.value)}
                        unit="mΩ"
                        placeholder="0.00"
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold pl-1">Rated</label>
                    <BatteryInput
                        value={row.rated}
                        onChange={e => onChange(index, 'rated', e.target.value)}
                        unit="A"
                        placeholder="0"
                    />
                </div>

                {/* Row 3: Healthy & Charge (Secondary) */}
                <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold pl-1">Healthy</label>
                    <BatteryInput
                        value={row.healthy}
                        onChange={e => onChange(index, 'healthy', e.target.value)}
                        unit="%"
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold pl-1">Charge</label>
                    <BatteryInput
                        value={row.charge}
                        onChange={e => onChange(index, 'charge', e.target.value)}
                        unit="%"
                    />
                </div>
            </div>

            {/* Status Input Override if needed */}
            <div className="mt-4 pt-3 border-t border-border/30">
                <label className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold pl-1">Manual Status Override</label>
                <BatteryInput
                    type="text"
                    value={row.status}
                    onChange={e => onChange(index, 'status', e.target.value)}
                    className={`font-bold ${isGood ? 'text-accent-acid' : isReplace ? 'text-destructive' : ''}`}
                />
            </div>
        </Card>
    );
}
