import React, { useState } from 'react';
import { Send, ArrowUpRight, SearchCheck } from 'lucide-react';

const SUGGESTED_QUESTIONS = [
  'Why did Aurakshan pivot away from always-on AI tracking?',
  'How did Vishal design Repairo for low-literacy workers?',
  'How does Vishal’s 3-year QA leadership shape his UX process?',
  'What is included in Tarang’s Shield & Calm Mode architecture?',
];

interface AssistantReply {
  mode: 'gemini-live' | 'knowledge-index';
  answer: string;
  sectionLinks: Array<{ label: string; href: string }>;
}

const AskPortfolio: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [reply, setReply] = useState<AssistantReply>({
    mode: 'knowledge-index',
    answer:
      'Ask any question about Vishal’s verified projects (Tarang, Aurakshan & Drishti, Repairo, Meridian), his 3+ years of manufacturing QA leadership at Radiant Appliances, his design tokens, or availability.',
    sectionLinks: [
      { label: 'Selected Work', href: '#work' },
      { label: 'Career Timeline', href: '#about' },
      { label: 'Contact', href: '#contact' },
    ],
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const askQuestion = async (qText: string) => {
    const trimmed = qText.trim();
    if (!trimmed) return;
    setLoading(true);
    setErrorMsg(null);
    setQuestion(trimmed);

    try {
      const res = await fetch('/api/ask-portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed }),
      });

      if (!res.ok) {
        throw new Error('Could not retrieve answer right now.');
      }

      const data = (await res.json()) as AssistantReply;
      setReply(data);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to reach portfolio index right now.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    askQuestion(question);
  };

  const handleJump = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="ask-portfolio"
      className="w-full py-20 md:py-28 px-4 sm:px-6 md:px-10 lg:px-16 bg-paper-200 dark:bg-charcoal-900 border-b border-black/10 dark:border-white/10 transition-colors duration-500"
    >
      <div className="max-w-5xl mx-auto">
        <div className="pb-8 mb-8 border-b border-black/10 dark:border-white/10">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500 block mb-2">
            Grounded Portfolio Explorer
          </span>
          <h2 className="studio-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 dark:text-white tracking-tight">
            Ask My Portfolio.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
            Query verified case studies, design-system metrics, QA background, and role fit directly—with instant deep links to supporting sections.
          </p>
        </div>

        <div className="studio-card p-6 sm:p-8 bg-white dark:bg-charcoal-800 border border-black/10 dark:border-white/10 space-y-6">
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_QUESTIONS.map((sq) => (
              <button
                key={sq}
                type="button"
                onClick={() => askQuestion(sq)}
                className="px-3 py-1.5 rounded-lg border border-black/10 dark:border-white/15 text-xs text-charcoal-900 dark:text-neutral-200 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer text-left"
              >
                {sq}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask about Tarang, Aurakshan, Repairo, Meridian, QA background..."
              aria-label="Ask a question about Vishal Rathod's portfolio"
              className="flex-1 px-4 py-3 rounded-xl border border-black/15 dark:border-white/20 bg-paper-100 dark:bg-charcoal-950 text-sm text-charcoal-900 dark:text-white placeholder:text-neutral-400"
            />
            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="studio-btn inline-flex items-center justify-center gap-2 px-6 py-3 bg-charcoal-900 dark:bg-white text-white dark:text-charcoal-950 text-xs font-bold uppercase tracking-wider disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{loading ? 'Searching...' : 'Ask'}</span>
            </button>
          </form>

          {errorMsg && (
            <p className="text-xs font-mono text-red-600 dark:text-red-400">{errorMsg}</p>
          )}

          {/* Grounded Reply Box */}
          <div className="p-5 rounded-xl bg-paper-100 dark:bg-charcoal-900/80 border border-black/10 dark:border-white/10 space-y-4">
            <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider text-neutral-500">
              <span className="inline-flex items-center gap-1.5">
                <SearchCheck className="w-3.5 h-3.5 studio-accent-text" />
                {reply.mode === 'gemini-live'
                  ? 'Grounded Gemini Portfolio Response'
                  : 'Verified Portfolio Knowledge Index'}
              </span>
              <span>Strictly Verified Facts</span>
            </div>

            <p className="text-sm sm:text-base text-charcoal-900 dark:text-neutral-100 leading-relaxed">
              {reply.answer}
            </p>

            {reply.sectionLinks.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2 border-t border-black/5 dark:border-white/10">
                {reply.sectionLinks.map((lnk) => (
                  <button
                    key={lnk.href}
                    type="button"
                    onClick={() => handleJump(lnk.href)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-black/10 dark:border-white/15 text-xs font-mono text-charcoal-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                  >
                    <span>{lnk.label}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AskPortfolio;
