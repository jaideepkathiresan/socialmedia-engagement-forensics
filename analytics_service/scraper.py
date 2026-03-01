import yt_dlp
from youtube_comment_downloader import YoutubeCommentDownloader, SORT_BY_RECENT
import itertools
import pandas as pd

import time

def scrape_video_metadata(url: str, retries: int = 3):
    """
    Extracts views, likes, comment_count from yt-dlp.
    Retries up to `retries` times to handle intermittent failures
    (e.g. missing JS runtime on first cold-start).
    """
    ydl_opts = {
        'quiet': True,
        'extract_flat': True,
        'skip_download': True,
        'no_check_certificates': True,
        'extractor_args': {'youtube': {'skip': ['dash', 'hls']}},
    }

    for attempt in range(retries):
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            try:
                info = ydl.extract_info(url, download=False)
                metadata = {
                    'title': info.get('title', 'Unknown Title'),
                    'view_count': info.get('view_count', 0),
                    'like_count': info.get('like_count', 0),
                    'comment_count': info.get('comment_count', 0),
                    'upload_date': info.get('upload_date', None)
                }
                return metadata
            except Exception as e:
                print(f"Metadata scrape attempt {attempt + 1}/{retries} failed: {e}")
                if attempt < retries - 1:
                    time.sleep(1)
    
    print("All metadata scrape attempts exhausted.")
    return {}

def scrape_recent_comments(url: str, max_comments: int = 500):
    """
    Scrapes recent comments for the video using youtube-comment-downloader.
    """
    downloader = YoutubeCommentDownloader()
    comments_generator = downloader.get_comments_from_url(url, sort_by=SORT_BY_RECENT)
    
    comments_list = []
    count = 0
    try:
        for comment in itertools.islice(comments_generator, max_comments):
            votes_raw = str(comment.get('votes', '0')).lower()
            if 'k' in votes_raw:
                votes = int(float(votes_raw.replace('k', '')) * 1000)
            elif 'm' in votes_raw:
                votes = int(float(votes_raw.replace('m', '')) * 1000000)
            else:
                try:
                    votes = int(votes_raw)
                except:
                    votes = 0
                    
            comments_list.append({
                'text': comment.get('text', ''),
                'author': comment.get('author', ''),
                'votes': votes,
                'time_parsed': comment.get('time_parsed', 0)
            })
            count += 1
    except Exception as e:
        print(f"Error scraping comments: {e}")
        
    df = pd.DataFrame(comments_list)
    return df
