import React from "react";
import { cn } from "../lib/utils";
import { CipherText } from "./CipherText";

/**
 * Premium circular gauge for authenticity score.
 * Features a glowing outer ring, animated fill, and cipher-text reveal.
 */
export function AuthenticityGauge({ score, className }) {
    const radius = 70;
    const stroke = 10;
    const normalizedRadius = radius - stroke * 2;
    const circumference = normalizedRadius * 2 * Math.PI;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    let strokeColor = "stroke-destructive";
    let glowColor = "rgba(239, 68, 68, 0.3)";
    let label = "CRITICAL";

    if (score >= 70) {
        strokeColor = "stroke-green-500";
        glowColor = "rgba(34, 197, 94, 0.3)";
        label = "ORGANIC";
    } else if (score >= 40) {
        strokeColor = "stroke-warning";
        glowColor = "rgba(234, 179, 8, 0.3)";
        label = "SUSPICIOUS";
    }

    return (
        <div className={cn("relative flex flex-col items-center justify-center space-y-5", className)}>
            <div className="relative flex items-center justify-center">
                {/* Ambient glow behind the gauge */}
                <div
                    className="absolute inset-0 rounded-full blur-2xl animate-glow-pulse"
                    style={{
                        background: glowColor,
                        width: radius * 2,
                        height: radius * 2,
                    }}
                />

                {/* SVG Gauge */}
                <svg height={radius * 2} width={radius * 2} className="rotate-[-90deg] relative z-10">
                    {/* Background track */}
                    <circle
                        stroke="currentColor"
                        fill="transparent"
                        strokeWidth={stroke}
                        r={normalizedRadius}
                        cx={radius}
                        cy={radius}
                        className="text-white/[0.04]"
                    />
                    {/* Animated progress ring */}
                    <circle
                        stroke="currentColor"
                        fill="transparent"
                        strokeWidth={stroke}
                        strokeDasharray={circumference + " " + circumference}
                        strokeLinecap="round"
                        r={normalizedRadius}
                        cx={radius}
                        cy={radius}
                        className={cn("transition-all duration-1000 ease-out", strokeColor)}
                        style={{
                            strokeDashoffset,
                            animation: 'dash 2s ease-out forwards',
                            filter: `drop-shadow(0 0 6px ${glowColor})`,
                        }}
                    />
                </svg>

                {/* Center number */}
                <div className="absolute flex flex-col items-center justify-center text-center z-20">
                    <span className="text-4xl font-bold tracking-tighter text-foreground">
                        <CipherText value={score} suffix="" decimals={0} duration={1800} />
                    </span>
                    <span className="text-[9px] font-semibold uppercase text-muted-foreground tracking-[0.25em] mt-0.5">
                        {label}
                    </span>
                </div>
            </div>

            <div className="text-center">
                <h3 className="text-lg font-bold text-foreground tracking-tight">Authenticity</h3>
                <p className="text-xs text-muted-foreground/60 max-w-[220px] mt-0.5">
                    Confidence score of organic human engagement
                </p>
            </div>
        </div>
    );
}
