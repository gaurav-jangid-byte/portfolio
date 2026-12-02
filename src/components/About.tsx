import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import {
  GraduationCap,
  MapPin,
  Terminal,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
  UserCheck,
} from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 border-t border-white/[0.06] overflow-hidden">
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-[130px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading Badge */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-mono font-medium text-indigo-400 border border-indigo-500/20 mb-3">
            <UserCheck className="h-3.5 w-3.5" />
            <span>01 &bull; About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Engineering software with curiosity &amp; practical rigor.
          </h2>
          <p className="mt-2 text-base text-slate-400 max-w-2xl">
            A developer who learns by building, solves real challenges, and leverages modern tools to turn ideas into working applications.
          </p>
        </div>

        {/* Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Portrait & Credential Highlights */}
          <div className="lg:col-span-5 space-y-6">
            <SpotlightCard enableTilt={true} className="p-4 sm:p-5">
              <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-slate-900 border border-white/10 group">
                <img
                  src="./gaurav-jangid.png"
                  alt="Gaurav Jangid — Software Developer"
                  loading="lazy"
                  className="w-full h-full object-cover object-top filter grayscale contrast-105 group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback to placeholder if image fails
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />

                {/* Ambient glow edge */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090b12] via-transparent to-transparent opacity-80" />

                {/* Overlaid status badge */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-lg bg-[#0e121e]/90 p-3 border border-white/10 backdrop-blur-md">
                  <div>
                    <div className="text-sm font-bold text-white">Gaurav Jangid</div>
                    <div className="text-xs text-indigo-400 flex items-center gap-1 mt-0.5">
                      <GraduationCap className="h-3.5 w-3.5" /> B.Tech CSE (7th Sem)
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1 justify-end">
                      <MapPin className="h-3 w-3 text-red-400" /> Jaipur, India
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-medium mt-0.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> Available
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick stats grid */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                {PERSONAL_INFO.stats.map((stat, idx) => (
                  <div key={idx} className="rounded-xl bg-white/[0.02] p-3 border border-white/5">
                    <div className="text-lg font-bold text-white font-mono">{stat.value}</div>
                    <div className="text-xs font-semibold text-slate-300 mt-0.5">{stat.label}</div>
                    <div className="text-[11px] text-slate-500">{stat.detail}</div>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            {/* Developer Spec / Code Snippet */}
            <div className="rounded-2xl bg-[#0b0e17] border border-white/10 p-4 font-mono text-xs text-slate-300 shadow-lg">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-slate-500">
                <div className="flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5 text-indigo-400" />
                  <span>gaurav-jangid.config.ts</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-medium">status: ready</span>
              </div>
              <pre className="overflow-x-auto text-[11px] leading-relaxed text-slate-300">
                <code>{`const developer = {
  name: "Gaurav Jangid",
  education: "B.Tech CSE (7th Sem)",
  location: "Jaipur, Rajasthan, India",
  coreStacks: [
    "Native Android (Kotlin & Jetpack Compose)",
    "Full-Stack Web (PHP, SQL, JavaScript)",
    "AI-Augmented Workflows & Python"
  ],
  seeking: "Entry-Level Software / App Dev Role",
  philosophy: "Learn by building real software."
};`}</code>
              </pre>
            </div>
          </div>

          {/* Right Column: Bio Narrative & Guiding Principles */}
          <div className="lg:col-span-7 space-y-6">
            <SpotlightCard className="p-6 sm:p-8 space-y-6">
              <h3 className="text-xl font-bold text-white tracking-tight">The Story So Far</h3>
              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                {PERSONAL_INFO.bio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-indigo-400 mb-4 flex items-center gap-2">
                  <Sparkles className="h-4 w-4" /> Core Engineering Values
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PERSONAL_INFO.pillars.map((pillar, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-white/[0.02] p-4 border border-white/5 hover:border-indigo-500/30 transition-colors"
                    >
                      <div className="flex items-center gap-2 text-white font-semibold text-sm">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                        <span>{pillar.title}</span>
                      </div>
                      <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{pillar.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom connect prompt */}
              <div className="rounded-xl bg-indigo-500/[0.06] border border-indigo-500/20 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="text-xs text-slate-300">
                  <span className="font-semibold text-white">Interested in hiring or collaborating?</span>
                  <p className="text-slate-400 mt-0.5">
                    I am ready to bring enthusiasm and engineering curiosity to an engineering team.
                  </p>
                </div>
                <a
                  href="https://www.linkedin.com/in/gaurav-jangid-52b918411"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors shrink-0"
                >
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
