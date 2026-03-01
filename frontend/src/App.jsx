import React, { useState, useEffect } from 'react';
import { Search, GitCompare, Layout, Shield, Zap, Moon, Sun } from 'lucide-react';
import { AuthenticityGauge } from './components/AuthenticityGauge';
import { BotBadge } from './components/BotBadge';
import { AnomalyCard } from './components/AnomalyCard';
import { EngagementTimeline } from './components/EngagementTimeline';
import { MetricsOverview } from './components/MetricsOverview';
import { ThreatRadar } from './components/ThreatRadar';
import { LiveForensicFeed } from './components/LiveForensicFeed';
import { ExportDossier } from './components/ExportDossier';
import { LaserScanner } from './components/LaserScanner';
import { TiltCard } from './components/TiltCard';
import { CursorGlow } from './components/CursorGlow';
import { CursorWatchers } from './components/CursorWatchers';
import { VideoMeta } from './components/VideoMeta';
import { SignalBreakdown } from './components/SignalBreakdown';
import { RatioCards } from './components/RatioCards';
import { analyzeEngagement, transformApiResponse } from './services/api';
import appLogo from './assets/ytbot_detect_logo.svg';

// ResultsView: Component for rendering detailed analysis reports
const ResultsView = ({ data, title }) => {
  if (!data) return null;
  const isHighRisk = data.bot_probability > 50;
  const localTheme = isHighRisk ? 'theme-crimson' : 'theme-green';

  return (
    <div className={`flex flex-col gap-8 animate-slide-up w-full ${localTheme}`}>
      {title && (
        <h3 className="text-xl font-bold bg-primary/20 text-primary py-2.5 px-6 rounded-xl inline-flex items-center gap-2 w-fit shadow-[0_0_15px_rgba(var(--app-primary),0.2)] border border-primary/10">
          <Zap className="h-4 w-4" />
          {title}
        </h3>
      )}

      {/* Video metadata section */}
      {data.title && (
        <TiltCard className="p-0 overflow-hidden">
          <VideoMeta
            title={data.title}
            url={data.url}
            insights={data.raw_insights}
          />
        </TiltCard>
      )}

      {/* Safety score and risk metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 flex flex-col gap-6 h-full">
          <TiltCard className="p-8 flex items-center justify-center border-white/5 h-full">
            <AuthenticityGauge score={data.authenticity_score} />
          </TiltCard>

          <TiltCard className="p-6 flex flex-col items-center justify-center border-white/5 gap-3">
            <h4 className="text-sm text-muted-foreground uppercase tracking-widest font-semibold">
              Risk Assessment
            </h4>
            <BotBadge probability={data.bot_probability} className="w-full py-3" />
          </TiltCard>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-6">
          <TiltCard className="p-1">
            <ThreatRadar
              threatVectors={data.threat_vectors}
              isHighRisk={isHighRisk}
            />
          </TiltCard>
        </div>
      </div>

      {/* Key engagement metric cards */}
      {data.raw_insights && (
        <RatioCards insights={data.raw_insights} />
      )}

      {/* Anomaly signal distribution layout */}
      {data.raw_insights?.signal_scores && (
        <TiltCard className="p-1">
          <SignalBreakdown scores={data.raw_insights.signal_scores} />
        </TiltCard>
      )}

      {/* Anomaly context and chronological engagement data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnomalyCard explanation={data.anomaly_text} />

        <TiltCard className="p-1">
          <EngagementTimeline
            data={data.timeline_data}
            bursts={data.bursts}
          />
        </TiltCard>
      </div>

      {/* Aggregated engagement indicators */}
      <TiltCard className="p-1">
        <MetricsOverview data={data.timeline_data} />
      </TiltCard>

      {/* Live behavioral data stream */}
      <TiltCard className="p-1">
        <LiveForensicFeed comments={data.forensic_comments} />
      </TiltCard>

      {/* Report export utility */}
      <div className="flex justify-center pt-4">
        <ExportDossier data={data} />
      </div>
    </div>
  );
};

