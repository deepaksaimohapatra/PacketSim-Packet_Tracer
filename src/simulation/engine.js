export class SimulationEngine {
    constructor() {
        this.packets = []; // Array of { packet: Packet, progress: number, linkId: string, fromDevice: string }
        this.events = [];
        this.time = 0;
        this.speed = 1; // 1x, 2x, etc.
        this.running = false;
        this.onUpdate = null; // Callback for UI updates
    }

    start() {
        this.running = true;
        this.loop();
    }

    stop() {
        this.running = false;
    }

    setSpeed(speed) {
        this.speed = speed;
    }

    // Add a packet to the simulation
    sendPacket(packet, linkId, fromDeviceId) {
        this.packets.push({
            packet,
            progress: 0,
            linkId,
            fromDeviceId
        });
    }

    // The main tick function
    tick(dt, topology) {
        if (!this.running) return;

        this.time += dt * this.speed;

        // Process packets in transit
        const arrivedPackets = [];

        // We iterate backwards to safely remove items
        for (let i = this.packets.length - 1; i >= 0; i--) {
            const p = this.packets[i];
            // Assume 1000ms to traverse a link for now (can be based on latency)
            // dt is in ms
            const speedFactor = 0.05 * this.speed; // arbitrary movement speed
            p.progress += speedFactor;

            if (p.progress >= 100) {
                arrivedPackets.push(p);
                this.packets.splice(i, 1);
            }
        }

        // Handle arrivals
        arrivedPackets.forEach(p => {
            this.handleArrival(p, topology);
        });

        if (this.onUpdate) this.onUpdate(this.time);
    }

    handleArrival(transitPacket, topology) {
        const { packet, linkId, fromDeviceId } = transitPacket;
        const link = topology.links.find(l => l.id === linkId);
        if (!link) return;

        // Determine target device
        const targetDeviceId = (link.sourceDeviceId === fromDeviceId)
            ? link.targetDeviceId
            : link.sourceDeviceId;

        const targetDevice = topology.devices.find(d => d.id === targetDeviceId);
        const targetPort = (link.sourceDeviceId === fromDeviceId) ? link.targetPortId : link.sourcePortId;

        if (targetDevice) {
            // Device processes packet
            const responses = targetDevice.receive(packet, targetPort, topology);
            // Note: receive might need topology if it needs complex lookups, 
            // but usually devices only know their own state. 
            // We'll update Device.receive signature if needed.

            // Process responses (new packets to send)
            responses.forEach(response => {
                const { packet: newPacket, portId } = response;

                if (portId === 'FLOOD') {
                    // Handle flooding (send to all connected links except incoming)
                    this.floodPacket(newPacket, targetDevice, targetPort, topology);
                } else {
                    // Find link connected to this port
                    const outgoingLink = topology.links.find(l =>
                        (l.sourceDeviceId === targetDevice.id && l.sourcePortId === portId) ||
                        (l.targetDeviceId === targetDevice.id && l.targetPortId === portId)
                    );
                    if (outgoingLink) {
                        this.sendPacket(newPacket, outgoingLink.id, targetDevice.id);
                    }
                }
            });
        }
    }

    floodPacket(packet, device, incomingPortId, topology) {
        // Find all connected links
        const links = topology.links.filter(l =>
            l.sourceDeviceId === device.id || l.targetDeviceId === device.id
        );

        links.forEach(link => {
            const portId = (link.sourceDeviceId === device.id) ? link.sourcePortId : link.targetPortId;
            // Don't send back to source
            if (portId !== incomingPortId) {
                // Clone packet for distinct physical signals (optional but good for visuals)
                // For now, same packet object reference might be confusing if modified.
                // Better to clone.
                // import { clonePacket } from './packet'; // We need to handle imports or pass helper
                // For simplicity, we assume packet is immutable or we clone here.
                const packetCopy = { ...packet, id: packet.id + '_flood_' + portId };
                this.sendPacket(packetCopy, link.id, device.id);
            }
        });
    }

    loop() {
        if (!this.running) return;
        const now = performance.now();
        // In a real app, we'd calculate dt. For simplicity, we assume 16ms (60fps)
        this.tick(16, window.TopologyStore.getState()); // We'll need a way to access Topology
        requestAnimationFrame(() => this.loop());
    }
}

export const engine = new SimulationEngine();
