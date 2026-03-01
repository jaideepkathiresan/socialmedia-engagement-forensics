# Engagement Forensics : Real-Time Bot Detection

[![Python](https://img.shields.io/badge/Python-3.9+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![Node.js](https://img.shields.io/badge/Node.js-16+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-Latest-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)

A real-time behavioral analytics platform that deep-scans YouTube video URLs to detect bot-enhanced engagement, coordinated inauthentic behavior, and artificial interaction bursts.

**No synthetic data.** Every metric is scraped live from the target platform and analyzed through a multi-signal detection engine.

---

## Demos

![System Entry and Bot Surveillance](https://raw.githubusercontent.com/jaideepkathiresan/socialmedia-engagement-forensics/main/demos/Entry1.gif)

---

## Detection Signals (Multi-Signal Weighted Model)

| Signal | Weight | What It Detects |
|--------|--------|-----------------|
| **Like-to-View Ratio** | 30% | Views inflated by bots (views >> likes). **Organic: 1.5% - 7.0%** |
| **Comment-to-View Ratio** | 22% | Views without organic commenting behavior. **Organic: 0.05% - 7.0%** |
| **Like-to-Comment Disproportion** | 15% | Bots that like/view but rarely comment. **Organic: 10 - 70:1** |
| **Timing Regularity** | 8% | Machine-like comment intervals (highly regular timestamps) |
| **Burst Concentration** | 10% | Engagement spiked in narrow time windows (unnatural bursts) |
| **Linguistic Spam Patterns** | 15% | Duplicate, short, or patterned comment strings |

Signals are corroborated: when multiple ratio signals fire together, an amplification multiplier increases confidence.

---

## Comparative Analysis : Case Study

The platform supports a "Compare Links" mode for side-by-side behavioral benchmarking.

### Case Study : Jananayagan vs Parasakthi

| Jananayagan (Organic Discussion) | Parasakthi (Artificial Discussion) |
|---------------------------------|---------------------------------------|
| ![Jananayagan Analysis](https://raw.githubusercontent.com/jaideepkathiresan/socialmedia-engagement-forensics/main/demos/Jananayagan.gif) | ![Parasakthi Analysis](https://raw.githubusercontent.com/jaideepkathiresan/socialmedia-engagement-forensics/main/demos/Parasakthi.gif) |

During comparison, the UI splits into dual forensic streams, allowing researchers to observe how bot probability scores fluctuate in real-time between different content clusters.

---

## UI Dynamics : Adaptive Bot System

The platform features an interactive AI-driven interface designed for deep focus and situational awareness:

- **Watchdog Bots** : Two specialized AI entities stand guard during the entry phase. They are positioned on the left and right perimeters of the scanning gateway.
- **Cursor-Tracked Radial Glow** : A high-performance 60fps radial glow follows your cursor, emulating a spotlight that reveals dashboard details.
- **Dynamic Surveillance** : The bots' eyes are programmed to follow your cursor movement in real-time, maintaining active surveillance over the input field.
- **Scan Initiation & Exit** : Upon clicking "Initiate Deep Scan", the bots transition from their guard stance into a walking animation, physically leaving the screen as the laser scanner takes over the data extraction process.

---

## UI Features

- **Adaptive Theming** : The entire dashboard, including bot bodies and eye sensors, shifts between **Cyan** (Safe/Organic) and **Crimson** (Threat/Botted) based on computed probability.
- **Glassmorphism** : Frosted glass panels with backdrop-blur for a premium forensic aesthetic.
- **Framer Motion 3D Tilts** : Spring-physics based hover effects on all metric cards.
- **Terminal Typewriter** : Forensic anomaly explanations are streamed character-by-character.
- **Laser-Scan Loading** : A real-time grid and sweep animation that syncs with data scraping.
- **Signal Decomposition Grid** : Detailed breakdown of individual detection signals.
- **Ratio Insight Cards** : Comparison of real-world metrics against organic high-view baselines.
- **Live Forensic Feed** : Terminal-style behavioral stream showing computed metrics and anomaly flags.

---

## System Architecture

![System Architecture](https://raw.githubusercontent.com/jaideepkathiresan/socialmedia-engagement-forensics/main/SystemArchitecture.png)

*The detailed architecture diagram above illustrates the multi-layered flow from raw data ingestion to forensic output.*

---

## Getting Started

### Prerequisites
- **Node.js** v16+
- **Python** v3.9+
- **npm** or **yarn**

### 1. Python Analytics Service
```bash
cd analytics_service
pip install -r requirements.txt
python main.py
```
*Runs on: `http://localhost:8000`*

### 2. Node.js API Gateway
```bash
cd backend
npm install
node server.js
```
*Runs on: `http://localhost:3000`*

### 3. React Frontend
```bash
cd frontend
npm install
npm run dev
```
*Runs on: `http://localhost:5173`*

> **Important:** Start services in order (Python -> Node -> React). The frontend calls the Node gateway, which proxies to Python.

---

## How It Works

1. **User pastes a YouTube URL** into the dashboard
2. **Node gateway** proxies the request to the Python service
3. **Python scrapes real data** using `yt-dlp` (metadata) and `youtube-comment-downloader` (recent comments)
4. **Feature extraction** computes timing regularity, burst patterns, and linguistic spam scores from the comment corpus
5. **Multi-signal model** scores 6 independent signals with calibrated weights, applies cross-signal amplification, and produces a final bot probability
6. **Dashboard renders** all metrics with premium data visualizations

---

## Technical Reference

### Project Structure
```
.
├── analytics_service/           # Python FastAPI + ML Detection Engine
│   ├── main.py                  # FastAPI app + CORS setup
│   ├── routes.py                # /analyze endpoint
│   ├── scraper.py               # yt-dlp + youtube-comment-downloader
│   ├── feature_extractor.py     # Timing, burst, linguistic feature extraction
│   ├── model.py                 # Multi-signal weighted scoring engine
│   ├── requirements.txt         # Python dependencies
│   └── test_api.py              # API test script
│
├── backend/                     # Node.js API Gateway
│   ├── server.js                # Express entry point
│   ├── routes/                  # Route definitions
│   ├── controllers/             # Request handlers
│   └── services/                # Python service proxy
│
├── frontend/                    # React Dashboard (Vite + Tailwind v4)
│   ├── src/
│   │   ├── App.jsx              # Main application shell
│   │   ├── services/api.js      # API service + response transformer
│   │   ├── components/
│   │   │   ├── AuthenticityGauge.jsx
│   │   │   ├── BotBadge.jsx
│   │   │   ├── AnomalyCard.jsx
│   │   │   ├── EngagementTimeline.jsx
│   │   │   ├── MetricsOverview.jsx
│   │   │   ├── ThreatRadar.jsx
│   │   │   ├── LiveForensicFeed.jsx
│   │   │   ├── SignalBreakdown.jsx
│   │   │   ├── RatioCards.jsx
│   │   │   ├── VideoMeta.jsx
│   │   │   ├── CursorGlow.jsx
│   │   │   ├── TiltCard.jsx
│   │   │   ├── LaserScanner.jsx
│   │   │   ├── TypewriterText.jsx
│   │   │   ├── CipherText.jsx
│   │   │   ├── ExportDossier.jsx
│   │   │   └── ui/card.jsx
│   │   ├── hooks/
│   │   │   └── useCipherReveal.js
│   │   ├── lib/utils.js
│   │   └── index.css              # Design system + glassmorphism
│   ├── tailwind.config.js
│   └── index.html
```

### API Reference
**Analyze a URL**
`POST /api/scan-engagement`

**Request:**
```json
{
  "url": "https://www.youtube.com/watch?v=dXCliyBQnWU",
  "max_comments": 500
}
```

**Response:**
```json
{
  "url": "https://www.youtube.com/watch?v=dXCliyBQnWU",
  "title": "Video Title",
  "authenticity_score": 0.28,
  "bot_probability": 0.72,
  "anomaly_explanation": "Flagged as potentially inauthentic...",
  "metrics": {
    "timing_regularity": 0.34,
    "burst_pattern_score": 0.67,
    "linguistic_consistency": 0.42
  },
  "insights": {
    "view_count": 52000000,
    "like_count": 498000,
    "comment_count": 23000,
    "like_to_view_ratio": 0.958,
    "comment_to_view_ratio": 0.0442,
    "like_to_comment_ratio": 21.65,
    "signal_scores": { ... },
    "engagement_timeline": [ ... ]
  }
}
```

---

Built for the **Behavioural Analytics Hackathon**
