import React, { useState, Suspense, lazy } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Box, LayoutGrid, X, ExternalLink, Layers } from 'lucide-react';
import { PROJECTS, type StudioProject } from '../data/portfolioData';
import { useStudio } from '../context/StudioContext';

const SpatialGallery = lazy(() => import('./SpatialGallery'));

type FilterCategory = 'All' | 'Fintech' | 'AI' | 'Spatial UI' | 'Systems';

const FILTER_CATEGORIES: FilterCategory[] = ['All', 'Fintech', 'AI', 'Spatial UI', 'Systems'];

const ProjectPreviewVisual: React.FC<{ project: StudioProject }> = ({ project }) => {
  if (project.id === 'tarang') {
    return (
      <div className="mt-5 p-4 rounded-xl bg-black/30 border border-white/15 grid grid-cols-3 gap-2 text-[10px] font-mono text-white/85">
        <div className="p-2 rounded bg-white/10">Intent: Learn</div>
        <div className="p-2 rounded bg-blue-500/30 border border-blue-400/40">Shield: Active</div>
        <div className="p-2 rounded bg-emerald-500/20">Calm Mode</div>
      </div>
    );
  }
  if (project.id === 'aurakshan') {
    return (
      <div className="mt-5 p-4 rounded-xl bg-black/30 border border-white/15 flex items-center justify-between text-[10px] font-mono text-white/85">
        <span>32 High-Stress Screens</span>
        <span className="px-2 py-0.5 rounded bg-indigo-500/30 border border-indigo-400/40">12s Cancel Buffer</span>
      </div>
    );
  }
  if (project.id === 'repairo') {
    return (
      <div className="mt-5 p-4 rounded-xl bg-black/30 border border-white/15 flex items-center justify-between text-[10px] font-mono text-white/85">
        <span>62 Figma Variables</span>
        <span className="px-2 py-0.5 rounded bg-sky-500/30 border border-sky-400/40">2,244+ Token Bindings</span>
      </div>
    );
  }
  if (project.id === 'meridian') {
    return (
      <div className="mt-5 p-4 rounded-xl bg-black/30 border border-white/15 grid grid-cols-4 gap-1.5 text-center text-[10px] font-mono text-white/90">
        <div className="p-1.5 rounded bg-teal-500/20">98 Perf</div>
        <div className="p-1.5 rounded bg-teal-500/20">94 A11y</div>
        <div className="p-1.5 rounded bg-teal-500/20">100 BP</div>
        <div className="p-1.5 rounded bg-teal-500/20">100 SEO</div>
      </div>
    );
  }
  return (
    <div className="mt-5 p-4 rounded-xl bg-black/30 border border-white/15 flex items-center justify-between text-[10px] font-mono text-white/85">
      <span>Deepfake & Abuse Reporting</span>
      <span className="px-2 py-0.5 rounded bg-purple-500/30 border border-purple-400/40">Aurakshan Module</span>
    </div>
  );
};

