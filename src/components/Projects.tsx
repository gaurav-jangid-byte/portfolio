import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import type { Project, ProjectCategory } from '../types';
import { SpotlightCard } from './SpotlightCard';
import { ProjectMockup } from './ProjectMockup';
import { GithubIcon } from './SocialIcons';
import {
  ArrowUpRight,
  Info,
  CheckCircle2,
  FolderGit2,
} from 'lucide-react';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects = PROJECTS.filter((p) => {
    if (activeFilter === 'all') return true;
    return p.category === activeFilter;
  });

  const filterButtons: { label: string; value: ProjectCategory }[] = [
    { label: 'All Projects (5)', value: 'all' },
    { label: 'Android & Mobile (3)', value: 'android' },
    { label: 'Web & Systems (1)', value: 'web' },
    { label: 'AI & Automation (1)', value: 'ai' },
  ];

  const statusBadges: Record<string, string> = {
    Completed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    'In Progress': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    Prototype: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    Concept: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  };

  return (
    <section id="projects" className="relative py-24 border-t border-white/[0.06] overflow-hidden">
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header & Description */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-mono font-medium text-indigo-400 border border-indigo-500/20 mb-3">
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>02 &bull; Featured Projects</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Practical software, built from scratch.
            </h2>
            <p className="mt-2 text-base text-slate-400 max-w-2xl">
              Each project represents hands-on engineering solving real user problems — from low-latency Android hardware control to relational logistics architectures and AI assistants.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 rounded-xl bg-white/[0.02] p-1.5 border border-white/[0.06]">
            {filterButtons.map((btn) => (
              <button
                key={btn.value}
                type="button"
                onClick={() => setActiveFilter(btn.value)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  activeFilter === btn.value
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <SpotlightCard
              key={project.id}
              enableTilt={true}
              className="flex flex-col justify-between p-6 sm:p-7 group hover:border-indigo-500/40 transition-all duration-300"
            >
              <div className="space-y-5">
                {/* Top Bar: Title & Status */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold font-mono border mb-2 ${
                        statusBadges[project.status]
                      }`}
                    >
                      {project.status}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-indigo-400 font-medium mt-0.5">{project.subtitle}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="rounded-xl bg-white/5 hover:bg-indigo-600 p-2 text-slate-400 hover:text-white border border-white/10 transition-all duration-200 shrink-0"
                    aria-label={`View details for ${project.title}`}
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </button>
                </div>

                {/* Summary */}
                <p className="text-sm text-slate-300 leading-relaxed">{project.summary}</p>

                {/* UI Mockup Preview Container */}
                <div
                  onClick={() => onSelectProject(project)}
                  className="rounded-xl border border-white/10 bg-[#070910] p-3 sm:p-4 cursor-pointer hover:border-indigo-500/40 transition-colors overflow-hidden group/preview relative"
                >
                  <ProjectMockup type={project.mockUiType} />
                  <div className="absolute inset-0 bg-indigo-950/20 opacity-0 group-hover/preview:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    <span className="rounded-lg bg-black/80 px-3 py-1.5 text-xs font-semibold text-white border border-white/20 backdrop-blur-sm shadow-xl flex items-center gap-1.5">
                      <Info className="h-3.5 w-3.5 text-cyan-400" /> Click to Inspect Architecture
                    </span>
                  </div>
                </div>

                {/* Key Features Bullet highlights */}
                <div className="space-y-1.5 text-xs text-slate-300 pt-1">
                  <span className="text-[11px] uppercase tracking-wider font-mono text-slate-400 block mb-1">
                    Key Highlights
                  </span>
                  {project.features.slice(0, 3).map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-indigo-400 shrink-0 mt-0.5" />
                      <span className="text-slate-300">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Technology Stack Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-white/[0.04] px-2.5 py-1 text-[11px] font-mono text-slate-300 border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-indigo-300 hover:text-white border border-indigo-500/30 transition-all duration-200"
                >
                  <Info className="h-3.5 w-3.5" />
                  <span>Case Study &amp; Specs</span>
                </button>

                <a
                  href={project.githubUrl || 'https://github.com/gauravjangid'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 hover:bg-white/10 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:text-white border border-white/10 transition-colors"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>View Code</span>
                </a>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};
