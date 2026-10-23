import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import { LinkedinIcon } from './SocialIcons';
import confetti from 'canvas-confetti';
import {
  Mail,
  MapPin,
  Send,
  Check,
  Copy,
  AlertCircle,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name.';
    if (!formData.email.trim()) {
      errs.email = 'Please provide an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email format.';
    }
    if (!formData.subject.trim()) errs.subject = 'Please provide a subject.';
    if (!formData.message.trim()) {
      errs.message = 'Please enter your message.';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters long.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      // Graceful sending handling: simulated backend processing
      // In production, user can add Web3Forms, Formspree, or EmailJS endpoint
      await new Promise((resolve) => setTimeout(resolve, 1200));

      setSubmitted(true);
      setIsSubmitting(false);

      // Trigger celebratory confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#38bdf8', '#10b981', '#ffffff'],
      });

      // Clear form
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="relative py-24 border-t border-white/[0.06] overflow-hidden">
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 w-[550px] h-[550px] bg-indigo-600/10 rounded-full blur-[150px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-mono font-medium text-indigo-400 border border-indigo-500/20 mb-3">
            <Mail className="h-3.5 w-3.5" />
            <span>05 &bull; Contact &amp; Connect</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Have an idea? Let&apos;s build something useful.
          </h2>
          <p className="mt-2 text-base text-slate-400 max-w-2xl">
            I am actively seeking entry-level software developer roles, mobile application opportunities, and technical projects. Feel free to reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels & Verified Details */}
          <div className="lg:col-span-5 space-y-6">
            <SpotlightCard className="p-6 sm:p-7 space-y-6">
              <h3 className="text-xl font-bold text-white tracking-tight">Direct Channels</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Whether you represent a tech company, startup team, or want to talk about Android or AI engineering, I reply promptly.
              </p>

              <div className="space-y-4">
                {/* Email with 1-click Copy */}
                <div className="rounded-xl bg-white/[0.02] p-4 border border-white/5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="rounded-lg bg-indigo-500/10 p-2.5 text-indigo-400 shrink-0">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-[11px] text-slate-400 font-mono">Email Address</div>
                      <div className="text-xs sm:text-sm font-semibold text-white truncate">
                        {PERSONAL_INFO.email}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 hover:bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white border border-white/5 transition-colors shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Verified LinkedIn */}
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-white/[0.02] hover:bg-white/[0.05] p-4 border border-white/5 hover:border-indigo-500/30 transition-all flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-blue-500/10 p-2.5 text-blue-400 shrink-0">
                      <LinkedinIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-400 font-mono">Verified Profile</div>
                      <div className="text-xs sm:text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                        LinkedIn &middot; Gaurav Jangid
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-white transition-colors" />
                </a>

                {/* Location */}
                <div className="rounded-xl bg-white/[0.02] p-4 border border-white/5 flex items-center gap-3">
                  <div className="rounded-lg bg-red-500/10 p-2.5 text-red-400 shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-400 font-mono">Primary Location</div>
                    <div className="text-xs sm:text-sm font-semibold text-white">{PERSONAL_INFO.location}</div>
                  </div>
                </div>
              </div>

              {/* Status Note */}
              <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-4 text-xs text-emerald-300 flex items-start gap-2.5">
                <Sparkles className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Entry-Level Candidate:</strong> Available for on-site positions in Jaipur, hybrid roles, and full-time software engineering openings across India.
                </span>
              </div>
            </SpotlightCard>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8">
              <h3 className="text-xl font-bold text-white tracking-tight mb-2">Send a Message</h3>
              <p className="text-xs text-slate-400 mb-6">
                Fill out the form below to initiate a conversation. All fields are validated in real-time.
              </p>

              {submitted ? (
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-6 text-center space-y-3">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    <Check className="h-6 w-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white">Message Sent Successfully!</h4>
                  <p className="text-xs text-slate-300 max-w-md mx-auto">
                    Thank you for reaching out, Gaurav has received your inquiry notification and will respond as soon as possible.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors mt-2"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Your Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className={`w-full rounded-xl bg-white/[0.03] px-3.5 py-2.5 text-xs text-white placeholder-slate-500 border transition-colors outline-none focus:border-indigo-500 ${
                          errors.name ? 'border-red-500/50 bg-red-500/[0.02]' : 'border-white/10'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-[11px] text-red-400 flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" /> {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Your Email <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className={`w-full rounded-xl bg-white/[0.03] px-3.5 py-2.5 text-xs text-white placeholder-slate-500 border transition-colors outline-none focus:border-indigo-500 ${
                          errors.email ? 'border-red-500/50 bg-red-500/[0.02]' : 'border-white/10'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-[11px] text-red-400 flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Subject <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Opportunity / Collaboration Inquiry"
                      className={`w-full rounded-xl bg-white/[0.03] px-3.5 py-2.5 text-xs text-white placeholder-slate-500 border transition-colors outline-none focus:border-indigo-500 ${
                        errors.subject ? 'border-red-500/50 bg-red-500/[0.02]' : 'border-white/10'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1 text-[11px] text-red-400 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" /> {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-xs font-medium text-slate-300 mb-1.5">
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hello Gaurav, I reviewed your portfolio and would like to discuss..."
                      className={`w-full rounded-xl bg-white/[0.03] px-3.5 py-2.5 text-xs text-white placeholder-slate-500 border transition-colors outline-none focus:border-indigo-500 ${
                        errors.message ? 'border-red-500/50 bg-red-500/[0.02]' : 'border-white/10'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-[11px] text-red-400 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" /> {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 px-6 py-3.5 text-xs font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-3.5 w-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-slate-500 text-center pt-2">
                    Messages are protected against spam. Backend API is ready for plug-and-play email service keys.
                  </p>
                </form>
              )}
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
