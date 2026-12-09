import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Leaf, Sparkles, BellOff, BellRing, CheckCircle2, ChevronDown } from 'lucide-react';
import { TARANG_14_SECTIONS } from '../data/portfolioData';

type IntentMode = 'Learn' | 'Connect' | 'Reflect';

const SIMULATED_CARDS = [
  {
    id: '1',
    intent: 'Learn' as IntentMode,
    topic: 'Systems & Design',
    author: 'Aarav · Design Engineer',
    title: 'Documenting color token semantics before opening Figma screens',
    hasMedia: true,
    sensational: false,
  },
  {
    id: '2',
    intent: 'Connect' as IntentMode,
    topic: 'Local Community',
    author: 'Meera · Product Mentor',
    title: 'Weekend critique circle for Hyderabad early-career designers — 4 slots left',
    hasMedia: false,
    sensational: false,
  },
  {
    id: '3',
    intent: 'Reflect' as IntentMode,
    topic: 'Digital Habits',
    author: 'Kiran · Accessibility Lead',
    title: 'Why removing infinite scroll forces sharper editorial hierarchy',
    hasMedia: true,
    sensational: false,
  },
  {
    id: '4',
    intent: 'Learn' as IntentMode,
    topic: 'Viral Debate',
    author: 'Trending Clip',
    title: 'BREAKING HOT TAKE: Why every designer must learn 14 tools overnight or fall behind!',
    hasMedia: true,
    sensational: true,
  },
];

