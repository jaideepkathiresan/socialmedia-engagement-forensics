import pandas as pd
import numpy as np
import datetime
import math

def extract_features(comments_df: pd.DataFrame, max_comments: int = 500):
    """
    Extracts engagement features from real scraped comments.
    """
    if comments_df.empty:
        return {
            'timing_regularity': 0.0,
            'burst_pattern_score': 0.0,
            'linguistic_consistency': 0.0,
            'engagement_over_time': []
        }

    # Ensure times are sorted by oldest first
    comments_df = comments_df.dropna(subset=['time_parsed'])
    comments_df = comments_df.sort_values(by='time_parsed').reset_index(drop=True)

    if len(comments_df) < 5:
        # Not enough data for robust stats
        return {
            'timing_regularity': 0.0,
            'burst_pattern_score': 0.0,
            'linguistic_consistency': 0.0,
            'engagement_over_time': []
        }

    # Time intervals (in seconds)
    times = comments_df['time_parsed'].values
    intervals = np.diff(times)
    
    mean_interval = np.mean(intervals)
    std_interval = np.std(intervals)
    
    # Timing Regularity: If standard deviation is extremely low relative to the mean, it implies highly regular intervals (machine-like).
    # CoV (Coefficient of Variation) = std_interval / mean_interval
    # A low CoV means high regularity.
    cov = std_interval / (mean_interval + 1e-5)
    
    # Heuristic mapping: High CoV (>2) = Low regularity (human-like). Low CoV (<0.5) = High regularity (bot-like).
    timing_regularity = max(0.0, min(1.0, 1.0 - (cov / 3.0))) 
    
    # Burst Pattern Score: Max comments in a 1-hour rolling window relative to total
    df_ts = comments_df.copy()
    df_ts['datetime'] = pd.to_datetime(df_ts['time_parsed'], unit='s')
    df_ts.set_index('datetime', inplace=True)
    
    # Resample by 1 Hour
    hourly_counts = df_ts.resample('1h').size()
    max_burst = hourly_counts.max()
    burst_pattern_score = float(max_burst) / float(len(comments_df))
    
    # Linguistic consistency: Rate of duplicate or very short comments
    texts = comments_df['text'].str.strip().str.lower()
    duplicate_ratio = 1.0 - (len(texts.unique()) / len(texts))
    
    short_ratio = (texts.str.len() < 10).mean()
    emoji_heavy = texts.str.contains(r'[^\w\s,.]', regex=True).mean()
    
    # Combined heuristic for consistency and bot-like linguistics
    linguistic_consistency = (duplicate_ratio * 0.5) + (short_ratio * 0.3) + (emoji_heavy * 0.2)
    linguistic_consistency = max(0.0, min(1.0, linguistic_consistency))
    
    # Prepare temporal data for UI dashboard over time
    # Map the hourly counts to insights
    engagement_over_time = []
    for dt, count in hourly_counts.items():
        if count > 0:
            count_int = int(count)
            engagement_over_time.append({
                "timestamp": dt.isoformat(),
                "comments": count_int,
                # Simulate likes/shares distributed proportional to comment density
                # In a real enterprise system this comes from historical tracker db
                "estimated_likes": int(count_int * np.random.uniform(5, 15)),
                "estimated_shares": int(count_int * np.random.uniform(0.5, 2.0))
            })

    return {
        'timing_regularity': float(timing_regularity),
        'burst_pattern_score': float(burst_pattern_score),
        'linguistic_consistency': float(linguistic_consistency),
        'engagement_over_time': engagement_over_time
    }
