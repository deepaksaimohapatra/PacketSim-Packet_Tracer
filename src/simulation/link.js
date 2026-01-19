import { v4 as uuidv4 } from 'uuid';

export class Link {
    constructor(sourceDeviceId, sourcePortId, targetDeviceId, targetPortId) {
        this.id = uuidv4();
        this.sourceDeviceId = sourceDeviceId;
        this.sourcePortId = sourcePortId;
        this.targetDeviceId = targetDeviceId;
        this.targetPortId = targetPortId;
        this.bandwidth = 100; // Mbps
        this.latency = 10; // ms
        this.status = 'active'; // active | down
    }
}
