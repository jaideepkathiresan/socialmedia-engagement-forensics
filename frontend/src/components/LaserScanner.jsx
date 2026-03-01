import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

/**
 * Premium laser-scan loading animation.
 * Features a scanning grid, sweeping laser line, and pulsing status text.
 */
export function LaserScanner() {
    return (
        <div className="relative w-full max-w-lg mx-auto overflow-hidden rounded-2xl bg-black/50 border border-primary/15 shadow-[0_0_30px_rgba(var(--app-primary),0.15)] glass-panel">
            {/* Grid Background */}
            <div
                className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(var(--app-primary), 0.5) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(var(--app-primary), 0.5) 1px, transparent 1px)
                    `,
                    backgroundSize: '24px 24px',
                }}
            />

            {/* Horizontal scan bars */}
            <div className="relative z-10 py-8 flex flex-col items-center justify-center gap-6">
                {/* Status dots */}
                <div className="flex items-center gap-3">
                    <motion.div
                        className="w-2 h-2 rounded-full bg-primary"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                    />
                    <motion.div
                        className="w-2 h-2 rounded-full bg-primary"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                    />
                    <motion.div
                        className="w-2 h-2 rounded-full bg-primary"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                    />
                </div>

                {/* Main text */}
                <motion.div
                    className="text-center"
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    <p className="text-primary font-mono text-xl tracking-[0.3em] font-bold drop-shadow-[0_0_12px_rgba(var(--app-primary),0.6)]">
                        DEEP SCANNING
                    </p>
                    <p className="text-muted-foreground/50 font-mono text-xs mt-2 tracking-wider">
                        Scraping real-time data | Analyzing patterns
                    </p>
                </motion.div>

                {/* Progress bar */}
                <div className="w-3/4 h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"
                        animate={{ x: ['-100%', '200%'] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                        style={{ width: '40%' }}
                    />
                </div>
            </div>

            {/* Laser sweep line */}
            <motion.div
                className="absolute left-0 right-0 h-[1px] z-20"
                style={{
                    background: `linear-gradient(90deg, transparent, rgba(var(--app-primary), 0.8), transparent)`,
                    boxShadow: `0 0 20px 4px rgba(var(--app-primary), 0.3)`,
                }}
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            />
        </div>
    );
}
