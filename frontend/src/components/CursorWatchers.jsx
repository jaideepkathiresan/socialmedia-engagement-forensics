import React, { useEffect, useRef, useState } from 'react';

/**
 * Eye: Visual sub-component that implements coordinate-based pupil tracking
 */
function Eye({ mouseX, mouseY }) {
    const eyeRef = useRef(null);
    const [pupilStyle, setPupilStyle] = useState({ transform: 'translate(0px, 0px)' });

    useEffect(() => {
        if (!eyeRef.current) return;

        const rect = eyeRef.current.getBoundingClientRect();
        // Calculate exact center of the eyeball on the screen
        const eyeCenterX = rect.left + rect.width / 2;
        const eyeCenterY = rect.top + rect.height / 2;

        // Angle from eye to mouse
        const angle = Math.atan2(mouseY - eyeCenterY, mouseX - eyeCenterX);

        // Limit how far the pupil can move so it stays inside the white bounds
        // The eyeball is 24px wide, pupil is 12px wide. Max radius offset = (24-12)/2 = 6px.
        const maxDistance = 5;
        // Add a distance scale so it gently reaches the edge the further the cursor is
        const distance = Math.min(maxDistance, Math.hypot(mouseX - eyeCenterX, mouseY - eyeCenterY) / 12);

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        setPupilStyle({ transform: `translate(${x}px, ${y}px)` });
    }, [mouseX, mouseY]);

    return (
        <div ref={eyeRef} className="w-6 h-6 bg-black rounded-full flex items-center justify-center relative overflow-hidden shadow-inner border border-white/20">
            {/* The Pupil */}
            <div
                className="w-[10px] h-[10px] bg-primary rounded-full absolute shadow-[0_0_8px_rgba(var(--app-primary),0.8)]"
                style={{
                    ...pupilStyle,
                    transition: 'transform 0.05s linear' // small transition smooths jitter
                }}
            />
        </div>
    );
}

/**
 * BotAvatar: Interactive AI companion with animated appendages and eye tracking
 */
function WatchdogBot({ mouseX, mouseY, className = "", delayStr = "0s", sizeScale = "scale-100", isLeaving = false }) {
    return (
        <div
            className={`flex flex-col items-center gap-1 ${!isLeaving && 'animate-float'} ${className} ${sizeScale} origin-bottom ${isLeaving ? 'animate-bounce' : ''}`}
            style={{ animationDelay: delayStr }}
        >
            {/* Antenna */}
            <div className="flex flex-col items-center translate-y-2 relative z-0">
                <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(var(--app-primary),1)]" />
                <div className="w-1 h-3.5 bg-white/20" />
            </div>

            {/* Head */}
            <div className="w-[96px] h-[56px] bg-white backdrop-blur-xl rounded-[28px] border border-white/20 flex items-center justify-center gap-4 shadow-[0_6px_20px_rgba(0,0,0,0.6)] relative z-20 transition-colors duration-1000">
                <Eye mouseX={mouseX} mouseY={mouseY} />
                <Eye mouseX={mouseX} mouseY={mouseY} />
            </div>

            {/* Body */}
            <div className="relative z-10 w-[72px] h-[80px] bg-white backdrop-blur-xl rounded-3xl border border-white/20 -mt-2 flex justify-center items-center shadow-[0_4px_15px_rgba(0,0,0,0.5)]">
                {/* Core Reactor */}
                <div className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center bg-[#0a0a0a] shadow-inner">
                    <div className="w-5 h-5 bg-primary/80 rounded-full animate-pulse blur-[3px]" />
                </div>

                {/* Left Arm */}
                <div className={`absolute top-6 -left-8 w-10 h-3.5 bg-white border border-white/20 rounded-full origin-right ${isLeaving ? '-rotate-[60deg]' : 'rotate-[-20deg]'} transition-all duration-300`} />
                {/* Right Arm */}
                <div className={`absolute top-6 -right-8 w-10 h-3.5 bg-white border border-white/20 rounded-full origin-left ${isLeaving ? 'rotate-[60deg]' : 'rotate-[20deg]'} transition-all duration-300`} />
            </div>

            {/* Legs */}
            <div className="flex gap-5 -mt-2 relative z-0">
                <div className={`w-4 h-16 bg-white/90 border border-white/20 rounded-full flex flex-col justify-end items-center ${isLeaving ? 'animate-[bounce_0.25s_infinite]' : ''}`}>
                    <div className="w-9 h-4 bg-white border border-white/20 rounded-t-lg -mb-1" />
                </div>
                <div className={`w-4 h-16 bg-white/90 border border-white/20 rounded-full flex flex-col justify-end items-center ${isLeaving ? 'animate-[bounce_0.25s_infinite_0.12s]' : ''}`}>
                    <div className="w-9 h-4 bg-white border border-white/20 rounded-t-lg -mb-1" />
                </div>
            </div>

            {/* Hover shadow matching float physics */}
            <div
                className="w-16 h-2 bg-black/60 rounded-[100%] blur-[3px] mt-2 animate-pulse"
                style={{ animationDuration: '4s', animationDelay: delayStr }}
            />
        </div>
    );
}

/**
 * CursorWatchers: Container component for flanking companion robots
 */
export function CursorWatchers({ isLeaving }) {
    const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="pointer-events-none">
            {/* Left Bot Container */}
            <div
                className={`fixed bottom-10 left-16 z-40 flex items-end transition-all duration-[2500ms] ease-in-out
                           ${isLeaving ? '-translate-x-[400px] opacity-0' : 'translate-x-0 opacity-100'}`}
            >
                <WatchdogBot
                    mouseX={mousePos.x}
                    mouseY={mousePos.y}
                    isLeaving={isLeaving}
                    delayStr="0s"
                    sizeScale="scale-[1.3]"
                />
            </div>
            {/* Right Bot Container */}
            <div
                className={`fixed bottom-10 right-16 z-40 flex items-end transition-all duration-[2500ms] ease-in-out
                           ${isLeaving ? 'translate-x-[400px] opacity-0' : 'translate-x-0 opacity-100'}`}
            >
                <WatchdogBot
                    mouseX={mousePos.x}
                    mouseY={mousePos.y}
                    isLeaving={isLeaving}
                    delayStr="0.5s"
                    sizeScale="scale-[1.3]"
                />
            </div>
        </div>
    );
}
