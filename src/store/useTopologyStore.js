import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { engine } from '../simulation/engine';

export const useTopologyStore = create(
    persist(
        (set, get) => ({
            devices: [],
            links: [],

            addDevice: (device) => set((state) => ({
                devices: [...state.devices, device]
            })),

            updateDevice: (id, updates) => set((state) => ({
                devices: state.devices.map(d => d.id === id ? { ...d, ...updates } : d)
            })),

            removeDevice: (id) => set((state) => ({
                devices: state.devices.filter(d => d.id !== id),
                links: state.links.filter(l => l.sourceDeviceId !== id && l.targetDeviceId !== id)
            })),

            addLink: (link) => set((state) => ({
                links: [...state.links, link]
            })),

            removeLink: (id) => set((state) => ({
                links: state.links.filter(l => l.id !== id)
            })),

            interactionMode: 'SELECT', // 'SELECT' | 'LINK'
            startNodeId: null, // For linking
            selectedDeviceId: null, // For property panel

            setInteractionMode: (mode) => set({ interactionMode: mode, startNodeId: null }),
            setStartNodeId: (id) => set({ startNodeId: id }),
            setSelectedDevice: (id) => set({ selectedDeviceId: id }),

            // Helper to attach to window for Engine access (as referenced in engine.js)
            init: () => {
                window.TopologyStore = {
                    getState: get
                };
            }
        }),
        {
            name: 'packet-tracer-topology',
            partialize: (state) => ({ devices: state.devices, links: state.links }),
        }
    )
);
