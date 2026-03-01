import React from "react";
import { AlertTriangle, ShieldCheck, ShieldAlert } from "lucide-react";
import { cn } from "../lib/utils";
import { CipherText } from "./CipherText";

/**
 * Risk assessment badge showing bot probability.
 * Visually shifts from green (safe) to red (threat) with
 * glow effects and animated pulse on high-risk.
 */
export function BotBadge({ probability = 0, className }) {
    const isHighRisk = probability > 50;

    return (
        <div
            className={cn(
                "relative inline-flex items-center justify-center gap-3 rounded-2xl px-5 py-3 border font-semibold shadow-sm transition-all duration-500 overflow-hidden",
                isHighRisk
                    ? "bg-red-500/[0.06] border-red-500/20 text-red-400"
                    : "bg-green-500/[0.06] border-green-500/15 text-green-400",
                className
            )}
        >
            {/* Animated glow background */}
            {isHighRisk && (
                <div className="absolute inset-0 bg-red-500/5 animate-pulse-slow rounded-2xl" />
            )}

            <div className="relative z-10 flex items-center gap-3 w-full justify-center">
                {isHighRisk ? (
                    <ShieldAlert className="h-5 w-5 text-red-400 drop-shadow-[0_0_6px_rgba(239,68,68,0.5)]" />
                ) : (
                    <ShieldCheck className="h-5 w-5 text-green-400 drop-shadow-[0_0_6px_rgba(34,197,94,0.5)]" />
                )}
                <div className="flex flex-col items-start gap-0.5">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-mono">
                        {isHighRisk ? "HIGH THREAT" : "LOW RISK"}
                    </span>
                    <span className="text-lg font-bold font-mono tabular-nums">
                        <CipherText value={probability} suffix="%" decimals={0} duration={1500} />
                    </span>
                </div>
            </div>
        </div>
    );
}
