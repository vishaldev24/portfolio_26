import React from 'react';
import { ShieldCheck, Layers, Accessibility, Code2 } from 'lucide-react';

const WhyHireMe: React.FC = () => {
  const points = [
    {
      icon: <ShieldCheck className="w-6 h-6 studio-accent-text" />,
      title: 'Zero-Error Discipline',
      description:
        '3 years in QA leadership for Samsung, OnePlus, and Nokia. I design edge cases, error states, and empty states early.',
    },
    {
      icon: <Layers className="w-6 h-6 studio-accent-text" />,
      title: 'Token-First Systems',
      description:
        'Design systems with 62+ Figma variables and 2,244+ token bindings structured for clean developer handoff.',
    },
    {
      icon: <Accessibility className="w-6 h-6 studio-accent-text" />,
      title: 'Accessibility by Default',
      description:
        'WCAG 2.2 AA practitioner with a 98/100 Lighthouse score on the Aurakshan live prototype.',
    },
    {
      icon: <Code2 className="w-6 h-6 studio-accent-text" />,
      title: 'Frontend-Aware',
      description:
        'HTML, CSS, Tailwind CSS, React, and GitHub. Handoffs match real component layout constraints.',
    },
  ];

  return (
    <section className="w-full py-20 md:py-24 px-4 sm:px-6 md:px-10 lg:px-16 bg-paper-100 dark:bg-charcoal-950 border-b border-black/10 dark:border-white/10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="pb-8 mb-10 border-b border-black/10 dark:border-white/10">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500 block mb-2">
            Value Proposition
          </span>
          <h2 className="studio-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 dark:text-white tracking-tight">
            What Makes Me Different
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {points.map((point) => (
            <div
              key={point.title}
              className="studio-card p-6 bg-white dark:bg-charcoal-900 border border-black/10 dark:border-white/10 space-y-4"
            >
              <div>{point.icon}</div>
              <h3 className="text-lg font-bold text-charcoal-900 dark:text-white">{point.title}</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyHireMe;
