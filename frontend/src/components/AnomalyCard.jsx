import React from "react";
import { Terminal } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { cn } from "../lib/utils";
import { TypewriterText } from "./TypewriterText";

/**
 * Terminal-style anomaly readout card.
 * Displays the behavioural analysis explanation with a typewriter effect.
 */
export function AnomalyCard({ explanation, className }) {
    if (!explanation) return null;

    return (
        <Card className={cn("border-l-4 border-l-primary/50 animate-fade-in overflow-hidden", className)}>
            <CardHeader className="pb-2 flex flex-row items-center gap-2">
                <Terminal className="h-5 w-5 text-green-500" />
                <CardTitle>Terminal Readout</CardTitle>
            </CardHeader>
            <CardContent>
                {/* Terminal header */}
                <div className="flex items-center gap-2 px-4 py-2 bg-black/30 rounded-t-lg border border-white/[0.03]">
                    <div className="flex gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-red-500/60" />
                        <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
                        <div className="w-2 h-2 rounded-full bg-green-500/60" />
                    </div>
                    <span className="text-[9px] font-mono text-muted-foreground/30 ml-2">
                        anomaly-output.log
                    </span>
                </div>
                {/* Terminal body */}
                <div className="bg-black/50 px-4 py-4 rounded-b-lg font-mono text-sm border border-t-0 border-white/[0.03] whitespace-pre-wrap text-green-400 drop-shadow-[0_0_6px_rgba(74,222,128,0.4)] leading-relaxed">
                    <TypewriterText text={explanation} delay={500} speed={20} />
                </div>
            </CardContent>
        </Card>
    );
}
