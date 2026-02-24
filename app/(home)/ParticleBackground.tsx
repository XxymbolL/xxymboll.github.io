'use client';

import { useEffect, useState } from 'react';

const CHARS = ['0', '1', '{', '}', '0x', 'ff', '//', '&&', '<<', '>>'];

interface Particle {
    id: number;
    char: string;
    x: number;
    y: number;
    size: number;
    duration: number;
    delay: number;
    opacity: number;
}

function generateParticles(count: number): Particle[] {
    return Array.from({ length: count }, (_, i) => ({
        id: i,
        char: CHARS[Math.floor(Math.random() * CHARS.length)],
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 10 + Math.random() * 16,
        duration: 12 + Math.random() * 20,
        delay: Math.random() * -30,
        opacity: 0.12 + Math.random() * 0.16,
    }));
}

export default function ParticleBackground() {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        setParticles(generateParticles(35));
    }, []);

    if (particles.length === 0) return null;

    return (
        <div className="particle-container" aria-hidden="true">
            {particles.map((p) => (
                <span
                    key={p.id}
                    className="particle"
                    style={{
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        fontSize: `${p.size}px`,
                        animationDuration: `${p.duration}s`,
                        animationDelay: `${p.delay}s`,
                        opacity: p.opacity,
                    }}
                >
                    {p.char}
                </span>
            ))}
        </div>
    );
}
