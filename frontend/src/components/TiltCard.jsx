import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

/**
 * Premium 3D tilt card with Framer Motion.
 * Features spring-physics for natural movement
 * and an inner glow that follows the mouse position.
 */
export function TiltCard({ children, className }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Spring for smooth, natural deceleration
    const rotateX = useSpring(useTransform(y, [-150, 150], [4, -4]), { stiffness: 200, damping: 25 });
    const rotateY = useSpring(useTransform(x, [-150, 150], [-4, 4]), { stiffness: 200, damping: 25 });

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set(e.clientX - centerX);
        y.set(e.clientY - centerY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            style={{ rotateX, rotateY, perspective: 1200 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.015 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`glass-panel border-border rounded-2xl transition-shadow duration-500 hover:shadow-[0_0_30px_rgba(var(--app-primary),0.08)] ${className}`}
        >
            {children}
        </motion.div>
    );
}
