'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, CheckCircle2, XCircle, Trophy, RotateCcw, Zap } from 'lucide-react';
import PageHeader from '@/components/page-header';
import { useProgress } from '@/hooks/use-progress';

interface Question {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const questions: Question[] = [
  {
    question: 'What makes a password strong?',
    options: [
      'Using your name and birth year',
      'Using at least 12 characters with a mix of letters, numbers, and symbols',
      'Using the same password for all accounts',
      'Writing it on a sticky note under your keyboard',
    ],
    correct: 1,
    explanation: 'A strong password uses 12+ characters with a mix of uppercase, lowercase, numbers, and symbols, and is unique to each account.',
  },
  {
    question: 'What is phishing?',
    options: [
      'A type of computer virus',
      'A scam where attackers impersonate trusted sources to steal your information',
      'A way to catch fish online',
      'A type of social media post',
    ],
    correct: 1,
    explanation: 'Phishing is when scammers impersonate trusted organizations (like banks or email providers) to trick you into giving up personal info.',
  },
  {
    question: 'You receive an email saying you won a prize but need to pay a fee first. What do you do?',
    options: [
      'Pay the fee — you won!',
      'Reply with your bank details',
      'Delete it — legitimate prizes never require upfront payment',
      'Forward it to all your friends',
    ],
    correct: 2,
    explanation: 'If you have to pay to claim a prize, it is a scam. Real prizes never require upfront fees.',
  },
  {
    question: 'What should you do before posting a photo online?',
    options: [
      'Post immediately — it is fun',
      'Check for personal information, location data, and consider who can see it',
      'Add as many tags as possible',
      'Nothing — once posted, it is gone forever',
    ],
    correct: 1,
    explanation: 'Always check photos for sensitive info (addresses, school names, location data) before posting. Once online, photos can be hard to remove.',
  },
  {
    question: 'A stranger online asks to meet in person. What is the safest response?',
    options: [
      'Go meet them — they seem nice',
      'Share your home address so they can find you',
      'Tell a trusted adult and never agree to meet strangers alone',
      'Send them your daily schedule',
    ],
    correct: 2,
    explanation: 'Never agree to meet online strangers in person without telling a trusted adult. Your safety comes first.',
  },
  {
    question: 'What is two-factor authentication (2FA)?',
    options: [
      'Using two different passwords',
      'A security method requiring a second form of verification beyond your password',
      'Having two email accounts',
      'Logging in twice in a row',
    ],
    correct: 1,
    explanation: '2FA adds a second verification step (like a code sent to your phone), making it much harder for hackers to access your accounts.',
  },
  {
    question: 'How can you tell if a website is secure?',
    options: [
      'It looks professional',
      'It has a lot of colorful graphics',
      'The URL starts with HTTPS and shows a padlock icon',
      'It has a lot of pop-up ads',
    ],
    correct: 2,
    explanation: 'HTTPS and a padlock icon indicate the connection is encrypted. However, even secure sites can be scams — always verify the URL is correct.',
  },
  {
    question: 'Someone is cyberbullying you online. What should you do?',
    options: [
      'Bully them back',
      'Keep it to yourself and hope it stops',
      'Block them, screenshot the evidence, and tell a trusted adult',
      'Delete all your accounts',
    ],
    correct: 2,
    explanation: 'Block the bully, save evidence with screenshots, and report to a trusted adult or the platform. You do not have to face it alone.',
  },
  {
    question: 'What information should you NEVER share online with strangers?',
    options: [
      'Your favorite color',
      'Your pet\'s name',
      'Your home address, school name, and phone number',
      'Your favorite movie',
    ],
    correct: 2,
    explanation: 'Personal details like your address, school, and phone number can be used to locate or contact you. Keep this information private.',
  },
  {
    question: 'Why is it important to take regular breaks from screens?',
    options: [
      'Screens are illegal after 6pm',
      'It improves sleep, reduces anxiety, and helps you stay connected to the real world',
      'Your phone will overheat',
      'It is not important at all',
    ],
    correct: 1,
    explanation: 'Screen breaks improve sleep quality, reduce eye strain and anxiety, and help you maintain a healthy balance between online and offline life.',
  },
];

export default function LearnPage() {
  const { setQuizScore, data, loaded } = useProgress();
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [awarded, setAwarded] = useState(false);

  const q = questions[current];
  const progress = ((current + (answered ? 1 : 0)) / questions.length) * 100;

  const selectAnswer = (index: number) => {
    if (answered) return;
    setSelected(index);
    setAnswered(true);
    if (index === q.correct) {
      setScore((s) => s + 1);
    }
  };

  const next = () => {
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      const finalScore = score;
      const pct = (finalScore / questions.length) * 100;
      if (!awarded) {
        setQuizScore(pct, finalScore * 10);
        setAwarded(true);
      }
      setFinished(true);
    }
  };

