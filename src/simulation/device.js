import { v4 as uuidv4 } from 'uuid';

export const DEVICE_TYPES = {
    PC: 'PC',
    SWITCH: 'SWITCH',
    ROUTER: 'ROUTER',
    HUB: 'HUB',
};

export class Device {
    constructor(type, x, y, name = '') {
        this.id = uuidv4();
        this.type = type;
        this.name = name || `${type}-${this.id.slice(0, 4)}`;
        this.position = { x, y };
        this.ports = {}; // Map<portId, connectedDeviceId> or LinkId
        this.macAddress = this.generateMAC();
        this.status = 'active'; // active | down
    }

    generateMAC() {
        return "XX:XX:XX:XX:XX:XX".replace(/X/g, function () {
            return "0123456789ABCDEF".charAt(Math.floor(Math.random() * 16));
        });
    }

    // Common helper to send packet
    send(packet, outgoingPortId) {
        return { packet, portId: outgoingPortId };
    }

    // Abstract method to receive packets
    receive(packet, incomingPortId) {
        console.log(`${this.name} received packet on port ${incomingPortId}`, packet);
        // Return list of { packet, outgoingPortId } to transmit
        return [];
    }
}

export class PC extends Device {
    constructor(x, y, name, ip = '') {
        super(DEVICE_TYPES.PC, x, y, name);
        this.ipAddress = ip;
        this.subnetMask = '255.255.255.0';
        this.gateway = '';
        this.arpTable = {}; // Map<IP, MAC>
        this.packetBuffer = []; // Packets waiting for ARP
    }

    receive(packet, incomingPortId) {
        console.log(`[${this.name}] Received:`, packet);

        // 1. Check if packet is for me (Unicast or Broadcast)
        if (packet.destinationMAC !== this.macAddress && packet.destinationMAC !== 'FF:FF:FF:FF:FF:FF') {
            return [];
        }

        // 2. Protocol Handlers
        if (packet.protocol === 'ARP') {
            return this.handleARP(packet, incomingPortId);
        } else if (packet.protocol === 'ICMP') {
            return this.handleICMP(packet, incomingPortId);
        }

        return [];
    }

    handleARP(packet, portId) {
        const { payload, sourceMAC, sourceIP } = packet;
        // Learn sender MAC
        if (sourceIP && sourceMAC) {
            this.arpTable[sourceIP] = sourceMAC;
        }

        // If ARP Request asking for MY IP
        if (payload.type === 'REQUEST' && payload.targetIP === this.ipAddress) {
            // Send Reply
            const replyPacket = {
                ...packet,
                id: uuidv4(),
                sourceMAC: this.macAddress,
                destinationMAC: sourceMAC,
                sourceIP: this.ipAddress,
                destinationIP: sourceIP,
                payload: { type: 'REPLY', senderMAC: this.macAddress, senderIP: this.ipAddress },
                timestamp: Date.now()
            };
            window.SimulationStore?.getState().addLog(`[${this.name}] Sent ARP Reply to ${sourceIP}`);
            return [this.send(replyPacket, portId)];
        }
        return [];
    }

    handleICMP(packet, portId) {
        if (packet.payload.type === 'ECHO_REQUEST' && packet.destinationIP === this.ipAddress) {
            window.SimulationStore?.getState().addLog(`[${this.name}] Received PING from ${packet.sourceIP}`);
            // Send Echo Reply
            const reply = {
                ...packet,
                id: uuidv4(),
                sourceMAC: this.macAddress,
                destinationMAC: packet.sourceMAC,
                sourceIP: this.ipAddress,
                destinationIP: packet.sourceIP,
                payload: { type: 'ECHO_REPLY', data: packet.payload.data },
                timestamp: Date.now()
            };
            return [this.send(reply, portId)];
        }
        if (packet.payload.type === 'ECHO_REPLY' && packet.destinationIP === this.ipAddress) {
            window.SimulationStore?.getState().addLog(`[${this.name}] PING SUCCESS from ${packet.sourceIP}!`);
            return [];
        }
        return [];
    }

