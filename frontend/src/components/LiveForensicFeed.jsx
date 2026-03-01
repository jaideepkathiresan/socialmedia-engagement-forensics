import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Terminal, AlertTriangle, CheckCircle } from 'lucide-react';

/**
 * ForensicLine: Component that renders a single metric in a terminal-style row
 */
function ForensicLine({ comment, index, timestamp, lineNumber }) {
    return (
        <div
            className={`flex items-start gap-3 py-2 px-4 font-mono text-xs border-b border-white/[0.03] transition-all duration-500 animate-fade-in ${comment.flagged
                ? 'bg-red-500/[0.04] hover:bg-red-500/[0.08]'
                : 'hover:bg-white/[0.03]'
                }`}
            style={{ animationDelay: `${index * 100}ms` }}
        >
            {/* Line Number */}
            <span className="text-muted-foreground/40 shrink-0 tabular-nums w-6 text-right select-none">
                {String(lineNumber).padStart(2, '0')}
            </span>

            {/* Timestamp */}
            <span className="text-muted-foreground/60 shrink-0 tabular-nums">
                [{timestamp}]
            </span>

            {/* Metric Text */}
            <span className={`flex-1 ${comment.flagged
                ? 'text-red-400/90'
                : 'text-zinc-400'
                }`}>
                {comment.text}
            </span>

            {/* Status Icon + Tag */}
            <div className="flex items-center gap-2 shrink-0">
                {comment.flagged ? (
                    <AlertTriangle className="h-3 w-3 text-red-400" />
                ) : (
                    <CheckCircle className="h-3 w-3 text-green-500/50" />
                )}
                <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider ${comment.flagged
                    ? 'bg-red-500/15 text-red-400 border border-red-500/20'
                    : 'bg-green-500/8 text-green-500/60 border border-green-500/15'
                    }`}>
                    {comment.flagged ? '[!] ' + comment.reason : 'NORMAL'}
                </span>
            </div>
        </div>
    );
}

/**
 * LiveForensicFeed: Terminal-style scrolling feed.
 * In production use, this renders the computed signal metrics and their
 * values, showing which signals triggered and which are clean.
 *
 * Each "comment" object can be either:
 *   - A real metric: { text: "Like-to-View Ratio: 0.95%", flagged: true, reason: "RATIO ANOMALY" }
 *   - A clean metric: { text: "Timing Regularity Score: 12.3%", flagged: false }
 */
export function LiveForensicFeed({ comments, className }) {
    const feedComments = comments && comments.length > 0 ? comments : [];
    const [visibleCount, setVisibleCount] = useState(0);
    const scrollRef = useRef(null);

    // Pre-generate timestamps for the terminal aesthetic
    const metadataList = useMemo(() => {
        const now = new Date();
        return feedComments.map((_, i) => {
            const offset = new Date(now.getTime() - (feedComments.length - i) * 1200);
            return {
                timestamp: `${String(offset.getHours()).padStart(2, '0')}:${String(offset.getMinutes()).padStart(2, '0')}:${String(offset.getSeconds()).padStart(2, '0')}`,
            };
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [feedComments.length]);

    useEffect(() => {
        setVisibleCount(0);
        let count = 0;
        const interval = setInterval(() => {
            count += 1;
            if (count >= feedComments.length) {
                clearInterval(interval);
                setVisibleCount(feedComments.length);
            } else {
                setVisibleCount(count);
            }
        }, 400);

        return () => clearInterval(interval);
    }, [feedComments.length]);

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [visibleCount]);

    const flaggedCount = feedComments.slice(0, visibleCount).filter(c => c.flagged).length;
    const cleanCount = visibleCount - flaggedCount;

    return (
        <Card className={`bg-card/60 border-white/5 overflow-hidden ${className || ''}`}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div className="flex items-center gap-2">
                    <Terminal className="h-5 w-5 text-green-500" />
                    <CardTitle>Live Forensic Feed</CardTitle>
                    <span className="text-[10px] font-mono text-muted-foreground/50 ml-2">
                        SIGNAL ANALYSIS
                    </span>
                </div>
                {/* Live counter badges */}
                <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-green-500 bg-green-500/10 px-2.5 py-1 rounded-lg border border-green-500/15">
                        CLEAN: {cleanCount}
                    </span>
                    <span className="text-xs font-mono text-red-400 bg-red-500/10 px-2.5 py-1 rounded-lg border border-red-500/15">
                        FLAGGED: {flaggedCount}
                    </span>
                    {visibleCount < feedComments.length && (
                        <span className="flex items-center gap-1.5 text-xs font-mono text-primary animate-pulse">
                            <span className="w-2 h-2 rounded-full bg-primary inline-block" />
                            SCANNING...
                        </span>
                    )}
                </div>
            </CardHeader>
            <CardContent className="p-0">
                {/* Terminal header bar */}
                <div className="flex items-center gap-2 px-4 py-2 bg-black/30 border-y border-white/[0.03]">
                    <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                    </div>
                    <span className="text-[10px] font-mono text-muted-foreground/40 ml-2">
                        forensics@engagement-scanner ~ /signal-output
                    </span>
                </div>

                <div
                    ref={scrollRef}
                    className="max-h-[320px] overflow-y-auto bg-black/40"
                    style={{ scrollBehavior: 'smooth' }}
                >
                    {feedComments.slice(0, visibleCount).map((comment, i) => (
                        <ForensicLine
                            key={i}
                            comment={comment}
                            index={i}
                            timestamp={metadataList[i]?.timestamp || '00:00:00'}
                            lineNumber={i + 1}
                        />
                    ))}

                    {/* Blinking cursor at the end */}
                    {visibleCount < feedComments.length && (
                        <div className="px-4 py-3 font-mono text-xs text-primary animate-pulse flex items-center gap-2">
                            <span className="inline-block w-2 h-4 bg-primary" />
                            Awaiting next signal packet...
                        </div>
                    )}

                    {/* Summary when done */}
                    {visibleCount >= feedComments.length && feedComments.length > 0 && (
                        <div className="px-4 py-3 font-mono text-[10px] text-muted-foreground/40 border-t border-white/[0.03]">
                            SCAN COMPLETE : {feedComments.length} signals analyzed : {flaggedCount} anomalies detected
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
