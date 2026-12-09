import React from 'react';
import { SKILLS_MATRIX } from '../data/portfolioData';

const SkillsGrid: React.FC = () => {
  return (
    <section
      id="skills"
      className="w-full py-20 md:py-24 px-4 sm:px-6 md:px-10 lg:px-16 bg-paper-200 dark:bg-charcoal-900 border-b border-black/10 dark:border-white/10 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <div className="pb-8 mb-10 border-b border-black/10 dark:border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500 block mb-2">
              Core Capabilities
            </span>
            <h2 className="studio-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 dark:text-white tracking-tight">
              Tools & Skills
            </h2>
          </div>
          <p className="text-xs font-mono text-neutral-500">
            Figma · Design Tokens · WCAG 2.2 AA · React & Tailwind · Google Analytics
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILLS_MATRIX.map((category) => (
            <div
              key={category.title}
              className="studio-card p-6 bg-white dark:bg-charcoal-800 border border-black/10 dark:border-white/10"
            >
              <h3 className="text-xs font-mono uppercase tracking-widest studio-accent-text font-bold mb-5">
                {category.title}
              </h3>
              <ul className="space-y-2.5">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="text-sm text-charcoal-900 dark:text-neutral-200 font-medium leading-snug"
                  >
                    · {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsGrid;
