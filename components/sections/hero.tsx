'use client';

import Link from 'next/link';
import { Shield, ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#161711] via-[#161711]/95 to-[#161711]" />

      {/* 3D Container - Placeholder for Three.js */}
      <div className="absolute inset-0 z-0">
        {/* Add your 3D Shield component here */}
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-64 h-64 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-[#A8977A]/20 to-[#45362C]/20 blur-3xl animate-pulse" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#45362C]/30 border border-[#A8977A]/20 rounded-full px-4 py-1.5 mb-6">
          <Shield className="w-4 h-4 text-[#A8977A]" />
          <span className="text-xs font-medium text-[#A8977A] tracking-wider uppercase">
            AI-Powered Digital Safety
          </span>
        </div>

        {/* ✅ FIXED: Normal Font Size Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-4xl mx-auto">
          Your Intelligent
          <br />
          <span className="text-[#A8977A]">Digital Safety</span> Companion
        </h1>

        {/* ✅ FIXED: Normal Font Size Subtitle */}
        <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Empowering individuals to navigate the online world safely.
          <br className="hidden sm:block" />
          AI-powered content analysis, media coaching, and emotional support — all in one intelligent companion.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Link
            href="/analyzer"
            className="group inline-flex items-center gap-2 bg-[#A8977A] text-[#161711] hover:bg-[#c4b08a] transition-all duration-300 rounded-full px-6 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-base font-semibold"
          >
            Get Started
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 border-2 border-[#A8977A] text-[#A8977A] hover:bg-[#A8977A] hover:text-[#161711] transition-all duration-300 rounded-full px-6 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-base font-medium"
          >
            Take a Quiz
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          <div className="bg-[#45362C]/20 backdrop-blur-sm border border-[#45362C]/30 rounded-xl p-3 sm:p-4">
            <p className="text-xl sm:text-2xl font-bold text-[#A8977A]">AI</p>
            <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider mt-0.5">Powered</p>
          </div>
          <div className="bg-[#45362C]/20 backdrop-blur-sm border border-[#45362C]/30 rounded-xl p-3 sm:p-4">
            <p className="text-xl sm:text-2xl font-bold text-[#A8977A]">100%</p>
            <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider mt-0.5">Free</p>
          </div>
          <div className="bg-[#45362C]/20 backdrop-blur-sm border border-[#45362C]/30 rounded-xl p-3 sm:p-4">
            <p className="text-xl sm:text-2xl font-bold text-[#A8977A]">4.9</p>
            <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider mt-0.5">Rating</p>
          </div>
          <div className="bg-[#45362C]/20 backdrop-blur-sm border border-[#45362C]/30 rounded-xl p-3 sm:p-4">
            <p className="text-xl sm:text-2xl font-bold text-[#A8977A]">10k+</p>
            <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider mt-0.5">Users</p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:block">
        <div className="w-6 h-10 rounded-full border-2 border-[#A8977A]/30 flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-[#A8977A] rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}