    // Method to initiate a Ping
    ping(targetIP) {
        // 1. Check ARP Table
        const targetMAC = this.arpTable[targetIP];

        if (targetMAC) {
            // Send ICMP immediately
            const packet = {
                id: uuidv4(),
                sourceIP: this.ipAddress,
                destinationIP: targetIP,
                sourceMAC: this.macAddress,
                destinationMAC: targetMAC,
                protocol: 'ICMP',
                ttl: 64,
                payload: { type: 'ECHO_REQUEST', data: 'PingData' },
                pathTrace: [],
                timestamp: Date.now()
            };
            // Assuming single NIC for now, send out 'eth0' or first port
            // We need to know which port is connected. For simplicity, we just flood to all connected ports (simulating NIC)
            // Actually, Device needs access to its own ports list to know what to output.
            // For now, return a special "broadcast_port" instruction or assumes 1 port.
            return [{ packet, portId: 'eth0' }];
        } else {
            // Send ARP Request
            const arpPacket = {
                id: uuidv4(),
                sourceIP: this.ipAddress,
                destinationIP: targetIP, // Targeted ARP or just broadcast logic
                sourceMAC: this.macAddress,
                destinationMAC: 'FF:FF:FF:FF:FF:FF',
                protocol: 'ARP',
                ttl: 1,
                payload: { type: 'REQUEST', targetIP: targetIP, senderIP: this.ipAddress, senderMAC: this.macAddress },
                pathTrace: [],
                timestamp: Date.now()
            };
            console.log(`[${this.name}] Needs ARP for ${targetIP}`);
            return [{ packet, portId: 'eth0' }];
        }
    }
}

export class Switch extends Device {
    constructor(x, y, name) {
        super(DEVICE_TYPES.SWITCH, x, y, name);
        this.macTable = {}; // Map<MAC, portId>
    }

    receive(packet, incomingPortId) {
        // 1. Learn Source
        if (packet.sourceMAC) {
            this.macTable[packet.sourceMAC] = incomingPortId;
        }

        // 2. Forward
        if (packet.destinationMAC === 'FF:FF:FF:FF:FF:FF') {
            return [{ packet, portId: 'FLOOD' }];
        }

        const targetPort = this.macTable[packet.destinationMAC];
        if (targetPort) {
            return [{ packet, portId: targetPort }];
        } else {
            return [{ packet, portId: 'FLOOD' }];
        }
    }
}

export class Hub extends Device {
    constructor(x, y, name) {
        super(DEVICE_TYPES.HUB, x, y, name);
    }

    receive(packet, incomingPortId) {
        return [{ packet, portId: 'FLOOD' }];
    }
}

export class Router extends Device {
    constructor(x, y, name) {
        super(DEVICE_TYPES.ROUTER, x, y, name);
        // Interfaces: 'eth0': { ip: '192.168.1.1', mask: '255.255.255.0', mac: '...' }
        this.interfaces = {};
        this.routingTable = []; // { network: '192.168.2.0', mask: '255.255.255.0', nextHop: '192.168.1.2', interface: 'eth0' }
    }

    receive(packet, incomingPortId) {
        // 1. Check if frame is for me (L2)
        const myInterface = this.interfaces[incomingPortId];
        if (!myInterface) return []; // Should handle error

        if (packet.destinationMAC !== myInterface.mac && packet.destinationMAC !== 'FF:FF:FF:FF:FF:FF') {
            return [];
        }

        // 2. L3 Processing
        if (packet.protocol === 'ARP') {
            // ARP logic similar to PC
            // If ARP Request asking for MY IP on this interface
            if (packet.payload.type === 'REQUEST' && packet.payload.targetIP === myInterface.ip) {
                const replyPacket = {
                    ...packet,
                    id: uuidv4(),
                    sourceMAC: myInterface.mac, // Reply with THIS interface MAC
                    destinationMAC: packet.sourceMAC,
                    sourceIP: myInterface.ip,
                    destinationIP: packet.sourceIP,
                    payload: { type: 'REPLY', senderMAC: myInterface.mac, senderIP: myInterface.ip },
                    timestamp: Date.now()
                };
                return [{ packet: replyPacket, portId: incomingPortId }];
            }
            return [];
        }

        // Packet Routing
        if (packet.destinationIP === myInterface.ip) {
            // Packet for Router itself (e.g. Ping)
            if (packet.protocol === 'ICMP' && packet.payload.type === 'ECHO_REQUEST') {
                const reply = {
                    ...packet,
                    id: uuidv4(),
                    sourceMAC: myInterface.mac,
                    destinationMAC: packet.sourceMAC,
                    sourceIP: myInterface.ip,
                    destinationIP: packet.sourceIP,
                    payload: { type: 'ECHO_REPLY', data: packet.payload.data },
                    timestamp: Date.now()
                };
                return [{ packet: reply, portId: incomingPortId }];
            }
        } else {
            // Forwarding
            // 1. Decrement TTL
            if (packet.ttl <= 1) return []; // Drop
            packet.ttl--;

            // 2. Route Lookup
            // Simplify: just find matching subnet in interfaces for now, or use routing table
            // ... 
        }
        return [];
    }
}
