'use client';

import { ScanEye, HeartHandshake, Compass, type LucideIcon } from 'lucide-react';
import Reveal from '@/components/reveal';

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  tag: string;
}

const features: Feature[] = [
  {
    icon: ScanEye,
    title: 'AI Content Analyzer',
    description:
      'Real-time scanning of messages, posts, and media to flag harmful content before it reaches your family.',
    tag: '01',
  },
  {
    icon: Compass,
    title: 'Media Coach',
    description:
      'Guides teens through digital literacy with contextual advice on screen time, sources, and online behavior.',
    tag: '02',
  },
  {
    icon: HeartHandshake,
    title: 'Emotional Support',
    description:
      'Detects signs of stress or anxiety and provides gentle, age-appropriate coping tools and resources.',
    tag: '03',
  },
];

export default function Features() {
  return (
    <section className="relative w-full px-6 py-32 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-20 text-center">
          <span className="text-xs font-medium tracking-[0.3em] text-sphere-accent/50 uppercase">
            Core Features
          </span>
          <h2 className="mt-4 font-display text-4xl tracking-tight text-sphere-accent sm:text-6xl md:text-7xl">
            PROTECTION IN
            <br />
            <span className="text-sphere-accent/40">EVERY LAYER</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 150}>
              <FeatureCard feature={feature} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon;
  return (
    <div className="group relative h-full overflow-hidden rounded-2xl border border-sphere-element/40 bg-sphere-element/10 p-8 transition-all duration-500 hover:-translate-y-2 hover:border-sphere-accent/40 hover:bg-sphere-element/20 hover:glow-accent">
      {/* Tag number */}
      <span className="absolute right-6 top-6 font-display text-6xl text-sphere-accent/10 transition-colors duration-500 group-hover:text-sphere-accent/20">
        {feature.tag}
      </span>

      {/* Icon */}
      <div className="relative mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl border border-sphere-accent/30 bg-sphere-accent/5 transition-all duration-500 group-hover:scale-110 group-hover:border-sphere-accent/60 group-hover:bg-sphere-accent/10">
        <Icon className="h-6 w-6 text-sphere-accent" />
      </div>

      <h3 className="relative mb-3 font-display text-2xl tracking-tight text-sphere-accent">
        {feature.title}
      </h3>
      <p className="relative text-sm font-light leading-relaxed text-sphere-accent/50">
        {feature.description}
      </p>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-sphere-accent to-transparent transition-all duration-500 group-hover:w-full" />
    </div>
  );
}
