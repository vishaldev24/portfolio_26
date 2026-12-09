import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowRight,
  Compass,
  Briefcase,
  Sparkles,
  FileText,
  SlidersHorizontal,
  Accessibility,
  Sun,
  Moon,
  X,
} from 'lucide-react';
import { useStudio } from '../context/StudioContext';

interface CommandAction {
  id: string;
  group: string;
  label: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

const CommandPalette: React.FC = () => {
  const {
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    setVisitorMode,
    setIsResumeOpen,
    setIsInspectorOpen,
    setIsA11yOpen,
    toggleTheme,
    isDark,
  } = useStudio();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const navigateTo = (id: string) => {
    setIsCommandPaletteOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const actions: CommandAction[] = useMemo(
    () => [
      {
        id: 'nav-home',
        group: 'Navigate',
        label: 'Home — Studio Hero',
        keywords: 'hero top intro vishal',
        icon: <Compass className="w-4 h-4" />,
        run: () => navigateTo('hero-section'),
      },
      {
        id: 'nav-work',
        group: 'Navigate',
        label: 'Selected Work — Case Studies (Tarang, Aurakshan, Repairo, Meridian)',
        keywords: 'projects work tarang aurakshan repairo meridian drishti',
        icon: <Briefcase className="w-4 h-4" />,
        run: () => navigateTo('work'),
      },
      {
        id: 'nav-tarang-sim',
        group: 'Interactive Labs',
        label: 'Experience Tarang — Problem vs Solution Live Prototype',
        keywords: 'tarang simulator calm mode eco shield social',
        icon: <Sparkles className="w-4 h-4" />,
        run: () => navigateTo('tarang-experience'),
      },
      {
        id: 'nav-thinking',
        group: 'Interactive Labs',
        label: 'Think Like a Product Designer — Decision Simulator',
        keywords: 'ux simulator tradeoffs decision',
        icon: <Sparkles className="w-4 h-4" />,
        run: () => navigateTo('thinking'),
      },
      {
        id: 'nav-comparison',
        group: 'Interactive Labs',
        label: 'Design Is the Difference — Before & After Lab',
        keywords: 'before after comparison lab slider',
        icon: <Sparkles className="w-4 h-4" />,
        run: () => navigateTo('comparison-lab'),
      },
      {
        id: 'nav-failure',
        group: 'Interactive Labs',
        label: 'Product Failure Museum — Iterated Concepts',
        keywords: 'failure museum pivot lessons',
        icon: <Sparkles className="w-4 h-4" />,
        run: () => navigateTo('failure-museum'),
      },
      {
        id: 'nav-experiments',
        group: 'Interactive Labs',
        label: 'The Playground & Responsive Preview',
        keywords: 'playground responsive viewport kinetic',
        icon: <Sparkles className="w-4 h-4" />,
        run: () => navigateTo('experiments'),
      },
      {
        id: 'nav-ask',
        group: 'Assistant',
        label: 'Ask My Portfolio — Grounded Q&A',
        keywords: 'ask ai assistant search questions',
        icon: <Search className="w-4 h-4" />,
        run: () => navigateTo('ask-portfolio'),
      },
      {
        id: 'nav-about',
        group: 'Navigate',
        label: 'From Quality Systems to Digital Products — Timeline & About',
        keywords: 'about qa radiant timeline education certifications',
        icon: <Compass className="w-4 h-4" />,
        run: () => navigateTo('about'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Contact — Email, LinkedIn & Availability',
        keywords: 'contact email phone linkedin hire',
        icon: <ArrowRight className="w-4 h-4" />,
        run: () => navigateTo('contact'),
      },
      {
        id: 'mode-recruiter',
        group: 'Visitor Mode',
        label: 'Switch to 01 — Recruiter Mode',
        keywords: 'recruiter mode hiring resume',
        icon: <Briefcase className="w-4 h-4" />,
        run: () => {
          setVisitorMode('recruiter');
          setIsCommandPaletteOpen(false);
        },
      },
      {
        id: 'mode-designer',
        group: 'Visitor Mode',
        label: 'Switch to 02 — Designer Mode',
        keywords: 'designer mode ux systems tokens',
        icon: <SlidersHorizontal className="w-4 h-4" />,
        run: () => {
          setVisitorMode('designer');
          setIsCommandPaletteOpen(false);
        },
      },
      {
        id: 'mode-explorer',
        group: 'Visitor Mode',
        label: 'Switch to 03 — Explorer Mode',
        keywords: 'explorer mode playground experiments motion',
        icon: <Sparkles className="w-4 h-4" />,
        run: () => {
          setVisitorMode('explorer');
          setIsCommandPaletteOpen(false);
        },
      },
      {
        id: 'tool-resume',
        group: 'Tools',
        label: 'View & Download Resume PDF',
        keywords: 'resume pdf cv download',
        icon: <FileText className="w-4 h-4" />,
        run: () => {
          setIsCommandPaletteOpen(false);
          setIsResumeOpen(true);
        },
      },
      {
        id: 'tool-inspector',
        group: 'Tools',
        label: 'Open Live Design System Inspector',
        keywords: 'tokens css variables inspector typography color',
        icon: <SlidersHorizontal className="w-4 h-4" />,
        run: () => {
          setIsCommandPaletteOpen(false);
          setIsInspectorOpen(true);
        },
      },
      {
        id: 'tool-a11y',
        group: 'Tools',
        label: 'Open Accessibility Settings',
        keywords: 'accessibility contrast reduced motion spacing text size',
        icon: <Accessibility className="w-4 h-4" />,
        run: () => {
          setIsCommandPaletteOpen(false);
          setIsA11yOpen(true);
        },
      },
      {
        id: 'tool-theme',
        group: 'Tools',
        label: isDark ? 'Switch to Editorial Light Theme' : 'Switch to Studio Dark Theme',
        keywords: 'theme dark light mode color',
        icon: isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />,
        run: () => {
          toggleTheme();
          setIsCommandPaletteOpen(false);
        },
      },
    ],
    [isDark, setIsA11yOpen, setIsCommandPaletteOpen, setIsInspectorOpen, setIsResumeOpen, setVisitorMode, toggleTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, isCommandPaletteOpen]);

  useEffect(() => {
    if (isCommandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isCommandPaletteOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].run();
    } else if (e.key === 'Escape') {
      setIsCommandPaletteOpen(false);
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isCommandPaletteOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCommandPaletteOpen(false)}
          className="fixed inset-0 z-[220] bg-black/65 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-xl rounded-2xl bg-white dark:bg-charcoal-900 border border-black/15 dark:border-white/15 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-black/10 dark:border-white/10">
              <Search className="w-4 h-4 text-neutral-500 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to project, lab, visitor mode, or tool..."
                className="w-full bg-transparent text-sm text-charcoal-900 dark:text-white placeholder:text-neutral-400 focus:outline-none"
                aria-label="Search commands"
              />
              <button
                type="button"
                onClick={() => setIsCommandPaletteOpen(false)}
                aria-label="Close Command Palette"
                className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10 text-neutral-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs font-mono text-neutral-500">
                  No matching studio actions found.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.run}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-sm transition-colors cursor-pointer ${
                        active
                          ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950'
                          : 'text-charcoal-900 dark:text-neutral-200 hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="shrink-0 opacity-75">{item.icon}</span>
                        <span className="truncate font-medium">{item.label}</span>
                      </div>
                      <span
                        className={`text-[10px] font-mono uppercase tracking-wider shrink-0 ${
                          active ? 'opacity-80' : 'text-neutral-400'
                        }`}
                      >
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-[10px] font-mono text-neutral-500">
              <span>↑↓ Navigate · Enter Select</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default CommandPalette;
