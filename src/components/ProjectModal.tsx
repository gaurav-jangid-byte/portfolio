import React, { useEffect, useRef } from 'react';
import type { Project } from '../types';
import { ProjectMockup } from './ProjectMockup';
import { GithubIcon } from './SocialIcons';
import {
  X,
  Layers,
  Cpu,
  CheckCircle2,
  Lightbulb,
  ExternalLink,
  Code2,
  AlertCircle,
  Tag,
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
        // Prevent background scrolling while modal is open
        document.body.style.overflow = 'hidden';
      }
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = 'unset';
    }

    // Modern Web Guidance fallback for light-dismiss on browsers without closedby support
    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isDialogContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;

      if (!isDialogContent) {
        onClose();
      }
    };

    const handleCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };

    dialog.addEventListener('click', handleBackdropClick);
    dialog.addEventListener('cancel', handleCancel);

    return () => {
      dialog.removeEventListener('click', handleBackdropClick);
      dialog.removeEventListener('cancel', handleCancel);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose]);

  if (!project) return null;

  const statusColors = {
    Completed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    'In Progress': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    Prototype: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    Concept: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 m-auto w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0b0e17] text-slate-200 border border-white/10 p-0 shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-md outline-none"
    >
      <div className="relative flex flex-col">
        {/* Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#0d111d]/90 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold border ${
                statusColors[project.status]
              }`}
            >
              {project.status}
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
              Case Study &amp; Technical Specs
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 space-y-8">
          {/* Title & Headline */}
          <div>
            <h2 id="project-modal-title" className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              {project.title}
            </h2>
            <p className="text-base text-indigo-400 font-medium mt-1">{project.subtitle}</p>
            <p className="mt-3 text-sm md:text-base text-slate-300 leading-relaxed">{project.description}</p>
          </div>

          {/* Interactive UI Mockup Showcase */}
          <div className="rounded-xl border border-white/10 bg-[#07090f] p-4 md:p-6 shadow-inner">
            <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5 font-mono">
                <Code2 className="h-3.5 w-3.5 text-indigo-400" /> High-Fidelity Architecture Mockup
              </span>
              <span className="text-[11px] text-slate-500">Interactive Preview</span>
            </div>
            <ProjectMockup type={project.mockUiType} />
          </div>

          {/* Tech Stack Chips */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2 mb-3">
              <Tag className="h-4 w-4 text-indigo-400" /> Technologies &amp; Libraries
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300 border border-indigo-500/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* System Architecture */}
          <div className="rounded-xl border border-white/5 bg-[#101422] p-5 space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white flex items-center gap-2">
              <Layers className="h-4 w-4 text-cyan-400" /> Architecture Breakdown
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {project.architecture.frontend && (
                <div className="p-3 rounded-lg bg-black/30 border border-white/5">
                  <div className="font-semibold text-cyan-300 mb-1">Frontend / Client</div>
                  <p className="text-slate-300">{project.architecture.frontend}</p>
                </div>
              )}
              {project.architecture.backend && (
                <div className="p-3 rounded-lg bg-black/30 border border-white/5">
                  <div className="font-semibold text-indigo-300 mb-1">Backend / Server</div>
                  <p className="text-slate-300">{project.architecture.backend}</p>
                </div>
              )}
              {project.architecture.database && (
                <div className="p-3 rounded-lg bg-black/30 border border-white/5">
                  <div className="font-semibold text-emerald-300 mb-1">Database &amp; Storage</div>
                  <p className="text-slate-300">{project.architecture.database}</p>
                </div>
              )}
              {project.architecture.connectivity && (
                <div className="p-3 rounded-lg bg-black/30 border border-white/5">
                  <div className="font-semibold text-amber-300 mb-1">Protocols &amp; Connectivity</div>
                  <p className="text-slate-300">{project.architecture.connectivity}</p>
                </div>
              )}
              {project.architecture.aiEngine && (
                <div className="p-3 rounded-lg bg-black/30 border border-white/5 col-span-1 md:col-span-2">
                  <div className="font-semibold text-purple-300 mb-1">AI Pipeline &amp; Models</div>
                  <p className="text-slate-300">{project.architecture.aiEngine}</p>
                </div>
              )}
            </div>
          </div>

          {/* Key Features */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white flex items-center gap-2 mb-3">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Core Capabilities &amp; Features
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {project.features.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-lg bg-white/[0.02] p-3 border border-white/5 text-xs text-slate-300"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Challenges & Learnings */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white flex items-center gap-2 mb-3">
              <Lightbulb className="h-4 w-4 text-amber-400" /> Engineering Challenges &amp; Learnings
            </h3>
            <div className="space-y-2">
              {project.challengesAndLearnings.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-lg bg-amber-500/[0.04] p-3 border border-amber-500/20 text-xs text-slate-300 flex items-start gap-2.5"
                >
                  <Cpu className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Repository & Source Policy Banner */}
          <div className="rounded-xl bg-white/[0.02] border border-white/10 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-400">
                <p className="text-white font-medium">Source Code &amp; Project Repository Notice</p>
                <p className="mt-0.5">
                  Code repositories are maintained on GitHub. Source files or live APK demonstrations can be shared upon recruiter inquiry.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={project.githubUrl || 'https://github.com/gaurav-jangid-byte'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/20 transition-colors"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub Repository</span>
              </a>
              <a
                href="https://www.linkedin.com/in/gaurav-jangid-52b918411"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-indigo-500 transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Inquire on LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
};
