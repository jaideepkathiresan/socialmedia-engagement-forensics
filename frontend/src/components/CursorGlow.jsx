import React, { useEffect, useRef } from 'react';

/**
 * Premium cursor-tracked radial glow background.
 * Uses requestAnimationFrame for butter-smooth 60fps tracking.
 * The glow adapts to the current theme (cyan/crimson) via CSS variables.
 */
export function CursorGlow() {
    const glowRef = useRef(null);
    const posRef = useRef({ x: -200, y: -200 });
    const targetRef = useRef({ x: -200, y: -200 });
    const rafRef = useRef(null);

    useEffect(() => {
        const handleMouseMove = (e) => {
            targetRef.current = { x: e.clientX, y: e.clientY };
        };

        // Smooth interpolation loop for fluid movement
        const animate = () => {
            const lerp = 0.08;
            posRef.current.x += (targetRef.current.x - posRef.current.x) * lerp;
            posRef.current.y += (targetRef.current.y - posRef.current.y) * lerp;

            if (glowRef.current) {
                glowRef.current.style.background = `
                    radial-gradient(circle 700px at ${posRef.current.x}px ${posRef.current.y}px,
                        rgba(var(--app-primary), 0.12) 0%,
                        rgba(var(--app-primary), 0.04) 40%,
                        transparent 70%)
                `;
            }

            rafRef.current = requestAnimationFrame(animate);
        };

        window.addEventListener('mousemove', handleMouseMove);
        rafRef.current = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(rafRef.current);
        };
    }, []);

    return (
        <div
            ref={glowRef}
            className="pointer-events-none fixed inset-0 z-0 h-full w-full transition-opacity duration-500"
            style={{ willChange: 'background' }}
        />
    );
}
