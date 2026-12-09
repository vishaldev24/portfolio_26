import React, { useState } from 'react';
import { ChevronDown, GitBranch } from 'lucide-react';
import { FAILURE_ARCHIVE } from '../data/portfolioData';

const FailureMuseum: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>(FAILURE_ARCHIVE[0].id);

  return (
    <section
      id="failure-museum"
      className="w-full py-20 md:py-28 px-4 sm:px-6 md:px-10 lg:px-16 bg-paper-100 dark:bg-charcoal-950 border-b border-black/10 dark:border-white/10 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <div className="pb-8 mb-10 border-b border-black/10 dark:border-white/10">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500 block mb-2">
            Product Failure Museum · Documented Pivots
          </span>
          <h2 className="studio-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 dark:text-white tracking-tight">
            Not Every Idea Makes the Final Cut.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
            Every mature flow began with an assumption that broke under real constraints. These entries document real direction pivots across Aurakshan, Tarang, and Repairo.
          </p>
        </div>

        <div className="space-y-4">
          {FAILURE_ARCHIVE.map((item, idx) => {
            const isOpen = expandedId === item.id;
            return (
              <div
                key={item.id}
                className="studio-card border border-black/10 dark:border-white/10 bg-white dark:bg-charcoal-900 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? '' : item.id)}
                  aria-expanded={isOpen}
                  className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
                >
                  <div className="flex items-start sm:items-center gap-4 min-w-0">
                    <span className="text-xs font-mono text-neutral-500 shrink-0">
                      ARCHIVE · 0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase tracking-wider studio-accent-text font-bold">
                        {item.project}
                      </p>
                      <h3 className="studio-display text-lg sm:text-xl font-bold text-charcoal-900 dark:text-white truncate">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-neutral-500 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-black/10 dark:border-white/10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
                    <div className="p-4 rounded-xl bg-paper-100 dark:bg-charcoal-800/70 border border-black/5 dark:border-white/10">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                        1. Initial Hypothesis
                      </p>
                      <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                        {item.initialHypothesis}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-paper-100 dark:bg-charcoal-800/70 border border-black/5 dark:border-white/10">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-red-600 dark:text-red-400 mb-1.5">
                        2. Why It Broke
                      </p>
                      <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                        {item.whyItFailed}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-paper-100 dark:bg-charcoal-800/70 border border-black/5 dark:border-white/10">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1.5">
                        3. Signal & Pivot
                      </p>
                      <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                        {item.evidenceOrSignal} → {item.revisedDirection}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-paper-100 dark:bg-charcoal-800/70 border border-black/5 dark:border-white/10">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1.5 flex items-center gap-1.5">
                        <GitBranch className="w-3.5 h-3.5" />
                        <span>4. Design Lesson</span>
                      </p>
                      <p className="font-semibold text-charcoal-900 dark:text-white leading-relaxed">
                        {item.takeaway}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FailureMuseum;
