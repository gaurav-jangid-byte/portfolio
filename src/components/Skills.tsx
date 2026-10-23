import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import {
  Code,
  Smartphone,
  Server,
  Sparkles,
  Wrench,
  Cpu,
  Layers,
  CheckCircle,
  FileCode2,
  Braces,
  Layout,
  Database,
  Palette,
  Laptop,
  Network,
  HardDrive,
  Bot,
  Zap,
  GitBranch,
  Terminal,
  Send,
} from 'lucide-react';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  FileCode2,
  Braces,
  Smartphone,
  Layout,
  Database,
  Server,
  Layers,
  Palette,
  Laptop,
  Network,
  Cpu,
  HardDrive,
  Bot,
  Sparkles,
  Zap,
  GitBranch,
  Terminal,
  Send,
  Code,
};

export const Skills: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');

  const categoryIcons: Record<string, React.FC<{ className?: string }>> = {
    programming: Code,
    mobile: Smartphone,
    backend: Server,
    ai: Sparkles,
    tools: Wrench,
  };

  const displayedCategories =
    activeCategoryId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategoryId);

  return (
    <section id="skills" className="relative py-24 border-t border-white/[0.06] overflow-hidden">
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-indigo-600/10 rounded-full blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-mono font-medium text-indigo-400 border border-indigo-500/20 mb-3">
              <Cpu className="h-3.5 w-3.5" />
              <span>03 &bull; Technical Competencies</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Skills grounded in active implementation.
            </h2>
            <p className="mt-2 text-base text-slate-400 max-w-2xl">
              Presented honestly without arbitrary percentages. Every skill listed represents hands-on experience applied in native apps, web systems, or automated pipelines.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 rounded-xl bg-white/[0.02] p-1.5 border border-white/[0.06]">
            <button
              type="button"
              onClick={() => setActiveCategoryId('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                activeCategoryId === 'all'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.map((cat) => {
              const Icon = categoryIcons[cat.id] || Layers;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                    activeCategoryId === cat.id
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{cat.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Skill Groups */}
        <div className="space-y-12">
          {displayedCategories.map((group) => {
            const GroupIcon = categoryIcons[group.id] || Layers;
            return (
              <div key={group.id} className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-indigo-500/10 p-2 text-indigo-400 border border-indigo-500/20">
                    <GroupIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{group.title}</h3>
                    <p className="text-xs text-slate-400">{group.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.skills.map((skill) => {
                    const SkillIcon = iconMap[skill.iconName] || Code;
                    const tagStyles: Record<string, string> = {
                      Core: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
                      Applied: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
                      Exploring: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
                    };

                    return (
                      <SpotlightCard
                        key={skill.name}
                        enableTilt={false}
                        className="p-5 flex flex-col justify-between hover:border-indigo-500/40 transition-colors"
                      >
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-2.5">
                              <div className="rounded-lg bg-white/5 p-2 text-indigo-300 border border-white/5">
                                <SkillIcon className="h-4 w-4" />
                              </div>
                              <span className="font-bold text-white text-sm">{skill.name}</span>
                            </div>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold border ${
                                tagStyles[skill.tag]
                              }`}
                            >
                              {skill.tag}
                            </span>
                          </div>

                          <p className="text-xs text-slate-300 leading-relaxed">{skill.description}</p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[11px] text-slate-400 font-mono">
                          <span className="text-slate-500">Applied in:</span>
                          <span className="text-indigo-300 truncate">{skill.usedIn}</span>
                        </div>
                      </SpotlightCard>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Learning Ethos Banner */}
        <div className="mt-14 rounded-2xl bg-gradient-to-r from-indigo-950/40 via-[#0d101a] to-slate-900 border border-white/10 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-sm font-semibold text-white flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-emerald-400" />
              <span>Commitment to Honest Engineering</span>
            </div>
            <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
              I avoid claiming arbitrary percentages like &quot;95% Python&quot; or fake senior expertise. My engineering foundation is built on solid computer science fundamentals, clear code structure, and rapid adaptability when new challenges arise.
            </p>
          </div>
          <div className="font-mono text-xs text-indigo-300 shrink-0 bg-indigo-500/10 px-3 py-1.5 rounded-lg border border-indigo-500/20">
            Open to Mentorship &amp; Growth
          </div>
        </div>
      </div>
    </section>
  );
};
