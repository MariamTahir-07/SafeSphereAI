'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Shield, ArrowRight, TrendingUp, Award, Target, Zap } from 'lucide-react';
import { useProgress } from '@/hooks/use-progress';
import { useSmoothScroll } from '@/hooks/use-smooth-scroll';

const Shield3D = dynamic(() => import('@/components/three/shield-3d'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-32 w-32 animate-pulse rounded-full bg-[#A8977A]/20 blur-2xl" />
    </div>
  ),
});

const stats = [
  { icon: TrendingUp, label: 'Level', key: 'level' as const, suffix: '' },
  { icon: Zap, label: 'XP', key: 'totalXP' as const, suffix: '' },
  { icon: Target, label: 'Missions', key: 'missionsCompleted' as const, suffix: '' },
  { icon: Award, label: 'Badges', key: 'badges' as const, suffix: '' },
];

export default function Home() {
  useSmoothScroll();
  const { data, loaded } = useProgress();

  return (
    <main className="relative min-h-screen w-full">
      {/* Hero Section */}
      <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden">
        {/* 3D Shield Background */}
        <div className="absolute inset-0 z-0">
          <Shield3D />
        </div>

        {/* Radial glow */}
        <div className="absolute left-1/2 top-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A8977A]/5 blur-[120px]" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center px-6 text-center">
          {/* ✅ BADGE REMOVED - No duplicate "SafeSphere AI" here */}

          {/* ✅ FIXED: Normal Font Size Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-3xl leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
          >
            YOUR INTELLIGENT
            <br />
            <span className="shimmer-text">DIGITAL SAFETY</span>
            <br />
            COMPANION
          </motion.h1>

          {/* ✅ Subtitle bhi thoda chhota */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-sm font-light leading-relaxed text-[#A8977A] sm:text-base"
          >
            Empowering individuals to navigate the online world safely.
            AI-powered content analysis, media coaching, and emotional support —
            all in one intelligent companion.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10"
          >
            <Link
              href="/analyzer"
              className="group relative inline-flex overflow-hidden rounded-full bg-[#A8977A] px-8 py-4 text-sm font-semibold tracking-wide text-[#161711] transition-all duration-300 hover:scale-105 hover:glow-accent-strong active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get Started
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] tracking-[0.3em] text-[#A8977A]/40 uppercase">
              Scroll
            </span>
            <div className="h-12 w-px overflow-hidden bg-[#45362C]/50">
              <div className="h-1/2 w-full animate-pulse bg-[#A8977A]" />
            </div>
          </div>
        </div>
      </section>

      {/* Stat Cards */}
      <section className="relative w-full px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <h2 className="font-display text-3xl tracking-tight text-white sm:text-4xl">
              YOUR JOURNEY
            </h2>
            <p className="mt-2 text-sm text-[#A8977A]">
              Track your progress as you learn to stay safe online
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              const value = loaded
                ? stat.key === 'missionsCompleted'
                  ? data.missionsCompleted.length
                  : stat.key === 'badges'
                    ? data.badges.length
                    : data[stat.key]
                : '—';
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="group glass-card rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#A8977A]/40">
                    <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#A8977A]/20 bg-[#A8977A]/5 transition-all duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5 text-[#A8977A]" />
                    </div>
                    <p className="font-display text-4xl text-white">
                      {value}
                    </p>
                    <p className="mt-1 text-xs font-medium tracking-wider text-[#A8977A] uppercase">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Quick links */}
          <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { href: '/analyzer', title: 'Content Analyzer', desc: 'Check if content is safe, misleading, or a scam' },
              { href: '/coach', title: 'Media Coach', desc: 'Get AI advice on passwords, privacy, and phishing' },
              { href: '/support', title: 'Emotional Support', desc: 'Talk through online stress with a caring AI' },
              { href: '/missions', title: 'Digital Missions', desc: 'Complete challenges and earn XP' },
              { href: '/learn', title: 'Safety Quiz', desc: 'Test your knowledge and earn XP' },
              { href: '/parent', title: 'Parent Corner', desc: 'Manage and monitor your children' },
            ].map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Link
                  href={item.href}
                  className="group block glass-card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A8977A]/40"
                >
                  <h3 className="font-display text-lg text-white group-hover:text-[#A8977A] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-light text-[#A8977A]/60">
                    {item.desc}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-xs font-medium text-[#A8977A]">
                    Explore
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}