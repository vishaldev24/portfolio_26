import React, { useState } from 'react';
import { Smartphone, Tablet, Monitor, RotateCcw, Menu } from 'lucide-react';

const ResponsivePlayground: React.FC = () => {
  const [frameWidth, setFrameWidth] = useState<number>(820);

  const breakpointLabel =
    frameWidth < 540 ? 'Mobile (< 540px)' : frameWidth < 860 ? 'Tablet (540px – 859px)' : 'Desktop (≥ 860px)';

  const isMobileSim = frameWidth < 540;
  const isTabletSim = frameWidth >= 540 && frameWidth < 860;

  return (
    <section
      id="responsive-lab"
      className="w-full py-20 md:py-28 px-4 sm:px-6 md:px-10 lg:px-16 bg-paper-200 dark:bg-charcoal-900 border-b border-black/10 dark:border-white/10 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-black/10 dark:border-white/10">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500 block mb-2">
              Real Layout Adaptation · Not Scaled Images
            </span>
            <h2 className="studio-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 dark:text-white tracking-tight">
              Responsive Systems Lab
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
              Drag the viewport width slider or pick a breakpoint preset to see how navigation chrome, typography scale, and card grids reorganize genuinely across screen sizes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: 'Mobile', width: 360, icon: Smartphone },
              { label: 'Tablet', width: 680, icon: Tablet },
              { label: 'Desktop', width: 960, icon: Monitor },
            ].map((preset) => {
              const Icon = preset.icon;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setFrameWidth(preset.width)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border cursor-pointer transition-colors ${
                    Math.abs(frameWidth - preset.width) < 40
                      ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 border-transparent font-bold'
                      : 'border-black/15 dark:border-white/15 text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{preset.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setFrameWidth(820)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-mono border border-black/15 dark:border-white/15 text-neutral-600 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Live Width Slider */}
        <div className="flex flex-wrap items-center gap-4 mb-6 p-4 rounded-xl bg-white dark:bg-charcoal-800 border border-black/10 dark:border-white/10">
          <span className="text-xs font-mono text-charcoal-900 dark:text-white font-bold">
            Frame: {frameWidth}px · {breakpointLabel}
          </span>
          <input
            type="range"
            min="340"
            max="1040"
            step="10"
            value={frameWidth}
            onChange={(e) => setFrameWidth(Number(e.target.value))}
            aria-label="Simulated viewport width in pixels"
            className="flex-1 min-w-[180px] accent-blue-600 cursor-pointer"
          />
        </div>

        {/* Dynamic Live Component Viewport Container */}
        <div className="w-full overflow-x-auto pb-2">
          <div
            style={{ width: `${frameWidth}px`, maxWidth: '100%' }}
            className="mx-auto studio-card border border-black/20 dark:border-white/20 bg-white dark:bg-charcoal-950 shadow-xl overflow-hidden transition-[width] duration-200"
          >
            {/* Simulated Responsive Chrome */}
            <div className="px-4 py-3 border-b border-black/10 dark:border-white/10 flex items-center justify-between bg-paper-100 dark:bg-charcoal-900">
              <span className="font-mono text-xs font-bold text-charcoal-900 dark:text-white">
                REPAIRO · WORKBENCH
              </span>
              {isMobileSim ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-neutral-600 dark:text-neutral-300">
                  <Menu className="w-4 h-4" /> Compact Drawer
                </span>
              ) : (
                <div className="flex items-center gap-4 text-[11px] font-mono text-neutral-600 dark:text-neutral-300">
                  <span>Jobs</span>
                  <span>Tokens</span>
                  <span>Handoff</span>
                </div>
              )}
            </div>

            {/* Real Responsive Structure */}
            <div className="p-4 sm:p-5">
              <div
                className={`grid gap-4 ${
                  isMobileSim ? 'grid-cols-1' : isTabletSim ? 'grid-cols-2' : 'grid-cols-3'
                }`}
              >
                <div className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-paper-100 dark:bg-charcoal-900">
                  <span className="text-[10px] font-mono uppercase text-blue-600 dark:text-blue-400">
                    Intake Flow
                  </span>
                  <p className="font-bold text-sm text-charcoal-900 dark:text-white mt-1">
                    {isMobileSim ? 'Thumb-Zone Photo Trigger' : 'Split Intake & Spec Panel'}
                  </p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                    {isMobileSim
                      ? 'Single-column large hit targets prioritized for one-handed shop-floor capture.'
                      : 'Multi-column density activates cleanly when horizontal breathing room exceeds 540px.'}
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-paper-100 dark:bg-charcoal-900">
                  <span className="text-[10px] font-mono uppercase text-emerald-600 dark:text-emerald-400">
                    Cost Entry
                  </span>
                  <p className="font-bold text-sm text-charcoal-900 dark:text-white mt-1">
                    Tactile Numpad Matrix
                  </p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                    Maintains 44px+ minimum target spacing across every breakpoint.
                  </p>
                </div>

                <div
                  className={`p-4 rounded-xl border border-black/10 dark:border-white/10 bg-paper-100 dark:bg-charcoal-900 ${
                    isTabletSim ? 'col-span-2' : ''
                  }`}
                >
                  <span className="text-[10px] font-mono uppercase text-indigo-600 dark:text-indigo-400">
                    Dev Mode Annotations
                  </span>
                  <p className="font-bold text-sm text-charcoal-900 dark:text-white mt-1">
                    62 Figma Variables · 2,244+ Bindings
                  </p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                    {isMobileSim || isTabletSim
                      ? 'Expands full-width below primary task cards to prevent squished sidebars.'
                      : 'Locks neatly into the 3rd editorial column on wide desktop screens.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResponsivePlayground;
