import React, { useRef, useState } from 'react';
import { useTopologyStore } from '../../store/useTopologyStore';
import { useSimulationStore } from '../../store/useSimulationStore';
import { DeviceNode } from '../device/DeviceNode';
import { ConnectionLine } from './ConnectionLine';
import { motion } from 'framer-motion';

export const NetworkCanvas = () => {
    const devices = useTopologyStore(state => state.devices);
    const links = useTopologyStore(state => state.links);
    const init = useTopologyStore(state => state.init);
    const setSelectedDevice = useTopologyStore(state => state.setSelectedDevice);

    const packets = useSimulationStore(state => state.packets);
    const constraintsRef = useRef(null);

    // Initialize store hook for window access (if not already done)
    React.useEffect(() => {
        init();
    }, [init]);

    const handleBgClick = () => {
        setSelectedDevice(null);
    };

    return (
        <div
            className="flex-1 bg-canvas relative overflow-hidden h-full cursor-crosshair"
            onClick={handleBgClick}
        >
            {/* Background Grid - Major and Minor Lines */}
            <div className="absolute inset-0 pointer-events-none opacity-20"
                style={{
                    backgroundSize: '20px 20px',
                    backgroundImage: `
                        linear-gradient(to right, var(--grid-major) 1px, transparent 1px),
                        linear-gradient(to bottom, var(--grid-major) 1px, transparent 1px)
                    `
                }}
            />
            <div className="absolute inset-0 pointer-events-none opacity-20"
                style={{
                    backgroundSize: '100px 100px',
                    backgroundImage: `
                        linear-gradient(to right, var(--grid-minor) 1px, transparent 1px),
                        linear-gradient(to bottom, var(--grid-minor) 1px, transparent 1px)
                    `
                }}
            />

            {/* SVG Layer for Links & Packets */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                {links.map(link => (
                    <ConnectionLine
                        key={link.id}
                        link={link}
                        devices={devices}
                        packets={packets.filter(p => p.linkId === link.id)}
                    />
                ))}
            </svg>

            {/* Device Layer */}
            <div ref={constraintsRef} className="w-full h-full">
                {devices.map(device => (
                    <DeviceNode key={device.id} device={device} />
                ))}
            </div>
        </div>
    );
};
