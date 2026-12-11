'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Search, Brain, ShieldAlert, Smartphone, CheckCircle2, Lock, Zap } from 'lucide-react';
import PageHeader from '@/components/page-header';
import { useProgress } from '@/hooks/use-progress';

interface Mission {
  id: string;
  title: string;
  description: string;
  icon: typeof Search;
  xp: number;
  steps: string[];
}

const missions: Mission[] = [
  {
    id: 'detective-work',
    title: 'Detective Work',
    description: 'Learn to fact-check and verify online information like a pro.',
    icon: Search,
    xp: 50,
    steps: [
      'Find a recent news article or social media post that makes a bold claim.',
      'Use a fact-checking website (like Snopes or PolitiFact) to verify the claim.',
      'Check the source: Is it a reputable news outlet or a random blog?',
      'Look for corroborating sources — do other trusted sites report the same?',
      'Write down what you found and whether the claim was true, false, or misleading.',
    ],
  },
  {
    id: 'quiz-master',
    title: 'Quiz Master',
    description: 'Test your digital safety knowledge with our 10-question quiz.',
    icon: Brain,
    xp: 75,
    steps: [
      'Navigate to the Quiz section from the navbar.',
      'Answer all 10 multiple-choice questions to the best of your ability.',
      'Review your answers and learn from any mistakes.',
      'Aim for a score of 80% or higher to earn the Quiz Master badge.',
    ],
  },
  {
    id: 'scam-spotter',
    title: 'Scam Spotter',
    description: 'Use the Content Analyzer to identify potential scams.',
    icon: ShieldAlert,
    xp: 50,
    steps: [
      'Find a suspicious message, email, or social media post.',
      'Copy the text and paste it into the Content Analyzer.',
      'Review the Trust Score and Risk Level.',
      'Read the risk factors and understand why it was flagged.',
      'Share what you learned with a family member or friend.',
    ],
  },
  {
    id: 'digital-detox',
    title: 'Digital Detox',
    description: 'Take a healthy break from screens and reflect on your habits.',
    icon: Smartphone,
    xp: 40,
    steps: [
      'Choose a 2-hour window during your day with no screens.',
      'Turn off notifications or put your phone in another room.',
      'Do an offline activity: read, walk, draw, or talk to someone.',
      'After the detox, write down how you felt — was it hard? refreshing?',
      'Set a goal for regular screen-free time in your week.',
    ],
  },
];

export default function MissionsPage() {
  const { data, completeMission, loaded } = useProgress();
  const [activeMission, setActiveMission] = useState<string | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean[]>>({});

  const isMissionCompleted = (id: string) => data.missionsCompleted.includes(id);

  const toggleStep = (missionId: string, stepIndex: number, totalSteps: number) => {
    setCompletedSteps((prev) => {
      const current = prev[missionId] ?? new Array(totalSteps).fill(false);
      const next = [...current];
      next[stepIndex] = !next[stepIndex];
      // If all steps are now completed, mark mission as complete
      if (next.every(Boolean) && !isMissionCompleted(missionId)) {
        const mission = missions.find((m) => m.id === missionId);
        if (mission) completeMission(mission.id, mission.xp);
      }
      return { ...prev, [missionId]: next };
    });
  };

  const getStepProgress = (missionId: string, totalSteps: number) => {
    const steps = completedSteps[missionId] ?? new Array(totalSteps).fill(false);
    return steps.filter(Boolean).length;
  };

  return (
    <main className="relative min-h-screen w-full px-6 pb-20">
      <PageHeader
        title="DIGITAL MISSIONS"
        subtitle="Complete real-world challenges to earn XP, unlock badges, and level up your digital safety skills."
        icon={Target}
      />

      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {missions.map((mission, i) => {
            const Icon = mission.icon;
            const completed = loaded && isMissionCompleted(mission.id);
            const progress = getStepProgress(mission.id, mission.steps.length);
            const progressPct = (progress / mission.steps.length) * 100;

            return (
              <motion.div
                key={mission.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div
                  className={`glass-card group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 ${
                    completed ? 'border-green-400/30' : ''
                  }`}
                >
                  {/* Completed badge */}
                  {completed && (
                    <div className="absolute right-4 top-4">
                      <CheckCircle2 className="h-6 w-6 text-green-400" />
                    </div>
                  )}

                  {/* Icon */}
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl border border-[#A8977A]/20 bg-[#A8977A]/5 transition-all duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6 text-[#A8977A]" />
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-display text-xl text-white">
                      {mission.title}
                    </h3>
                    <span className="flex items-center gap-1 rounded-full bg-[#A8977A]/10 px-2 py-0.5 text-xs font-medium text-[#A8977A]">
                      <Zap className="h-3 w-3" />
                      {mission.xp} XP
                    </span>
                  </div>
                  <p className="text-sm font-light text-[#A8977A]/60">
                    {mission.description}
                  </p>

                  {/* Progress bar */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-[#A8977A]/50">
                        {progress}/{mission.steps.length} steps
                      </span>
                      {completed && (
                        <span className="text-xs font-medium text-green-400">
                          Completed
                        </span>
                      )}
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#45362C]/40">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPct}%` }}
                        transition={{ duration: 0.5 }}
                        className={`h-full rounded-full ${completed ? 'bg-green-400' : 'bg-[#A8977A]'}`}
                      />
                    </div>
                  </div>

                  {/* Expand button */}
                  <button
                    onClick={() =>
                      setActiveMission(
                        activeMission === mission.id ? null : mission.id
                      )
                    }
                    className="mt-4 flex items-center gap-1 text-xs font-medium text-[#A8977A] hover:text-white transition-colors"
                  >
                    {completed ? (
                      <>
                        <Lock className="h-3 w-3" />
                        Completed
                      </>
                    ) : activeMission === mission.id ? (
                      'Hide steps'
                    ) : (
                      'Start mission'
                    )}
                  </button>

                  {/* Steps */}
                  <AnimatePresence>
                    {activeMission === mission.id && !completed && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 overflow-hidden"
                      >
                        <ol className="space-y-3">
                          {mission.steps.map((step, si) => {
                            const steps = completedSteps[mission.id] ?? new Array(mission.steps.length).fill(false);
                            const isChecked = steps[si];
                            return (
                              <li key={si}>
                                <button
                                  onClick={() => toggleStep(mission.id, si, mission.steps.length)}
                                  className="flex w-full items-start gap-3 text-left"
                                >
                                  <div
                                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all ${
                                      isChecked
                                        ? 'border-green-400 bg-green-400/20'
                                        : 'border-[#45362C] bg-transparent'
                                    }`}
                                  >
                                    {isChecked && <CheckCircle2 className="h-4 w-4 text-green-400" />}
                                  </div>
                                  <span className={`text-sm ${isChecked ? 'text-[#A8977A]/50 line-through' : 'text-white/80'}`}>
                                    {step}
                                  </span>
                                </button>
                              </li>
                            );
                          })}
                        </ol>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
