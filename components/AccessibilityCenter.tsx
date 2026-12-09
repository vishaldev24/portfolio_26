import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Accessibility, RotateCcw, X } from 'lucide-react';
import { useStudio } from '../context/StudioContext';

const AccessibilityCenter: React.FC = () => {
  const { isA11yOpen, setIsA11yOpen, a11y, updateA11y, resetA11y } = useStudio();

  useEffect(() => {
    if (!isA11yOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsA11yOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isA11yOpen, setIsA11yOpen]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isA11yOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsA11yOpen(false)}
          className="fixed inset-0 z-[220] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Accessibility Settings"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white dark:bg-charcoal-900 border border-black/15 dark:border-white/15 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-black/10 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <Accessibility className="w-5 h-5 studio-accent-text" />
                <div>
                  <h2 className="font-bold text-sm uppercase tracking-wider text-charcoal-900 dark:text-white">
                    Accessibility Settings
                  </h2>
                  <p className="text-xs text-neutral-500">Global real-time reading & motion controls</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsA11yOpen(false)}
                aria-label="Close Accessibility Settings"
                className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-neutral-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              {/* Text Size */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-neutral-500 mb-2">
                  Root Text Size ({a11y.textSize}%)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {([90, 100, 115] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => updateA11y('textSize', sz)}
                      className={`py-2 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        a11y.textSize === sz
                          ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 border-transparent'
                          : 'border-black/10 dark:border-white/15 text-charcoal-900 dark:text-neutral-200 hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      {sz === 90 ? 'Compact (90%)' : sz === 100 ? 'Default (100%)' : 'Large (115%)'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              {[
                {
                  key: 'highContrast' as const,
                  title: 'High Contrast Mode',
                  desc: 'Maximizes text and border contrast across light and dark themes.',
                },
                {
                  key: 'reducedMotion' as const,
                  title: 'Reduced Motion',
                  desc: 'Disables parallax, kinetic reveals, and custom cursor transitions.',
                },
                {
                  key: 'increasedSpacing' as const,
                  title: 'Increased Text & Line Spacing',
                  desc: 'Expands letter spacing, word spacing, and paragraph line height.',
                },
                {
                  key: 'readingWidth' as const,
                  title: 'Comfortable Reading Width (64ch)',
                  desc: 'Constrains prose columns to prevent long-line eye fatigue.',
                },
                {
                  key: 'disableDecorations' as const,
                  title: 'Hide Decorative Animations',
                  desc: 'Removes ambient background noise and floating visual ornaments.',
                },
              ].map((item) => {
                const enabled = a11y[item.key];
                return (
                  <div
                    key={item.key}
                    className="flex items-start justify-between gap-4 p-3.5 rounded-xl border border-black/10 dark:border-white/10"
                  >
                    <div>
                      <p className="text-sm font-semibold text-charcoal-900 dark:text-white">{item.title}</p>
                      <p className="text-xs text-neutral-500 mt-0.5">{item.desc}</p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      onClick={() => updateA11y(item.key, !enabled)}
                      className={`relative w-11 h-6 rounded-full transition-colors shrink-0 cursor-pointer ${
                        enabled ? 'studio-accent-bg' : 'bg-neutral-300 dark:bg-neutral-700'
                      }`}
                    >
                      <span
                        className={`block w-4 h-4 rounded-full bg-white shadow transform transition-transform mt-1 ${
                          enabled ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="px-6 py-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between bg-paper-100 dark:bg-charcoal-950">
              <button
                type="button"
                onClick={resetA11y}
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-300 hover:text-charcoal-900 dark:hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Defaults
              </button>
              <button
                type="button"
                onClick={() => setIsA11yOpen(false)}
                className="px-4 py-1.5 rounded-full text-xs font-bold bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 cursor-pointer"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default AccessibilityCenter;