  const restart = () => {
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setFinished(false);
    setAwarded(false);
  };

  if (finished) {
    const pct = (score / questions.length) * 100;
    const feedback =
      pct >= 90 ? 'Outstanding! You are a digital safety expert.' :
      pct >= 70 ? 'Great job! You know your stuff. Keep it up!' :
      pct >= 50 ? 'Good start! Review the ones you missed and try again.' :
      'Keep learning! Every expert started somewhere. Try again!';

    return (
      <main className="relative min-h-screen w-full px-6 pb-20">
        <PageHeader title="QUIZ RESULTS" icon={Trophy} />
        <div className="mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-3xl p-10 text-center"
          >
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#A8977A]/30 bg-[#A8977A]/5">
              <Trophy className="h-10 w-10 text-[#A8977A]" />
            </div>
            <p className="font-display text-6xl text-white">
              {score}/{questions.length}
            </p>
            <p className="mt-2 text-lg text-[#A8977A]">{pct.toFixed(0)}%</p>
            <p className="mt-6 text-sm text-white/80 max-w-md mx-auto">{feedback}</p>

            {awarded && (
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#A8977A]/10 px-4 py-2 text-sm text-[#A8977A]">
                <Zap className="h-4 w-4" />
                +{score * 10} XP earned!
              </div>
            )}

            {loaded && data.quizBestScore > 0 && (
              <p className="mt-4 text-xs text-[#A8977A]/50">
                Best score: {data.quizBestScore.toFixed(0)}%
              </p>
            )}

            <button
              onClick={restart}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#A8977A] px-8 py-3 text-sm font-semibold text-[#161711] transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <RotateCcw className="h-4 w-4" />
              Try Again
            </button>
          </motion.div>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen w-full px-6 pb-20">
      <PageHeader
        title="SAFETY QUIZ"
        subtitle="Test your digital safety knowledge. 10 questions, 10 XP each. Good luck!"
        icon={Brain}
      />

      <div className="mx-auto max-w-2xl">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-[#A8977A]">
              Question {current + 1} of {questions.length}
            </span>
            <span className="text-xs font-medium text-[#A8977A]">
              Score: {score}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#45362C]/40">
            <motion.div
              animate={{ width: `${progress}%` }}
              className="h-full rounded-full bg-[#A8977A]"
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="glass-card rounded-2xl p-8"
          >
            <h3 className="mb-6 font-display text-xl text-white leading-snug">
              {q.question}
            </h3>

            <div className="space-y-3">
              {q.options.map((option, i) => {
                const isCorrect = i === q.correct;
                const isSelected = i === selected;
                const showResult = answered;

                let style = 'border-[#45362C]/50 bg-[#161711]/40 hover:border-[#A8977A]/50 hover:bg-[#A8977A]/5';
                if (showResult && isCorrect) {
                  style = 'border-green-400/50 bg-green-400/10';
                } else if (showResult && isSelected && !isCorrect) {
                  style = 'border-red-400/50 bg-red-400/10';
                } else if (showResult) {
                  style = 'border-[#45362C]/30 bg-[#161711]/40 opacity-50';
                }

                return (
                  <button
                    key={i}
                    onClick={() => selectAnswer(i)}
                    disabled={answered}
                    className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm text-white/90 transition-all duration-300 ${style} ${
                      !answered ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all ${
                      showResult && isCorrect
                        ? 'border-green-400 bg-green-400/20'
                        : showResult && isSelected && !isCorrect
                        ? 'border-red-400 bg-red-400/20'
                        : 'border-[#45362C]'
                    }`}>
                      {showResult && isCorrect && <CheckCircle2 className="h-5 w-5 text-green-400" />}
                      {showResult && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-red-400" />}
                    </div>
                    {option}
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            <AnimatePresence>
              {answered && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-5 overflow-hidden"
                >
                  <div className="rounded-xl border border-[#A8977A]/20 bg-[#A8977A]/5 p-4">
                    <p className="text-xs font-medium text-[#A8977A] mb-1">
                      {selected === q.correct ? 'Correct!' : 'Not quite.'}
                    </p>
                    <p className="text-sm text-white/70">{q.explanation}</p>
                  </div>
                  <button
                    onClick={next}
                    className="mt-4 w-full rounded-full bg-[#A8977A] py-3 text-sm font-semibold text-[#161711] transition-all duration-300 hover:scale-[1.02] active:scale-95"
                  >
                    {current < questions.length - 1 ? 'Next Question' : 'See Results'}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
