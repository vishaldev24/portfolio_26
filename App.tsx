import React from 'react';
import { motion, useScroll, useSpring, MotionConfig } from 'framer-motion';
import { StudioProvider, useStudio } from './context/StudioContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyHireMe from './components/WhyHireMe';
import BentoGrid from './components/BentoGrid';
import TarangExperience from './components/TarangExperience';
import DecisionSimulator from './components/DecisionSimulator';
import { DesignSystemInspectorSection, DesignSystemInspectorModal } from './components/DesignSystemInspector';
import BeforeAfterLab from './components/BeforeAfterLab';
import FailureMuseum from './components/FailureMuseum';
import ResponsivePlayground from './components/ResponsivePlayground';
import ExperimentalPlayground from './components/ExperimentalPlayground';
import AskPortfolio from './components/AskPortfolio';
import MyProcess from './components/MyProcess';
import SkillsGrid from './components/SkillsGrid';
import About from './components/About';
import ContactCTA from './components/ContactCTA';
import CustomCursor from './components/ui/CustomCursor';
import CommandPalette from './components/CommandPalette';
import ResumeModal from './components/ResumeModal';
import AccessibilityCenter from './components/AccessibilityCenter';

const StudioShell: React.FC = () => {
  const { visitorMode, a11y } = useStudio();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  // Dynamic adaptive ordering by visitor mode without hiding any section
  const renderAdaptiveSections = () => {
    if (visitorMode === 'designer') {
      return (
        <>
          <BentoGrid />
          <TarangExperience />
          <DecisionSimulator />
          <DesignSystemInspectorSection />
          <BeforeAfterLab />
          <FailureMuseum />
          <MyProcess />
          <ResponsivePlayground />
          <ExperimentalPlayground />
          <SkillsGrid />
          <About />
          <AskPortfolio />
        </>
      );
    }
    if (visitorMode === 'explorer') {
      return (
        <>
          <TarangExperience />
          <ExperimentalPlayground />
          <ResponsivePlayground />
          <BentoGrid />
          <BeforeAfterLab />
          <DecisionSimulator />
          <DesignSystemInspectorSection />
          <FailureMuseum />
          <AskPortfolio />
          <About />
          <SkillsGrid />
        </>
      );
    }
    // Default 01 — Recruiter Mode: Projects, Experience/About, Capabilities, Interactive Highlights
    return (
      <>
        <BentoGrid />
        <WhyHireMe />
        <About />
        <SkillsGrid />
        <TarangExperience />
        <DecisionSimulator />
        <BeforeAfterLab />
        <FailureMuseum />
        <DesignSystemInspectorSection />
        <ResponsivePlayground />
        <ExperimentalPlayground />
        <AskPortfolio />
      </>
    );
  };

  return (
    <MotionConfig reducedMotion={a11y.reducedMotion ? 'always' : 'user'}>
      <div className="min-h-screen w-full overflow-x-clip selection:bg-charcoal-900 selection:text-white dark:selection:bg-white/25 dark:selection:text-white relative transition-colors duration-500">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Scroll Progress Line */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] studio-accent-bg origin-left z-[120] pointer-events-none"
        />

        <CustomCursor />
        <Navbar />
        <CommandPalette />
        <ResumeModal />
        <DesignSystemInspectorModal />
        <AccessibilityCenter />

        <main id="main-content" className="relative z-10 flex flex-col">
          <Hero />
          {renderAdaptiveSections()}
        </main>

        <ContactCTA />
      </div>
    </MotionConfig>
  );
};

const App: React.FC = () => {
  return (
    <StudioProvider>
      <StudioShell />
    </StudioProvider>
  );
};

export default App;
