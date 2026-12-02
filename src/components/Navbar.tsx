import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, FileText, Clock } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenClock?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onOpenClock }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Approach', href: '#approach' },
    { label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      // Section spy
      const sections = ['home', 'about', 'projects', 'skills', 'approach', 'contact'];
      const scrollPosition = window.scrollY + 180;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#090b12]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-lg shadow-black/30 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Logo / Monogram */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#home');
            }}
            className="group flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline-indigo-500"
          >
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 via-slate-900 to-indigo-950 border border-indigo-500/30 font-bold text-white shadow-inner group-hover:border-indigo-400 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all">
              <span className="font-mono text-sm tracking-tighter text-indigo-300">GJ</span>
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
            </div>
            <div className="hidden sm:block text-left">
              <span className="block font-semibold text-white text-sm tracking-tight leading-tight group-hover:text-indigo-300 transition-colors">
                Gaurav Jangid
              </span>
              <span className="block text-[11px] font-mono text-slate-400">Software Developer</span>
            </div>
          </a>

          {/* Availability Pill — Desktop */}
          <div className="hidden xl:flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-emerald-500/10 px-3 py-1 border border-emerald-500/20 text-xs font-medium text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Open to opportunities</span>
          </div>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex shrink-0 items-center gap-1 rounded-full bg-white/[0.03] p-1.5 border border-white/[0.08] backdrop-blur-md"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <button
                  key={link.label}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => scrollTo(link.href)}
                  className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? 'text-white bg-indigo-600/30 border border-indigo-500/40 shadow-[0_0_12px_rgba(99,102,241,0.25)]'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex shrink-0 items-center gap-2 whitespace-nowrap">
            {onOpenClock && (
              <button
                type="button"
                onClick={onOpenClock}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 px-3 py-2 text-xs font-semibold text-indigo-300 border border-indigo-500/30 transition-colors shadow-sm"
              >
                <Clock className="h-3.5 w-3.5 text-indigo-400" />
                <span>Clock UI</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/5 hover:bg-white/10 px-3 py-2 text-xs font-semibold text-slate-200 border border-white/10 transition-colors shadow-sm"
            >
              <FileText className="h-3.5 w-3.5 text-indigo-400" />
              <span>Resume</span>
            </button>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#contact');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Mobile / Tablet Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            {onOpenClock && (
              <button
                type="button"
                onClick={onOpenClock}
                className="rounded-lg bg-indigo-500/15 p-2 text-indigo-300 border border-indigo-500/30"
                aria-label="Open Clock UI"
              >
                <Clock className="h-4 w-4 text-indigo-400" />
              </button>
            )}
            <button
              type="button"
              onClick={onOpenResume}
              className="rounded-lg bg-white/5 p-2 text-slate-300 border border-white/10"
              aria-label="View Resume"
            >
              <FileText className="h-4 w-4 text-indigo-400" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg bg-white/5 p-2 text-slate-300 border border-white/10 hover:bg-white/10"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-white/10 bg-[#090b12]/95 backdrop-blur-2xl px-4 pt-3 pb-6 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <span className="text-xs text-slate-400">Navigation</span>
            <div className="flex items-center gap-1.5 text-[11px] text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Open to opportunities</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => scrollTo(link.href)}
                className={`rounded-xl p-3 text-left text-xs font-medium border transition-colors ${
                  activeSection === link.href.substring(1)
                    ? 'bg-indigo-600/20 text-white border-indigo-500/40'
                    : 'bg-white/[0.02] text-slate-300 border-white/5 hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="pt-2 flex flex-col gap-2">
            {onOpenClock && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenClock();
                }}
                className="w-full rounded-xl bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 p-3 text-center text-xs font-semibold flex items-center justify-center gap-2"
              >
                <Clock className="h-4 w-4" />
                <span>Open Minimal Clock UI (3 Modes)</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full rounded-xl bg-white/10 p-3 text-center text-xs font-semibold text-white border border-white/10 flex items-center justify-center gap-2"
            >
              <FileText className="h-4 w-4 text-indigo-400" />
              <span>View Resume &amp; Credentials</span>
            </button>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#contact');
              }}
              className="w-full rounded-xl bg-indigo-600 p-3 text-center text-xs font-semibold text-white flex items-center justify-center gap-2"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
