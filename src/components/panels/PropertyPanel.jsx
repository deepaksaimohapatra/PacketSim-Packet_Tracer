import React from 'react';
import { useTopologyStore } from '../../store/useTopologyStore';
import { PacketLog } from './PacketLog';
import { PingControl } from './PingControl';
import { Trash2 } from 'lucide-react';

export const PropertyPanel = () => {
    const devices = useTopologyStore(state => state.devices);
    const updateDevice = useTopologyStore(state => state.updateDevice);
    const selectedDeviceId = useTopologyStore(state => state.selectedDeviceId);
    const removeDevice = useTopologyStore(state => state.removeDevice);
    const setSelectedDevice = useTopologyStore(state => state.setSelectedDevice);

    // Safety check if device was deleted while selected
    const selectedDevice = devices.find(d => d.id === selectedDeviceId);

    const handleChangeIp = (id, newIp) => {
        updateDevice(id, { ipAddress: newIp });
    };

    const handleDelete = () => {
        if (selectedDeviceId) {
            removeDevice(selectedDeviceId);
            setSelectedDevice(null);
        }
    };

    return (
        <div className="flex-1 flex flex-col min-h-0 h-full">
            <h2 className="font-semibold mb-4 text-white border-b border-border pb-2 flex justify-between items-center">
                <span>{selectedDevice ? 'Configuration' : 'Properties'}</span>
                {selectedDevice && (
                    <button
                        onClick={handleDelete}
                        className="text-slate-400 hover:text-red-500 transition-colors p-1 rounded hover:bg-slate-800"
                        title="Delete Device"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                )}
            </h2>

            <div className="flex-shrink-0 max-h-[50%] overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-slate-700 mb-4">
                {!selectedDevice ? (
                    <div className="text-slate-500 text-sm text-center italic mt-10">
                        Select a device to configure
                    </div>
                ) : (
                    <div className="bg-slate-800 p-4 rounded border border-slate-700 shadow-lg">
                        <div className="font-bold text-primary mb-2 flex justify-between items-center">
                            <span className="text-lg">{selectedDevice.name}</span>
                            <span className="text-slate-500 text-xs bg-slate-900 px-2 py-1 rounded">{selectedDevice.type}</span>
                        </div>

                        <div className="text-sm space-y-4">
                            <div>
                                <span className="text-slate-400 block mb-1">MAC Address</span>
                                <span className="font-mono text-slate-200 bg-slate-900 px-2 py-1 rounded block">{selectedDevice.macAddress}</span>
                            </div>

                            {selectedDevice.type === 'PC' && (
                                <div className="space-y-4">
                                    <div>
                                        <span className="text-slate-400 block mb-1">IP Address</span>
                                        <input
                                            type="text"
                                            className="w-full bg-slate-900 border border-slate-600 rounded px-2 py-1 text-slate-200 focus:border-primary focus:outline-none font-mono"
                                            value={selectedDevice.ipAddress || ''}
                                            onChange={(e) => handleChangeIp(selectedDevice.id, e.target.value)}
                                            placeholder="x.x.x.x"
                                        />
                                    </div>
                                    <div>
                                        <span className="text-slate-400 block mb-1">Subnet Mask</span>
                                        <input
                                            type="text"
                                            className="w-full bg-slate-900 border border-slate-600 rounded px-2 py-1 text-slate-200 focus:border-primary focus:outline-none font-mono"
                                            value={selectedDevice.subnetMask || '255.255.255.0'}
                                            onChange={(e) => updateDevice(selectedDevice.id, { subnetMask: e.target.value })}
                                            placeholder="255.255.255.0"
                                        />
                                    </div>
                                    <div>
                                        <span className="text-slate-400 block mb-1">Default Gateway</span>
                                        <input
                                            type="text"
                                            className="w-full bg-slate-900 border border-slate-600 rounded px-2 py-1 text-slate-200 focus:border-primary focus:outline-none font-mono"
                                            value={selectedDevice.gateway || ''}
                                            onChange={(e) => updateDevice(selectedDevice.id, { gateway: e.target.value })}
                                            placeholder="x.x.x.x"
                                        />
                                    </div>

                                    <div className="pt-2 border-t border-slate-700">
                                        <span className="text-slate-400 block mb-2">Network Tools</span>
                                        <PingControl device={selectedDevice} />
                                    </div>
                                </div>
                            )}

                            {selectedDevice.arpTable && Object.keys(selectedDevice.arpTable).length > 0 && (
                                <div className="pt-2 border-t border-slate-700">
                                    <span className="text-slate-400 block mb-2">ARP Table</span>
                                    <div className="bg-slate-900 rounded p-2 space-y-1">
                                        {Object.entries(selectedDevice.arpTable).map(([ip, mac]) => (
                                            <div key={ip} className="flex justify-between font-mono text-[10px] text-slate-300">
                                                <span>{ip}</span>
                                                <span className="text-slate-500">{mac}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>

            <PacketLog />
        </div>
    );
};
