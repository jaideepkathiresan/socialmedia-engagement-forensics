import warnings
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional

from scraper import scrape_video_metadata, scrape_recent_comments
from feature_extractor import extract_features
import model

warnings.filterwarnings("ignore")

router = APIRouter()


class AnalysisRequest(BaseModel):
    url: str = Field(..., description="YouTube video URL to analyze")
    max_comments: int = Field(500, description="Max comments to scrape", le=1000)


class TimelinePoint(BaseModel):
    timestamp: str
    comments: int
    estimated_likes: int
    estimated_shares: int


class UIInsights(BaseModel):
    view_count: int
    like_count: int
    comment_count: int
    like_to_view_ratio: float
    comment_to_view_ratio: float
    like_to_comment_ratio: float
    signal_scores: Dict[str, float]
    engagement_timeline: List[TimelinePoint]


class AnalysisResponse(BaseModel):
    url: str
    title: str
    authenticity_score: float = Field(..., description="0.0 (Bot) -> 1.0 (Human)")
    bot_probability: float = Field(..., description="0.0 (Human) -> 1.0 (Bot)")
    anomaly_explanation: str
    metrics: Dict[str, float]
    insights: UIInsights


@router.post("/analyze", response_model=AnalysisResponse)
async def analyze_url(request: AnalysisRequest):
    url = request.url

    # 1. Scrape metadata
    metadata = scrape_video_metadata(url)
    if not metadata:
        raise HTTPException(status_code=400, detail="Failed to scrape metadata. Check the URL.")

    # 2. Scrape comments
    comments_df = scrape_recent_comments(url, max_comments=request.max_comments)
    if comments_df.empty:
        raise HTTPException(status_code=400, detail="No comments found or comments disabled.")

    # 3. Extract behavioural features from comments
    features = extract_features(comments_df, max_comments=request.max_comments)

    # 4. Run the multi-signal model
    result = model.perform_analysis(features, metadata)

    # 5. Build response
    metrics = {
        "timing_regularity": round(features.get("timing_regularity", 0.0), 4),
        "burst_pattern_score": round(features.get("burst_pattern_score", 0.0), 4),
        "linguistic_consistency": round(features.get("linguistic_consistency", 0.0), 4),
    }

    return AnalysisResponse(
        url=url,
        title=metadata.get("title", "Unknown"),
        authenticity_score=result["authenticity_score"],
        bot_probability=result["bot_probability"],
        anomaly_explanation=result["anomaly_explanation"],
        metrics=metrics,
        insights=result["insights"],
    )
