import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Command,
  SlidersHorizontal,
  Accessibility,
  Sun,
  Moon,
  Menu,
  X,
  FileText,
} from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import type { VisitorMode } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'hero-section', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'thinking', label: 'Thinking' },
  { id: 'experiments', label: 'Experiments' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

const VISITOR_MODES: Array<{ id: VisitorMode; num: string; label: string }> = [
  { id: 'recruiter', num: '01', label: 'Recruiter' },
  { id: 'designer', num: '02', label: 'Designer' },
  { id: 'explorer', num: '03', label: 'Explorer' },
];

const Navbar: React.FC = () => {
  const {
    isDark,
    toggleTheme,
    visitorMode,
    setVisitorMode,
    setIsCommandPaletteOpen,
    setIsInspectorOpen,
    setIsA11yOpen,
    setIsResumeOpen,
  } = useStudio();

  const [activeId, setActiveId] = useState('hero-section');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
    );

    NAV_LINKS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [visitorMode]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-[90] w-full bg-paper-200/85 dark:bg-charcoal-950/85 backdrop-blur-xl border-b border-black/10 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-14 md:h-16 flex items-center justify-between gap-3">
        {/* Identity */}
        <a
          href="#hero-section"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('hero-section');
          }}
          className="flex items-center gap-2.5 text-charcoal-900 dark:text-white group shrink-0"
        >
          <span className="font-mono text-[11px] font-bold tracking-widest uppercase px-2 py-0.5 border border-black/15 dark:border-white/20 rounded">
            VR·27
          </span>
          <span className="font-semibold text-sm tracking-tight hidden sm:inline">
            Vishal Rathod
          </span>
        </a>

        {/* Primary Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className={`relative px-3 py-1.5 text-xs font-medium tracking-wide whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-charcoal-900 dark:text-white font-semibold'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-charcoal-900 dark:hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="studio-nav-underline"
                    className="absolute left-3 right-3 -bottom-0.5 h-[2px] studio-accent-bg"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Visitor Mode + Utility Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Desktop Adaptive Visitor Mode Selector */}
          <div
            className="hidden xl:flex items-center p-0.5 rounded-lg bg-black/[0.04] dark:bg-white/[0.06] border border-black/10 dark:border-white/10"
            role="group"
            aria-label="Visitor Perspective Mode"
          >
            {VISITOR_MODES.map((m) => {
              const selected = visitorMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setVisitorMode(m.id)}
                  className={`px-2 py-1 text-[10px] font-mono uppercase tracking-wider rounded-md transition-all cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 font-bold shadow-sm'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-charcoal-900 dark:hover:text-white'
                  }`}
                >
                  {m.num} {m.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsResumeOpen(true)}
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-mono uppercase tracking-wider rounded-lg border border-black/10 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 text-charcoal-900 dark:text-white transition-colors cursor-pointer"
            title="View & Download Resume PDF"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setIsInspectorOpen(true)}
            aria-label="Open Design System Inspector"
            title="Inspect Design System"
            className="p-2 rounded-lg border border-black/10 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 text-charcoal-900 dark:text-white transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsA11yOpen(true)}
            aria-label="Open Accessibility Settings"
            title="Accessibility Settings"
            className="p-2 rounded-lg border border-black/10 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 text-charcoal-900 dark:text-white transition-colors cursor-pointer"
          >
            <Accessibility className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsCommandPaletteOpen(true)}
            aria-label="Open Command Palette"
            title="Command Palette (Cmd/Ctrl + K)"
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-black/10 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 text-charcoal-900 dark:text-white text-[11px] font-mono transition-colors cursor-pointer"
          >
            <Command className="w-3.5 h-3.5" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 rounded-lg border border-black/10 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 text-charcoal-900 dark:text-white transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 rounded-lg border border-black/10 dark:border-white/15 text-charcoal-900 dark:text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-t border-black/10 dark:border-white/10 bg-paper-100 dark:bg-charcoal-900"
          >
            <div className="px-4 py-4 space-y-4">
              <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Visitor Mode">
                {VISITOR_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setVisitorMode(m.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`py-2 px-2 text-[10px] font-mono uppercase tracking-wider rounded-lg border text-center cursor-pointer ${
                      visitorMode === m.id
                        ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 border-transparent font-bold'
                        : 'border-black/10 dark:border-white/15 text-neutral-600 dark:text-neutral-300'
                    }`}
                  >
                    {m.num} {m.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium border ${
                      activeId === link.id
                        ? 'border-blue-600/40 bg-blue-500/10 text-blue-700 dark:text-blue-300'
                        : 'border-black/5 dark:border-white/10 text-charcoal-900 dark:text-neutral-200'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsResumeOpen(true);
                  }}
                  className="flex-1 py-2.5 px-3 rounded-lg bg-charcoal-900 dark:bg-white text-white dark:text-charcoal-950 text-xs font-bold uppercase tracking-wider"
                >
                  Open Resume PDF
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsCommandPaletteOpen(true);
                  }}
                  className="py-2.5 px-3 rounded-lg border border-black/15 dark:border-white/15 text-xs font-mono text-charcoal-900 dark:text-white"
                >
                  ⌘K Search
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
