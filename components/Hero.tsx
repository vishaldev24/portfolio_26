import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight, FileText, ArrowDown } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { PORTFOLIO_PROFILE, type VisitorMode } from '../data/portfolioData';

const MODE_DESCRIPTIONS: Record<
  VisitorMode,
  { num: string; label: string; focus: string }
> = {
  recruiter: {
    num: '01',
    label: 'RECRUITER',
    focus: 'Prioritizing case studies, QA-to-design experience, verified capabilities, resume & immediate availability.',
  },
  designer: {
    num: '02',
    label: 'DESIGNER',
    focus: 'Prioritizing UX methodology, Tarang interaction study, design tokens, before/after critiques & failure archive.',
  },
  explorer: {
    num: '03',
    label: 'EXPLORER',
    focus: 'Prioritizing interactive experiments, Tarang live prototype, spatial exhibition & responsive playground.',
  },
};

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { visitorMode, setVisitorMode, setIsResumeOpen, a11y } = useStudio();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, a11y.reducedMotion ? 0 : 48]);
  const identityX = useTransform(scrollYProgress, [0, 1], [0, a11y.reducedMotion ? 0 : -24]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const headlineWords = PORTFOLIO_PROFILE.heroHeadline.split(' ');

  return (
    <section
      id="hero-section"
      ref={containerRef}
      className="relative w-full min-h-[calc(100dvh-4rem)] flex flex-col justify-between px-4 sm:px-6 md:px-10 lg:px-16 pt-10 md:pt-16 pb-10 bg-paper-200 dark:bg-charcoal-900 border-b border-black/10 dark:border-white/10 transition-colors duration-500 overflow-hidden"
    >
      {/* Subtle architectural grid lines */}
      {!a11y.disableDecorations && (
        <div
          aria-hidden="true"
          className="studio-decorative pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.06] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:72px_72px]"
        />
      )}

      <div className="max-w-7xl mx-auto w-full relative z-10 flex-1 flex flex-col justify-center py-6 md:py-10">
        {/* Top Identity Masthead */}
        <motion.div
          style={{ x: identityX }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 md:mb-10 border-b border-black/10 dark:border-white/10"
        >
          <div className="space-y-1">
            <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-charcoal-900 dark:text-white font-bold">
              {PORTFOLIO_PROFILE.name} — {PORTFOLIO_PROFILE.roleTitle}
            </p>
            <p className="text-xs text-neutral-600 dark:text-neutral-400">
              {PORTFOLIO_PROFILE.identity} · {PORTFOLIO_PROFILE.location}
            </p>
          </div>

          <div className="text-xs font-mono uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
            {PORTFOLIO_PROFILE.availability} · Associate / Junior Product Designer
          </div>
        </motion.div>

        {/* Asymmetrical Editorial Hero Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <motion.div style={{ y: headlineY }} className="lg:col-span-8">
            <h1 className="studio-display font-bold text-[clamp(2.35rem,5.8vw,5.15rem)] leading-[1.03] tracking-[-0.03em] text-charcoal-900 dark:text-white text-balance">
              {headlineWords.map((word, idx) => (
                <span key={idx} className="inline-block overflow-hidden mr-[0.26em] align-bottom">
                  <motion.span
                    initial={a11y.reducedMotion ? { y: 0, opacity: 1 } : { y: '105%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: Math.min(idx * 0.045, 0.45),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`inline-block ${
                      word.toLowerCase().includes('clarity,') || word.toLowerCase().includes('purpose.')
                        ? 'italic font-normal studio-accent-text'
                        : ''
                    }`}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={a11y.reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 md:mt-8 text-lg sm:text-xl md:text-2xl text-neutral-700 dark:text-neutral-300 max-w-2xl leading-relaxed font-normal"
            >
              {PORTFOLIO_PROFILE.heroSupporting}
            </motion.p>

            {/* Primary & Secondary CTAs + Resume */}
            <motion.div
              initial={a11y.reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-8 md:mt-10 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <button
                type="button"
                data-cursor="explore"
                onClick={() => scrollTo('work')}
                className="studio-btn inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 bg-charcoal-900 dark:bg-white text-white dark:text-charcoal-950 font-bold text-xs sm:text-sm tracking-[0.14em] uppercase hover:opacity-90 transition-opacity cursor-pointer shadow-lg"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                data-cursor="open"
                onClick={() => scrollTo('contact')}
                className="studio-btn inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 border border-black/20 dark:border-white/25 text-charcoal-900 dark:text-white font-bold text-xs sm:text-sm tracking-[0.14em] uppercase hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <span>Let's Connect</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                data-cursor="open"
                onClick={() => setIsResumeOpen(true)}
                className="studio-btn inline-flex items-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-mono uppercase tracking-wider text-neutral-700 dark:text-neutral-300 hover:text-charcoal-900 dark:hover:text-white underline underline-offset-4 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column: Adaptive Visitor Mode Selector + Verified Studio Snapshot */}
          <motion.div
            initial={a11y.reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35 }}
            className="lg:col-span-4 space-y-5"
          >
            <div className="studio-card studio-contrast-surface p-5 bg-white/75 dark:bg-charcoal-800/75 border border-black/10 dark:border-white/10 backdrop-blur-md">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
                  Adaptive Perspective
                </span>
                <span className="text-[11px] font-mono text-neutral-500">Session Saved</span>
              </div>

              <div className="grid grid-cols-1 gap-2" role="group" aria-label="Select Visitor Mode">
                {(['recruiter', 'designer', 'explorer'] as VisitorMode[]).map((modeKey) => {
                  const cfg = MODE_DESCRIPTIONS[modeKey];
                  const active = visitorMode === modeKey;
                  return (
                    <button
                      key={modeKey}
                      type="button"
                      onClick={() => setVisitorMode(modeKey)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer ${
                        active
                          ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 border-transparent shadow-sm'
                          : 'bg-transparent border-black/10 dark:border-white/10 text-charcoal-900 dark:text-neutral-200 hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-xs font-bold tracking-wider">
                        <span>
                          {cfg.num} — {cfg.label}
                        </span>
                        {active && <span className="text-[10px] opacity-75">ACTIVE</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {MODE_DESCRIPTIONS[visitorMode].focus}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Verified Telemetry-Free Facts Strip */}
        <div className="mt-10 md:mt-14 pt-6 border-t border-black/10 dark:border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {PORTFOLIO_PROFILE.stats.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold font-display text-charcoal-900 dark:text-white tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs text-neutral-600 dark:text-neutral-400 leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between pt-4 text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
        <span>{PORTFOLIO_PROFILE.quote}</span>
        <button
          type="button"
          onClick={() => scrollTo('work')}
          className="inline-flex items-center gap-2 hover:text-charcoal-900 dark:hover:text-white transition-colors cursor-pointer"
        >
          <span>Scroll</span>
          <motion.span
            animate={a11y.reducedMotion ? {} : { y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.span>
        </button>
      </div>
    </section>
  );
};

export default Hero;