const BentoGrid: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [viewMode, setViewMode] = useState<'editorial' | 'spatial'>('editorial');
  const [selectedProject, setSelectedProject] = useState<StudioProject | null>(null);
  const { a11y } = useStudio();

  const visibleProjects = PROJECTS.filter(
    (p) => activeFilter === 'All' || p.filterTags.includes(activeFilter)
  );

  return (
    <section
      id="work"
      className="w-full py-20 md:py-28 px-4 sm:px-6 md:px-10 lg:px-16 bg-paper-200 dark:bg-charcoal-900 border-b border-black/10 dark:border-white/10 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-8 border-b border-black/10 dark:border-white/10">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500 block mb-2">
              01 · Interactive Project Gallery
            </span>
            <h2 className="studio-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 dark:text-white tracking-tight">
              Selected Works
            </h2>
          </div>

          {/* Filter + Spatial Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-black/10 dark:border-white/10"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {FILTER_CATEGORIES.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(category)}
                    className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'text-white dark:text-charcoal-950 font-semibold'
                        : 'text-neutral-600 dark:text-neutral-400 hover:text-charcoal-900 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="bentoFilterPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-charcoal-900 dark:bg-white shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center p-1 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-black/10 dark:border-white/10">
              <button
                type="button"
                onClick={() => setViewMode('editorial')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono cursor-pointer transition-colors ${
                  viewMode === 'editorial'
                    ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 font-bold'
                    : 'text-neutral-600 dark:text-neutral-400'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Editorial</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('spatial')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono cursor-pointer transition-colors ${
                  viewMode === 'spatial'
                    ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 font-bold'
                    : 'text-neutral-600 dark:text-neutral-400'
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                <span>3D Exhibition</span>
              </button>
            </div>
          </div>
        </div>

        {/* Spatial Toggle or Asymmetrical Editorial Grid */}
        {viewMode === 'spatial' ? (
          <Suspense
            fallback={
              <div className="h-[420px] rounded-2xl border border-black/10 dark:border-white/10 flex items-center justify-center font-mono text-xs text-neutral-500">
                Loading Spatial Exhibition...
              </div>
            }
          >
            <SpatialGallery projects={visibleProjects} onSelectProject={setSelectedProject} />
          </Suspense>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, idx) => {
                const spanClass =
                  visibleProjects.length === 1
                    ? 'md:col-span-12'
                    : idx === 0
                    ? 'md:col-span-7'
                    : idx === 1
                    ? 'md:col-span-5'
                    : idx === 2
                    ? 'md:col-span-5'
                    : idx === 3
                    ? 'md:col-span-7'
                    : 'md:col-span-12';

                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={a11y.reducedMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={a11y.reducedMotion ? undefined : { y: -4 }}
                    data-cursor="view"
                    onClick={() => setSelectedProject(project)}
                    className={`${spanClass} studio-card studio-contrast-surface group relative overflow-hidden bg-charcoal-950 text-white border border-white/10 hover:border-white/30 transition-colors cursor-pointer flex flex-col justify-between p-6 sm:p-8 min-h-[380px]`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-20 group-hover:opacity-35 transition-opacity"
                      style={{
                        background: `radial-gradient(480px circle at 90% 10%, ${project.accentColor}44, transparent 60%)`,
                      }}
                    />

                    {/* Card Top Metadata */}
                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        {project.logoUrl ? (
                          <img
                            src={project.logoUrl}
                            alt={`${project.title} emblem`}
                            className="w-11 h-11 rounded-lg object-cover bg-white/10 p-1"
                          />
                        ) : (
                          <div
                            className="w-11 h-11 rounded-lg flex items-center justify-center font-mono text-sm font-bold border border-white/20"
                            style={{ backgroundColor: `${project.accentColor}30` }}
                          >
                            {project.index}
                          </div>
                        )}
                        <div>
                          <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                            {project.index} · {project.category} · {project.timeline}
                          </span>
                          <p className="text-xs text-neutral-300 mt-0.5">
                            {project.role} · {project.status}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-neutral-300 group-hover:text-white shrink-0">
                        <span>Inspect</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    {/* Card Body */}
                    <div className="relative z-10 mt-6">
                      <h3 className="studio-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-neutral-300">{project.subtitle}</p>
                      <p className="mt-3 text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-xl">
                        {project.summary}
                      </p>

                      <ProjectPreviewVisual project={project} />
                    </div>

                    {/* Card Footer Actions */}
                    <div
                      className="relative z-10 mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="text-[11px] font-mono text-neutral-400">
                        {project.interactionHint}
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="studio-btn px-3.5 py-1.5 bg-white text-charcoal-950 text-xs font-bold hover:opacity-90 cursor-pointer"
                        >
                          Case Overview
                        </button>
                        {project.caseStudyUrl && (
                          <a
                            href={project.caseStudyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="studio-btn inline-flex items-center gap-1 px-3 py-1.5 border border-white/25 text-white text-xs font-medium hover:bg-white/10"
                          >
                            <span>Full Case Study</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {project.prototypeUrl && (
                          <a
                            href={project.prototypeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="studio-btn inline-flex items-center gap-1 px-3 py-1.5 text-white text-xs font-bold"
                            style={{ backgroundColor: project.accentColor }}
                          >
                            <span>{project.id === 'meridian' ? 'Live Demo' : 'Live Prototype'}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Shared Case Study Reader Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 z-[220] bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
                role="dialog"
                aria-modal="true"
                aria-label={`${selectedProject.title} Case Study`}
              >
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl bg-white dark:bg-charcoal-900 border border-black/15 dark:border-white/15 shadow-2xl overflow-hidden"
                >
                  <div className="px-6 py-4 border-b border-black/10 dark:border-white/10 flex items-center justify-between gap-4 bg-paper-100 dark:bg-charcoal-950">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950">
                        {selectedProject.index}
                      </span>
                      <div>
                        <h3 className="font-bold text-base text-charcoal-900 dark:text-white">
                          {selectedProject.title} — {selectedProject.role}
                        </h3>
                        <p className="text-[11px] font-mono text-neutral-500">
                          {selectedProject.category} · {selectedProject.timeline} · {selectedProject.status}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-black/15 dark:border-white/20 text-xs font-mono text-charcoal-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Return to Work</span>
                    </button>
                  </div>

                  <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                    <div>
                      <p className="text-lg font-medium text-charcoal-900 dark:text-white leading-relaxed">
                        {selectedProject.summary}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-paper-100 dark:bg-charcoal-800/70">
                        <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                          Problem Framed
                        </p>
                        <p className="text-xs sm:text-sm text-charcoal-900 dark:text-neutral-200 leading-relaxed">
                          {selectedProject.problem}
                        </p>
                      </div>
                      <div className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-paper-100 dark:bg-charcoal-800/70">
                        <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                          Design Solution
                        </p>
                        <p className="text-xs sm:text-sm text-charcoal-900 dark:text-neutral-200 leading-relaxed">
                          {selectedProject.solution}
                        </p>
                      </div>
                      <div className="p-4 rounded-xl border border-black/10 dark:border-white/10 bg-paper-100 dark:bg-charcoal-800/70">
                        <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                          Verified Artifacts & Scores
                        </p>
                        <p className="text-xs sm:text-sm text-charcoal-900 dark:text-neutral-200 leading-relaxed">
                          {selectedProject.impact}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {selectedProject.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-md border border-black/10 dark:border-white/15 text-xs font-mono text-neutral-700 dark:text-neutral-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {selectedProject.id === 'tarang' && (
                      <div className="p-4 rounded-xl border border-blue-500/30 bg-blue-500/5 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs font-medium text-charcoal-900 dark:text-white">
                          <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                          <span>Want to test Tarang live? Open the Problem vs Solution Simulator below.</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedProject(null);
                            setTimeout(() => {
                              document.getElementById('tarang-experience')?.scrollIntoView({ behavior: 'smooth' });
                            }, 80);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold cursor-pointer"
                        >
                          Launch Simulator
                        </button>
                      </div>
                    )}

                    <div className="pt-4 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center gap-3">
                      {selectedProject.caseStudyUrl && (
                        <a
                          href={selectedProject.caseStudyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="studio-btn inline-flex items-center gap-2 px-5 py-2.5 bg-charcoal-900 dark:bg-white text-white dark:text-charcoal-950 text-xs font-bold uppercase tracking-wider"
                        >
                          <span>Read External Case Study</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {selectedProject.prototypeUrl && (
                        <a
                          href={selectedProject.prototypeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="studio-btn inline-flex items-center gap-2 px-5 py-2.5 text-white text-xs font-bold uppercase tracking-wider"
                          style={{ backgroundColor: selectedProject.accentColor }}
                        >
                          <span>{selectedProject.id === 'meridian' ? 'Open Live Demo' : 'Open Interactive Prototype'}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};

export default BentoGrid;
