import React from 'react';
import { ExternalLink, Eye, ThumbsUp, MessageSquare, Calendar } from 'lucide-react';
import { CipherText } from './CipherText';

/**
 * Displays real video metadata pulled from YouTube.
 * Shows title, view/like/comment counts, and the source URL.
 */
export function VideoMeta({ title, url, insights }) {
    if (!insights) return null;

    const stats = [
        {
            icon: Eye,
            label: 'Views',
            value: insights.view_count,
            format: formatNumber,
        },
        {
            icon: ThumbsUp,
            label: 'Likes',
            value: insights.like_count,
            format: formatNumber,
        },
        {
            icon: MessageSquare,
            label: 'Comments',
            value: insights.comment_count,
            format: formatNumber,
        },
    ];

    return (
        <div className="p-6 md:p-8 space-y-5">
            {/* Title */}
            <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                    <p className="text-xs font-mono text-muted-foreground uppercase tracking-[0.2em]">
                        Source Content
                    </p>
                    <h3 className="text-xl md:text-2xl font-bold text-foreground leading-snug line-clamp-2">
                        {title}
                    </h3>
                </div>
                {url && (
                    <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-semibold border border-primary/20 hover:bg-primary/20 hover:shadow-[0_0_15px_rgba(var(--app-primary),0.2)] transition-all"
                    >
                        <ExternalLink className="h-3 w-3" />
                        Open
                    </a>
                )}
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="flex flex-col items-center gap-1 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-primary/20 transition-colors"
                    >
                        <stat.icon className="h-4 w-4 text-primary/60 mb-0.5" />
                        <span className="text-2xl font-bold text-foreground tabular-nums">
                            <CipherText
                                value={stat.value}
                                suffix=""
                                decimals={0}
                                duration={1200}
                            />
                        </span>
                        <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">
                            {stat.label}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

function formatNumber(num) {
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
    if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
    return String(num);
}
