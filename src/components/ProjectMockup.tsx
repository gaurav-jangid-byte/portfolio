import React, { useState } from 'react';
import {
  Truck,
  MapPin,
  MessageSquare,
  Search,
  MousePointer,
  Wifi,
  Printer,
  QrCode,
  FileText,
  Sparkles,
  CheckCircle,
  Briefcase,
  TrendingUp,
} from 'lucide-react';

interface ProjectMockupProps {
  type: 'fleetmgr' | 'copivo' | 'airmouse' | 'gx1' | 'jobagent';
}

export const ProjectMockup: React.FC<ProjectMockupProps> = ({ type }) => {
  // Interactive state for mockups
  const [activeTab, setActiveTab] = useState<'trips' | 'vehicles'>('trips');
  const [mouseTouch, setMouseTouch] = useState<{ x: number; y: number } | null>(null);
  const [printColor, setPrintColor] = useState<'bw' | 'color'>('bw');
  const [printBinding, setPrintBinding] = useState<boolean>(true);

  if (type === 'fleetmgr') {
    return (
      <div className="w-full rounded-xl bg-[#090b12] border border-white/10 overflow-hidden text-xs text-slate-300 font-sans shadow-2xl">
        {/* Mock Window Top Bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#0d101b] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className="ml-2 font-mono text-[11px] font-medium text-slate-400">
              FleetMgr &middot; Operations Dashboard
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-medium text-emerald-400 border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live Telemetry
            </span>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-4 space-y-3.5">
          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg bg-white/[0.03] p-2.5 border border-white/5">
              <div className="text-[10px] text-slate-400">Active Fleet</div>
              <div className="text-base font-bold text-white mt-0.5">14 / 18</div>
              <div className="text-[9px] text-emerald-400 mt-0.5 flex items-center gap-0.5">
                <TrendingUp className="w-2.5 h-2.5" /> 78% Utilization
              </div>
            </div>
            <div className="rounded-lg bg-white/[0.03] p-2.5 border border-white/5">
              <div className="text-[10px] text-slate-400">On-Time Rate</div>
              <div className="text-base font-bold text-emerald-400 mt-0.5">98.4%</div>
              <div className="text-[9px] text-slate-400 mt-0.5">Past 30 days</div>
            </div>
            <div className="rounded-lg bg-white/[0.03] p-2.5 border border-white/5">
              <div className="text-[10px] text-slate-400">Active Trips</div>
              <div className="text-base font-bold text-indigo-400 mt-0.5">8 En Route</div>
              <div className="text-[9px] text-slate-400 mt-0.5">4 Scheduled</div>
            </div>
          </div>

          {/* Tab selector */}
          <div className="flex gap-2 border-b border-white/10 pb-1.5">
            <button
              onClick={() => setActiveTab('trips')}
              className={`text-[11px] font-medium pb-1 transition-colors ${
                activeTab === 'trips'
                  ? 'text-indigo-400 border-b-2 border-indigo-500'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Active Dispatches
            </button>
            <button
              onClick={() => setActiveTab('vehicles')}
              className={`text-[11px] font-medium pb-1 transition-colors ${
                activeTab === 'vehicles'
                  ? 'text-indigo-400 border-b-2 border-indigo-500'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Vehicle Telemetry
            </button>
          </div>

          {/* List content */}
          {activeTab === 'trips' ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-lg bg-[#121624] p-2.5 border border-white/5 hover:border-indigo-500/30 transition-colors">
                <div className="flex items-center gap-2.5">
                  <div className="rounded bg-indigo-500/10 p-1.5 text-indigo-400">
                    <Truck className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-medium text-white flex items-center gap-1.5 text-[11px]">
                      <span>TRIP-892</span>
                      <span className="text-slate-400">&bull; Jaipur &rarr; Delhi NCR</span>
                    </div>
                    <div className="text-[10px] text-slate-400 flex items-center gap-2 mt-0.5">
                      <span>Vehicle: RJ-14-GA-9021</span>
                      <span>ETA: 2h 45m</span>
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-400 border border-amber-500/20">
                  En Route
                </span>
              </div>

              <div className="flex items-center justify-between rounded-lg bg-[#121624] p-2.5 border border-white/5 hover:border-indigo-500/30 transition-colors">
                <div className="flex items-center gap-2.5">
                  <div className="rounded bg-emerald-500/10 p-1.5 text-emerald-400">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-medium text-white flex items-center gap-1.5 text-[11px]">
                      <span>TRIP-891</span>
                      <span className="text-slate-400">&bull; Ahmedabad &rarr; Jaipur</span>
                    </div>
                    <div className="text-[10px] text-slate-400 flex items-center gap-2 mt-0.5">
                      <span>Delivered &bull; Proof of delivery signed</span>
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400 border border-emerald-500/20">
                  Completed
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="rounded-lg bg-[#121624] p-2.5 border border-white/5 space-y-1">
                <div className="flex justify-between text-[11px] font-medium text-white">
                  <span>Truck #04 &bull; RJ-14-GA-9021</span>
                  <span className="text-emerald-400">Normal (Fuel 82%)</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-indigo-500 h-full rounded-full" style={{ width: '82%' }} />
                </div>
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>Odometer: 42,150 km</span>
                  <span>Engine Temp: 88&deg;C</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (type === 'copivo') {
    return (
      <div className="mx-auto w-full max-w-[280px] rounded-3xl bg-[#090b12] border-4 border-slate-800 p-2 shadow-2xl text-slate-300 font-sans">
        {/* Mobile Camera Notch & Speaker */}
        <div className="flex justify-center mb-2">
          <div className="h-3.5 w-24 rounded-full bg-slate-800/80 flex items-center justify-center">
            <div className="h-1.5 w-1.5 rounded-full bg-slate-900" />
          </div>
        </div>

        {/* In-app header */}
        <div className="rounded-2xl bg-[#0e121e] p-3 space-y-2.5 border border-white/5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-indigo-400">Copivo</span>
              <div className="text-xs font-bold text-white flex items-center gap-1">
                <MapPin className="h-3 w-3 text-red-400" /> Jaipur, Rajasthan
              </div>
            </div>
            <div className="h-6 w-6 rounded-full bg-indigo-500/20 flex items-center justify-center text-[10px] font-bold text-indigo-300">
              GJ
            </div>
          </div>

          {/* Search bar */}
          <div className="flex items-center gap-2 rounded-lg bg-black/40 px-2.5 py-1.5 text-[10px] text-slate-400 border border-white/5">
            <Search className="h-3 w-3 text-slate-500" />
            <span>Search local stores, cafes, craft...</span>
          </div>

          {/* Category Chips */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 text-[9px]">
            <span className="rounded-full bg-indigo-500 text-white px-2 py-0.5 whitespace-nowrap font-medium">
              All Local
            </span>
            <span className="rounded-full bg-white/5 text-slate-300 px-2 py-0.5 whitespace-nowrap border border-white/5">
              Handicrafts
            </span>
            <span className="rounded-full bg-white/5 text-slate-300 px-2 py-0.5 whitespace-nowrap border border-white/5">
              Cafes
            </span>
          </div>

          {/* Store Card Preview */}
          <div className="rounded-xl bg-gradient-to-br from-slate-900 to-[#141829] p-2.5 border border-white/5 space-y-1.5">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-[11px] font-semibold text-white">Jaipur Artisan Pottery</div>
                <div className="text-[9px] text-slate-400 flex items-center gap-1">
                  <span>0.4 km away</span> &bull; <span>Open till 8 PM</span>
                </div>
              </div>
              <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-bold text-emerald-400">
                ★ 4.9
              </span>
            </div>

            {/* In-app chat snippet */}
            <div className="rounded-lg bg-black/40 p-2 border border-white/5 text-[9px] space-y-1">
              <div className="text-indigo-300 font-medium flex items-center gap-1">
                <MessageSquare className="h-2.5 w-2.5" /> Customer Inquiry
              </div>
              <p className="text-slate-300 italic">"Do you have hand-painted blue ceramic platters in stock today?"</p>
              <div className="text-emerald-400 font-medium">Owner: "Yes! 4 distinct designs available."</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'airmouse') {
    return (
      <div className="mx-auto w-full max-w-[280px] rounded-3xl bg-[#090b12] border-4 border-slate-800 p-2 shadow-2xl text-slate-300 font-sans">
        {/* Notch */}
        <div className="flex justify-center mb-2">
          <div className="h-3 w-20 rounded-full bg-slate-800/80" />
        </div>

        <div className="rounded-2xl bg-[#0d101a] p-3 space-y-2.5 border border-white/5">
          {/* Connection Banner */}
          <div className="flex items-center justify-between rounded-lg bg-indigo-500/10 px-2.5 py-1.5 border border-indigo-500/20 text-[10px]">
            <div className="flex items-center gap-1.5 text-indigo-300 font-medium">
              <Wifi className="h-3 w-3 text-cyan-400 animate-pulse" />
              <span>AirMouse Connected</span>
            </div>
            <span className="font-mono text-[9px] text-cyan-400">3.8 ms</span>
          </div>

          {/* Interactive Trackpad Surface */}
          <div
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setMouseTouch({ x: e.clientX - rect.left, y: e.clientY - rect.top });
            }}
            onMouseLeave={() => setMouseTouch(null)}
            className="relative h-44 rounded-xl bg-gradient-to-b from-[#131726] to-[#0a0d17] border border-white/10 flex flex-col justify-between p-2.5 select-none cursor-crosshair overflow-hidden"
          >
            {/* Grid line overlay */}
            <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none" />

            <div className="flex justify-between items-center text-[9px] text-slate-400 z-10">
              <span className="flex items-center gap-1">
                <MousePointer className="h-3 w-3 text-indigo-400" /> Touch Surface
              </span>
              <span>2-Finger Scroll Active</span>
            </div>

            {/* Ripple when touched */}
            {mouseTouch && (
              <div
                className="absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/80 bg-cyan-400/20 pointer-events-none animate-ping"
                style={{ left: mouseTouch.x, top: mouseTouch.y }}
              />
            )}

            <div className="text-center text-[10px] text-slate-500 z-10">
              Tap for Left-Click &bull; 2-Finger for Right-Click
            </div>
          </div>

          {/* Physical Buttons Simulation */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              className="rounded-lg bg-white/5 hover:bg-white/10 active:bg-indigo-500/30 p-2 text-center text-[10px] font-medium text-slate-300 border border-white/5 transition-colors"
            >
              Left Click
            </button>
            <button
              type="button"
              className="rounded-lg bg-white/5 hover:bg-white/10 active:bg-indigo-500/30 p-2 text-center text-[10px] font-medium text-slate-300 border border-white/5 transition-colors"
            >
              Right Click
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'gx1') {
    return (
      <div className="mx-auto w-full max-w-[280px] rounded-3xl bg-[#090b12] border-4 border-slate-800 p-2 shadow-2xl text-slate-300 font-sans">
        <div className="flex justify-center mb-2">
          <div className="h-3 w-20 rounded-full bg-slate-800/80" />
        </div>

        <div className="rounded-2xl bg-[#0e121e] p-3 space-y-2.5 border border-white/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Printer className="h-4 w-4 text-indigo-400" />
              <span className="text-xs font-bold text-white">GX1 Print Express</span>
            </div>
            <span className="rounded bg-indigo-500/20 px-1.5 py-0.5 text-[9px] font-medium text-indigo-300">
              Mobile Flow
            </span>
          </div>

          {/* Staged Document Card */}
          <div className="rounded-xl bg-[#131726] p-2.5 border border-white/5 flex items-center gap-2">
            <div className="rounded-lg bg-indigo-500/10 p-2 text-indigo-400">
              <FileText className="h-4 w-4" />
            </div>
            <div className="overflow-hidden">
              <div className="text-[11px] font-semibold text-white truncate">Project_Submission_V3.pdf</div>
              <div className="text-[9px] text-slate-400">32 Pages &bull; 2.4 MB</div>
            </div>
          </div>

          {/* Print Options */}
          <div className="space-y-1.5 text-[10px]">
            <div className="flex justify-between items-center text-slate-400">
              <span>Color Mode:</span>
              <div className="flex rounded-md bg-black/40 p-0.5 border border-white/5">
                <button
                  type="button"
                  onClick={() => setPrintColor('bw')}
                  className={`px-2 py-0.5 rounded text-[9px] font-medium ${
                    printColor === 'bw' ? 'bg-indigo-600 text-white' : 'text-slate-400'
                  }`}
                >
                  B&amp;W
                </button>
                <button
                  type="button"
                  onClick={() => setPrintColor('color')}
                  className={`px-2 py-0.5 rounded text-[9px] font-medium ${
                    printColor === 'color' ? 'bg-indigo-600 text-white' : 'text-slate-400'
                  }`}
                >
                  Color
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center text-slate-400">
              <span>Spiral Binding:</span>
              <button
                type="button"
                onClick={() => setPrintBinding(!printBinding)}
                className={`px-2 py-0.5 rounded text-[9px] font-medium border border-white/5 ${
                  printBinding ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-black/40 text-slate-500'
                }`}
              >
                {printBinding ? 'Included (+₹30)' : 'None'}
              </button>
            </div>
          </div>

          {/* Matched Shop & Pickup QR */}
          <div className="rounded-xl bg-black/40 p-2 border border-white/5 flex items-center justify-between text-[10px]">
            <div>
              <div className="text-white font-medium">Campus PrintHub (0.2 km)</div>
              <div className="text-emerald-400 text-[9px]">Pickup Ready: ~12 Mins</div>
            </div>
            <div className="rounded bg-white p-1 text-black">
              <QrCode className="h-6 w-6" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // AI Job Agent Mockup
  return (
    <div className="w-full rounded-xl bg-[#090b12] border border-white/10 overflow-hidden text-xs text-slate-300 font-sans shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0d101b] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
          <span className="font-mono text-[11px] font-medium text-slate-300">AI Job Agent &middot; Pipeline Intelligence</span>
        </div>
        <span className="rounded-full bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold text-indigo-400 border border-indigo-500/20">
          Match Engine v2.1
        </span>
      </div>

      <div className="p-4 space-y-3">
        {/* Analyzed Target Role */}
        <div className="rounded-lg bg-[#121626] p-3 border border-white/5 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-indigo-400" />
              <div>
                <div className="font-semibold text-white text-[11px]">Software Developer (Android &amp; Full-Stack)</div>
                <div className="text-[10px] text-slate-400">Targeting: Entry-Level / Graduate Engineer</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-bold text-emerald-400">92% Match</div>
              <div className="text-[9px] text-slate-400">ATS Keyword Score</div>
            </div>
          </div>

          {/* AI Tailoring Insight Callout */}
          <div className="rounded-md bg-indigo-500/10 p-2 border border-indigo-500/20 text-[10px] text-indigo-200 flex items-start gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-indigo-400 shrink-0 mt-0.5" />
            <span>
              <strong>AI Recommendation:</strong> Highlight your Jetpack Compose architecture from <em>AirMouse</em> &amp; PHP API design from <em>FleetMgr</em>.
            </span>
          </div>
        </div>

        {/* Pipeline Stages Mini-Board */}
        <div className="grid grid-cols-3 gap-2 text-[10px]">
          <div className="rounded-lg bg-black/40 p-2 border border-white/5">
            <div className="text-slate-400 font-medium mb-1.5 flex items-center justify-between">
              <span>Applied (4)</span>
              <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
            </div>
            <div className="rounded bg-[#141829] p-1.5 text-white font-medium text-[9px] mb-1">
              Fintech Labs &middot; App Dev
            </div>
            <div className="rounded bg-[#141829] p-1.5 text-white font-medium text-[9px]">
              SaaS Co &middot; Junior Dev
            </div>
          </div>

          <div className="rounded-lg bg-black/40 p-2 border border-white/5">
            <div className="text-indigo-400 font-medium mb-1.5 flex items-center justify-between">
              <span>Technical (2)</span>
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
            </div>
            <div className="rounded bg-indigo-950/40 border border-indigo-500/30 p-1.5 text-white font-medium text-[9px]">
              CloudScale &middot; Coding Test
            </div>
          </div>

          <div className="rounded-lg bg-black/40 p-2 border border-white/5">
            <div className="text-emerald-400 font-medium mb-1.5 flex items-center justify-between">
              <span>Interviews (1)</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </div>
            <div className="rounded bg-emerald-950/40 border border-emerald-500/30 p-1.5 text-white font-medium text-[9px]">
              NextGen &middot; Founder Round
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
