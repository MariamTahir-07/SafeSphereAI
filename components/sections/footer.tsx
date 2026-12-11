'use client';

import { Shield } from 'lucide-react';

const socials = [
  { label: 'Twitter', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'GitHub', href: '#' },
];

export default function Footer() {
  return (
    <footer className="relative w-full border-t border-sphere-element/30 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sphere-accent/30 bg-sphere-accent/5">
              <Shield className="h-5 w-5 text-sphere-accent" />
            </div>
            <div>
              <p className="font-display text-lg tracking-tight text-sphere-accent">
                SAFESPHERE AI
              </p>
              <p className="text-xs font-light text-sphere-accent/40">
                Intelligent Digital Safety Companion
              </p>
            </div>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-6">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="text-sm font-light text-sphere-accent/50 transition-colors duration-300 hover:text-sphere-accent"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-sphere-element/20 pt-8 md:flex-row">
          <p className="text-xs font-light text-sphere-accent/30">
            © 2026 SafeSphere AI. All rights reserved.
          </p>
          <p className="text-xs font-light text-sphere-accent/30">
            Built with care for families worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
