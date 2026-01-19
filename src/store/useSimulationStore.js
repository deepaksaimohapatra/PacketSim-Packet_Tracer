import { create } from 'zustand';
import { engine } from '../simulation/engine';

export const useSimulationStore = create((set, get) => ({
    isRunning: false,
    time: 0,
    packets: [], // For UI rendering (synced from engine)
    logs: [],

    togglePlay: () => {
        const isRunning = !get().isRunning;
        set({ isRunning });
        if (isRunning) engine.start();
        else engine.stop();
    },

    step: () => {
        engine.stop();
        set({ isRunning: false });
        // Manually tick
        const topology = window.TopologyStore.getState();
        engine.tick(100, topology); // 100ms step
    },

    reset: () => {
        engine.stop();
        engine.time = 0;
        engine.packets = [];
        set({ isRunning: false, time: 0, packets: [], logs: [] });
    },

    addLog: (message) => set((state) => ({
        logs: [...state.logs, { id: Date.now(), message }]
    })),

    // Called by Engine on tick
    syncEngine: (time, packets) => {
        set({ time, packets: [...packets] });
    },

    init: () => {
        window.SimulationStore = {
            getState: get
        };
    }
}));

// Wire up the engine callback
engine.onUpdate = (time) => {
    useSimulationStore.getState().syncEngine(time, engine.packets);
};
