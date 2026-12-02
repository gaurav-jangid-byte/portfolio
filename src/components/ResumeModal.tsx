import React, { useEffect, useRef } from 'react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import { LinkedinIcon } from './SocialIcons';
import { X, Printer, Download, MapPin, Mail, GraduationCap } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
        document.body.style.overflow = 'hidden';
      }
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = 'unset';
    }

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

    dialog.addEventListener('click', handleBackdropClick);
    return () => {
      dialog.removeEventListener('click', handleBackdropClick);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 m-auto w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#0d101a] text-slate-200 border border-white/10 p-0 shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-md outline-none"
    >
      <div className="relative">
        {/* Sticky Action Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#0f1422]/90 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-indigo-400" />
            <h2 id="resume-modal-title" className="text-base font-bold text-white">
              Gaurav Jangid &middot; Official Curriculum Vitae
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition-colors"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <a
              href="./gaurav-jangid-resume.pdf"
              download="Gaurav_Jangid_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-500 transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download File</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Resume Sheet */}
        <div className="p-8 space-y-6 text-sm text-slate-300 print:text-black print:bg-white">
          {/* Header */}
          <div className="border-b border-white/10 pb-6">
            <h1 className="text-2xl font-extrabold text-white">{PERSONAL_INFO.name}</h1>
            <p className="text-indigo-400 font-medium text-sm mt-0.5">{PERSONAL_INFO.role}</p>
            <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-indigo-400" /> {PERSONAL_INFO.location}
              </span>
              <span className="flex items-center gap-1">
                <Mail className="h-3.5 w-3.5 text-indigo-400" /> {PERSONAL_INFO.email}
              </span>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-indigo-300 hover:underline"
              >
                <LinkedinIcon className="h-3.5 w-3.5" /> LinkedIn Profile
              </a>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400">Education</h3>
            <div className="rounded-lg bg-white/[0.02] p-4 border border-white/5">
              <div className="flex justify-between items-start font-medium text-white">
                <div>
                  <div className="text-sm font-semibold">{PERSONAL_INFO.education.degree}</div>
                  <div className="text-xs text-slate-400">Computer Science &amp; Engineering &middot; {PERSONAL_INFO.education.semester}</div>
                </div>
                <span className="text-xs text-indigo-400 font-mono">{PERSONAL_INFO.education.status}</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">
                Focused on Data Structures, Algorithms, Database Management Systems, Operating Systems, Mobile Application Development, and Web Technologies.
              </p>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400">Technical Skills</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg bg-white/[0.02] p-3 border border-white/5">
                <span className="font-semibold text-white">Languages:</span> Python, Kotlin, JavaScript, HTML5, CSS3, SQL, PHP
              </div>
              <div className="rounded-lg bg-white/[0.02] p-3 border border-white/5">
                <span className="font-semibold text-white">Mobile Development:</span> Android SDK, Jetpack Compose, Material 3, Android Studio
              </div>
              <div className="rounded-lg bg-white/[0.02] p-3 border border-white/5">
                <span className="font-semibold text-white">Backend &amp; Data:</span> PHP, RESTful APIs, MySQL, SQLite, JSON
              </div>
              <div className="rounded-lg bg-white/[0.02] p-3 border border-white/5">
                <span className="font-semibold text-white">Tools &amp; Workflows:</span> Git, GitHub, VS Code, Generative AI APIs, Postman
              </div>
            </div>
          </div>

          {/* Key Featured Projects */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400">Featured Technical Projects</h3>
            {PROJECTS.map((proj) => (
              <div key={proj.id} className="rounded-lg bg-white/[0.02] p-4 border border-white/5 space-y-1.5">
                <div className="flex justify-between items-baseline">
                  <span className="font-semibold text-white text-sm">
                    {proj.title} &mdash; <span className="text-xs text-slate-400 font-normal">{proj.subtitle}</span>
                  </span>
                  <span className="text-[11px] font-mono text-cyan-400">{proj.status}</span>
                </div>
                <p className="text-xs text-slate-300">{proj.summary}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.techStack.map((tech) => (
                    <span key={tech} className="rounded bg-black/40 px-2 py-0.5 text-[10px] text-slate-400 font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Engineering Philosophy */}
          <div className="space-y-2 border-t border-white/10 pt-4 text-xs text-slate-400">
            <span className="font-semibold text-white">Professional Objective:</span>
            <p>
              Motivated Computer Science Engineering undergraduate seeking an entry-level software or application development role. Ready to apply native Android development, full-stack web integration, and AI-assisted engineering to build practical, scalable software.
            </p>
          </div>
        </div>
      </div>
    </dialog>
  );
};
