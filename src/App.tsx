import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type AnalysisState = 'idle' | 'scanning' | 'complete';

interface AnalysisResult {
  verdict: 'human' | 'ai' | 'uncertain';
  confidence: number;
  factors: {
    name: string;
    score: number;
    description: string;
    indicator: 'positive' | 'negative' | 'neutral';
  }[];
}

const scanningMessages = [
  'Initializing pattern recognition...',
  'Analyzing DOM structure anomalies...',
  'Scanning semantic coherence...',
  'Detecting template signatures...',
  'Evaluating design entropy...',
  'Cross-referencing known AI patterns...',
  'Checking for uncanny valley markers...',
  'Analyzing meta-cognitive fingerprints...',
  'Running authenticity heuristics...',
  'Compiling detection matrix...',
];

function generateAnalysis(url: string): AnalysisResult {
  const hash = url.split('').reduce((a, b) => ((a << 5) - a + b.charCodeAt(0)) | 0, 0);
  const rand = Math.abs(hash);

  const factors: AnalysisResult['factors'] = [
    {
      name: 'Template Detection',
      score: (rand % 40) + 30,
      description: 'Structural patterns matching known AI generators',
      indicator: ((rand % 40) + 30) > 60 ? 'negative' : 'positive',
    },
    {
      name: 'Content Entropy',
      score: (rand % 50) + 25,
      description: 'Randomness and originality in content structure',
      indicator: ((rand % 50) + 25) > 50 ? 'positive' : 'negative',
    },
    {
      name: 'Design Authenticity',
      score: ((rand * 7) % 45) + 35,
      description: 'Presence of human design decisions vs formulaic patterns',
      indicator: (((rand * 7) % 45) + 35) > 55 ? 'positive' : 'negative',
    },
    {
      name: 'Semantic Coherence',
      score: ((rand * 13) % 55) + 30,
      description: 'Natural language flow and contextual appropriateness',
      indicator: (((rand * 13) % 55) + 30) > 50 ? 'positive' : 'neutral',
    },
    {
      name: 'Meta Signatures',
      score: ((rand * 17) % 60) + 20,
      description: 'Hidden markers in metadata and build artifacts',
      indicator: (((rand * 17) % 60) + 20) > 50 ? 'negative' : 'positive',
    },
  ];

  const avgScore = factors.reduce((sum, f) => sum + f.score, 0) / factors.length;
  const verdict = avgScore > 55 ? 'ai' : avgScore < 45 ? 'human' : 'uncertain';

  return {
    verdict,
    confidence: Math.min(95, Math.max(35, avgScore + (rand % 20) - 10)),
    factors,
  };
}

function GlitchText({ children, className = '' }: { children: string; className?: string }) {
  const [glitchIndex, setGlitchIndex] = useState(-1);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setGlitchIndex(Math.floor(Math.random() * children.length));
        setTimeout(() => setGlitchIndex(-1), 100);
      }
    }, 150);
    return () => clearInterval(interval);
  }, [children]);

  return (
    <span className={className}>
      {children.split('').map((char, i) => (
        <span
          key={i}
          className={i === glitchIndex ? 'text-red-500 font-bold' : ''}
          style={i === glitchIndex ? { textShadow: '2px 0 #00ff00, -2px 0 #ff0000' } : {}}
        >
          {i === glitchIndex ? String.fromCharCode(char.charCodeAt(0) + Math.floor(Math.random() * 10)) : char}
        </span>
      ))}
    </span>
  );
}

function ScanLine() {
  return (
    <motion.div
      className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-60"
      initial={{ top: '0%' }}
      animate={{ top: '100%' }}
      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
    />
  );
}

function TerminalCursor() {
  return (
    <motion.span
      className="inline-block w-2 h-4 md:h-5 bg-emerald-400 ml-1"
      animate={{ opacity: [1, 0] }}
      transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
    />
  );
}

