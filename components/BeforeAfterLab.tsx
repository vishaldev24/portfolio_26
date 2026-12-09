import React, { useState } from 'react';
import { Camera, Calculator, ShieldCheck, AlertCircle, Bell } from 'lucide-react';
import { COMPARISON_EXPERIMENTS } from '../data/portfolioData';

const BeforeAfterLab: React.FC = () => {
  const [selectedId, setSelectedId] = useState(COMPARISON_EXPERIMENTS[0].id);
  const [splitPercent, setSplitPercent] = useState(50);

  const active =
    COMPARISON_EXPERIMENTS.find((item) => item.id === selectedId) ?? COMPARISON_EXPERIMENTS[0];

  const renderSurface = (variant: 'before' | 'after') => {
    if (active.id === 'repairo-intake') {
      return variant === 'before' ? (
        <div className="p-5 sm:p-6 h-full bg-neutral-100 dark:bg-charcoal-950 text-charcoal-900 dark:text-neutral-200 space-y-2.5">
          <p className="text-[10px] font-mono uppercase text-red-600 dark:text-red-400">
            Before · Dense Written Form
          </p>
          <div className="space-y-2 text-xs">
            <div className="p-2 border border-black/20 dark:border-white/20 rounded bg-white dark:bg-charcoal-900">
              Customer Appliance Serial & Model Number*
            </div>
            <div className="p-2 border border-black/20 dark:border-white/20 rounded bg-white dark:bg-charcoal-900">
              Describe Technical Fault Symptoms (Min 50 chars)*
            </div>
            <div className="p-2 border border-black/20 dark:border-white/20 rounded bg-white dark:bg-charcoal-900">
              Select Sub-Category Tax Code Dropdown ▾
            </div>
          </div>
        </div>
      ) : (
        <div className="p-5 sm:p-6 h-full bg-white dark:bg-charcoal-900 text-charcoal-900 dark:text-white space-y-3">
          <p className="text-[10px] font-mono uppercase text-emerald-700 dark:text-emerald-400 font-bold">
            After · Photo-First + Visual Numpad
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-blue-600/10 border border-blue-600/30 flex flex-col items-center gap-1.5 text-center">
              <Camera className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-bold">1. Snap Photo</span>
            </div>
            <div className="p-3 rounded-xl bg-emerald-600/10 border border-emerald-600/30 flex flex-col items-center gap-1.5 text-center">
              <Calculator className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-xs font-bold">2. Enter ₹ Cost</span>
            </div>
          </div>
        </div>
      );
    }

    if (active.id === 'tarang-feed') {
      return variant === 'before' ? (
        <div className="p-5 sm:p-6 h-full bg-neutral-100 dark:bg-charcoal-950 text-charcoal-900 dark:text-neutral-200 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase text-red-600">Before · Cluttered Stream</span>
            <span className="px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold">99+ Alerts</span>
          </div>
          <div className="p-2.5 rounded bg-amber-500/15 border border-amber-500/40 text-xs font-semibold">
            Autoplay Viral Debate + Recommended Accounts
          </div>
          <div className="p-2.5 rounded bg-white dark:bg-charcoal-900 border border-black/15 dark:border-white/15 text-xs">
            Endless mixed posts with no pause marker
          </div>
        </div>
      ) : (
        <div className="p-5 sm:p-6 h-full bg-white dark:bg-charcoal-900 text-charcoal-900 dark:text-white space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase text-emerald-700 dark:text-emerald-400 font-bold">
              After · Intent: Learn · Calm Mode ON
            </span>
          </div>
          <div className="p-3 rounded-xl border border-black/10 dark:border-white/15 bg-paper-100 dark:bg-charcoal-800 text-xs font-medium">
            2 saved design-system articles · Zero badges · 10m boundary active
          </div>
        </div>
      );
    }

    return variant === 'before' ? (
      <div className="p-5 sm:p-6 h-full bg-neutral-100 dark:bg-charcoal-950 text-charcoal-900 dark:text-neutral-200 space-y-2.5">
        <p className="text-[10px] font-mono uppercase text-red-600">Before · Equal-Weight Utility Grid</p>
        <div className="grid grid-cols-3 gap-2 text-[11px] text-center">
          <div className="p-2 rounded border border-black/15 dark:border-white/15">Map</div>
          <div className="p-2 rounded border border-black/15 dark:border-white/15">Feed</div>
          <div className="p-2 rounded border border-black/15 dark:border-white/15">Alert</div>
        </div>
        <p className="text-[11px] text-neutral-500 flex items-center gap-1.5">
          <Bell className="w-3.5 h-3.5" /> Background tracking unclear
        </p>
      </div>
    ) : (
      <div className="p-5 sm:p-6 h-full bg-white dark:bg-charcoal-900 text-charcoal-900 dark:text-white space-y-3">
        <p className="text-[10px] font-mono uppercase text-emerald-700 dark:text-emerald-400 font-bold">
          After · Consent-Gated Crisis Hierarchy
        </p>
        <div className="p-3 rounded-xl bg-indigo-600 text-white text-xs font-bold flex items-center justify-between">
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            HOLD SOS · 12s Cancel Safety Window
          </span>
          <AlertCircle className="w-4 h-4" />
        </div>
      </div>
    );
  };

  return (
    <section
      id="comparison-lab"
      className="w-full py-20 md:py-28 px-4 sm:px-6 md:px-10 lg:px-16 bg-paper-200 dark:bg-charcoal-900 border-b border-black/10 dark:border-white/10 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 border-b border-black/10 dark:border-white/10">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500 block mb-2">
              Before / After Structural Comparison
            </span>
            <h2 className="studio-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 dark:text-white tracking-tight">
              Design Is the Difference.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {COMPARISON_EXPERIMENTS.map((exp) => (
              <button
                key={exp.id}
                type="button"
                onClick={() => {
                  setSelectedId(exp.id);
                  setSplitPercent(50);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono border cursor-pointer transition-colors ${
                  exp.id === active.id
                    ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 border-transparent font-bold'
                    : 'border-black/10 dark:border-white/15 text-neutral-600 dark:text-neutral-300'
                }`}
              >
                {exp.title.split(' vs ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Draggable Comparison Frame */}
          <div className="lg:col-span-7 space-y-4">
            <div
              data-cursor="drag"
              className="relative h-[260px] sm:h-[280px] studio-card overflow-hidden border border-black/15 dark:border-white/15 select-none shadow-lg"
            >
              {/* After layer (full width underneath) */}
              <div className="absolute inset-0">{renderSurface('after')}</div>

              {/* Before layer (clipped by splitPercent) */}
              <div
                className="absolute inset-0 overflow-hidden border-r-2 border-blue-600"
                style={{ width: `${splitPercent}%` }}
              >
                <div className="h-full" style={{ width: '100%' }}>
                  {renderSurface('before')}
                </div>
              </div>

              <div
                className="absolute top-0 bottom-0 w-0.5 bg-blue-600 pointer-events-none"
                style={{ left: `${splitPercent}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 px-2 py-1 rounded bg-blue-600 text-white text-[10px] font-mono font-bold shadow">
                  ↔
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono text-neutral-500 shrink-0">Before (0%)</span>
              <input
                type="range"
                min="10"
                max="90"
                value={splitPercent}
                onChange={(e) => setSplitPercent(Number(e.target.value))}
                aria-label="Comparison split slider"
                className="w-full accent-blue-600 cursor-pointer"
              />
              <span className="text-[11px] font-mono text-neutral-500 shrink-0">After (100%)</span>
            </div>
          </div>

          {/* Honest Analytical Breakdown */}
          <div className="lg:col-span-5 studio-card p-6 bg-white dark:bg-charcoal-800 border border-black/10 dark:border-white/10 space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-widest studio-accent-text font-bold">
              {active.category}
            </span>
            <h3 className="studio-display text-2xl font-bold text-charcoal-900 dark:text-white">
              {active.title}
            </h3>
            <p className="text-xs text-neutral-500">{active.context}</p>

            <div className="space-y-3 pt-2 border-t border-black/10 dark:border-white/10 text-xs sm:text-sm">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-red-600 dark:text-red-400">
                  What Was Wrong Before
                </p>
                <p className="text-neutral-700 dark:text-neutral-300 mt-0.5">{active.whatsWrongBefore}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  What Changed
                </p>
                <p className="text-neutral-700 dark:text-neutral-300 mt-0.5">{active.whatChanged}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Why & Intended Improvement
                </p>
                <p className="text-neutral-700 dark:text-neutral-300 mt-0.5">
                  {active.whyItWorks} {active.intendedImprovement}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterLab;
