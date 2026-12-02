import React from 'react';
import { HeroCanvas } from './HeroCanvas';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  ArrowRight,
  Smartphone,
  Layers,
  Bot,
  FileText,
  GraduationCap,
} from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 sm:pt-32 pb-16 overflow-hidden"
    >
      {/* Background Interactive Mesh Canvas */}
      <HeroCanvas />

      {/* Ambient background lighting glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/15 rounded-full blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Availability & Sub-badge */}
        <div className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.04] px-4 py-1.5 border border-white/[0.08] backdrop-blur-md text-xs text-slate-300 shadow-sm mb-6 hover:border-indigo-500/30 transition-colors">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-medium text-emerald-400">{PERSONAL_INFO.availability}</span>
          <span className="text-slate-600">&bull;</span>
          <span className="font-mono text-[11px] text-slate-400 flex items-center gap-1">
            <GraduationCap className="h-3 w-3 text-indigo-400" /> 7th Sem CSE &middot; Jaipur, IN
          </span>
        </div>

        {/* Primary Strong Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white max-w-4xl leading-[1.08] text-balance">
          I turn ideas into{' '}
          <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-indigo-200 bg-clip-text text-transparent">
            digital products.
          </span>
        </h1>

        {/* Supporting Description */}
        <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-300/90 max-w-2xl font-normal leading-relaxed text-balance">
          Hi, I&apos;m <span className="text-white font-medium">Gaurav Jangid</span>. A Computer Science Engineering student building native Android apps, modern web experiences, and practical software solutions powered by modern tech and AI tools.
        </p>

        {/* Action CTAs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          {/* Primary CTA */}
          <button
            type="button"
            onClick={() => scrollTo('projects')}
            className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Explore My Work</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>

          {/* Secondary CTA */}
          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="inline-flex items-center gap-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.09] px-6 py-3.5 text-sm font-semibold text-slate-200 border border-white/10 transition-all duration-200 hover:border-white/20"
          >
            <span>Let&apos;s Connect</span>
          </button>

          {/* Download Resume Button */}
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 px-5 py-3.5 text-sm font-semibold text-indigo-300 border border-indigo-500/25 transition-all duration-200"
          >
            <FileText className="h-4 w-4" />
            <span>Resume</span>
          </button>
        </div>

        {/* Floating Developer Capability Pills */}
        <div className="mt-14 pt-8 border-t border-white/[0.06] w-full max-w-3xl flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-2 rounded-full bg-white/[0.02] px-3.5 py-1.5 border border-white/5">
            <Smartphone className="h-3.5 w-3.5 text-indigo-400" />
            <span>Native Android &bull; Kotlin &amp; Compose</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white/[0.02] px-3.5 py-1.5 border border-white/5">
            <Layers className="h-3.5 w-3.5 text-cyan-400" />
            <span>Full-Stack Web &bull; PHP, SQL, JS</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white/[0.02] px-3.5 py-1.5 border border-white/5">
            <Bot className="h-3.5 w-3.5 text-purple-400" />
            <span>AI Workflows &bull; Prompting &amp; APIs</span>
          </div>
        </div>

        {/* Refined Scroll Down Indicator */}
        <button
          type="button"
          onClick={() => scrollTo('about')}
          aria-label="Scroll to About section"
          className="mt-12 group flex flex-col items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-slate-500 hover:text-slate-300 transition-colors"
        >
          <span>Scroll to explore</span>
          <div className="h-7 w-4 rounded-full border border-slate-700 p-0.5 flex justify-center group-hover:border-indigo-400 transition-colors">
            <div className="h-1.5 w-1 rounded-full bg-indigo-400 animate-bounce" />
          </div>
        </button>
      </div>
    </section>
  );
};
