'use client';

import { motion } from 'framer-motion';
import { type LucideIcon } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
}

export default function PageHeader({ title, subtitle, icon: Icon }: PageHeaderProps) {
  return (
    <div className="pt-28 pb-12 px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-3xl"
      >
        {Icon && (
          <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[#A8977A]/30 bg-[#A8977A]/5">
            <Icon className="h-7 w-7 text-[#A8977A]" />
          </div>
        )}
        <h1 className="font-display text-4xl tracking-tight text-white sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-base font-light text-[#A8977A] text-pretty">
            {subtitle}
          </p>
        )}
      </motion.div>
    </div>
  );
}
