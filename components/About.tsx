import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_PROFILE, TIMELINE_MILESTONES } from '../data/portfolioData';

const About: React.FC = () => {
  const [selectedId, setSelectedId] = useState(TIMELINE_MILESTONES[1].id);
  const activeMilestone =
    TIMELINE_MILESTONES.find((m) => m.id === selectedId) ?? TIMELINE_MILESTONES[0];

  return (
    <section
      id="about"
      className="w-full py-20 md:py-28 px-4 sm:px-6 md:px-10 lg:px-16 bg-paper-100 dark:bg-charcoal-950 border-b border-black/10 dark:border-white/10 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Story & Portrait */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] studio-accent-text block mb-2">
                Background & Interactive Timeline
              </span>
              <h2 className="studio-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 dark:text-white leading-[1.08] tracking-tight">
                From Quality Systems to Digital Products.
              </h2>
            </div>

            <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 max-w-sm">
              <img
                src="https://i.postimg.cc/x83ngBwN/profile.jpg"
                alt="Vishal Rathod — Product Designer"
                className="w-full h-auto object-cover"
              />
            </div>

            <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Most junior designers start with screens alone. My foundation began on high-volume TV manufacturing lines at Radiant Appliances & Electronics—where disciplined root-cause tracking, golden samples, and team training brought defect rates down from ~30% to ~10%.
            </p>

            <div className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-charcoal-900 text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
              <span className="font-mono text-[10px] uppercase tracking-wider studio-accent-text font-bold block mb-1">
                Verified AI Workflow Note
              </span>
              {PORTFOLIO_PROFILE.aiWorkflowNote}
            </div>
          </div>

          {/* Right Interactive Chronological Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="tablist" aria-label="Career milestones">
              {TIMELINE_MILESTONES.map((item) => {
                const selected = item.id === activeMilestone.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedId(item.id)}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      selected
                        ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 border-transparent shadow-md'
                        : 'bg-white dark:bg-charcoal-900 border-black/10 dark:border-white/10 text-charcoal-900 dark:text-white hover:border-black/30 dark:hover:border-white/30'
                    }`}
                  >
                    <p className="text-[10px] font-mono uppercase tracking-wider opacity-70">
                      {item.period}
                    </p>
                    <p className="font-bold text-sm mt-1 leading-snug">{item.title}</p>
                    <p className="text-[11px] opacity-80 mt-0.5 truncate">{item.organization}</p>
                  </button>
                );
              })}
            </div>

            {/* Active Milestone Inspector */}
            <motion.div
              key={activeMilestone.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="studio-card p-6 sm:p-8 bg-white dark:bg-charcoal-900 border border-black/10 dark:border-white/10 space-y-5"
            >
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest studio-accent-text font-bold">
                  {activeMilestone.phase} · {activeMilestone.period}
                </span>
                <h3 className="studio-display text-2xl sm:text-3xl font-bold text-charcoal-900 dark:text-white mt-1">
                  {activeMilestone.title}
                </h3>
                <p className="text-xs font-mono text-neutral-500 mt-1">
                  {activeMilestone.organization}
                </p>
              </div>

              <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {activeMilestone.summary}
              </p>

              <div className="space-y-2.5 pt-3 border-t border-black/10 dark:border-white/10">
                <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                  Verified Milestones & Outcomes
                </p>
                <ul className="space-y-2">
                  {activeMilestone.highlights.map((hl, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-charcoal-900 dark:text-neutral-200"
                    >
                      <CheckCircle2 className="w-4 h-4 studio-accent-text shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {activeMilestone.skillsLinked.map((sk) => (
                  <span
                    key={sk}
                    className="px-2.5 py-1 rounded-md border border-black/10 dark:border-white/15 text-[11px] font-mono text-neutral-600 dark:text-neutral-300"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
