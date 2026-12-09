import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Layers, Accessibility, Code2 } from 'lucide-react';
import SpatialCard from './ui/SpatialCard';

const WhyHireMe: React.FC = () => {
  const points = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-blue-500" />,
      title: "Zero-Error Discipline",
      description: "3 years in QA leadership for Samsung, OnePlus, Nokia. I design edge cases, error states, and empty states most designers miss."
    },
    {
      icon: <Layers className="w-8 h-8 text-indigo-500" />,
      title: "Token-First Systems",
      description: "I build design systems with 62+ variables and 2,244+ token bindings. Scalable. Maintainable. Dev-handoff ready."
    },
    {
      icon: <Accessibility className="w-8 h-8 text-emerald-500" />,
      title: "Accessibility by Default",
      description: "WCAG 2.2 AA practitioner. 98/100 Lighthouse score. Not an afterthought — baked into every decision."
    },
    {
      icon: <Code2 className="w-8 h-8 text-orange-500" />,
      title: "Frontend-Aware",
      description: "React, Tailwind CSS, GitHub. I prototype in code when needed. My handoffs don't get lost in translation."
    }
  ];

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 md:px-12 bg-neutral-50 dark:bg-charcoal-950 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-charcoal-900 dark:text-white mb-4">
            What Makes Me Different
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
          {points.map((point, i) => (
            <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
            >
              <SpatialCard
                intensity={6}
                className="p-6 sm:p-8 rounded-2xl md:rounded-3xl bg-white dark:bg-charcoal-900 border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-xl hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="mb-5 md:mb-6">{point.icon}</div>
                <h3 className="text-lg md:text-xl font-bold text-charcoal-900 dark:text-white mb-2.5 md:mb-3">{point.title}</h3>
                <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">{point.description}</p>
              </SpatialCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyHireMe;
