import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Gauge, AlertTriangle, CheckCircle } from 'lucide-react';

const SIGNAL_META = {
    like_view: {
        label: 'Like-to-View Ratio',
        description: 'Measures engagement rate anomaly',
    },
    comment_view: {
        label: 'Comment-to-View Ratio',
        description: 'Organic commenting rate',
    },
    like_comment: {
        label: 'Like-Comment Ratio',
        description: 'Bot-like like disproportion',
    },
    timing: {
        label: 'Timing Regularity',
        description: 'Machine-like comment intervals',
    },
    burst: {
        label: 'Burst Concentration',
        description: 'Sudden engagement spikes',
    },
    linguistic: {
        label: 'Linguistic Spam',
        description: 'Duplicate & low-quality text',
    },
};

/**
 * Visual grid showing each detection signal with its score and a progress bar.
 * Uses real signal_scores directly from the Python analytics engine.
 */
export function SignalBreakdown({ scores }) {
    if (!scores) return null;

    const entries = Object.entries(SIGNAL_META).map(([key, meta]) => ({
        ...meta,
        key,
        score: Math.round((scores[key] || 0) * 100),
    }));

    return (
        <Card className="bg-card/60 border-white/5">
            <CardHeader className="flex flex-row items-center gap-2 pb-3">
                <Gauge className="h-5 w-5 text-primary" />
                <CardTitle>Signal Decomposition</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {entries.map((signal) => {
                        const isFlagged = signal.score > 30;
                        return (
                            <div
                                key={signal.key}
                                className={`rounded-xl p-4 border transition-all duration-300 hover:scale-[1.02] ${isFlagged
                                    ? 'bg-red-500/[0.04] border-red-500/20 hover:border-red-500/40'
                                    : 'bg-white/[0.02] border-white/[0.04] hover:border-primary/20'
                                    }`}
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm font-semibold text-foreground">
                                            {signal.label}
                                        </span>
                                    </div>
                                    {isFlagged ? (
                                        <AlertTriangle className="h-4 w-4 text-red-400" />
                                    ) : (
                                        <CheckCircle className="h-4 w-4 text-green-500/60" />
                                    )}
                                </div>

                                <p className="text-[10px] text-muted-foreground mb-3 uppercase tracking-wider">
                                    {signal.description}
                                </p>

                                {/* Progress Bar */}
                                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full transition-all duration-1000 ease-out ${signal.score > 60
                                            ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]'
                                            : signal.score > 30
                                                ? 'bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.3)]'
                                                : 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.3)]'
                                            }`}
                                        style={{ width: `${signal.score}%` }}
                                    />
                                </div>

                                <div className="flex justify-between mt-1.5">
                                    <span className="text-[10px] font-mono text-muted-foreground">
                                        {signal.score > 60 ? 'CRITICAL' : signal.score > 30 ? 'WARNING' : 'NORMAL'}
                                    </span>
                                    <span className={`text-sm font-bold font-mono tabular-nums ${signal.score > 60 ? 'text-red-400' : signal.score > 30 ? 'text-yellow-400' : 'text-green-500'
                                        }`}>
                                        {signal.score}%
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
