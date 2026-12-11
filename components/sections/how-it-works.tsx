'use client';

import { Eye, Cpu, ShieldCheck } from 'lucide-react';
import Reveal from '@/components/reveal';

const steps = [
  {
    icon: Eye,
    number: '01',
    title: 'Observe',
    description:
      'SafeSphere quietly monitors digital activity — messages, media, and behavior patterns — using on-device AI that keeps data private.',
  },
  {
    icon: Cpu,
    number: '02',
    title: 'Analyze',
    description:
      'Our AI engine evaluates context and sentiment in real time, distinguishing between harmless content and genuine risk.',
  },
  {
    icon: ShieldCheck,
    number: '03',
    title: 'Protect',
    description:
      'When it matters most, SafeSphere intervenes with gentle guidance, alerts for parents, and resources for the teen.',
  },
];

export default function HowItWorks() {
  return (
    <section className="relative w-full px-6 py-32 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-20 text-center">
          <span className="text-xs font-medium tracking-[0.3em] text-sphere-accent/50 uppercase">
            How It Works
          </span>
          <h2 className="mt-4 font-display text-4xl tracking-tight text-sphere-accent sm:text-6xl md:text-7xl">
            THREE STEPS TO
            <br />
            <span className="text-sphere-accent/40">SAFER DIGITAL LIFE</span>
          </h2>
        </Reveal>

        <div className="relative grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
          {/* Connecting line */}
          <div className="absolute left-0 top-20 hidden h-px w-full bg-gradient-to-r from-transparent via-sphere-accent/20 to-transparent md:block" />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.number} delay={i * 200}>
                <div className="group relative flex flex-col items-center text-center">
                  {/* Icon circle */}
                  <div className="relative mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-sphere-accent/30 bg-sphere-bg transition-all duration-500 group-hover:scale-110 group-hover:border-sphere-accent/60 group-hover:glow-accent">
                    <Icon className="h-8 w-8 text-sphere-accent" />
                    <span className="absolute -inset-2 -z-10 rounded-full border border-sphere-element/30" />
                  </div>

                  <span className="mb-3 font-display text-5xl text-sphere-accent/15">
                    {step.number}
                  </span>
                  <h3 className="mb-4 font-display text-2xl tracking-tight text-sphere-accent">
                    {step.title}
                  </h3>
                  <p className="max-w-xs text-sm font-light leading-relaxed text-sphere-accent/50">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
