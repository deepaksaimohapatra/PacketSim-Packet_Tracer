import React from 'react';
import { useSimulationStore } from '../../store/useSimulationStore';
import { ScrollText } from 'lucide-react';
import clsx from 'clsx';

export const PacketLog = () => {
    // specific selectors to avoid re-render on 'logs' change if we only want packets, etc.
    const packets = useSimulationStore(state => state.packets);
    const time = useSimulationStore(state => state.time);

    // We only show the last 10 active packets or "recent events"
    // Since we don't have a persistent log store yet (unless we added `logs` to store, which we did!)
    // Let's use the specific `logs` array if populated, or just show active packets.

    // Actually, `useSimulationStore` has `logs: []`. 
    // We need to populate it. 
    // Ideally, the Engine should call `addLog` when important things happen (Arrival, Drop).

    return (
        <div className="flex-1 flex flex-col min-h-0 border-t border-border mt-2 pt-2">
            <h3 className="text-white font-semibold text-sm mb-2 flex items-center">
                <ScrollText className="w-4 h-4 mr-1 text-slate-400" />
                Packet Log
            </h3>
            <div className="flex-1 overflow-y-auto font-mono text-[10px] space-y-1 pr-1 bg-slate-900 p-2 rounded inner-shadow">
                {packets.length === 0 && <div className="text-slate-600 italic">No active packets</div>}
                {packets.map((p, i) => (
                    <div key={p.packet.id + i} className="flex justify-between items-center text-slate-300">
                        <span className={clsx(
                            "px-1 rounded text-[9px] w-10 text-center mr-2",
                            p.packet.protocol === 'ARP' ? 'bg-amber-900 text-amber-200' :
                                p.packet.protocol === 'ICMP' ? 'bg-emerald-900 text-emerald-200' : 'bg-blue-900'
                        )}>
                            {p.packet.protocol}
                        </span>
                        <div className="flex-1 truncate">
                            {p.fromDeviceId} → ???
                        </div>
                        <div className="text-slate-500">
                            {Math.round(p.progress)}%
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
