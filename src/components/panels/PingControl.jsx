import React, { useState } from 'react';
import { Play, Square } from 'lucide-react';
import { useSimulationStore } from '../../store/useSimulationStore';
import { useTopologyStore } from '../../store/useTopologyStore';
import { engine } from '../../simulation/engine';
import { createPacket } from '../../simulation/packet';

export const PingControl = ({ device }) => {
    const [targetIp, setTargetIp] = useState('');
    const { addLog } = useSimulationStore();
    const { devices } = useTopologyStore();

    const handlePing = () => {
        if (!targetIp) return;

        // 1. Validate Target
        // Ideally checking if it's a valid IP, but for now just non-empty

        // 2. Create Packet
        // Mac address will be resolved by ARP in the engine/device logic
        // But initially, the PC sends an ARP request if it doesn't know the MAC.
        // For simplicity in this UI trigger, we can let the Device.send() handle logic,
        // or manually inject the packet.

        // Let's manually inject an ICMP packet for now to kickstart. 
        // Logic: PC needs to know Gateway or Local subnet. 
        // If we just use the engine's sendPacket, we need a link. 
        // Better: Call device.ping(targetIp) if it existed, or construct here.

        const packet = createPacket({
            sourceIP: device.ipAddress,
            destinationIP: targetIp,
            sourceMAC: device.macAddress,
            destinationMAC: 'FF:FF:FF:FF:FF:FF', // Broadcast initially if unknown, OR let ARP handle it.
            // Actually, correct logic: 
            // - Check ARP table. If exists -> Unicast MAC.
            // - If not -> Buffer Packet, Send ARP Broadcast.

            // To be safe and simple: We send an "ICMP" intent. 
            // But since our Device classes are classes, we can try to invoke a method if they persist.
            // Requirement said "persistence issues" might lose methods. 
            // So we treat 'device' as plain data and use a helper or the Engine.

            protocol: 'ICMP',
            payload: { type: 'ECHO_REQUEST', data: 'PingData' }
        });

        // We need to inject this into the "send queue" of the device.
        // The engine processes packets in transit.
        // We need to find the link connected to the device to put it on the wire.

        // Finding the first link for the device (assuming single NIC for PC)
        // Accessing store state directly for links
        const links = window.TopologyStore.getState().links;
        const link = links.find(l => l.sourceDeviceId === device.id || l.targetDeviceId === device.id);

        if (!link) {
            addLog(`Error: ${device.name} is not connected to any link.`);
            return;
        }

        // We need to determine the correct "outgoing" direction/link-id if user has multiple.
        // For PC, usually one.

        // Push to Engine
        // Note: Realistically, the "Device" logic handles ARP. 
        // If we inject a packet with Broadcast MAC, switches will flood it.
        // If destination IP matches another PC, it might reply.

        // However, standard Ping is Unicast L2 if ARP works.
        // Let's try sending a Broadcast L2 ICMP and see if our simple Switch handles it (it floods broadcast).
        // The target PC needs to accept it. 
        // Standard NICs drop unicast mismatch, but accept Broadcast.
        // But ICMP Echo Request is usually not L2 Broadcast.

        // Workaround for "Lost Methods":
        // We really should rely on the device logic.
        // Let's manually trigger the ARP sequence 'simulation' style or just send 'blindly'.

        addLog(`Info: ${device.name} pinging ${targetIp}...`);

        engine.sendPacket(packet, link.id, device.id);
    };

    return (
        <div className="flex gap-2 mt-1">
            <input
                type="text"
                className="flex-1 bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs font-mono text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-primary"
                placeholder="Target IP"
                value={targetIp}
                onChange={(e) => setTargetIp(e.target.value)}
            />
            <button
                onClick={handlePing}
                className="bg-primary hover:bg-blue-600 text-white p-1 rounded transition-colors"
                title="Send Ping"
            >
                <Play className="w-3 h-3 fill-current" />
            </button>
        </div>
    );
};
