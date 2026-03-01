"""Quick smoke test: compare both URLs side by side."""
from fastapi.testclient import TestClient
from main import app
import json

client = TestClient(app)

URLS = [
    ("BOT-ENHANCED", "https://www.youtube.com/watch?v=dXCliyBQnWU"),
    ("ORGANIC",      "https://www.youtube.com/watch?v=fJaAYcERf3Y"),
]

for label, url in URLS:
    print(f"\n{'='*60}")
    print(f"  {label}: {url}")
    print(f"{'='*60}")

    resp = client.post("/analyze", json={"url": url, "max_comments": 200})
    if resp.status_code == 200:
        data = resp.json()
        print(f"  Title:              {data['title']}")
        print(f"  Bot Probability:    {data['bot_probability']}")
        print(f"  Authenticity Score: {data['authenticity_score']}")
        print(f"  Explanation:        {data['anomaly_explanation']}")
        ins = data["insights"]
        print(f"  Like/View:          {ins['like_to_view_ratio']}%")
        print(f"  Comment/View:       {ins['comment_to_view_ratio']}%")
        print(f"  Like/Comment:       {ins['like_to_comment_ratio']}:1")
        print(f"  Signal Scores:      {json.dumps(ins['signal_scores'], indent=4)}")
    else:
        print(f"  ERROR {resp.status_code}: {resp.text}")
