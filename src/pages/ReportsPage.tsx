import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { MOCK_CAMPAIGNS, MOCK_COUNSELLORS } from '../data/mockData';
import { AIIndicator } from '../components/ai/AIIndicator';
import { getReportSummary } from '../lib/ai-demo';
import { BarChart3, TrendingUp, Download, Users, Award, DollarSign, Sparkles, Copy, RefreshCw, MessageCircleQuestion } from 'lucide-react';

const REPORT_QUESTIONS = [
  'Which program has the best conversion?',
  'What changed this week?',
  'Which source generates the most enrollments?',
  'Where is the biggest funnel drop?'
];

export const ReportsPage: React.FC = () => {
  const { addToast, aiConfig } = useCRM();
  const [showAISummary, setShowAISummary] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [askAnswer, setAskAnswer] = useState<string | null>(null);
  const summary = getReportSummary('enrollment');

  const handleExportPDF = () => {
    addToast('Report Generated', 'Full Manipal University Jaipur Admissions Analytics PDF ready.');
  };

  const handleAskQuestion = (q: string) => {
    const answers: Record<string, string> = {
      'Which program has the best conversion?': 'B.Tech CSE currently has the strongest lead-to-enrollment conversion rate among all active programs, followed by BCA.',
      'What changed this week?': 'Applications are down 8.2% versus last week, driven mainly by a decline in Google Ads leads for B.Tech CSE. Organic enquiries held steady.',
      'Which source generates the most enrollments?': 'Organic Website leads convert to enrollment at the highest rate, ahead of Google Ads and Meta Ads.',
      'Where is the biggest funnel drop?': 'The largest drop-off occurs between Qualified and Application Started — roughly a third of qualified leads have not yet begun their application.'
    };
    setAskAnswer(answers[q] || 'I analyzed the current report data but do not have a predefined answer for that question in this demo.');
  };

  return (
    <div className="muj-canvas">
      <div className="muj-canvas-inner space-y-6">

        {/* Header */}
        <div className="muj-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="muj-heading text-2xl font-normal">
                Reports, Campaign ROI & Counsellor Leaderboard
              </h1>
              <span className="muj-badge muj-badge-orange">
                Intake 2026–27
              </span>
            </div>
            <p className="text-xs text-[#77736c] mt-1">
              Analyze acquisition channels, counsellor conversion velocity, cost per lead, and program fill rates.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {aiConfig.enabled && aiConfig.reportSummary && (
              <button
                onClick={() => setShowAISummary(true)}
                className="muj-btn-ghost"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#a94312]" />
                <span>Generate Summary</span>
              </button>
            )}
            <button
              onClick={handleExportPDF}
              className="muj-btn-primary"
            >
              <Download className="w-4 h-4" />
              <span>Export Analytics</span>
            </button>
          </div>
        </div>

        {/* Marito Competitor Comparison Benchmark */}
        <div className="muj-card p-4 bg-[#faf4ef] border-[#d7b9a7] text-xs space-y-1">
          <div className="flex items-center justify-between font-bold text-[#8c3d14] text-[11px] uppercase tracking-wider">
            <span>Marito Platform Performance Comparison & Audit</span>
            <span className="muj-badge muj-badge-orange">Market Intelligence</span>
          </div>
          <p className="text-[#3b3935] leading-relaxed">
            Market analysis against Marito CRM indicates 14% higher lead-to-counsellor routing efficiency at MUJ due to real-time status sync, automated document validation, and localized WhatsApp interaction tracking.
          </p>
        </div>

      {/* AI Executive Report Summary (PRD Section 177-178) */}
      {aiConfig.enabled && aiConfig.reportSummary && showAISummary && (
        <div className="bg-white rounded-2xl border border-[#FFECE5] shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-900 text-sm">AI Executive Summary</h3>
              <AIIndicator label="Demo AI" />
            </div>
            <div className="flex items-center gap-2 text-xs">
              <button
                onClick={() => addToast('Summary copied', 'Executive summary copied to clipboard (demo).')}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold flex items-center gap-1"
              >
                <Copy className="w-3 h-3" /> Copy Summary
              </button>
              <button
                onClick={() => addToast('Summary refreshed', 'Executive summary regenerated from current pipeline data.')}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> Refresh
              </button>
              <button
                onClick={() => addToast('Export queued', 'Summary will be included in the next exported report.')}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold"
              >
                Export
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-700 leading-relaxed">{summary.executiveSummary}</p>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Recommended Attention</p>
            <ul className="space-y-1 text-xs text-slate-700">
              {summary.recommendedAttention.map((item, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-[#E35300] mt-1.5 shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Ask about this report (Section 178) */}
          <div className="pt-3 border-t border-slate-100">
            <button
              onClick={() => setAskOpen(!askOpen)}
              className="text-xs font-semibold text-[#C44300] flex items-center gap-1.5"
            >
              <MessageCircleQuestion className="w-3.5 h-3.5" />
              Ask about this report
            </button>
            {askOpen && (
              <div className="mt-2.5 space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {REPORT_QUESTIONS.map(q => (
                    <button
                      key={q}
                      onClick={() => handleAskQuestion(q)}
                      className="px-2.5 py-1 rounded-lg bg-orange-50 hover:bg-orange-100 border border-[#FFD2C2] text-[#C44300] text-[11px] font-semibold"
                    >
                      {q}
                    </button>
                  ))}
                </div>
                {askAnswer && (
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700">
                    {askAnswer}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Campaign ROI Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-sm">Digital Campaign ROI & Lead Generation Performance</h3>
          <span className="text-xs text-slate-500 font-semibold">Active Channels</span>
        </div>

        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
                <th className="p-3">Campaign Name</th>
                <th className="p-3">Source / Channel</th>
                <th className="p-3">Total Leads</th>
                <th className="p-3">Qualified</th>
                <th className="p-3">Enrollments</th>
                <th className="p-3">Conversion Rate</th>
                <th className="p-3">Cost / Lead (INR)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {MOCK_CAMPAIGNS.map(camp => (
                <tr key={camp.id} className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-slate-900">{camp.name}</td>
                  <td className="p-3 text-slate-600">{camp.source} ({camp.medium})</td>
                  <td className="p-3 text-slate-800">{camp.leadsGenerated}</td>
                  <td className="p-3 text-emerald-700 font-bold">{camp.qualifiedLeads}</td>
                  <td className="p-3 text-[#E35300] font-black">{camp.enrollments}</td>
                  <td className="p-3 text-blue-600 font-bold">{camp.conversionRate}%</td>
                  <td className="p-3 font-mono text-slate-700">₹{camp.costPerLeadINR}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Counsellor Leaderboard */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
        <h3 className="font-bold text-slate-900 text-sm">Counsellor Conversion & Velocity Leaderboard</h3>

        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
                <th className="p-3">Counsellor</th>
                <th className="p-3">Team</th>
                <th className="p-3">Active Pipeline</th>
                <th className="p-3">Applications</th>
                <th className="p-3">Paid Enrollments</th>
                <th className="p-3">Conversion Rate</th>
                <th className="p-3">Avg Response Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {MOCK_COUNSELLORS.map(coun => (
                <tr key={coun.id} className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-slate-900">{coun.name}</td>
                  <td className="p-3 text-slate-600">{coun.team}</td>
                  <td className="p-3 text-slate-800">{coun.activeLeads}</td>
                  <td className="p-3 text-blue-600 font-bold">{coun.applicationsCount}</td>
                  <td className="p-3 text-[#E35300] font-black">{coun.enrollmentsCount}</td>
                  <td className="p-3 text-emerald-700 font-bold">{coun.conversionRate}%</td>
                  <td className="p-3 font-mono text-slate-600">{coun.avgResponseTimeMin} mins</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      </div>
    </div>
  );
};
