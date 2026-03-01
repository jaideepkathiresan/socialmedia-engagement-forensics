const API_BASE = 'http://localhost:3000/api';

/**
 * Sends a URL to the backend for real-time engagement analysis.
 * Returns the full analysis payload from the Python analytics service.
 */
export async function analyzeEngagement(url, maxComments = 500) {
    const response = await fetch(`${API_BASE}/scan-engagement`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, max_comments: maxComments }),
    });

    if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(
            errorBody.detail || errorBody.error || `Analysis failed (HTTP ${response.status})`
        );
    }

    return response.json();
}

/**
 * Transforms the raw API response into the shape consumed by our dashboard components.
 * Keeps presentation logic out of App.jsx.
 */
export function transformApiResponse(raw) {
    const insights = raw.insights || {};
    const signalScores = insights.signal_scores || {};

    const botProb = Math.round((raw.bot_probability || 0) * 100);
    const authScore = Math.round((raw.authenticity_score || 0) * 100);
    const isHighRisk = botProb > 50;

    // Map signal_scores (0->1 float) to threat_vectors (0->100 percentage)
    const threatVectors = {
        timing: Math.round((signalScores.timing || 0) * 100),
        burst: Math.round((signalScores.burst || 0) * 100),
        duplicates: Math.round((signalScores.linguistic || 0) * 100),
        ratio: Math.round((signalScores.like_view || 0) * 100),
        network: Math.round((signalScores.comment_view || 0) * 100),
    };

    // Build engagement timeline from real scraped data
    const timelineData = (insights.engagement_timeline || []).map((point) => ({
        time: formatTimestamp(point.timestamp),
        count: point.comments + (point.estimated_likes || 0) + (point.estimated_shares || 0),
        likes: point.estimated_likes || 0,
        shares: point.estimated_shares || 0,
        comments: point.comments || 0,
    }));

    // Detect burst windows (any hour with > 30% of total comments)
    const totalComments = timelineData.reduce((sum, d) => sum + d.comments, 0) || 1;
    const bursts = timelineData
        .filter((d) => d.comments / totalComments > 0.3)
        .map((d) => ({ start: d.time, end: d.time }));

    // Build anomaly terminal text from the real explanation
    const anomalyText = isHighRisk
        ? `> SCAN COMPLETE.\n> CRITICAL ANOMALY DETECTED.\n\n${raw.anomaly_explanation}`
        : `> SCAN COMPLETE.\n> PATTERN: ORGANIC.\n\n${raw.anomaly_explanation}`;

    // Forensic feed: we don't have individual comment objects from the API,
    // but we can represent the signal breakdown as forensic lines
    const forensicMetrics = [
        {
            text: `Like-to-View Ratio: ${insights.like_to_view_ratio?.toFixed(3) ?? 'N/A'}%`,
            flagged: (signalScores.like_view || 0) > 0.3,
            reason: 'RATIO ANOMALY',
        },
        {
            text: `Comment-to-View Ratio: ${insights.comment_to_view_ratio?.toFixed(4) ?? 'N/A'}%`,
            flagged: (signalScores.comment_view || 0) > 0.3,
            reason: 'RATIO ANOMALY',
        },
        {
            text: `Like-to-Comment Ratio: ${insights.like_to_comment_ratio?.toFixed(1) ?? 'N/A'}:1`,
            flagged: (signalScores.like_comment || 0) > 0.3,
            reason: 'DISPROPORTION',
        },
        {
            text: `Timing Regularity Score: ${(signalScores.timing * 100).toFixed(1)}%`,
            flagged: (signalScores.timing || 0) > 0.4,
            reason: 'MACHINE-LIKE',
        },
        {
            text: `Burst Concentration Score: ${(signalScores.burst * 100).toFixed(1)}%`,
            flagged: (signalScores.burst || 0) > 0.4,
            reason: 'BURST SPIKE',
        },
        {
            text: `Linguistic Spam Score: ${(signalScores.linguistic * 100).toFixed(1)}%`,
            flagged: (signalScores.linguistic || 0) > 0.3,
            reason: 'SPAM PATTERN',
        },
    ];

    return {
        title: raw.title || 'Unknown',
        url: raw.url || '',
        authenticity_score: authScore,
        bot_probability: botProb,
        anomaly_text: anomalyText,
        threat_vectors: threatVectors,
        timeline_data: timelineData,
        bursts,
        forensic_comments: forensicMetrics,
        raw_insights: insights,
    };
}

/** Formats ISO timestamp to readable short form */
function formatTimestamp(isoString) {
    try {
        const date = new Date(isoString);
        return date.toLocaleDateString('en-US', {
            month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
        });
    } catch {
        return isoString;
    }
}
