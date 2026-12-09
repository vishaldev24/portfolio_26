import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, RotateCcw, X } from 'lucide-react';
import { useStudio } from '../context/StudioContext';

const ACCENT_PRESETS = [
  { name: 'Cobalt', hex: '#2563EB' },
  { name: 'Indigo', hex: '#4F46E5' },
  { name: 'Teal', hex: '#0D9488' },
  { name: 'Amber', hex: '#D97706' },
  { name: 'Crimson', hex: '#DC2626' },
];

const InspectorControls: React.FC = () => {
  const { tokens, updateToken, resetTokens } = useStudio();

  const tokenSpecs = [
    { name: 'Display Font', varName: '--ds-font-display', value: tokens.fontFamily, usage: 'Hero & section headlines' },
    { name: 'Line Height', varName: '--ds-line-height', value: String(tokens.lineHeight), usage: 'Body copy rhythm' },
    { name: 'Primary Accent', varName: '--ds-accent', value: tokens.accentColor, usage: 'Active states & studio markers' },
    { name: 'Card Radius', varName: '--ds-card-radius', value: `${tokens.cardRadius}px`, usage: 'Studio containers & cards' },
    { name: 'Button Radius', varName: '--ds-btn-radius', value: `${tokens.btnRadius}px`, usage: 'CTAs & interactive pills' },
    { name: 'Border Width', varName: '--ds-border-width', value: `${tokens.borderWidth}px`, usage: 'Editorial grid hairlines' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Typography */}
        <div className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-charcoal-800 space-y-3">
          <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">Typography</p>
          <div className="grid grid-cols-3 gap-1.5">
            {(['editorial', 'swiss', 'mono'] as const).map((font) => (
              <button
                key={font}
                type="button"
                onClick={() => updateToken('fontFamily', font)}
                className={`py-1.5 px-2 rounded-lg text-xs font-medium capitalize border cursor-pointer ${
                  tokens.fontFamily === font
                    ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 border-transparent font-bold'
                    : 'border-black/10 dark:border-white/15 text-neutral-600 dark:text-neutral-300'
                }`}
              >
                {font}
              </button>
            ))}
          </div>
          <div>
            <label className="flex justify-between text-xs text-neutral-600 dark:text-neutral-300 mb-1">
              <span>Line Height</span>
              <span className="font-mono">{tokens.lineHeight}</span>
            </label>
            <input
              type="range"
              min="1.4"
              max="1.85"
              step="0.05"
              value={tokens.lineHeight}
              onChange={(e) => updateToken('lineHeight', Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
        </div>

        {/* Accent Color */}
        <div className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-charcoal-800 space-y-3">
          <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">Accent Token</p>
          <div className="flex flex-wrap gap-2">
            {ACCENT_PRESETS.map((c) => {
              const selected = tokens.accentColor === c.hex;
              return (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => updateToken('accentColor', c.hex)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs cursor-pointer ${
                    selected
                      ? 'border-charcoal-900 dark:border-white font-bold'
                      : 'border-black/10 dark:border-white/15'
                  }`}
                >
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: c.hex }} />
                  <span>{c.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Geometry & Components */}
        <div className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-charcoal-800 space-y-3">
          <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
            Component Geometry
          </p>
          <div>
            <label className="flex justify-between text-xs text-neutral-600 dark:text-neutral-300 mb-1">
              <span>Card Radius</span>
              <span className="font-mono">{tokens.cardRadius}px</span>
            </label>
            <input
              type="range"
              min="4"
              max="28"
              step="2"
              value={tokens.cardRadius}
              onChange={(e) => updateToken('cardRadius', Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
          <div>
            <label className="flex justify-between text-xs text-neutral-600 dark:text-neutral-300 mb-1">
              <span>Button Shape</span>
              <span className="font-mono">{tokens.btnRadius === 999 ? 'Pill' : `${tokens.btnRadius}px`}</span>
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { label: 'Sharp (4px)', val: 4 },
                { label: 'Soft (12px)', val: 12 },
                { label: 'Pill', val: 999 },
              ].map((b) => (
                <button
                  key={b.val}
                  type="button"
                  onClick={() => updateToken('btnRadius', b.val)}
                  className={`py-1 px-2 rounded border text-[11px] font-mono cursor-pointer ${
                    tokens.btnRadius === b.val
                      ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 border-transparent font-bold'
                      : 'border-black/10 dark:border-white/15 text-neutral-500'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Motion & Borders */}
        <div className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-charcoal-800 space-y-3">
          <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
            Motion & Hairlines
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {(['minimal', 'balanced', 'expressive'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => updateToken('motionLevel', lvl)}
                className={`py-1.5 px-2 rounded-lg text-xs capitalize border cursor-pointer ${
                  tokens.motionLevel === lvl
                    ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 border-transparent font-bold'
                    : 'border-black/10 dark:border-white/15 text-neutral-600 dark:text-neutral-300'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            {[1, 2].map((bw) => (
              <button
                key={bw}
                type="button"
                onClick={() => updateToken('borderWidth', bw)}
                className={`py-1.5 px-2 rounded-lg text-xs font-mono border cursor-pointer ${
                  tokens.borderWidth === bw
                    ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 border-transparent font-bold'
                    : 'border-black/10 dark:border-white/15 text-neutral-500'
                }`}
              >
                Border {bw}px
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Token Inspector Readout */}
      <div className="lg:col-span-5 studio-card p-5 bg-charcoal-950 text-white border border-white/15 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
            Live CSS Custom Properties
          </span>
          <button
            type="button"
            onClick={resetTokens}
            className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-blue-400 hover:text-blue-300 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Tokens</span>
          </button>
        </div>

        <div className="space-y-2">
          {tokenSpecs.map((spec) => (
            <div
              key={spec.varName}
              className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-between gap-3 text-xs"
            >
              <div className="min-w-0">
                <p className="font-mono text-blue-300 text-[11px]">{spec.varName}</p>
                <p className="text-[11px] text-neutral-400 truncate">{spec.usage}</p>
              </div>
              <span className="font-mono font-bold text-white shrink-0">{spec.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const DesignSystemInspectorSection: React.FC = () => {
  return (
    <section
      id="system-inspector"
      className="w-full py-20 md:py-28 px-4 sm:px-6 md:px-10 lg:px-16 bg-paper-100 dark:bg-charcoal-950 border-b border-black/10 dark:border-white/10 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <div className="pb-8 mb-10 border-b border-black/10 dark:border-white/10">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] studio-accent-text block mb-2">
            Token Architecture · Live Portfolio Controls
          </span>
          <h2 className="studio-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 dark:text-white tracking-tight">
            Inspect the System.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
            Every card radius, button edge, accent highlight, and display font across this portfolio reads directly from live CSS custom properties. Adjust them below with safe contrast bounds.
          </p>
        </div>

        <InspectorControls />
      </div>
    </section>
  );
};

export const DesignSystemInspectorModal: React.FC = () => {
  const { isInspectorOpen, setIsInspectorOpen } = useStudio();

  useEffect(() => {
    if (!isInspectorOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsInspectorOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isInspectorOpen, setIsInspectorOpen]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isInspectorOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsInspectorOpen(false)}
          className="fixed inset-0 z-[220] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Inspect the System"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[88vh] overflow-y-auto rounded-2xl bg-paper-100 dark:bg-charcoal-900 border border-black/15 dark:border-white/15 shadow-2xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-black/10 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="w-5 h-5 studio-accent-text" />
                <div>
                  <h2 className="font-bold text-base text-charcoal-900 dark:text-white">
                    Inspect the System — Live Tokens
                  </h2>
                  <p className="text-xs text-neutral-500">Changes update the entire portfolio UI immediately.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsInspectorOpen(false)}
                aria-label="Close System Inspector"
                className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 text-neutral-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <InspectorControls />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
