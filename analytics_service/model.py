"""
Robust multi-signal fake engagement detection model.

Uses a weighted scoring system across 6 independent signals derived from
real-time scraped YouTube data. Each signal is normalized to [0, 1] where
1 = maximum bot suspicion.

Signals:
   1. Like-to-View Ratio anomaly
   2. Comment-to-View Ratio anomaly
   3. Like-to-Comment disproportion
   4. Comment timing regularity
   5. Comment burst concentration
   6. Linguistic spam patterns

Reference benchmarks (Indian YouTube, movie trailers, 2024-2026):
   : Organic like/view:    1.5%  - 7%
   : Organic comment/view: 0.05% - 7%
   : Organic like/comment: 5 - 15
"""
import math


# Engagement baselines:
# Healthy ranges observed for high-view-count content.

HEALTHY_LIKE_VIEW_MIN = 0.015      # 1.5%
HEALTHY_LIKE_VIEW_MAX = 0.07       # 7%
HEALTHY_COMMENT_VIEW_MIN = 0.0005  # 0.05%  
HEALTHY_COMMENT_VIEW_MAX = 0.07    # 7%
HEALTHY_LIKE_COMMENT_MIN = 10      # anything below is suspicious
HEALTHY_LIKE_COMMENT_MAX = 70      # anything above is suspicious


# Signal scoring helpers

def _sigmoid(x: float, midpoint: float = 0.0, steepness: float = 1.0) -> float:
    """Numerically stable sigmoid mapping."""
    z = -steepness * (x - midpoint)
    if z > 500:
        return 0.0
    if z < -500:
        return 1.0
    return 1.0 / (1.0 + math.exp(z))


def _score_like_view_ratio(like_view: float) -> float:
    """
    Score how anomalous the like/view ratio is.
    Too LOW  : views are likely botted (lots of views, very few likes).
    Too HIGH : likes are likely botted.
    Healthy range (2-6%) : score ≈ 0.
    """
    if like_view < HEALTHY_LIKE_VIEW_MIN:
        # How far below the floor? E.g. 0.0095 is 5% below 0.01
        deficit = 1.0 - (like_view / HEALTHY_LIKE_VIEW_MIN)
        return min(1.0, 0.35 + deficit * 2.0)   # steep amplification baseline 0.35
    if like_view > HEALTHY_LIKE_VIEW_MAX:
        excess = (like_view - HEALTHY_LIKE_VIEW_MAX) / HEALTHY_LIKE_VIEW_MAX
        return min(1.0, 0.35 + excess * 1.5)
    return 0.0   # healthy


def _score_comment_view_ratio(comment_view: float) -> float:
    """
    Very low comment/view ratio : viewers are potentially inauthentic.
    """
    if comment_view < HEALTHY_COMMENT_VIEW_MIN:
        deficit = 1.0 - (comment_view / HEALTHY_COMMENT_VIEW_MIN)
        return min(1.0, 0.35 + deficit * 2.0)
    if comment_view > HEALTHY_COMMENT_VIEW_MAX:
        excess = (comment_view - HEALTHY_COMMENT_VIEW_MAX) / HEALTHY_COMMENT_VIEW_MAX
        return min(1.0, 0.35 + excess * 0.8)
    return 0.0


def _score_like_comment_ratio(like_comment: float) -> float:
    """
    A disproportionate number of likes vs comments suggests like-botting
    or view-botting (bots don't leave comments).
    Also, very low like-to-comment ratio can indicate unusual comment-heavy engagement.
    """
    if like_comment < HEALTHY_LIKE_COMMENT_MIN:
        deficit = 1.0 - (like_comment / HEALTHY_LIKE_COMMENT_MIN)
        return min(1.0, 0.35 + deficit * 2.0)
    if like_comment > HEALTHY_LIKE_COMMENT_MAX:
        excess = (like_comment - HEALTHY_LIKE_COMMENT_MAX) / HEALTHY_LIKE_COMMENT_MAX
        return min(1.0, 0.35 + excess * 1.5)
    return 0.0


# Core analysis logic

# Signal weights (sum = 1.0)
WEIGHTS = {
    "like_view":       0.30,   # strongest single signal
    "comment_view":    0.22,
    "like_comment":    0.15,
    "timing":          0.08,
    "burst":           0.10,
    "linguistic":      0.15,
}


