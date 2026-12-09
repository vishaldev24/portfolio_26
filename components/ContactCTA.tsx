import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Globe, Copy, Check, FileText, Zap } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { useStudio } from '../context/StudioContext';

const ContactCTA: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const { setIsResumeOpen } = useStudio();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="w-full py-20 md:py-28 px-4 sm:px-6 md:px-10 lg:px-16 bg-charcoal-950 text-white transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10 items-end">
          <div className="lg:col-span-8">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-blue-400 block mb-3">
              Open for Associate / Junior Product Designer Roles
            </span>
            <h2 className="studio-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              Let's Design Something Meaningful.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
              {PORTFOLIO_PROFILE.location}. {PORTFOLIO_PROFILE.availability}. Looking for a product team that values clarity, research rigor, design systems, and products that do not break.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="studio-btn inline-flex items-center gap-2 px-5 py-3 bg-white text-charcoal-950 font-bold text-xs uppercase tracking-wider cursor-pointer hover:opacity-90"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsResumeOpen(true)}
              className="studio-btn inline-flex items-center gap-2 px-5 py-3 border border-white/25 text-white font-bold text-xs uppercase tracking-wider cursor-pointer hover:bg-white/10"
            >
              <FileText className="w-4 h-4" />
              <span>Resume PDF</span>
            </button>
          </div>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-10">
          <a
            href={`mailto:${PORTFOLIO_PROFILE.email}`}
            className="p-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/30 transition-colors"
          >
            <Mail className="w-4 h-4 text-blue-400 mb-2" />
            <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Email</p>
            <p className="text-xs sm:text-sm font-semibold text-white truncate mt-0.5">
              {PORTFOLIO_PROFILE.email}
            </p>
          </a>

          <a
            href="tel:+916303204956"
            className="p-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/30 transition-colors"
          >
            <Phone className="w-4 h-4 text-blue-400 mb-2" />
            <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Phone</p>
            <p className="text-xs sm:text-sm font-semibold text-white truncate mt-0.5">
              {PORTFOLIO_PROFILE.phone}
            </p>
          </a>

          <a
            href={PORTFOLIO_PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/30 transition-colors"
          >
            <Linkedin className="w-4 h-4 text-blue-400 mb-2" />
            <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">LinkedIn</p>
            <p className="text-xs sm:text-sm font-semibold text-white truncate mt-0.5">
              vishal-rathod-productdesigner
            </p>
          </a>

          <a
            href={PORTFOLIO_PROFILE.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-white/30 transition-colors"
          >
            <Globe className="w-4 h-4 text-blue-400 mb-2" />
            <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Portfolio</p>
            <p className="text-xs sm:text-sm font-semibold text-white truncate mt-0.5">
              portfolio-26-azure-five.vercel.app
            </p>
          </a>

          <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
            <Zap className="w-4 h-4 text-emerald-400 mb-2" />
            <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Availability</p>
            <p className="text-xs sm:text-sm font-semibold text-white truncate mt-0.5">
              {PORTFOLIO_PROFILE.availability}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-neutral-500">
          <span>© 2027 Vishal Rathod · Product Design Studio</span>
          <span>Press Cmd/Ctrl + K anywhere to jump across case studies & labs</span>
        </div>
      </div>
    </footer>
  );
};

export default ContactCTA;
