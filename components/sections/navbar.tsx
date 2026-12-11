'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { 
  Shield, Menu, X, 
  Home, Search, GraduationCap, 
  Heart, Flag, BookOpen, BarChart, Users 
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/analyzer', label: 'Content Analyzer', icon: Search },
  { href: '/coach', label: 'Media Coach', icon: GraduationCap },
  { href: '/support', label: 'Emotional Support', icon: Heart },
  { href: '/missions', label: 'Digital Missions', icon: Flag },
  { href: '/learn', label: 'Quiz', icon: BookOpen },
  { href: '/progress', label: 'Progress', icon: BarChart },
  { href: '/parent', label: 'Parent Corner', icon: Users },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Close sidebar when link is clicked
  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      {/* Top Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#161711]/80 backdrop-blur-md border-b border-[#45362C]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between">
            {/* Left: Menu Button + Logo */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsOpen(true)}
                className="text-[#A8977A] hover:text-white p-2 rounded-lg hover:bg-[#45362C]/30 transition-colors"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </button>

              <Link href="/" className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-[#A8977A]" />
                <span className="font-display text-base tracking-tight text-white">
                  SAFESPHERE
                </span>
              </Link>
            </div>

            {/* Right: Action Buttons */}
            <div className="flex items-center gap-3">
              <button className="hidden sm:inline-block border border-[#A8977A] text-[#A8977A] hover:bg-[#A8977A] hover:text-[#161711] rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300">
                SIGN IN
              </button>
              <Link
                href="/analyzer"
                className="bg-[#A8977A] text-[#161711] hover:bg-[#c4b08a] rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-300"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Sidebar Overlay - Click to close */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 z-50 h-full w-72 bg-[#161711] border-r border-[#45362C]/30',
          'transform transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#45362C]/30">
          <Link href="/" className="flex items-center gap-2" onClick={closeSidebar}>
            <Shield className="h-6 w-6 text-[#A8977A]" />
            <span className="font-display text-lg tracking-tight text-white">
              SAFESPHERE
            </span>
          </Link>
          <button
            onClick={closeSidebar}
            className="text-[#A8977A] hover:text-white p-1 rounded-lg hover:bg-[#45362C]/30 transition-colors"
            aria-label="Close menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Sidebar Links */}
        <div className="p-4 space-y-1 overflow-y-auto h-[calc(100%-80px)]">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || 
              (link.href !== '/' && pathname?.startsWith(link.href));
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeSidebar}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group',
                  isActive
                    ? 'bg-[#A8977A]/10 text-white'
                    : 'text-[#A8977A] hover:text-white hover:bg-[#45362C]/30'
                )}
              >
                <Icon className={cn(
                  'h-5 w-5 transition-colors',
                  isActive ? 'text-[#A8977A]' : 'text-[#A8977A]/60 group-hover:text-[#A8977A]'
                )} />
                <span className="text-sm font-medium">{link.label}</span>
                {isActive && (
                  <span className="ml-auto w-1.5 h-8 bg-[#A8977A] rounded-full" />
                )}
              </Link>
            );
          })}

          {/* Divider */}
          <div className="my-4 border-t border-[#45362C]/30" />

          {/* Sidebar Action Buttons */}
          <div className="space-y-2">
            <button className="w-full border border-[#A8977A] text-[#A8977A] hover:bg-[#A8977A] hover:text-[#161711] rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-300">
              SIGN IN
            </button>
            <Link
              href="/analyzer"
              onClick={closeSidebar}
              className="block w-full text-center bg-[#A8977A] text-[#161711] hover:bg-[#c4b08a] rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300"
            >
              Get Started
            </Link>
          </div>

          {/* Version */}
          <p className="mt-6 text-center text-[10px] text-[#A8977A]/30">
            SafeSphere AI v2.0
          </p>
        </div>
      </aside>
    </>
  );
}