def perform_analysis(features: dict, metadata: dict) -> dict:
    """
    Multi-signal weighted scoring for fake engagement detection.
    Returns authenticity_score, bot_probability, explanation, and rich insights.
    """
    total_views = metadata.get("view_count", 0) or 1
    total_likes = metadata.get("like_count", 0) or 0
    total_comments = metadata.get("comment_count", 0) or 1

    timing = features.get("timing_regularity", 0.0)
    burst = features.get("burst_pattern_score", 0.0)
    linguistic = features.get("linguistic_consistency", 0.0)

    # Engagement ratio computation
    like_view = total_likes / total_views           # e.g. 0.0095
    comment_view = total_comments / total_views     # e.g. 0.00043
    like_comment = total_likes / total_comments     # e.g. 21.6

    # Signal scoring (0: clean, 1: anomaly)
    scores = {
        "like_view":    _score_like_view_ratio(like_view),
        "comment_view": _score_comment_view_ratio(comment_view),
        "like_comment": _score_like_comment_ratio(like_comment),
        "timing":       timing,
        "burst":        min(1.0, burst),
        "linguistic":   linguistic,
    }

    # Weighted aggregation and confidence boost logic
    bot_probability = sum(scores[k] * WEIGHTS[k] for k in WEIGHTS)

    # Combined-signal amplification: when multiple ratio signals fire
    # together, the confidence should be much higher than the sum of parts.
    ratio_flags = sum(1 for k in ["like_view", "comment_view", "like_comment"] if scores[k] > 0.3)
    if ratio_flags >= 2:
        bot_probability *= 1.6   # strong corroboration bonus
    elif ratio_flags == 1 and bot_probability > 0.15:
        bot_probability *= 1.3   # moderate boost

    bot_probability = max(0.01, min(0.99, bot_probability))
    authenticity_score = 1.0 - bot_probability

    # Narrative explanation construction
    flags = []

    if scores["like_view"] > 0.3:
        flags.append(
            f"Like-to-view ratio is {like_view*100:.2f}% "
            f"(healthy: {HEALTHY_LIKE_VIEW_MIN*100:.1f}-{HEALTHY_LIKE_VIEW_MAX*100:.1f}%). "
            f"Anomaly score: {scores['like_view']:.2f}."
        )
    if scores["comment_view"] > 0.3:
        flags.append(
            f"Comment-to-view ratio is {comment_view*100:.3f}% "
            f"(healthy: {HEALTHY_COMMENT_VIEW_MIN*100:.3f}-{HEALTHY_COMMENT_VIEW_MAX*100:.1f}%). "
            f"Anomaly score: {scores['comment_view']:.2f}."
        )
    if scores["like_comment"] > 0.3:
        flags.append(
            f"Like-to-comment ratio is {like_comment:.1f}:1 "
            f"(healthy: {HEALTHY_LIKE_COMMENT_MIN}-{HEALTHY_LIKE_COMMENT_MAX}:1). "
            f"Anomaly score: {scores['like_comment']:.2f}."
        )
    if scores["burst"] > 0.4:
        flags.append(f"Abnormal comment burst concentration detected (score: {burst:.2f}).")
    if scores["timing"] > 0.4:
        flags.append(f"Highly regular comment timing intervals (score: {timing:.2f}).")
    if scores["linguistic"] > 0.3:
        flags.append(f"High linguistic similarity / spam patterns in comments (score: {linguistic:.2f}).")

    if flags:
        anomaly_explanation = "Flagged as potentially inauthentic engagement. " + " ".join(flags)
    else:
        anomaly_explanation = "Engagement metrics are within healthy organic ranges."

    # Frontend integration insights
    insights = {
        "view_count": total_views,
        "like_count": total_likes,
        "comment_count": total_comments,
        "like_to_view_ratio": round(like_view * 100, 4),
        "comment_to_view_ratio": round(comment_view * 100, 4),
        "like_to_comment_ratio": round(like_comment, 2),
        "signal_scores": {k: round(v, 4) for k, v in scores.items()},
        "engagement_timeline": features.get("engagement_over_time", []),
    }

    return {
        "authenticity_score": round(authenticity_score, 2),
        "bot_probability": round(bot_probability, 2),
        "anomaly_explanation": anomaly_explanation,
        "insights": insights,
    }
