'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScanEye, ShieldCheck, AlertTriangle, ShieldAlert, Loader2 } from 'lucide-react';
import PageHeader from '@/components/page-header';

interface AnalysisResult {
  trustScore: number;
  riskLevel: string;
  reasons: string[];
}

export default function AnalyzerPage() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState('');

  const analyze = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Analysis failed');
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const riskConfig = (level: string) => {
    switch (level.toLowerCase()) {
      case 'safe':
        return {
          icon: ShieldCheck,
          color: 'text-green-400',
          bg: 'bg-green-400/10',
          border: 'border-green-400/30',
          bar: 'bg-green-400',
        };
      case 'misleading':
        return {
          icon: AlertTriangle,
          color: 'text-yellow-400',
          bg: 'bg-yellow-400/10',
          border: 'border-yellow-400/30',
          bar: 'bg-yellow-400',
        };
      default:
        return {
          icon: ShieldAlert,
          color: 'text-red-400',
          bg: 'bg-red-400/10',
          border: 'border-red-400/30',
          bar: 'bg-red-400',
        };
    }
  };

  const config = result ? riskConfig(result.riskLevel) : null;

  return (
    <main className="relative min-h-screen w-full px-6 pb-20">
      <PageHeader
        title="CONTENT ANALYZER"
        subtitle="Paste any news article, social media post, or message to check if it's safe, misleading, or a potential scam."
        icon={ScanEye}
      />

      <div className="mx-auto max-w-3xl">
        {/* Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl p-6"
        >
          <label className="mb-3 block text-sm font-medium text-[#A8977A]">
            Content to analyze
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste a news article, social media post, suspicious message, or any text you want to verify..."
            className="h-48 w-full resize-none rounded-xl border border-[#45362C]/50 bg-[#161711]/60 p-4 text-sm text-white placeholder:text-[#A8977A]/30 focus:border-[#A8977A] focus:outline-none focus:ring-1 focus:ring-[#A8977A] transition-all"
          />
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-[#A8977A]/40">
              {text.length} characters
            </span>
            <button
              onClick={analyze}
              disabled={loading || !text.trim()}
              className="group relative inline-flex overflow-hidden rounded-full bg-[#A8977A] px-8 py-3 text-sm font-semibold text-[#161711] transition-all duration-300 hover:scale-105 hover:glow-accent active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
            >
              <span className="relative z-10 flex items-center gap-2">
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  'Analyze Now'
                )}
              </span>
            </button>
          </div>
        </motion.div>

        {/* Error */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-400"
          >
            {error}
          </motion.div>
        )}

        {/* Results */}
        <AnimatePresence>
          {result && config && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="mt-6 space-y-4"
            >
              {/* Trust Score */}
              <div className={`glass-card rounded-2xl p-6 ${config.border}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-wider text-[#A8977A] uppercase">
                      Trust Score
                    </p>
                    <p className="mt-1 font-display text-5xl text-white">
                      {result.trustScore}%
                    </p>
                  </div>
                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${config.bg}`}>
                    <config.icon className={`h-8 w-8 ${config.color}`} />
                  </div>
                </div>
                {/* Progress bar */}
                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#45362C]/40">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${result.trustScore}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className={`h-full rounded-full ${config.bar}`}
                  />
                </div>
              </div>

              {/* Risk Level */}
              <div className={`glass-card rounded-2xl p-6 ${config.border}`}>
                <div className="flex items-center gap-3">
                  <config.icon className={`h-6 w-6 ${config.color}`} />
                  <div>
                    <p className="text-xs font-medium tracking-wider text-[#A8977A] uppercase">
                      Risk Level
                    </p>
                    <p className={`font-display text-2xl ${config.color}`}>
                      {result.riskLevel}
                    </p>
                  </div>
                </div>
              </div>

              {/* Risk Factors */}
              <div className="glass-card rounded-2xl p-6">
                <p className="mb-4 text-xs font-medium tracking-wider text-[#A8977A] uppercase">
                  Risk Factors
                </p>
                <ul className="space-y-3">
                  {result.reasons.map((reason, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3 text-sm text-white/80"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A8977A]" />
                      {reason}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