// Application Root: Orchestrates scan operations and analysis state
function App() {
  const [isCompareMode, setIsCompareMode] = useState(false);
  const [url, setUrl] = useState('');
  const [url2, setUrl2] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [data2, setData2] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const isHighRiskOverall =
    Math.max(data?.bot_probability || 0, data2?.bot_probability || 0) > 50;

  const themeClass =
    isHighRiskOverall && !loading ? 'theme-crimson' : 'theme-cyan';

  const handleScan = async (e) => {
    e.preventDefault();
    if (!url || (isCompareMode && !url2)) return;

    setLoading(true);
    setError(null);
    setData(null);
    setData2(null);

    try {
      if (isCompareMode) {
        const [raw1, raw2] = await Promise.all([
          analyzeEngagement(url),
          analyzeEngagement(url2),
        ]);
        setData(transformApiResponse(raw1));
        setData2(transformApiResponse(raw2));
      } else {
        const raw = await analyzeEngagement(url);
        setData(transformApiResponse(raw));
      }
    } catch (err) {
      setError(err.message || 'An unexpected error occurred during analysis.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 transition-colors duration-1000 ${themeClass}`}
    >
      <CursorGlow />
      <CursorWatchers isLeaving={loading} />



      {/* Grid overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Navigation header */}
      <header className="max-w-7xl mx-auto pt-10 md:pt-16 pb-12 px-6 md:px-12 flex flex-col items-center justify-center text-center space-y-6 animate-fade-in relative z-20">
        <div className="inline-flex items-center justify-center p-6 bg-primary/10 rounded-[2rem] mb-4 shadow-[0_0_40px_rgba(var(--app-primary),0.3)] border border-primary/20 backdrop-blur-sm">
          <img src={appLogo} alt="App Logo" className="h-24 w-24 md:h-32 md:w-32 drop-shadow-[0_0_15px_rgba(var(--app-primary),0.8)]" />
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-foreground via-foreground/80 to-foreground/50 transition-colors duration-1000 leading-tight">
          Fake Engagement
          <br />
          <span className="text-3xl md:text-5xl text-primary drop-shadow-[0_0_20px_rgba(var(--app-primary),0.4)]">Detection in Social Media</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl font-light leading-relaxed">
          Deep-scan social media URLs with real-time data extraction to detect
          coordinated inauthentic behavior, bot farms, and artificial engagement.
        </p>

        {/* Mode Toggle */}
        <div className="flex bg-[#0a0a0c]/90 p-1.5 rounded-2xl border border-white/5 mt-6 shadow-2xl glass-panel backdrop-blur-xl transition-colors duration-1000">
          <button
            type="button"
            onClick={() => setIsCompareMode(false)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${!isCompareMode
              ? 'bg-foreground text-background shadow-lg border border-white/10'
              : 'text-white/60 hover:text-white'
              }`}
          >
            <Layout className="w-4 h-4" /> Single Scan
          </button>
          <button
            type="button"
            onClick={() => setIsCompareMode(true)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${isCompareMode
              ? 'bg-foreground text-background shadow-lg border border-white/10'
              : 'text-white/60 hover:text-white'
              }`}
          >
            <GitCompare className="w-4 h-4" /> Compare Links
          </button>
        </div>
      </header>

      {/* Main dashboard content */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 space-y-12 pb-24 relative z-20">
        {/* URL input section */}
        <section
          className="flex justify-center w-full animate-slide-up"
          style={{ animationDelay: '100ms' }}
        >
          <form
            onSubmit={handleScan}
            className="w-full max-w-4xl flex flex-col items-center gap-4 group"
          >
            <div
              className={`w-full grid gap-4 transition-all duration-500 ease-in-out ${isCompareMode
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 max-w-2xl'
                }`}
            >
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-accent/50 rounded-2xl blur-lg opacity-0 group-hover:opacity-60 transition duration-1000" />
                <div className="relative flex items-center bg-[#0a0a0c]/90 backdrop-blur-xl rounded-2xl border border-white/[0.06] shadow-2xl focus-within:ring-2 focus-within:ring-primary/60 focus-within:border-primary/40 transition-all">
                  <Search className="h-5 w-5 text-white/50 ml-5 shrink-0" />
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder={
                      isCompareMode
                        ? 'YouTube URL 1...'
                        : 'Paste YouTube URL to scan...'
                    }
                    className="w-full bg-transparent border-none py-4 px-4 text-white text-lg outline-none placeholder:text-white/40 transition-colors font-light"
                    disabled={loading}
                  />
                </div>
              </div>

              {isCompareMode && (
                <div className="relative animate-fade-in">
                  <div className="absolute -inset-1 bg-gradient-to-r from-accent/50 to-primary/50 rounded-2xl blur-lg opacity-0 group-hover:opacity-60 transition duration-1000" />
                  <div className="relative flex items-center bg-[#0a0a0c]/90 backdrop-blur-xl rounded-2xl border border-white/[0.06] shadow-2xl focus-within:ring-2 focus-within:ring-accent/60 transition-all">
                    <Search className="h-5 w-5 text-white/50 ml-5 shrink-0" />
                    <input
                      type="text"
                      value={url2}
                      onChange={(e) => setUrl2(e.target.value)}
                      placeholder="YouTube URL 2..."
                      className="w-full bg-transparent border-none py-4 px-4 text-white text-lg outline-none placeholder:text-white/40 transition-colors font-light"
                      disabled={loading}
                    />
                  </div>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || !url || (isCompareMode && !url2)}
              className="mt-6 px-12 py-4 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg rounded-2xl shadow-[0_0_30px_rgba(var(--app-primary),0.35)] hover:shadow-[0_0_50px_rgba(var(--app-primary),0.55)] transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed hover:-translate-y-1 active:scale-[0.98]"
            >
              <Shield className="h-5 w-5" />
              {isCompareMode
                ? 'Start Comparative Analysis'
                : 'Initiate Deep Scan'}
            </button>
          </form>
        </section>

        {/* Processing status */}
        {loading && (
          <div className="animate-fade-in pt-12">
            <LaserScanner />
          </div>
        )}

        {/* Error messaging */}
        {error && (
          <div className="bg-destructive/10 border border-destructive/20 text-destructive p-5 rounded-2xl text-center max-w-2xl mx-auto animate-fade-in shadow-xl backdrop-blur-sm">
            <p className="font-semibold mb-1">Analysis Failed</p>
            <p className="text-sm opacity-80">{error}</p>
          </div>
        )}

        {/* Engagement analysis reports */}
        {!loading && data && (
          <section
            className="animate-slide-up mt-8"
            style={{ animationDelay: '200ms' }}
          >
            {isCompareMode ? (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
                <ResultsView data={data} title="Analysis: Link 1" />
                {data2 && (
                  <ResultsView data={data2} title="Analysis: Link 2" />
                )}
              </div>
            ) : (
              <ResultsView data={data} />
            )}
          </section>
        )}
      </main>

      {/* Page footer */}
      <footer className="relative z-20 text-center py-8 border-t border-white/5">
        <p className="text-xs text-muted-foreground/50 tracking-widest uppercase font-mono">
          Engagement Forensics &middot; Real-Time Behavioural Analytics
        </p>
      </footer>
    </div>
  );
}

export default App;
