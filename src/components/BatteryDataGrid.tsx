import { useApp } from '../context/AppContext';
import { Card, CardHeader, CardTitle } from './ui/card';

export function BatteryDataGrid() {
    const { state, dispatch } = useApp();
    const { batteryRows } = state;

    const handleChange = (index: number, field: string, value: string) => {
        dispatch({
            type: 'UPDATE_BATTERY_ROW',
            payload: { index, row: { [field]: value } }
        });
    };

    return (
        <Card className="w-full overflow-hidden">
            <CardHeader className="bg-secondary/30 pb-4 border-b border-border">
                <CardTitle>Battery Data Grid</CardTitle>
                <p className="text-sm text-muted-foreground font-mono">
                    Manual Review & Edit (32 Batteries)
                </p>
            </CardHeader>
            <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-base md:text-sm text-left">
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
                                    <td className="p-1 md:p-2 border-r border-border/30">
                                        <div className="relative flex items-center">
                                            <input type="text" className="w-full pl-2 pr-6 py-1 bg-transparent outline-none font-mono text-base md:text-sm text-center focus:bg-accent-acid/10 transition-colors rounded" value={row.healthy} onChange={e => handleChange(index, 'healthy', e.target.value)} />
                                            <span className="absolute right-2 text-[10px] text-muted-foreground font-bold pointer-events-none">%</span>
                                        </div>
                                    </td>
                                    <td className="p-1 md:p-2 border-r border-border/30">
                                        <div className="relative flex items-center">
                                            <input type="text" className="w-full pl-2 pr-6 py-1 bg-transparent outline-none font-mono text-base md:text-sm text-center focus:bg-accent-acid/10 transition-colors rounded" value={row.charge} onChange={e => handleChange(index, 'charge', e.target.value)} />
                                            <span className="absolute right-2 text-[10px] text-muted-foreground font-bold pointer-events-none">%</span>
                                        </div>
                                    </td>
                                    <td className="p-1 md:p-2 border-r border-border/30">
                                        <div className="relative flex items-center">
                                            <input type="text" className="w-full pl-2 pr-6 py-1 bg-transparent outline-none font-mono text-base md:text-sm text-center focus:bg-accent-acid/10 transition-colors rounded" value={row.voltage} onChange={e => handleChange(index, 'voltage', e.target.value)} />
                                            <span className="absolute right-2 text-[10px] text-muted-foreground font-bold pointer-events-none">V</span>
                                        </div>
                                    </td>
                                    <td className="p-1 md:p-2 border-r border-border/30">
                                        <div className="relative flex items-center">
                                            <input type="text" className="w-full pl-2 pr-2 py-1 bg-transparent outline-none font-mono text-base md:text-sm text-center focus:bg-accent-acid/10 transition-colors rounded" value={row.cca} onChange={e => handleChange(index, 'cca', e.target.value)} />
                                        </div>
                                    </td>
                                    <td className="p-1 md:p-2 border-r border-border/30">
                                        <div className="relative flex items-center">
                                            <input type="text" className="w-full pl-2 pr-8 py-1 bg-transparent outline-none font-mono text-base md:text-sm text-center focus:bg-accent-acid/10 transition-colors rounded" value={row.resistance} onChange={e => handleChange(index, 'resistance', e.target.value)} />
                                            <span className="absolute right-2 text-[10px] text-muted-foreground font-bold pointer-events-none">mΩ</span>
                                        </div>
                                    </td>
                                    <td className="p-1 md:p-2 border-r border-border/30">
                                        <div className="relative flex items-center">
                                            <input type="text" className="w-full pl-2 pr-6 py-1 bg-transparent outline-none font-mono text-base md:text-sm text-center focus:bg-accent-acid/10 transition-colors rounded" value={row.rated} onChange={e => handleChange(index, 'rated', e.target.value)} />
                                            <span className="absolute right-2 text-[10px] text-muted-foreground font-bold pointer-events-none">A</span>
                                        </div>
                                    </td>
                                    <td className="p-1 md:p-2 relative">
                                        <input
                                            type="text"
                                            className={`w-full px-2 py-1 bg-transparent outline-none font-bold text-center focus:bg-accent-acid/10 transition-colors rounded text-base md:text-xs ${isGood ? 'text-accent-acid' : isReplace ? 'text-destructive' : 'text-foreground'}`}
                                            value={row.status}
                                            onChange={e => handleChange(index, 'status', e.target.value)}
                                        />
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </Card>
    );
}
