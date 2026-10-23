import React, { useState } from 'react';
import { JOURNEY_STEPS } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import {
  Compass,
  Search,
  Layers,
  Code2,
  Cpu,
  CheckCircle2,
  ArrowRight,
  GitCommit,
} from 'lucide-react';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Search,
  Layers,
  Code2,
  Cpu,
  CheckCircle2,
};

export const Approach: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  return (
    <section id="approach" className="relative py-24 border-t border-white/[0.06] overflow-hidden">
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/3 w-[450px] h-[450px] bg-indigo-600/10 rounded-full blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-mono font-medium text-indigo-400 border border-indigo-500/20 mb-3">
            <Compass className="h-3.5 w-3.5" />
            <span>04 &bull; Engineering Approach</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            How I turn ideas into working applications.
          </h2>
          <p className="mt-2 text-base text-slate-400 max-w-2xl">
            A practical 5-step methodology refined through personal and academic projects to ensure software is scoped clearly, architected cleanly, and verified thoroughly.
          </p>
        </div>

        {/* Interactive Steps Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Step Selector List */}
          <div className="lg:col-span-5 space-y-3">
            {JOURNEY_STEPS.map((step) => {
              const Icon = iconMap[step.icon] || GitCommit;
              const isSelected = activeStep === step.step;

              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => setActiveStep(step.step)}
                  className={`w-full text-left rounded-xl p-4 border transition-all duration-200 flex items-start gap-4 ${
                    isSelected
                      ? 'bg-indigo-600/15 border-indigo-500/50 shadow-lg shadow-indigo-500/10'
                      : 'bg-[#0d101b]/80 border-white/[0.06] hover:bg-white/[0.04] hover:border-white/10'
                  }`}
                >
                  <div
                    className={`rounded-lg p-2 font-mono text-xs font-bold shrink-0 transition-colors flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white/5 text-slate-400 border border-white/5'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>0{step.step}</span>
                  </div>
                  <div className="overflow-hidden">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-bold ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                        {step.title}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {step.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Step Deep-Dive Card */}
          <div className="lg:col-span-7">
            {JOURNEY_STEPS.filter((s) => s.step === activeStep).map((step) => {
              const Icon = iconMap[step.icon] || GitCommit;

              return (
                <SpotlightCard key={step.step} className="p-6 sm:p-8 space-y-6">
                  {/* Step Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-indigo-500/10 p-3 text-indigo-400 border border-indigo-500/20">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="font-mono text-xs text-indigo-400 uppercase tracking-widest font-semibold">
                          Stage 0{step.step} of 05
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold text-white mt-0.5">{step.title}</h3>
                      </div>
                    </div>
                  </div>

                  {/* Deep Description */}
                  <div className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    <p>{step.fullDesc}</p>
                  </div>

                  {/* Typical Deliverables */}
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      Concrete Outputs &amp; Focus Areas
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {step.deliverables.map((item, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg bg-white/[0.02] p-3 border border-white/5 text-xs text-slate-300 flex items-center gap-2"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Next Step Navigation */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs text-slate-500 font-mono">
                      Phase {step.step} &rarr; Continuous Iteration
                    </span>
                    {step.step < 5 ? (
                      <button
                        type="button"
                        onClick={() => setActiveStep(step.step + 1)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                      >
                        <span>Next: {JOURNEY_STEPS[step.step].title}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveStep(1)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                      >
                        <span>Restart Approach Flow</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
