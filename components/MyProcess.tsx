import React from 'react';

const MyProcess: React.FC = () => {
  const steps = [
    {
      title: 'Discover',
      description: 'Informal user conversations, empathy mapping, and structured problem audits before opening Figma.',
    },
    {
      title: 'Define',
      description: 'User flows, information architecture, and edge-case matrices before high-fidelity polish.',
    },
    {
      title: 'Design',
      description: 'Token-first systems from day one with WCAG 2.2 AA contrast and legible hierarchy built in.',
    },
    {
      title: 'Validate',
      description: 'Small-scale usability checks with Maze, automated Lighthouse audits, and transparent documented pivots.',
    },
    {
      title: 'Handoff',
      description: 'Figma Dev Mode files with token-referenced fills, Auto Layout frames, and annotated interaction specs.',
    },
    {
      title: 'Ship',
      description: 'Frontend-aware prototyping in React, Tailwind, and rapid AI-assisted sprints checked against sources.',
    },
  ];

  return (
    <section className="w-full py-20 md:py-24 px-4 sm:px-6 md:px-10 lg:px-16 bg-paper-200 dark:bg-charcoal-900 border-b border-black/10 dark:border-white/10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="pb-8 mb-10 border-b border-black/10 dark:border-white/10">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500 block mb-2">
            Methodology
          </span>
          <h2 className="studio-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 dark:text-white tracking-tight">
            My Approach
          </h2>
          <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            Research first. Systems always.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="studio-card p-6 bg-white dark:bg-charcoal-800 border border-black/10 dark:border-white/10 space-y-3"
            >
              <span className="inline-block text-xs font-mono font-bold studio-accent-text">
                0{i + 1} · {step.title.toUpperCase()}
              </span>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MyProcess;
