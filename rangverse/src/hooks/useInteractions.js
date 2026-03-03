import { useEffect, useRef, useCallback } from 'react';

/**
 * Custom hook: animated cursor trail using canvas.
 */
export function useCursorTrail() {
    const mouse = useRef({ x: -100, y: -100 });
    const trails = useRef([]);
    const rafId = useRef(null);

    const colors = ['#ff2e93', '#00bfff', '#ffd60a', '#06d6a0', '#b14cf7', '#ff6b35'];

    useEffect(() => {
        const handleMove = (e) => {
            const x = e.clientX;
            const y = e.clientY;
            mouse.current = { x, y };

            // Spawn trail dot
            trails.current.push({
                x, y,
                size: Math.random() * 10 + 5,
                color: colors[Math.floor(Math.random() * colors.length)],
                life: 1,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
            });

            // Cap array size
            if (trails.current.length > 30) trails.current.shift();
        };

        window.addEventListener('mousemove', handleMove);
        return () => window.removeEventListener('mousemove', handleMove);
    }, []);

    return { mouse, trails };
}

/**
 * Custom hook: detect clicks anywhere and produce splash objects
 */
export function useSplash() {
    const colors = ['#ff2e93', '#00bfff', '#ffd60a', '#06d6a0', '#b14cf7', '#ff6b35', '#ff9500'];

    const createSplash = useCallback((e) => {
        return {
            id: Date.now() + Math.random(),
            x: e.clientX,
            y: e.clientY,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 80 + 60,
        };
    }, []);

    return { createSplash };
}
