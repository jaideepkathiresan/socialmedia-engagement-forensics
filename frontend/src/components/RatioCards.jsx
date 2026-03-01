import React from 'react';
import { TiltCard } from './TiltCard';
import { CipherText } from './CipherText';
import { Eye, ThumbsUp, MessageSquare, TrendingUp, TrendingDown, Minus } from 'lucide-react';

/**
 * Three premium glassmorphism cards showing real engagement ratios
 * pulled directly from the Python analytics engine.
 */
export function RatioCards({ insights }) {
    if (!insights) return null;

    const cards = [
        {
            label: 'Like-to-View',
            value: insights.like_to_view_ratio,
            suffix: '%',
            decimals: 3,
            icon: ThumbsUp,
            healthy: { min: 1.5, max: 7 },
            description: 'Organic range: 1.5-7%',
        },
        {
            label: 'Comment-to-View',
            value: insights.comment_to_view_ratio,
            suffix: '%',
            decimals: 4,
            icon: MessageSquare,
            healthy: { min: 0.05, max: 7 },
            description: 'Organic range: 0.05-7%',
        },
        {
            label: 'Like-to-Comment',
            value: insights.like_to_comment_ratio,
            suffix: ':1',
            decimals: 1,
            icon: Eye,
            healthy: { min: 10, max: 70 },
            description: 'Organic range: 10-70:1',
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {cards.map((card) => {
                const isAbove = card.value > card.healthy.max;
                const isBelow = card.value < card.healthy.min;
                const isAnomaly = isAbove || isBelow;

                return (
                    <TiltCard
                        key={card.label}
                        className={`p-5 flex flex-col items-center gap-3 border transition-colors duration-500 ${isAnomaly
                            ? 'border-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.1)]'
                            : 'border-green-500/10'
                            }`}
                    >
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground">
                            <card.icon className="h-3.5 w-3.5" />
                            {card.label}
                        </div>

                        <div className="flex items-baseline gap-1">
                            <span className={`text-3xl font-bold tabular-nums ${isAnomaly ? 'text-red-400' : 'text-green-400'
                                }`}>
                                <CipherText
                                    value={card.value}
                                    suffix=""
                                    decimals={card.decimals}
                                    duration={1400}
                                />
                            </span>
                            <span className="text-sm text-muted-foreground font-mono">
                                {card.suffix}
                            </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                            {isAbove ? (
                                <TrendingUp className="h-3.5 w-3.5 text-red-400" />
                            ) : isBelow ? (
                                <TrendingDown className="h-3.5 w-3.5 text-red-400" />
                            ) : (
                                <Minus className="h-3.5 w-3.5 text-green-500" />
                            )}
                            <span className={`text-[10px] font-semibold uppercase tracking-wider ${isAnomaly ? 'text-red-400' : 'text-green-500/70'
                                }`}>
                                {isAnomaly ? 'ANOMALOUS' : 'HEALTHY'}
                            </span>
                        </div>

                        <p className="text-[10px] text-muted-foreground/60">
                            {card.description}
                        </p>
                    </TiltCard>
                );
            })}
        </div>
    );
}
