'use client';

import Reveal from '@/components/reveal';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative w-full px-6 py-32 md:py-48">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-sphere-element/40 bg-sphere-element/10 px-8 py-20 text-center md:px-16">
            {/* Glow */}
            <div className="absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-sphere-accent/10 blur-[100px]" />

            <div className="relative">
              <h2 className="font-display text-4xl tracking-tight text-sphere-accent sm:text-6xl md:text-7xl">
                START YOUR
                <br />
                <span className="shimmer-text">SAFESPHERE</span>
                <br />
                JOURNEY
              </h2>
              <p className="mx-auto mt-8 max-w-md text-base font-light leading-relaxed text-sphere-accent/50">
                Join families building a safer digital world. Set up in minutes,
                protect for years.
              </p>

              <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <button className="group relative overflow-hidden rounded-full bg-sphere-accent px-10 py-4 text-sm font-semibold tracking-wide text-sphere-bg transition-all duration-300 hover:scale-105 hover:glow-accent-strong active:scale-95">
                  <span className="relative z-10 flex items-center gap-2">
                    Get Started
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                </button>
                <button className="rounded-full border border-sphere-element px-10 py-4 text-sm font-semibold tracking-wide text-sphere-accent transition-all duration-300 hover:border-sphere-accent hover:bg-sphere-element/30 active:scale-95">
                  Explore the App
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
