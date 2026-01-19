import React, { useState } from 'react';
import { Monitor, Network, Router, Share2, Cable, Smartphone, Server, Laptop, Tablet, Cloud } from 'lucide-react';
import { useTopologyStore } from '../../store/useTopologyStore';
import { PC, Switch, Router as RouterDevice, Hub, DEVICE_TYPES } from '../../simulation/device';
import { CiscoIcons } from '../device/CiscoIcons';

// Category Definitions
const CATEGORIES = [
    {
        id: 'END_DEVICES',
        label: 'End Devices',
        icon: Monitor,
        items: [
            { type: DEVICE_TYPES.PC, subtype: 'PC', label: 'PC', icon: CiscoIcons.PC },
            { type: DEVICE_TYPES.PC, subtype: 'Laptop', label: 'Laptop', icon: CiscoIcons.Laptop },
            { type: DEVICE_TYPES.PC, subtype: 'Server', label: 'Server', icon: CiscoIcons.Server },
            { type: DEVICE_TYPES.PC, subtype: 'Tablet', label: 'Tablet', icon: CiscoIcons.Tablet },
            { type: DEVICE_TYPES.PC, subtype: 'Smartphone', label: 'Smartphone', icon: CiscoIcons.Smartphone },
        ]
    },
    {
        id: 'SWITCHES',
        label: 'Switches',
        icon: Network,
        items: [
            { type: DEVICE_TYPES.SWITCH, label: 'Switch', icon: CiscoIcons.Switch },
            { type: DEVICE_TYPES.HUB, label: 'Hub', icon: CiscoIcons.Hub },
        ]
    },
    {
        id: 'ROUTERS',
        label: 'Routers',
        icon: Router,
        items: [
            { type: DEVICE_TYPES.ROUTER, label: 'Router', icon: CiscoIcons.Router },
            { type: DEVICE_TYPES.ROUTER, label: 'Cloud', icon: CiscoIcons.Cloud },
        ]
    },
    {
        id: 'CONNECTIONS',
        label: 'Connections',
        icon: Cable,
        items: [] // Handled specially
    }
];

export const Toolbar = () => {
    const addDevice = useTopologyStore((state) => state.addDevice);
    const setInteractionMode = useTopologyStore((state) => state.setInteractionMode);
    const interactionMode = useTopologyStore((state) => state.interactionMode);

    // State for selected category
    const [activeCategory, setActiveCategory] = useState('END_DEVICES');

    const handleAddDevice = (type, subtype) => {
        // Add at center of screen (approx) or random position
        const x = 300 + Math.random() * 200;
        const y = 300 + Math.random() * 200;
        let device;
        const idSuffix = Date.now().toString().slice(-4);

        switch (type) {
            case DEVICE_TYPES.PC:
                device = new PC(x, y, `${subtype || 'PC'}-${idSuffix}`);
                device.subtype = subtype || 'PC'; // Add subtype property
                break;
            case DEVICE_TYPES.SWITCH: device = new Switch(x, y, `SW-${idSuffix}`); break;
            case DEVICE_TYPES.ROUTER: device = new RouterDevice(x, y, `R-${idSuffix}`); break;
            case DEVICE_TYPES.HUB: device = new Hub(x, y, `Hub-${idSuffix}`); break;
            default: return;
        }

        addDevice(device);
    };

    const currentCategory = CATEGORIES.find(c => c.id === activeCategory);

    return (
        <div className="flex relative z-20 h-full">
            {/* Primary Category Bar */}
            <aside className="w-14 bg-panel border-r border-border flex flex-col items-center py-4 space-y-4">
                {CATEGORIES.map(cat => (
                    <CategoryButton
                        key={cat.id}
                        icon={cat.icon}
                        label={cat.label}
                        active={activeCategory === cat.id}
                        onClick={() => {
                            setActiveCategory(cat.id);
                            if (cat.id === 'CONNECTIONS') {
                                // If clicking connections, maybe toggle? 
                                // For now just show the subpanel for different cables (if we had them)
                                // But usually Link is a mode.
                            } else {
                                // If switching away from connections, ensure select mode
                                if (interactionMode === 'LINK') setInteractionMode('SELECT');
                            }
                        }}
                    />
                ))}
            </aside>

            {/* Sub-Item Panel (Drawer) */}
            <div className="w-20 bg-slate-900 border-r border-border py-4 flex flex-col items-center space-y-4 overflow-y-auto">
                {/* Special handling for Connections */}
                {activeCategory === 'CONNECTIONS' ? (
                    <ToolButton
                        icon={Cable}
                        label="Cable"
                        active={interactionMode === 'LINK'}
                        onClick={() => setInteractionMode(interactionMode === 'LINK' ? 'SELECT' : 'LINK')}
                    />
                ) : (
                    currentCategory?.items.map((item, idx) => {
                        const ItemIcon = item.icon; // Component
                        return (
                            <button
                                key={idx}
                                onClick={() => handleAddDevice(item.type, item.subtype)}
                                className="p-2 rounded hover:bg-slate-700 text-slate-400 hover:text-white transition-colors flex flex-col items-center group relative"
                                title={item.label}
                            >
                                <div className="w-8 h-8">
                                    <ItemIcon className="w-full h-full" />
                                </div>
                                <span className="text-[10px] mt-1 text-center truncate w-full">{item.label}</span>
                            </button>
                        );
                    })
                )}
            </div>
        </div>
    );
};

const CategoryButton = ({ icon: Icon, label, onClick, active }) => (
    <button
        onClick={onClick}
        className={`p-2 rounded-lg transition-colors flex flex-col items-center group relative ${active ? 'bg-primary text-white' : 'hover:bg-slate-700 text-slate-400'}`}
        title={label}
    >
        <Icon className="w-6 h-6" />
    </button>
);

const ToolButton = ({ icon: Icon, label, onClick, active }) => (
    <button
        onClick={onClick}
        className={`p-2 rounded-lg transition-colors flex flex-col items-center group relative ${active ? 'bg-primary text-white' : 'hover:bg-slate-700 text-slate-400'}`}
        title={label}
    >
        <Icon className="w-6 h-6" />
        <span className="text-[10px] mt-1">{label}</span>
    </button>
);