const TarangExperience: React.FC = () => {
  const [experienceTab, setExperienceTab] = useState<'problem' | 'solution'>('solution');
  const [intent, setIntent] = useState<IntentMode>('Learn');
  const [calmMode, setCalmMode] = useState(true);
  const [ecoMode, setEcoMode] = useState(false);
  const [shieldFilterSensational, setShieldFilterSensational] = useState(true);
  const [sessionLimitMins, setSessionLimitMins] = useState<10 | 20 | 30>(10);
  const [openStepId, setOpenStepId] = useState<string>('01-overview');

  const filteredCards = SIMULATED_CARDS.filter((card) => {
    if (shieldFilterSensational && card.sensational) return false;
    return card.intent === intent;
  });

  return (
    <section
      id="tarang-experience"
      className="w-full py-20 md:py-28 px-4 sm:px-6 md:px-10 lg:px-16 bg-paper-100 dark:bg-charcoal-950 border-b border-black/10 dark:border-white/10 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b border-black/10 dark:border-white/10">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] studio-accent-text block mb-2">
              Signature Product Experience · Concept Prototype
            </span>
            <h2 className="studio-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 dark:text-white tracking-tight">
              Experience the Product: Tarang
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
              Compare a noisy engagement-first feed against Tarang’s intent-driven Shield architecture. Toggle settings live to inspect the behavioral contrast.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-black/10 dark:border-white/10 self-start">
            <button
              type="button"
              onClick={() => setExperienceTab('problem')}
              className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider cursor-pointer transition-colors ${
                experienceTab === 'problem'
                  ? 'bg-red-600 text-white font-bold'
                  : 'text-neutral-600 dark:text-neutral-400'
              }`}
            >
              Experience A · The Problem
            </button>
            <button
              type="button"
              onClick={() => setExperienceTab('solution')}
              className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider cursor-pointer transition-colors ${
                experienceTab === 'solution'
                  ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 font-bold'
                  : 'text-neutral-600 dark:text-neutral-400'
              }`}
            >
              Experience B · Tarang Solution
            </button>
          </div>
        </div>

        {/* Interactive Side */}
        <AnimatePresence mode="wait">
          {experienceTab === 'problem' ? (
            <motion.div
              key="problem"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5 space-y-4">
                <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/5 text-xs font-mono text-red-700 dark:text-red-300">
                  CONTROLLED PROTOTYPE SIMULATION — Problem Demonstration
                </div>
                <h3 className="studio-display text-2xl font-bold text-charcoal-900 dark:text-white">
                  What breaks in conventional feeds
                </h3>
                <ul className="space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
                  <li>· Competing red notification counts manufacture urgency before you even choose what to read.</li>
                  <li>· Outrage clips, autoplay prompts, and unrelated viral cards interrupt focused intent.</li>
                  <li>· Infinite scroll removes natural stopping cues while preferences sit buried inside account settings.</li>
                </ul>
              </div>

              {/* Simulated Overloaded Feed */}
              <div className="lg:col-span-7 studio-card p-5 bg-white dark:bg-charcoal-900 border border-black/15 dark:border-white/15 shadow-lg">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-black/10 dark:border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-charcoal-900 dark:text-white">For You Feed</span>
                    <span className="px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold">
                      99+ Unread
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-red-600 dark:text-red-400 font-semibold">
                    <BellRing className="w-4 h-4" />
                    <span>14 New Alerts</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between gap-3">
                    <span className="text-xs font-bold text-charcoal-900 dark:text-white">
                      TRENDING NOW: Rage-bait thread you didn't follow (4.2k comments arguing)
                    </span>
                    <span className="text-[10px] font-mono px-2 py-1 rounded bg-black text-white shrink-0">
                      AUTOPLAY
                    </span>
                  </div>

                  {SIMULATED_CARDS.map((c) => (
                    <div
                      key={c.id}
                      className="p-3.5 rounded-xl border border-black/10 dark:border-white/10 flex items-start justify-between gap-4 opacity-90"
                    >
                      <div>
                        <p className="text-[11px] font-mono text-neutral-500">Suggested · {c.topic}</p>
                        <p className="text-sm font-semibold text-charcoal-900 dark:text-white mt-0.5">{c.title}</p>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-red-500/15 text-red-600 dark:text-red-300 shrink-0">
                        Hot
                      </span>
                    </div>
                  ))}
                  <div className="text-center py-2 text-[11px] font-mono text-neutral-500">
                    ↓ Infinite scroll continues endlessly — no session boundary
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="solution"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Live Interactive Controls */}
              <div className="lg:col-span-5 studio-card p-6 bg-white dark:bg-charcoal-900 border border-black/10 dark:border-white/10 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest studio-accent-text font-bold">
                    Concept Prototype · Interactive Controls
                  </span>
                  <Shield className="w-4 h-4 studio-accent-text" />
                </div>

                {/* Intent Selector */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-500 mb-2">
                    1. Session Intent Check-In
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Learn', 'Connect', 'Reflect'] as IntentMode[]).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setIntent(mode)}
                        className={`py-2 px-3 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                          intent === mode
                            ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 border-transparent'
                            : 'border-black/10 dark:border-white/15 text-neutral-600 dark:text-neutral-300'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Shield, Calm & Eco Toggles */}
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setCalmMode((p) => !p)}
                    className="w-full flex items-center justify-between p-3 rounded-xl border border-black/10 dark:border-white/10 text-left cursor-pointer hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <div>
                        <p className="text-xs font-bold text-charcoal-900 dark:text-white">Calm Mode</p>
                        <p className="text-[11px] text-neutral-500">Hides unread badges & softens chrome</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-black/5 dark:bg-white/10">
                      {calmMode ? 'ON' : 'OFF'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setEcoMode((p) => !p)}
                    className="w-full flex items-center justify-between p-3 rounded-xl border border-black/10 dark:border-white/10 text-left cursor-pointer hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Leaf className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <div>
                        <p className="text-xs font-bold text-charcoal-900 dark:text-white">Eco Mode</p>
                        <p className="text-[11px] text-neutral-500">Defers heavy media embeds until requested</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-black/5 dark:bg-white/10">
                      {ecoMode ? 'ON' : 'OFF'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShieldFilterSensational((p) => !p)}
                    className="w-full flex items-center justify-between p-3 rounded-xl border border-black/10 dark:border-white/10 text-left cursor-pointer hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Shield className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      <div>
                        <p className="text-xs font-bold text-charcoal-900 dark:text-white">
                          Shield · Sensational Filter
                        </p>
                        <p className="text-[11px] text-neutral-500">Blocks engagement-bait posts automatically</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-black/5 dark:bg-white/10">
                      {shieldFilterSensational ? 'FILTERED' : 'SHOWING'}
                    </span>
                  </button>
                </div>

                {/* Session Boundary */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-500 mb-2">
                    Session Time Boundary: {sessionLimitMins} min
                  </label>
                  <div className="flex gap-2">
                    {([10, 20, 30] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setSessionLimitMins(m)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-mono border cursor-pointer ${
                          sessionLimitMins === m
                            ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 border-transparent font-bold'
                            : 'border-black/10 dark:border-white/15 text-neutral-500'
                        }`}
                      >
                        {m}m
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Resulting Tarang Surface */}
              <div
                className={`lg:col-span-7 studio-card p-6 border transition-all duration-300 ${
                  calmMode
                    ? 'bg-paper-200 dark:bg-charcoal-900 border-black/10 dark:border-white/10'
                    : 'bg-white dark:bg-charcoal-800 border-blue-500/30 shadow-xl'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-black/10 dark:border-white/10">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                      Tarang · Intent: {intent} · {sessionLimitMins}m Paced
                    </p>
                    <h4 className="font-bold text-base text-charcoal-900 dark:text-white mt-0.5">
                      {calmMode ? 'Quiet Digest View' : 'Standard Curated View'}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono text-neutral-500">
                    {calmMode ? (
                      <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                        <BellOff className="w-3.5 h-3.5" />
                        Counters Silenced
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-blue-600 text-white text-[10px] font-bold">
                        {filteredCards.length} Active
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-3.5">
                  {filteredCards.map((item) => (
                    <div
                      key={item.id}
                      className={`p-4 rounded-xl border transition-colors ${
                        item.sensational
                          ? 'border-amber-500/40 bg-amber-500/10'
                          : 'border-black/10 dark:border-white/10 bg-white/70 dark:bg-charcoal-950/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-neutral-500 mb-1.5">
                        <span>{item.author}</span>
                        <span>{item.topic}</span>
                      </div>
                      <p className="text-sm sm:text-base font-semibold text-charcoal-900 dark:text-white">
                        {item.title}
                      </p>
                      {item.hasMedia && (
                        <div className="mt-3">
                          {ecoMode ? (
                            <div className="px-3 py-2 rounded-lg border border-dashed border-emerald-600/40 text-[11px] font-mono text-emerald-700 dark:text-emerald-300">
                              Eco Mode active — Media preview collapsed to save distraction & data
                            </div>
                          ) : (
                            <div className="h-16 rounded-lg bg-gradient-to-r from-blue-500/15 to-indigo-500/15 border border-black/5 dark:border-white/10 flex items-center px-3 text-[11px] font-mono text-neutral-600 dark:text-neutral-300">
                              Static Visual Card · No Autoplay
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-5 p-3.5 rounded-xl border border-black/10 dark:border-white/10 flex items-center justify-between gap-3 text-xs text-neutral-600 dark:text-neutral-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>End of {intent} circle — You're caught up within your {sessionLimitMins}-minute boundary.</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 14-Section Case Study Explorer */}
        <div className="mt-14 pt-10 border-t border-black/10 dark:border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h3 className="studio-display text-2xl font-bold text-charcoal-900 dark:text-white">
                Tarang Case Study Breakdown (14 Modules)
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                Explicitly separates verified deliverables from concept hypotheses.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {TARANG_14_SECTIONS.map((sec) => {
              const isOpen = openStepId === sec.id;
              return (
                <div
                  key={sec.id}
                  className="studio-card border border-black/10 dark:border-white/10 bg-white/80 dark:bg-charcoal-900 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenStepId(isOpen ? '' : sec.id)}
                    aria-expanded={isOpen}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-xs font-mono text-neutral-500 shrink-0">{sec.label}</span>
                      <span className="font-semibold text-sm text-charcoal-900 dark:text-white truncate">
                        {sec.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded ${
                          sec.type === 'verified'
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {sec.type === 'verified' ? 'Verified' : 'Hypothesis'}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-neutral-500 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 border-t border-black/5 dark:border-white/5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 space-y-2">
                      <p>{sec.summary}</p>
                      <ul className="space-y-1 text-xs text-neutral-600 dark:text-neutral-400">
                        {sec.bullets.map((b, i) => (
                          <li key={i}>· {b}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TarangExperience;
