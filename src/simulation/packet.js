import { v4 as uuidv4 } from 'uuid';

/**
 * @typedef {'ARP' | 'ICMP' | 'TCP' | 'UDP'} Protocol
 */

/**
 * @typedef {Object} Packet
 * @property {string} id
 * @property {string} sourceIP
 * @property {string} destinationIP
 * @property {string} sourceMAC
 * @property {string} destinationMAC
 * @property {number} ttl
 * @property {Protocol} protocol
 * @property {Object} payload
 * @property {string[]} pathTrace - List of device IDs visited
 * @property {number} timestamp
 */

export const createPacket = ({
    sourceIP,
    destinationIP,
    sourceMAC,
    destinationMAC,
    protocol,
    payload = {},
    ttl = 64
}) => {
    return {
        id: uuidv4(),
        sourceIP,
        destinationIP,
        sourceMAC,
        destinationMAC,
        protocol,
        payload,
        ttl,
        pathTrace: [],
        timestamp: Date.now(),
    };
};

export const clonePacket = (packet) => {
    return {
        ...packet,
        id: uuidv4(), // New ID for the clone (e.g. broadcast copies)
        timestamp: Date.now(),
        pathTrace: [...packet.pathTrace]
    };
};
