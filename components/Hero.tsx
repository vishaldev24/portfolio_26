
import React, { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, Hexagon, Cpu, Download, ExternalLink, X, FileText } from 'lucide-react';
import HeroParticles from './ui/HeroParticles';
import Magnetic from './ui/Magnetic';
import AvailabilityBadge from './AvailabilityBadge';
import gsap from 'gsap';

const RESUME_PDF_URL = '/assets/aistudio/vishal_rathod_2k26R_1204ed82.pdf';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    if (!isResumeOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsResumeOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isResumeOpen]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      setMousePosition({ x: mouseX, y: mouseY });
    }
  };

  const titleVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.05 }
    }
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      tl.from(".hero-badge", {
        y: -20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      }, 0.2)
      .from(".hero-role-item", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
      }, 0.4)
      .from(".hero-desc", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.4")
      .from(".hero-cta", {
        scale: 0.9,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(1.7)"
      }, "-=0.2")
      .from(".floating-artifact", {
        opacity: 0,
        scale: 0,
        duration: 1.5,
        stagger: 0.1,
        ease: "elastic.out(1, 0.5)"
      }, "-=1.2");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="hero-section" 
      ref={containerRef} 
      onMouseMove={handleMouseMove}
      className="relative min-h-[90vh] md:min-h-screen w-full flex flex-col justify-center items-center px-4 md:px-12 lg:px-24 pt-24 md:pt-0 text-center selection:bg-charcoal-900 selection:text-white dark:selection:bg-white dark:selection:text-charcoal-900"
    >
      
      <HeroParticles />

      {/* Floating Artifacts - Static spatial elements */}
      <div className="floating-artifact absolute top-[15%] left-[10%] text-blue-500/10 dark:text-blue-400/20 blur-[1px] hidden lg:block">
        <Hexagon size={120} strokeWidth={0.5} />
      </div>
      <div className="floating-artifact absolute bottom-[20%] right-[10%] text-indigo-500/10 dark:text-indigo-400/20 blur-[1px] hidden lg:block">
        <Cpu size={160} strokeWidth={0.5} />
      </div>

      <div className="relative z-10 w-full flex flex-col items-center">
        
        {/* Cursor Glow Effect - Only visible on desktops */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-0 dark:opacity-40 transition-opacity duration-1000 hidden md:block"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(79, 70, 229, 0.08), transparent 40%)`
          }}
        />

        {/* Status Badge */}
        <div className="hero-badge mb-6 md:mb-8">
            <div className="inline-flex items-center gap-2 md:gap-3 px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-black/5 dark:border-white/10 bg-white/40 dark:bg-white/5 backdrop-blur-md shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-[9px] md:text-xs font-mono uppercase tracking-[0.2em] text-neutral-600 dark:text-neutral-400 whitespace-nowrap">Available Immediately</span>
            </div>
        </div>

         {/* Name - Static Architectural Design - Fluid Sizing */}
        <div className="flex flex-col items-center justify-center mb-8 md:mb-16 pointer-events-none select-none w-full max-w-[95vw]">
           <motion.h1 
             variants={titleVariants}
             initial="hidden"
             animate="visible"
             className="font-display font-extrabold text-[clamp(4rem,18vw,14rem)] md:text-[12vw] tracking-[-0.05em] text-charcoal-900 dark:text-white leading-[0.8] z-10"
           >
              {"VISHAL".split("").map((l, i) => (
                <motion.span variants={letterVariants} key={i} className="inline-block">{l}</motion.span>
              ))}
           </motion.h1>
           <div className="flex items-center gap-2 md:gap-8 w-full px-2">
              <div className="flex-grow h-[1px] bg-charcoal-900/10 dark:bg-white/10 hidden sm:block" />
              <motion.h1 
                variants={titleVariants}
                initial="hidden"
                animate="visible"
                className="font-display font-extrabold text-[clamp(3rem,12vw,10rem)] md:text-[8vw] tracking-[0.1em] md:tracking-[0.15em] leading-[1] z-10 text-transparent mx-auto"
                style={{ WebkitTextStroke: '1px rgba(0,0,0,0.2)', MozTextStroke: '1px rgba(0,0,0,0.2)' }}
              >
                 {"RATHOD".split("").map((l, i) => (
                    <motion.span variants={letterVariants} key={i} className="inline-block">
                        <span className="dark:hidden">{l}</span>
                        <span className="hidden dark:inline" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>{l}</span>
                    </motion.span>
                 ))}
              </motion.h1>
              <div className="flex-grow h-[1px] bg-charcoal-900/10 dark:bg-white/10 hidden sm:block" />
           </div>
        </div>

        {/* Headline Section */}
        <div className="hero-role-wrapper max-w-4xl mx-auto mb-10 md:mb-16">
           <div className="hero-role-item overflow-hidden px-4">
              <h2 className="font-serif text-2xl md:text-5xl lg:text-6xl font-extrabold text-charcoal-900 dark:text-white leading-[1.1] tracking-tight">
                Product Designer | UI/UX · Design Systems · Accessibility · Frontend-Aware
              </h2>
           </div>
        </div>

         {/* Subtext Section */}
        <div className="hero-desc max-w-3xl mx-auto text-center mb-12 md:mb-16 px-6">
            <AvailabilityBadge />
            
            <blockquote className="text-xl md:text-2xl font-serif text-charcoal-900 dark:text-white leading-relaxed italic mb-8 border-l-4 border-blue-500 pl-6 text-left max-w-2xl mx-auto">
                "I don't just design what looks good. I design what doesn't break."
            </blockquote>
            
            <p className="text-base md:text-lg font-normal text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl mx-auto">
               3 years of QA leadership for Samsung, OnePlus, and Nokia taught me zero-error discipline. Now I build end-to-end digital products with token-first design systems, WCAG 2.2 AA accessibility, and dev-ready handoffs. Frontend-aware (React, Tailwind).
            </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-12 w-full max-w-6xl px-4">
          {[
            { label: "End-to-End Product Design Case Studies", value: "3", icon: "🚀" },
            { label: "System Screens", value: "85+", icon: "🎨" },
            { label: "Lighthouse Score", value: "98", icon: "⚡" },
            { label: "Token Bindings", value: "2.2k+", icon: "🔗" }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center p-6 rounded-2xl bg-white/50 dark:bg-white/5 border border-neutral-200 dark:border-neutral-800 hover:border-blue-300 dark:hover:border-blue-700 transition-colors shadow-sm">
              <span className="text-2xl mb-2">{stat.icon}</span>
              <span className="text-3xl md:text-4xl font-extrabold text-charcoal-900 dark:text-white">{stat.value}</span>
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mt-2 text-center">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="hero-cta pb-8 md:pb-0 flex items-center justify-center gap-4">
            <Magnetic strength={0.2}>
              <a 
                href="#work"
                className="group inline-flex items-center gap-3 px-6 md:px-8 py-3.5 md:py-4 bg-charcoal-900 dark:bg-white text-white dark:text-black rounded-full text-base md:text-lg font-bold tracking-tight hover:scale-105 transition-all duration-300 shadow-xl border border-transparent hover:border-blue-500/30"
              >
                Selected Works
                <ArrowDownRight className="w-5 h-5 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={() => setIsResumeOpen(true)}
                className="group inline-flex items-center gap-3 px-6 md:px-8 py-3.5 md:py-4 bg-transparent text-charcoal-900 dark:text-white rounded-full text-base md:text-lg font-bold tracking-tight hover:scale-105 transition-all duration-300 shadow-none border border-neutral-300 dark:border-white/20 cursor-pointer"
              >
                Download Resume
              </button>
            </Magnetic>
        </div>
      </div>

      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {isResumeOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsResumeOpen(false)}
              className="fixed inset-0 z-[200] flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 md:p-6"
              role="dialog"
              aria-modal="true"
              aria-label="Vishal Rathod Resume"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-5xl h-[88vh] flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-charcoal-900 border border-black/10 dark:border-white/10 shadow-2xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 md:px-6 py-3.5 border-b border-black/10 dark:border-white/10 bg-paper-100 dark:bg-charcoal-950">
                  <div className="flex items-center gap-2.5 text-charcoal-900 dark:text-white">
                    <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <span className="font-bold text-sm md:text-base">Vishal Rathod — Resume</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={RESUME_PDF_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs md:text-sm font-semibold text-charcoal-900 dark:text-white border border-black/15 dark:border-white/20 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="hidden sm:inline">Open in Tab</span>
                    </a>
                    <a
                      href={RESUME_PDF_URL}
                      download="Vishal_Rathod_Resume.pdf"
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs md:text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-sm"
                    >
                      <Download className="w-4 h-4" />
                      Download PDF
                    </a>
                    <button
                      type="button"
                      onClick={() => setIsResumeOpen(false)}
                      aria-label="Close resume viewer"
                      className="p-1.5 rounded-full text-neutral-600 dark:text-neutral-300 hover:bg-black/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="flex-1 w-full bg-neutral-100 dark:bg-neutral-900">
                  <iframe
                    src={`${RESUME_PDF_URL}#view=FitH`}
                    title="Vishal Rathod Resume PDF"
                    className="w-full h-full border-0"
                  />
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

export default Hero;
