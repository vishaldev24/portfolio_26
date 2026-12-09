import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, ArrowRight, Compass, AlertTriangle, BarChart3, Wrench } from 'lucide-react';
import { DECISION_SCENARIOS } from '../data/portfolioData';

const DecisionSimulator: React.FC = () => {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string>(
    DECISION_SCENARIOS[0].options[0].id
  );

  const scenario = DECISION_SCENARIOS[scenarioIdx];
  const selectedOption =
    scenario.options.find((o) => o.id === selectedOptionId) ?? scenario.options[0];

  const handleSelectScenario = (idx: number) => {
    setScenarioIdx(idx);
    setSelectedOptionId(DECISION_SCENARIOS[idx].options[0].id);
  };

  const handleRestart = () => {
    setScenarioIdx(0);
    setSelectedOptionId(DECISION_SCENARIOS[0].options[0].id);
  };

  return (
    <section
      id="thinking"
      className="w-full py-20 md:py-28 px-4 sm:px-6 md:px-10 lg:px-16 bg-paper-200 dark:bg-charcoal-900 border-b border-black/10 dark:border-white/10 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 border-b border-black/10 dark:border-white/10">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500 block mb-2">
              Interactive Trade-Off Lab · No Single Right Answer
            </span>
            <h2 className="studio-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 dark:text-white tracking-tight">
              Think Like a Product Designer.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
              Explore six product challenges across low-literacy UX, consent-first safety, cognitive overload, fintech trust, onboarding, and WCAG systems. Compare trade-offs rather than chasing trivia scores.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-black/15 dark:border-white/15 text-xs font-mono uppercase tracking-wider text-charcoal-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 self-start cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restart Scenarios</span>
          </button>
        </div>

        {/* Scenario Switcher */}
        <div className="flex flex-wrap gap-2 mb-8">
          {DECISION_SCENARIOS.map((sc, idx) => {
            const active = idx === scenarioIdx;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleSelectScenario(idx)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-colors border cursor-pointer ${
                  active
                    ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 border-transparent font-bold'
                    : 'bg-white/60 dark:bg-charcoal-800/60 border-black/10 dark:border-white/10 text-neutral-700 dark:text-neutral-300 hover:bg-white dark:hover:bg-charcoal-800'
                }`}
              >
                0{idx + 1} · {sc.domain.split(' (')[0]}
              </button>
            );
          })}
        </div>

        {/* Active Challenge & Tradeoff Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 studio-card p-6 bg-white dark:bg-charcoal-800 border border-black/10 dark:border-white/10 space-y-5">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest studio-accent-text font-bold">
                {scenario.domain}
              </span>
              <h3 className="mt-1 studio-display text-2xl font-bold text-charcoal-900 dark:text-white">
                {scenario.title}
              </h3>
              <p className="mt-2.5 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {scenario.context}
              </p>
            </div>

            <div className="pt-4 border-t border-black/10 dark:border-white/10">
              <p className="text-xs font-bold text-charcoal-900 dark:text-white mb-3">
                {scenario.prompt}
              </p>
              <div className="space-y-2.5">
                {scenario.options.map((opt) => {
                  const selected = opt.id === selectedOption.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedOptionId(opt.id)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        selected
                          ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 border-transparent shadow-sm'
                          : 'border-black/10 dark:border-white/15 text-charcoal-900 dark:text-neutral-200 hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-semibold leading-snug">{opt.label}</span>
                      <ArrowRight className="w-4 h-4 shrink-0 opacity-70" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Decision Analysis Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${scenario.id}-${selectedOption.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="lg:col-span-7 studio-card p-6 sm:p-8 bg-white dark:bg-charcoal-800 border border-black/10 dark:border-white/10 space-y-6"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                  Selected Approach & Design Rationale
                </span>
                <p className="mt-2 text-base sm:text-lg font-bold text-charcoal-900 dark:text-white">
                  {selectedOption.approach}
                </p>
                <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  {selectedOption.rationale}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-black/10 dark:border-white/10">
                <div className="p-4 rounded-xl bg-paper-100 dark:bg-charcoal-900/70 border border-black/5 dark:border-white/10">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
                    <Compass className="w-3.5 h-3.5" />
                    <span>Evidence to Gather</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-neutral-700 dark:text-neutral-300">
                    {selectedOption.evidenceToGather.map((item, i) => (
                      <li key={i}>· {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-paper-100 dark:bg-charcoal-900/70 border border-black/5 dark:border-white/10">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-2">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>UX Trade-Offs</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-neutral-700 dark:text-neutral-300">
                    {selectedOption.uxTradeoffs.map((item, i) => (
                      <li key={i}>· {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-paper-100 dark:bg-charcoal-900/70 border border-black/5 dark:border-white/10">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
                    <BarChart3 className="w-3.5 h-3.5" />
                    <span>Signals to Monitor</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-neutral-700 dark:text-neutral-300">
                    {selectedOption.metricsToMonitor.map((item, i) => (
                      <li key={i}>· {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-paper-100 dark:bg-charcoal-900/70 border border-black/5 dark:border-white/10">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-2">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>Implementation Challenges</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-neutral-700 dark:text-neutral-300">
                    {selectedOption.implementationChallenges.map((item, i) => (
                      <li key={i}>· {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default DecisionSimulator;
