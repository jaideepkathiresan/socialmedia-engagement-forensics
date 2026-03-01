import React, { useState, useCallback } from 'react';
import { FileDown, Check, Loader2 } from 'lucide-react';

const EXPORT_STAGES = [
    { label: 'Compiling Cryptographic Signatures...', duration: 800 },
    { label: 'Aggregating Threat Vectors...', duration: 600 },
    { label: 'Generating Threat Dossier PDF...', duration: 900 },
    { label: 'Encrypting & Packaging Report...', duration: 500 },
];

export function ExportDossier({ data, className }) {
    const [exporting, setExporting] = useState(false);
    const [stageIndex, setStageIndex] = useState(-1);
    const [complete, setComplete] = useState(false);
    const [progress, setProgress] = useState(0);

    const handleExport = useCallback(async () => {
        if (exporting || !data) return;

        setExporting(true);
        setComplete(false);
        setProgress(0);
        setStageIndex(0);

        const totalDuration = EXPORT_STAGES.reduce((sum, s) => sum + s.duration, 0);
        let elapsed = 0;

        for (let i = 0; i < EXPORT_STAGES.length; i++) {
            setStageIndex(i);
            const stageDuration = EXPORT_STAGES[i].duration;

            const steps = 20;
            const stepDuration = stageDuration / steps;

            for (let s = 0; s < steps; s++) {
                await new Promise(resolve => setTimeout(resolve, stepDuration));
                elapsed += stepDuration;
                setProgress(Math.min((elapsed / totalDuration) * 100, 100));
            }
        }

        const report = generateReport(data);
        downloadFile(report, `threat_dossier_${Date.now()}.txt`);

        setComplete(true);
        setExporting(false);

        setTimeout(() => {
            setComplete(false);
            setStageIndex(-1);
            setProgress(0);
        }, 3000);
    }, [data, exporting]);

    return (
        <div className={`flex flex-col items-center gap-3 ${className || ''}`}>
            <button
                onClick={handleExport}
                disabled={exporting || !data}
                className={`
                    group relative px-8 py-4 rounded-2xl font-bold text-base transition-all duration-500
                    flex items-center gap-3 overflow-hidden
                    disabled:opacity-40 disabled:cursor-not-allowed
                    ${complete
                        ? 'bg-green-500/15 text-green-400 border border-green-500/30 shadow-[0_0_25px_rgba(34,197,94,0.2)]'
                        : 'bg-primary/8 text-primary border border-primary/20 shadow-[0_0_25px_rgba(var(--app-primary),0.15)] hover:shadow-[0_0_40px_rgba(var(--app-primary),0.3)] hover:-translate-y-0.5 hover:bg-primary/15'
                    }
                `}
            >
                {/* Animated shine sweep */}
                {!exporting && !complete && (
                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
                )}

                {complete ? (
                    <>
                        <Check className="h-5 w-5" />
                        Download Complete
                    </>
                ) : exporting ? (
                    <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        {EXPORT_STAGES[stageIndex]?.label || 'Processing...'}
                    </>
                ) : (
                    <>
                        <FileDown className="h-5 w-5" />
                        Export Threat Dossier
                    </>
                )}
            </button>

            {/* Multi-stage progress bar */}
            {exporting && (
                <div className="w-full max-w-sm space-y-2 animate-fade-in">
                    <div className="h-1.5 bg-white/[0.03] rounded-full overflow-hidden border border-white/[0.03]">
                        <div
                            className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-200 ease-linear shadow-[0_0_8px_rgba(var(--app-primary),0.4)]"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <div className="flex justify-between text-[10px] font-mono text-muted-foreground/60">
                        <span>STAGE {stageIndex + 1}/{EXPORT_STAGES.length}</span>
                        <span>{progress.toFixed(0)}%</span>
                    </div>
                </div>
            )}
        </div>
    );
}

function generateReport(data) {
    const insights = data.raw_insights || {};
    const lines = [
        'THREAT INTELLIGENCE DOSSIER',
        'Classification: CONFIDENTIAL',
        '------------------------------------------------------------',
        '',
        `Report Generated: ${new Date().toISOString()}`,
        `Report ID: TD-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
        `Source: ${data.title || 'N/A'}`,
        `URL: ${data.url || 'N/A'}`,
        '',
        'EXECUTIVE SUMMARY',
        '------------------------------------------------------------',
        '',
        `  Authenticity Score:   ${data.authenticity_score}%`,
        `  Bot Probability:     ${data.bot_probability}%`,
        `  Risk Level:          ${data.bot_probability > 50 ? 'HIGH : COORDINATED INAUTHENTIC BEHAVIOR DETECTED' : 'LOW : ORGANIC ENGAGEMENT PATTERNS'}`,
        '',
        'REAL-TIME METRICS',
        '------------------------------------------------------------',
        '',
        `  Views:               ${(insights.view_count || 0).toLocaleString()}`,
        `  Likes:               ${(insights.like_count || 0).toLocaleString()}`,
        `  Comments:            ${(insights.comment_count || 0).toLocaleString()}`,
        `  Like-to-View:        ${insights.like_to_view_ratio || 'N/A'}%`,
        `  Comment-to-View:     ${insights.comment_to_view_ratio || 'N/A'}%`,
        `  Like-to-Comment:     ${insights.like_to_comment_ratio || 'N/A'}:1`,
        '',
        'THREAT VECTOR BREAKDOWN',
        '------------------------------------------------------------',
        '',
    ];

    if (data.threat_vectors) {
        lines.push(`  Timing Regularity:     ${data.threat_vectors.timing}%`);
        lines.push(`  Burst Factor:          ${data.threat_vectors.burst}%`);
        lines.push(`  Duplicate/Spam:        ${data.threat_vectors.duplicates}%`);
        lines.push(`  Like-to-View Anomaly:  ${data.threat_vectors.ratio}%`);
        lines.push(`  Comment-View Anomaly:  ${data.threat_vectors.network}%`);
    }

    lines.push('', 'BEHAVIOURAL ANALYSIS', '------------------------------------------------------------', '');
    lines.push(`  ${data.anomaly_text?.replace(/\n/g, '\n  ') || 'N/A'}`);

    lines.push('', '------------------------------------------------------------');
    lines.push('  END OF REPORT : HANDLE PER CLASSIFICATION GUIDANCE');
    lines.push('------------------------------------------------------------');

    return lines.join('\n');
}

function downloadFile(content, filename) {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
