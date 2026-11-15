import React, { useState, useEffect } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Approach } from './components/Approach';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { MinimalClockUI } from './components/clock/MinimalClockUI';
import type { Project } from './types';
import { Clock, Briefcase } from 'lucide-react';

export const App: React.FC = () => {
  // viewMode defaults to 'clock' per user request to see the sample UI in 3 modes
  const [viewMode, setViewMode] = useState<'clock' | 'portfolio'>('clock');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);

  // Sync with URL hash if provided
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#portfolio') {
        setViewMode('portfolio');
      } else if (window.location.hash === '#clock') {
        setViewMode('clock');
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const switchView = (mode: 'clock' | 'portfolio') => {
    setViewMode(mode);
    window.location.hash = mode;
  };

  return (
    <div className="relative min-h-screen">
      {/* Top Experience Switcher Banner */}
      <div className="sticky top-0 z-50 bg-[#090b12]/95 backdrop-blur-xl border-b border-white/10 px-4 py-2 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-semibold text-slate-200">Gaurav Jangid &middot; Interactive Products</span>
        </div>

        {/* View Switcher Capsule */}
        <div className="inline-flex items-center rounded-full bg-white/10 p-0.5 border border-white/10">
          <button
            type="button"
            onClick={() => switchView('clock')}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
              viewMode === 'clock'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>Clock UI (White / Grey / Black)</span>
          </button>

          <button
            type="button"
            onClick={() => switchView('portfolio')}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
              viewMode === 'portfolio'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            <span>Developer Portfolio</span>
          </button>
        </div>
      </div>

      {viewMode === 'clock' ? (
        /* MINIMAL CLOCK UI (In 3 Modes: White, Grey, Black) */
        <MinimalClockUI onBackToPortfolio={() => switchView('portfolio')} />
      ) : (
        /* GAURAV JANGID DEVELOPER PORTFOLIO */
        <div className="relative min-h-screen bg-[#090a0f] text-slate-100 selection:bg-indigo-500/30 selection:text-indigo-200">
          {/* Premium Desktop Custom Cursor */}
          <CustomCursor />

          {/* Global Navigation Bar */}
          <Navbar
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenClock={() => switchView('clock')}
          />

          {/* Main Page Content */}
          <main className="relative">
            <Hero onOpenResume={() => setIsResumeOpen(true)} />

            {/* Quick Interactive Showcase Callout Banner */}
            <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
              <div className="rounded-2xl bg-gradient-to-r from-indigo-950/60 via-[#101424] to-slate-900 border border-indigo-500/30 p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
                <div className="flex items-center gap-3.5">
                  <div className="rounded-xl bg-indigo-500/20 p-3 text-indigo-400 border border-indigo-500/30">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-white">
                      New Interactive Creative Demo: Minimalist World Chronometer
                    </h3>
                    <p className="text-xs text-slate-400">
                      Live ticking hours &amp; vertical rolling seconds drum with astronomical solar calculator in 3 modes: White, Grey, and Black.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => switchView('clock')}
                  className="rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 transition-all hover:scale-105 shrink-0"
                >
                  Launch Clock UI &rarr;
                </button>
              </div>
            </section>

            <About />
            <Projects onSelectProject={(project) => setSelectedProject(project)} />
            <Skills />
            <Approach />
            <Contact />
          </main>

          {/* Global Footer */}
          <Footer />

          {/* Project Deep-Dive Modal */}
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />

          {/* Printable / Viewable Resume Modal */}
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
          />
        </div>
      )}
    </div>
  );
};

export default App;
