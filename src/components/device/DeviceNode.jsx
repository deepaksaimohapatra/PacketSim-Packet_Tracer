import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTopologyStore } from '../../store/useTopologyStore';
import { CiscoIcons } from './CiscoIcons';
import clsx from 'clsx';
import { Box } from 'lucide-react';

export const DeviceNode = ({ device }) => {
    const updateDevice = useTopologyStore(state => state.updateDevice);
    const interactionMode = useTopologyStore(state => state.interactionMode);
    const startNodeId = useTopologyStore(state => state.startNodeId);
    const setStartNodeId = useTopologyStore(state => state.setStartNodeId);
    const addLink = useTopologyStore(state => state.addLink);
    const setSelectedDevice = useTopologyStore(state => state.setSelectedDevice);

    const [isHovered, setIsHovered] = useState(false);

    // Map types to new icons
    // Map types to new icons
    const getIcon = () => {
        if (device.subtype && CiscoIcons[device.subtype]) {
            return CiscoIcons[device.subtype];
        }
        return CiscoIcons[device.type] || Box;
    };

    const IconComponent = getIcon();

    const handleClick = (e) => {
        if (interactionMode === 'LINK') {
            e.stopPropagation();
            if (!startNodeId) {
                setStartNodeId(device.id);
            } else {
                if (startNodeId !== device.id) {
                    import('../../simulation/link').then(({ Link }) => {
                        const newLink = new Link(startNodeId, `port-${Date.now()}`, device.id, `port-${Date.now() + 1}`);
                        addLink(newLink);
                        setStartNodeId(null);
                    });
                }
            }
        } else {
            // Select Mode
            e.stopPropagation();
            setSelectedDevice(device.id);
        }
    };

    // Grid configuration
    const gridSize = 20;

    const snapToGrid = (value) => Math.round(value / gridSize) * gridSize;

    return (
        <motion.div
            drag={interactionMode === 'SELECT'}
            dragMomentum={false}
            // Snap logic integrated into drag constraints or easier: modify onDrag behavior
            // Framer motion dragElastic={0} might help
            initial={{ x: device.position.x, y: device.position.y }}
            onDragEnd={(event, info) => {
                const rawX = device.position.x + info.offset.x;
                const rawY = device.position.y + info.offset.y;

                updateDevice(device.id, {
                    position: {
                        x: snapToGrid(rawX),
                        y: snapToGrid(rawY)
                    }
                });
            }}
            // Modify transform while dragging to visual snap? 
            // Hard with just onDrag. For now, snap on release is standard for these web sims without complex logic.
            // Or use dragTransition to snap.
            dragTransition={{ power: 0, timeConstant: 0 }} // Stop immediately
            onClick={handleClick}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className={clsx(
                "absolute flex flex-col items-center justify-center rounded-sm cursor-grab active:cursor-grabbing w-20 h-20 z-10",
                interactionMode === 'LINK' && "cursor-crosshair",
                startNodeId === device.id && "ring-2 ring-warning rounded-full"
            )}
            style={{ x: device.position.x, y: device.position.y }}
        >
            {/* Tooltip */}
            {isHovered && (
                <div className="absolute -top-16 bg-slate-900 border border-slate-700 p-2 rounded shadow-xl text-xs text-slate-200 z-50 pointer-events-none w-48">
                    <div className="font-bold text-primary mb-1">{device.name}</div>
                    <div className="grid grid-cols-[auto_1fr] gap-x-2">
                        {device.ipAddress && <><span className="text-slate-400">IP:</span> <span>{device.ipAddress}</span></>}
                        <span className="text-slate-400">MAC:</span> <span className="font-mono">{device.macAddress}</span>
                        <span className="text-slate-400">Status:</span> <span className={device.status === 'active' ? 'text-success' : 'text-error'}>{device.status}</span>
                    </div>
                </div>
            )}

            <IconComponent className={clsx("w-14 h-14 transition-all duration-300", isHovered ? "drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]" : "")} />

            <span className="text-[10px] text-slate-300 font-sans mt-1 px-1 bg-slate-900/80 rounded group-hover:text-white">
                {device.name}
            </span>
        </motion.div>
    );
};
