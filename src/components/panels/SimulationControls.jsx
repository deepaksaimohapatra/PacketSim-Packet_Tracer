import React from 'react';
import { Play, Pause, Square, RotateCcw } from 'lucide-react';
import { useSimulationStore } from '../../store/useSimulationStore';

export const SimulationControls = () => {
    const { isRunning, togglePlay, step, reset, time } = useSimulationStore();

    return (
        <div className="flex items-center space-x-2 bg-slate-800 p-1 rounded-lg border border-slate-700">
            <button onClick={togglePlay} className="p-1 hover:bg-slate-700 rounded text-success">
                {isRunning ? <Pause size={20} /> : <Play size={20} />}
            </button>
            <button onClick={step} className="p-1 hover:bg-slate-700 rounded text-primary" title="Step">
                <span className="font-mono text-xs font-bold px-1">STEP</span>
            </button>
            <button onClick={reset} className="p-1 hover:bg-slate-700 rounded text-error" title="Reset">
                <RotateCcw size={20} />
            </button>

            <div className="px-2 border-l border-slate-700">
                <span className="font-mono text-xs text-slate-400">{(time / 1000).toFixed(2)}s</span>
            </div>
        </div>
    );
};
