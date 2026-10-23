import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { LinkedinIcon } from './SocialIcons';
import { ArrowUp, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#07090f] py-12 text-xs text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          {/* Brand Info */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 via-slate-900 to-indigo-950 border border-indigo-500/30 font-bold text-white shadow-inner">
              <span className="font-mono text-xs tracking-tighter text-indigo-300">GJ</span>
            </div>
            <div>
              <span className="font-semibold text-white text-sm">{PERSONAL_INFO.name}</span>
              <span className="block text-[11px] text-slate-400">{PERSONAL_INFO.role}</span>
            </div>
          </div>

          {/* Nav Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs">
            <a href="#home" className="hover:text-white transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Skills
            </a>
            <a href="#approach" className="hover:text-white transition-colors">
              Approach
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="rounded-lg bg-white/5 p-2 text-slate-400 hover:text-white hover:bg-white/10 transition-colors border border-white/5"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email Gaurav"
              className="rounded-lg bg-white/5 p-2 text-slate-400 hover:text-white hover:bg-white/10 transition-colors border border-white/5"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="rounded-lg bg-indigo-600/20 hover:bg-indigo-600 p-2 text-indigo-300 hover:text-white transition-all border border-indigo-500/30"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Bottom Credits & Integrity Statement */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            &copy; {currentYear} {PERSONAL_INFO.name}. Designed &amp; engineered with precision.
          </div>
          <div className="flex items-center gap-2">
            <span>Built with React 19, TypeScript &amp; Tailwind CSS</span>
            <span>&bull;</span>
            <span className="text-emerald-400 font-mono">100% Honest Positioning</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
