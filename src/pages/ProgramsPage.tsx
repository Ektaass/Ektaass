import React, { useState } from 'react';
import { MOCK_PROGRAMS } from '../data/mockData';
import { useCRM } from '../context/CRMContext';
import { AIIndicator } from '../components/ai/AIIndicator';
import { getEnrollmentForecast } from '../lib/ai-demo';
import { GraduationCap, BookOpen, Search, Layers, IndianRupee, TrendingUp, Target } from 'lucide-react';

export const ProgramsPage: React.FC = () => {
  const { aiConfig } = useCRM();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState<string>('all');
  const forecast = getEnrollmentForecast();

  const faculties = Array.from(new Set(MOCK_PROGRAMS.map(p => p.faculty)));

  const filteredPrograms = MOCK_PROGRAMS.filter(p => {
    const textMatch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.faculty.toLowerCase().includes(searchTerm.toLowerCase());

    if (!textMatch) return false;
    if (selectedFaculty !== 'all' && p.faculty !== selectedFaculty) return false;
    return true;
  });

  return (
    <div className="muj-canvas">
      <div className="muj-canvas-inner space-y-6">

        {/* Header */}
        <div className="muj-card p-5">
          <h1 className="muj-heading text-2xl font-normal">
            Manipal University Jaipur · Academic Programs Directory
          </h1>
          <p className="text-xs text-[#77736c] mt-1">
            Seat quotas, tuition fee schedules, eligibility criteria, and admission progress across MUJ faculties.
          </p>
        </div>

      {/* AI Enrollment Forecast (PRD Section 175-176) */}
      {aiConfig.enabled && aiConfig.enrollmentForecast && (
        <div className="bg-white rounded-2xl border border-[#FFECE5] shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-900 text-sm">AI Enrollment Forecast</h3>
              <AIIndicator label="Demo AI" />
            </div>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
              {forecast.status}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Current Enrolled</div>
              <div className="text-lg font-black text-slate-900 mt-0.5">{forecast.currentEnrolled.toLocaleString('en-IN')}</div>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Target</div>
              <div className="text-lg font-black text-slate-900 mt-0.5">{forecast.target.toLocaleString('en-IN')}</div>
            </div>
            <div className="bg-[#FFF5F0] p-3 rounded-xl border border-[#FFD2C2]">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#C44300] flex items-center gap-1"><TrendingUp className="w-3 h-3" /> AI Projection</div>
              <div className="text-lg font-black text-[#E35300] mt-0.5">{forecast.projected.toLocaleString('en-IN')}</div>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1"><Target className="w-3 h-3" /> Confidence Range</div>
              <div className="text-sm font-black text-slate-900 mt-1">{forecast.confidenceRange}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {forecast.programs.map(p => (
              <div key={p.name} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                <div className="font-bold text-slate-900">{p.name}</div>
                <div className="flex justify-between text-slate-500"><span>Target</span><span className="font-semibold text-slate-800">{p.target}</span></div>
                <div className="flex justify-between text-slate-500"><span>Current</span><span className="font-semibold text-slate-800">{p.enrolled}</span></div>
                <div className="flex justify-between text-slate-500"><span>Projected</span><span className="font-semibold text-[#E35300]">{p.projected}</span></div>
                <div className={`mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full inline-block ${
                  p.status === 'At Risk' ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-800'
                }`}>
                  {p.status}
                </div>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-slate-400 pt-2 border-t border-slate-100">{forecast.disclaimer}</p>
        </div>
      )}

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center gap-3 text-xs">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search program, course code, or faculty..."
            className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-slate-800 focus:border-[#E35300]"
          />
        </div>

        <select
          value={selectedFaculty}
          onChange={e => setSelectedFaculty(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-xl text-slate-800 focus:border-[#E35300]"
        >
          <option value="all">All MUJ Faculties</option>
          {faculties.map(f => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
      </div>

      {/* Program Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPrograms.map(p => (
          <div
            key={p.id}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-[#E35300] transition-all space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#E35300] bg-orange-50 px-2 py-0.5 rounded">
                  {p.code} · {p.level}
                </span>
                <h3 className="font-bold text-slate-900 text-sm mt-1">{p.name}</h3>
              </div>
            </div>

            <p className="text-xs text-slate-500 line-clamp-1">{p.faculty}</p>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Tuition Fee:</span>
                <strong className="text-slate-900">₹{p.tuitionFeeINR.toLocaleString('en-IN')} / yr</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Duration:</span>
                <span>{p.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-semibold">Eligibility:</span>
                <span className="text-right truncate max-w-[160px]">{p.eligibility}</span>
              </div>
            </div>

            {/* Occupancy bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-700">Enrolled Seats</span>
                <span className="font-bold text-[#E35300]">{p.enrolled} / {p.seats}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-[#E35300] h-full rounded-full"
                  style={{ width: `${Math.round((p.enrolled / p.seats) * 100)}%` }}
                />
              </div>
            </div>

          </div>
        ))}
      </div>

      </div>
    </div>
  );
};