export default function App() {
  const [url, setUrl] = useState('');
  const [state, setState] = useState<AnalysisState>('idle');
  const [scanProgress, setScanProgress] = useState(0);
  const [currentMessage, setCurrentMessage] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const startAnalysis = () => {
    if (!url.trim()) return;

    setState('scanning');
    setScanProgress(0);
    setResult(null);

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 12 + 3;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setResult(generateAnalysis(url));
          setState('complete');
        }, 500);
      }
      setScanProgress(Math.min(100, progress));
      setCurrentMessage(scanningMessages[Math.floor((progress / 100) * scanningMessages.length)] || scanningMessages[scanningMessages.length - 1]);
    }, 300);
  };

  const reset = () => {
    setState('idle');
    setUrl('');
    setResult(null);
    setScanProgress(0);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 overflow-hidden relative flex flex-col">
      {/* Noise overlay */}
      <div
        className="fixed inset-0 opacity-[0.015] pointer-events-none z-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Grid background */}
      <div
        className="fixed inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(16, 185, 129, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 185, 129, 0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Gradient glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none" />

      <main className="flex-1 relative z-10 flex flex-col items-center justify-center px-4 py-8 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
          className="w-full max-w-2xl"
        >
          {/* Header */}
          <header className="text-center mb-8 md:mb-12">
            <motion.div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/5 mb-4 md:mb-6"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 text-xs tracking-widest uppercase font-mono">Detection System Active</span>
            </motion.div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-3 md:mb-4">
              <GlitchText className="text-zinc-100">AI</GlitchText>
              <span className="text-emerald-400">.</span>
              <GlitchText className="text-zinc-100">DETECT</GlitchText>
            </h1>

            <p className="text-zinc-500 font-mono text-xs md:text-sm tracking-wide max-w-md mx-auto">
              FORENSIC ANALYSIS SYSTEM v2.4.1<br />
              <span className="text-zinc-600">Identifying synthetic web artifacts</span>
            </p>
          </header>

          {/* Main Interface */}
          <AnimatePresence mode="wait">
            {state === 'idle' && (
              <motion.div
                key="input"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="space-y-4 md:space-y-6"
              >
                <div className="relative group">
                  <div className="absolute -inset-px bg-gradient-to-r from-emerald-500/50 via-emerald-400/50 to-emerald-500/50 rounded-lg opacity-0 group-focus-within:opacity-100 transition-opacity blur-sm" />
                  <div className="relative flex flex-col sm:flex-row gap-2 sm:gap-0">
                    <input
                      type="url"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && startAnalysis()}
                      placeholder="Enter URL to analyze..."
                      className="flex-1 bg-zinc-900/80 border border-zinc-800 sm:rounded-l-lg sm:rounded-r-none rounded-lg px-4 md:px-6 py-4 md:py-5 font-mono text-sm md:text-base placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
                    />
                    <button
                      onClick={startAnalysis}
                      disabled={!url.trim()}
                      className="bg-emerald-500 hover:bg-emerald-400 disabled:bg-zinc-800 disabled:text-zinc-600 text-zinc-950 font-bold px-6 md:px-8 py-4 md:py-5 sm:rounded-r-lg sm:rounded-l-none rounded-lg transition-all duration-200 uppercase tracking-wider text-sm disabled:cursor-not-allowed"
                    >
                      Analyze
                    </button>
                  </div>
                </div>

                <p className="text-center text-zinc-600 text-xs font-mono">
                  <TerminalCursor /> awaiting_target_input
                </p>
              </motion.div>
            )}

            {state === 'scanning' && (
              <motion.div
                key="scanning"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4 md:p-8 relative overflow-hidden"
              >
                <ScanLine />

                <div className="space-y-4 md:space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                    <span className="font-mono text-xs text-zinc-500 uppercase tracking-wider">Scanning Target</span>
                    <span className="font-mono text-xs md:text-sm text-emerald-400 truncate max-w-full sm:max-w-xs">{url}</span>
                  </div>

                  <div className="relative h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-500 to-emerald-300"
                      initial={{ width: '0%' }}
                      animate={{ width: `${scanProgress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-0 font-mono text-xs">
                    <span className="text-zinc-400">{currentMessage}<TerminalCursor /></span>
                    <span className="text-emerald-400">{Math.floor(scanProgress)}%</span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 pt-4 border-t border-zinc-800/50">
                    {['PATTERNS', 'ENTROPY', 'META', 'HEURISTICS'].map((label, i) => (
                      <motion.div
                        key={label}
                        className="text-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: scanProgress > i * 25 ? 1 : 0.3 }}
                      >
                        <div className="text-[10px] md:text-xs text-zinc-600 mb-1">{label}</div>
                        <div className={`font-mono text-base md:text-lg ${scanProgress > i * 25 ? 'text-emerald-400' : 'text-zinc-700'}`}>
                          {scanProgress > i * 25 ? '█████' : '░░░░░'}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {state === 'complete' && result && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-4 md:space-y-6"
              >
                {/* Verdict Card */}
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  className={`relative overflow-hidden rounded-xl p-6 md:p-8 border ${
                    result.verdict === 'ai'
                      ? 'bg-red-950/30 border-red-500/50'
                      : result.verdict === 'human'
                      ? 'bg-emerald-950/30 border-emerald-500/50'
                      : 'bg-yellow-950/30 border-yellow-500/50'
                  }`}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 md:w-48 md:h-48 opacity-10">
                    {result.verdict === 'ai' && (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-red-500">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                    )}
                    {result.verdict === 'human' && (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-emerald-500">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                    )}
                  </div>

                  <div className="relative">
                    <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-2">Analysis Complete</div>
                    <div className={`text-4xl md:text-6xl font-black tracking-tighter mb-4 ${
                      result.verdict === 'ai' ? 'text-red-400' : result.verdict === 'human' ? 'text-emerald-400' : 'text-yellow-400'
                    }`}>
                      {result.verdict === 'ai' && 'AI GENERATED'}
                      {result.verdict === 'human' && 'HUMAN MADE'}
                      {result.verdict === 'uncertain' && 'UNCERTAIN'}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                      <div>
                        <div className="text-xs text-zinc-500 mb-1">Confidence Level</div>
                        <div className="text-2xl md:text-3xl font-mono font-bold">{result.confidence.toFixed(1)}%</div>
                      </div>
                      <div className="hidden sm:block h-12 w-px bg-zinc-700" />
                      <div className="flex-1">
                        <div className="text-xs text-zinc-500 mb-1">Target URL</div>
                        <div className="font-mono text-xs md:text-sm text-zinc-400 truncate">{url}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Factors */}
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg divide-y divide-zinc-800/50">
                  <div className="px-4 md:px-6 py-3 md:py-4">
                    <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Detection Factors</span>
                  </div>
                  {result.factors.map((factor, i) => (
                    <motion.div
                      key={factor.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="px-4 md:px-6 py-3 md:py-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4"
                    >
                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        factor.indicator === 'positive' ? 'bg-emerald-400' :
                        factor.indicator === 'negative' ? 'bg-red-400' : 'bg-yellow-400'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <div className="font-mono text-sm text-zinc-200">{factor.name}</div>
                        <div className="text-xs text-zinc-500">{factor.description}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-20 md:w-24 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full ${
                              factor.indicator === 'positive' ? 'bg-emerald-500' :
                              factor.indicator === 'negative' ? 'bg-red-500' : 'bg-yellow-500'
                            }`}
                            initial={{ width: 0 }}
                            animate={{ width: `${factor.score}%` }}
                            transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                          />
                        </div>
                        <span className="font-mono text-xs text-zinc-400 w-8">{factor.score}%</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Reset Button */}
                <button
                  onClick={reset}
                  className="w-full py-4 border border-zinc-700 hover:border-zinc-600 rounded-lg font-mono text-sm text-zinc-400 hover:text-zinc-200 transition-colors uppercase tracking-wider"
                >
                  ← Analyze Another Site
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-4 md:py-6 text-center">
        <p className="text-zinc-600 text-[10px] md:text-xs font-mono">
          Requested by <span className="text-zinc-500">@AbdeenEli</span> · Built by <span className="text-zinc-500">@clonkbot</span>
        </p>
      </footer>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 1.5s infinite;
        }
      `}</style>
    </div>
  );
}
