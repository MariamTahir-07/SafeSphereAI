'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Zap, Target, Award, Star, ShieldCheck, Brain, ShieldAlert, Search, Smartphone, RotateCcw } from 'lucide-react';
import PageHeader from '@/components/page-header';
import { useProgress } from '@/hooks/use-progress';

const allBadges = [
  { id: 'mission-detective-work', label: 'Detective', icon: Search },
  { id: 'mission-quiz-master', label: 'Quiz Master', icon: Brain },
  { id: 'mission-scam-spotter', label: 'Scam Spotter', icon: ShieldAlert },
  { id: 'mission-digital-detox', label: 'Digital Detox', icon: Smartphone },
  { id: 'quiz-master', label: 'Quiz Champion', icon: Star },
  { id: 'quiz-perfect', label: 'Perfect Score', icon: ShieldCheck },
];

export default function ProgressPage() {
  const { data, loaded, reset } = useProgress();

  const xpForNextLevel = data.level * 100;
  const xpIntoLevel = data.totalXP - (data.level - 1) * 100;
  const levelProgress = (xpIntoLevel / 100) * 100;

  const stats = [
    { icon: TrendingUp, label: 'Level', value: data.level, color: 'text-[#A8977A]' },
    { icon: Zap, label: 'Total XP', value: data.totalXP, color: 'text-[#A8977A]' },
    { icon: Target, label: 'Missions Done', value: data.missionsCompleted.length, color: 'text-[#A8977A]' },
    { icon: Award, label: 'Badges', value: data.badges.length, color: 'text-[#A8977A]' },
  ];

  return (
    <main className="relative min-h-screen w-full px-6 pb-20">
      <PageHeader
        title="PROGRESS DASHBOARD"
        subtitle="Track your digital safety journey. Level up, earn badges, and become a safety champion."
        icon={TrendingUp}
      />

      <div className="mx-auto max-w-4xl space-y-8">
        {/* Stat cards */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className="glass-card rounded-2xl p-6 text-center">
                  <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#A8977A]/20 bg-[#A8977A]/5">
                    <Icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <p className="font-display text-4xl text-white">
                    {loaded ? stat.value : '—'}
                  </p>
                  <p className="mt-1 text-xs font-medium tracking-wider text-[#A8977A] uppercase">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Level progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-card rounded-2xl p-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs font-medium tracking-wider text-[#A8977A] uppercase">
                Level {data.level}
              </p>
              <p className="font-display text-2xl text-white">
                {xpIntoLevel} / 100 XP
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-[#A8977A]/50">Next Level</p>
              <p className="font-display text-2xl text-[#A8977A]">
                {data.level + 1}
              </p>
            </div>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-[#45362C]/40">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${levelProgress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-[#45362C] to-[#A8977A]"
            />
          </div>
          <p className="mt-2 text-xs text-[#A8977A]/50">
            {100 - xpIntoLevel} XP until Level {data.level + 1}
          </p>
        </motion.div>

        {/* Quiz best score */}
        {data.quizBestScore > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#A8977A]/20 bg-[#A8977A]/5">
                <Brain className="h-5 w-5 text-[#A8977A]" />
              </div>
              <div>
                <p className="text-xs font-medium tracking-wider text-[#A8977A] uppercase">
                  Best Quiz Score
                </p>
                <p className="font-display text-3xl text-white">
                  {data.quizBestScore.toFixed(0)}%
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Badges grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h3 className="mb-4 font-display text-xl text-white">ACHIEVEMENT BADGES</h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
            {allBadges.map((badge, i) => {
              const earned = loaded && data.badges.includes(badge.id);
              const Icon = badge.icon;
              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className={`flex flex-col items-center gap-2 rounded-2xl border p-4 text-center transition-all ${
                    earned
                      ? 'border-[#A8977A]/40 bg-[#A8977A]/10 glow-accent'
                      : 'border-[#45362C]/30 bg-[#161711]/40 opacity-40'
                  }`}
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-full ${
                    earned ? 'bg-[#A8977A]/20' : 'bg-[#45362C]/20'
                  }`}>
                    <Icon className={`h-6 w-6 ${earned ? 'text-[#A8977A]' : 'text-[#A8977A]/30'}`} />
                  </div>
                  <span className={`text-xs font-medium ${earned ? 'text-white' : 'text-[#A8977A]/40'}`}>
                    {badge.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Reset button */}
        {loaded && data.totalXP > 0 && (
          <div className="text-center">
            <button
              onClick={() => {
                if (confirm('Reset all progress? This cannot be undone.')) {
                  reset();
                }
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#45362C]/50 px-6 py-2 text-xs font-medium text-[#A8977A]/60 transition-all hover:border-red-400/50 hover:text-red-400"
            >
              <RotateCcw className="h-3 w-3" />
              Reset Progress
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
