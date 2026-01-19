import React from 'react';

export const ConnectionLine = ({ link, devices, packets }) => {
    const source = devices.find(d => d.id === link.sourceDeviceId);
    const target = devices.find(d => d.id === link.targetDeviceId);

    if (!source || !target) return null;

    // Calculate center points (assuming 96x96 node size approx, centers at +48, +48)
    // Actually, position is often top-left. Let's assume w=96 h=96 (w-24 = 6rem = 96px)
    const x1 = source.position.x + 48;
    const y1 = source.position.y + 48;
    const x2 = target.position.x + 48;
    const y2 = target.position.y + 48;

    return (
        <g>
            {/* The Link Line */}
            <line
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="#475569"
                strokeWidth="3"
                className="transition-colors duration-300"
            />

            {/* Packets on this link */}
            {packets.map((p, idx) => {
                // Interpolate position based on progress (0-100)
                const progress = p.progress / 100;
                // If moving from Source -> Target
                let px, py;
                if (p.fromDeviceId === source.id) {
                    px = x1 + (x2 - x1) * progress;
                    py = y1 + (y2 - y1) * progress;
                } else {
                    // Target -> Source
                    px = x2 + (x1 - x2) * progress;
                    py = y2 + (y1 - y2) * progress;
                }

                return (
                    <circle
                        key={p.packet.id + idx}
                        cx={px}
                        cy={py}
                        r="6"
                        fill={p.packet.protocol === 'ARP' ? '#f59e0b' : '#3b82f6'}
                        className="shadow-glow"
                    />
                );
            })}
        </g>
    );
};
