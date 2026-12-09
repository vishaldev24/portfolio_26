import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, ExternalLink, Download, X } from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { RESUME_PDF_URL } from '../data/portfolioData';

const ResumeModal: React.FC = () => {
  const { isResumeOpen, setIsResumeOpen } = useStudio();

  useEffect(() => {
    if (!isResumeOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsResumeOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isResumeOpen, setIsResumeOpen]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isResumeOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsResumeOpen(false)}
          className="fixed inset-0 z-[220] flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Vishal Rathod Resume PDF"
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
                <span className="font-bold text-sm md:text-base">Vishal Rathod — Resume (2026)</span>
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
  );
};

export default ResumeModal;
