import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { VisitorMode } from '../data/portfolioData';

export interface DesignSystemTokens {
  fontFamily: 'editorial' | 'swiss' | 'mono';
  fontScale: number; // 0.9 to 1.15
  fontWeightBias: 'regular' | 'bold';
  lineHeight: number; // 1.4 to 1.85
  accentColor: string;
  secondaryAccent: string;
  spacingDensity: 'compact' | 'balanced' | 'spacious';
  cardRadius: number; // 8 to 28
  btnRadius: number; // 4 to 999
  borderWidth: number; // 1 to 2
  motionLevel: 'minimal' | 'balanced' | 'expressive';
}

export interface AccessibilitySettings {
  textSize: 90 | 100 | 115;
  highContrast: boolean;
  reducedMotion: boolean;
  increasedSpacing: boolean;
  readingWidth: boolean;
  disableDecorations: boolean;
}

export const DEFAULT_TOKENS: DesignSystemTokens = {
  fontFamily: 'editorial',
  fontScale: 1,
  fontWeightBias: 'regular',
  lineHeight: 1.6,
  accentColor: '#2563EB',
  secondaryAccent: '#4F46E5',
  spacingDensity: 'balanced',
  cardRadius: 20,
  btnRadius: 999,
  borderWidth: 1,
  motionLevel: 'balanced',
};

export const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  textSize: 100,
  highContrast: false,
  reducedMotion: false,
  increasedSpacing: false,
  readingWidth: false,
  disableDecorations: false,
};

interface StudioContextValue {
  isDark: boolean;
  toggleTheme: () => void;
  visitorMode: VisitorMode;
  setVisitorMode: (mode: VisitorMode) => void;
  tokens: DesignSystemTokens;
  updateToken: <K extends keyof DesignSystemTokens>(key: K, value: DesignSystemTokens[K]) => void;
  resetTokens: () => void;
  a11y: AccessibilitySettings;
  updateA11y: <K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => void;
  resetA11y: () => void;
  isCommandPaletteOpen: boolean;
  setIsCommandPaletteOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isInspectorOpen: boolean;
  setIsInspectorOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isA11yOpen: boolean;
  setIsA11yOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isResumeOpen: boolean;
  setIsResumeOpen: React.Dispatch<React.SetStateAction<boolean>>;
  activeCaseStudyId: string | null;
  setActiveCaseStudyId: React.Dispatch<React.SetStateAction<string | null>>;
}

const StudioContext = createContext<StudioContextValue | undefined>(undefined);

const VISITOR_MODE_KEY = 'vishal_studio_visitor_mode_2027';
const THEME_STORAGE_KEY = 'vishal_studio_theme_2027';

export const StudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return false;
    } catch {
      return false;
    }
  });

  const [visitorMode, setVisitorModeState] = useState<VisitorMode>(() => {
    try {
      const saved = sessionStorage.getItem(VISITOR_MODE_KEY) as VisitorMode | null;
      if (saved === 'recruiter' || saved === 'designer' || saved === 'explorer') return saved;
      return 'recruiter';
    } catch {
      return 'recruiter';
    }
  });

  const [tokens, setTokens] = useState<DesignSystemTokens>(DEFAULT_TOKENS);
  const [a11y, setA11y] = useState<AccessibilitySettings>(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return {
      ...DEFAULT_ACCESSIBILITY,
      reducedMotion: Boolean(prefersReduced),
    };
  });

  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [isA11yOpen, setIsA11yOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<string | null>(null);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
  }, []);

  const setVisitorMode = useCallback((mode: VisitorMode) => {
    setVisitorModeState(mode);
    try {
      sessionStorage.setItem(VISITOR_MODE_KEY, mode);
    } catch {
      // ignore storage restrictions
    }
  }, []);

  const updateToken = useCallback(<K extends keyof DesignSystemTokens>(key: K, value: DesignSystemTokens[K]) => {
    setTokens((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetTokens = useCallback(() => setTokens(DEFAULT_TOKENS), []);

  const updateA11y = useCallback(<K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => {
    setA11y((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetA11y = useCallback(() => setA11y(DEFAULT_ACCESSIBILITY), []);

  // Theme class sync
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Apply Live Design System Tokens + Accessibility CSS Custom Properties
  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = `${a11y.textSize}%`;

    const displayStack =
      tokens.fontFamily === 'editorial'
        ? "'Playfair Display', Georgia, serif"
        : tokens.fontFamily === 'swiss'
        ? "'Manrope', 'Inter', sans-serif"
        : "'JetBrains Mono', monospace";

    const bodyStack =
      tokens.fontFamily === 'mono'
        ? "'JetBrains Mono', monospace"
        : "'Inter', 'Manrope', sans-serif";

    const densityScale =
      tokens.spacingDensity === 'compact' ? '0.85' : tokens.spacingDensity === 'spacious' ? '1.15' : '1';

    root.style.setProperty('--ds-font-display', displayStack);
    root.style.setProperty('--ds-font-sans', bodyStack);
    root.style.setProperty('--ds-font-scale', String(tokens.fontScale));
    root.style.setProperty('--ds-font-weight-bias', tokens.fontWeightBias === 'bold' ? '700' : '500');
    root.style.setProperty('--ds-line-height', String(tokens.lineHeight));
    root.style.setProperty('--ds-accent', tokens.accentColor);
    root.style.setProperty('--ds-accent-secondary', tokens.secondaryAccent);
    root.style.setProperty('--ds-density', densityScale);
    root.style.setProperty('--ds-card-radius', `${tokens.cardRadius}px`);
    root.style.setProperty('--ds-btn-radius', `${tokens.btnRadius}px`);
    root.style.setProperty('--ds-border-width', `${tokens.borderWidth}px`);
    root.style.setProperty(
      '--ds-motion-duration',
      a11y.reducedMotion || tokens.motionLevel === 'minimal'
        ? '0.01s'
        : tokens.motionLevel === 'expressive'
        ? '0.7s'
        : '0.4s'
    );

    // Accessibility attributes on root
    root.dataset.highContrast = String(a11y.highContrast);
    root.dataset.reducedMotion = String(a11y.reducedMotion);
    root.dataset.increasedSpacing = String(a11y.increasedSpacing);
    root.dataset.readingWidth = String(a11y.readingWidth);
    root.dataset.disableDecorations = String(a11y.disableDecorations);
  }, [tokens, a11y]);

  // Global Cmd/Ctrl + K Shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <StudioContext.Provider
      value={{
        isDark,
        toggleTheme,
        visitorMode,
        setVisitorMode,
        tokens,
        updateToken,
        resetTokens,
        a11y,
        updateA11y,
        resetA11y,
        isCommandPaletteOpen,
        setIsCommandPaletteOpen,
        isInspectorOpen,
        setIsInspectorOpen,
        isA11yOpen,
        setIsA11yOpen,
        isResumeOpen,
        setIsResumeOpen,
        activeCaseStudyId,
        setActiveCaseStudyId,
      }}
    >
      {children}
    </StudioContext.Provider>
  );
};

export function useStudio(): StudioContextValue {
  const ctx = useContext(StudioContext);
  if (!ctx) throw new Error('useStudio must be used within StudioProvider');
  return ctx;
}
