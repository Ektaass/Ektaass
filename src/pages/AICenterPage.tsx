import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { AIIndicator } from '../components/ai/AIIndicator';
import { parseAutomationDescription } from '../lib/ai-demo';
import {
  Sparkles, ToggleLeft, ToggleRight, Shield, Zap, RefreshCw,
  Sliders, CheckCircle2, Bot, Layers, SlidersHorizontal, Play, Info, Lock,
  ShieldCheck, Wand2
} from 'lucide-react';

export const AICenterPage: React.FC = () => {
  const {
    aiConfig, toggleGlobalAI, toggleAIFeature, applyAIPreset,
    aiDataControls, toggleAIDataControl,
    automations, aiLogs, addToast, role
  } = useCRM();

  const [activeTab, setActiveTab] = useState<'presets' | 'matrix' | 'automations' | 'logs'>('presets');

  // AI Workflow Builder — text-to-rule (PRD Section 182)
  const [automationInput, setAutomationInput] = useState('');
  const [parsedRule, setParsedRule] = useState<{ when: string; and: string[]; then: string } | null>(null);

  const featureLabels: Array<{ key: keyof typeof aiConfig; title: string; desc: string; group: string }> = [
    { key: 'leadInsights', title: 'Lead Scoring & Intent Analysis', desc: 'Predict candidate conversion likelihood based on engagement frequency.', group: 'Admissions Intelligence' },
    { key: 'leadPrioritization', title: 'AI Priority Queue', desc: 'Rank leads by simulated urgency across score, recency and engagement.', group: 'Admissions Intelligence' },
    { key: 'nextBestAction', title: 'Next Best Action Recommendations', desc: 'Suggest optimal follow-up timing and channel for counsellors.', group: 'Productivity' },
    { key: 'conversationSummary', title: 'Conversation Summarization', desc: 'Auto-summarize WhatsApp chats and phone logs into key takeaways.', group: 'Productivity' },
    { key: 'smartReplies', title: 'Smart Reply Recommendations', desc: 'Generate quick response templates for fee structures, hostels, and scholarships.', group: 'Productivity' },
    { key: 'followUpSuggestions', title: 'Follow-up Timing Suggestions', desc: 'Recommend the best time and channel to reach a student, based on past response patterns.', group: 'Productivity' },
    { key: 'applicationRisk', title: 'Application Risk & Eligibility Assistant', desc: 'Flag drop-off risk and surface an informational eligibility check for review.', group: 'Admissions Intelligence' },
    { key: 'documentInsights', title: 'Document OCR Verification Assistant', desc: 'Extract marksheet percentages and flag possible name mismatches for manual review.', group: 'Admissions Intelligence' },
    { key: 'naturalLanguageSearch', title: 'Natural Language Search', desc: 'Interpret plain-English queries into structured CRM filters.', group: 'Productivity' },
    { key: 'reportSummary', title: 'Executive Briefing & Report Summaries', desc: 'Generate executive summary reports for Admission Heads on intake progress.', group: 'Analytics' },
    { key: 'campaignInsights', title: 'Campaign & Source Insights', desc: 'Surface which marketing channels are driving qualified, converting leads.', group: 'Analytics' },
    { key: 'copilot', title: 'Admission Copilot Sidekick', desc: 'Interactive AI drawer for natural language CRM search and task drafting.', group: 'Productivity' },
    { key: 'automationSuggestions', title: 'AI Automation Suggestions', desc: 'Propose workflow rules based on observed CRM bottlenecks.', group: 'Administration' },
    { key: 'dataQuality', title: 'Data Quality Assistant', desc: 'Detect duplicate, missing or inconsistent lead records for review.', group: 'Administration' },
    { key: 'enrollmentForecast', title: 'Enrollment Predictive Forecast', desc: 'Project seat occupancy and target completion date per faculty.', group: 'Analytics' }
  ];

  const enabledCount = featureLabels.filter(f => aiConfig[f.key]).length;

  // AI Permission matrix by demo role (Section 139)
  const rolePermissions: Record<string, { can: string[]; cannot: string[] }> = {
    counsellor: {
      can: ['View AI Insights', 'Generate AI Summaries', 'Use AI Message Drafting', 'View AI Lead Score', 'Use AI Search'],
      cannot: ['Manage AI Settings', 'View AI Application Risk (org-wide)', 'View AI Reports']
    },
    admission_head: {
      can: ['View AI Insights', 'Generate AI Summaries', 'Use AI Message Drafting', 'View AI Lead Score', 'Use AI Search', 'View AI Application Risk', 'View AI Reports', 'Use AI Copilot'],
      cannot: ['Manage AI Settings']
    },
    marketing_manager: {
      can: ['View AI Insights', 'Use AI Search', 'View AI Reports'],
      cannot: ['Use AI Message Drafting', 'View AI Application Risk', 'Manage AI Settings']
    },
    doc_verifier: {
      can: ['View AI Insights', 'View AI Application Risk', 'Use AI Search'],
      cannot: ['Use AI Message Drafting', 'Manage AI Settings']
    },
    super_admin: {
      can: ['View AI Insights', 'Generate AI Summaries', 'Use AI Message Drafting', 'View AI Lead Score', 'Use AI Search', 'View AI Application Risk', 'View AI Reports', 'Use AI Copilot', 'Manage AI Settings'],
      cannot: []
    }
  };
  const currentPermissions = rolePermissions[role] || rolePermissions.counsellor;

  return (
    <div className="muj-canvas">
      <div className="muj-canvas-inner space-y-6">

        {/* Header */}
        <div className="muj-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="muj-heading text-2xl font-normal">
                AI Center & Intelligent Automation Governance
              </h1>
              <AIIndicator label={aiConfig.enabled ? 'Global AI Active' : 'AI Powered'} />
            </div>
            <p className="text-xs text-[#77736c] mt-1">
              Configure AI capabilities, fine-tune recommendation policies, inspect audit logs, and manage automated rules.
            </p>
          </div>

          {/* Master AI Toggle */}
          <button
            onClick={toggleGlobalAI}
            className={`muj-btn-primary ${!aiConfig.enabled ? 'opacity-80' : ''}`}
          >
            <Sparkles className="w-4 h-4" />
            <span>{aiConfig.enabled ? 'Disable All AI' : 'Enable AI Assistance'}</span>
          </button>
        </div>

        {/* Marito CRM Competitive Audit Insight Banner */}
        <div className="muj-card p-4 bg-[#faf4ef] border-[#d7b9a7] text-xs space-y-1">
          <div className="flex items-center justify-between font-bold text-[#8c3d14] text-[11px] uppercase tracking-wider">
            <span>Marito Market Product Comparison & Audit Benchmark</span>
            <span className="muj-badge muj-badge-orange">Competitive Intelligence</span>
          </div>
          <p className="text-[#3b3935] leading-relaxed">
            Compared against leading education CRM solutions like Marito, MUJ Admissions Operations CRM provides superior omnichannel WhatsApp integration, automated eligibility screening, real-time AI lead prioritization queues, and transparent audit action lineage.
          </p>
        </div>

      {/* Preset Banner Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            id: 'full',
            title: 'Full Assistance',
            desc: 'All AI features, scoring models, copilot, and OCR active.',
            badge: 'Recommended'
          },
          {
            id: 'counsellor',
            title: 'Counsellor Productivity',
            desc: 'Focus on smart replies, conversation summaries, and follow-up tasks.',
            badge: 'Operational'
          },
          {
            id: 'analytics',
            title: 'Analytics Only',
            desc: 'Executive daily digests, reports, and predictive forecasting.',
            badge: 'Executive'
          },
          {
            id: 'off',
            title: 'AI Assistance Off',
            desc: 'Disable AI features. Traditional CRM operations remain active.',
            badge: 'Manual'
          }
        ].map(p => (
          <div
            key={p.id}
            onClick={() => applyAIPreset(p.id as any)}
            className="bg-white p-4.5 rounded-2xl border border-slate-200 hover:border-[#E35300] shadow-xs cursor-pointer space-y-2 transition-all group"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs text-slate-900 group-hover:text-[#E35300]">
                {p.title}
              </span>
              <span className="text-[10px] font-bold bg-orange-50 text-[#C44300] px-2 py-0.5 rounded-full">
                {p.badge}
              </span>
            </div>
            <p className="text-xs text-slate-500">{p.desc}</p>
          </div>
        ))}
      </div>

      {/* AI Admin Dashboard Stats (PRD Section 197) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Available AI Capabilities</div>
          <div className="text-xl font-black text-slate-900 mt-1">{featureLabels.length}</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Enabled</div>
          <div className="text-xl font-black text-emerald-600 mt-1">{enabledCount}</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Disabled</div>
          <div className="text-xl font-black text-slate-400 mt-1">{featureLabels.length - enabledCount}</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">AI Suggestions Used (Demo Log)</div>
          <div className="text-xl font-black text-slate-900 mt-1">{aiLogs.length}</div>
        </div>
      </div>

      {/* Feature Matrix Toggles, grouped as per Settings design (Section 227) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-5">
        <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#E35300]" />
          <span>Granular AI Capability Controls</span>
        </h3>

        {['Productivity', 'Admissions Intelligence', 'Analytics', 'Administration'].map(group => (
          <div key={group} className="space-y-2.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{group}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {featureLabels.filter(f => f.group === group).map(item => {
                const isChecked = Boolean(aiConfig[item.key]);
                return (
                  <div
                    key={item.key}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <h4 className="font-bold text-slate-900 text-xs">{item.title}</h4>
                      <p className="text-[11px] text-slate-500">{item.desc}</p>
                    </div>

                    <button
                      onClick={() => toggleAIFeature(item.key)}
                      className={`p-1.5 rounded-lg text-xs font-bold transition-colors shrink-0 ${
                        isChecked ? 'bg-[#E35300] text-white' : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {isChecked ? 'ON' : 'OFF'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* AI Permission Controls (PRD Section 139) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-3">
        <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
          <Lock className="w-4 h-4 text-[#E35300]" />
          <span>AI Permissions for Active Role</span>
        </h3>
        <p className="text-xs text-slate-500">
          Permissions are demo-only and reflect what the currently selected persona in Settings can do with AI features.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1">
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1.5">
            <p className="font-bold text-emerald-800 text-[11px] uppercase tracking-wider">Can Use</p>
            {currentPermissions.can.map(p => (
              <p key={p} className="text-emerald-900 flex items-center gap-1.5"><CheckCircle2 className="w-3 h-3" /> {p}</p>
            ))}
          </div>
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
            <p className="font-bold text-slate-500 text-[11px] uppercase tracking-wider">Cannot Manage</p>
            {currentPermissions.cannot.length === 0 && <p className="text-slate-400">No restrictions for this role.</p>}
            {currentPermissions.cannot.map(p => (
              <p key={p} className="text-slate-500 flex items-center gap-1.5"><Lock className="w-3 h-3" /> {p}</p>
            ))}
          </div>
        </div>
      </div>

      {/* AI Workflow Builder: Describe an Automation (PRD Section 182) */}
      {aiConfig.enabled && aiConfig.automationSuggestions && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Wand2 className="w-4 h-4 text-[#E35300]" />
            <h3 className="font-bold text-slate-900 text-sm">Describe an Automation</h3>
            <AIIndicator size="sm" />
          </div>
          <p className="text-xs text-slate-500">
            Describe a workflow in plain English and the assistant will draft a rule. No real AI model is
            connected — this uses predefined text-to-rule patterns.
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={automationInput}
              onChange={e => setAutomationInput(e.target.value)}
              placeholder="e.g. Send an application reminder when a qualified student hasn't started within 48 hours"
              className="flex-1 px-3 py-2.5 text-xs border border-slate-300 rounded-xl focus:border-[#E35300] focus:ring-1 focus:ring-[#E35300]"
            />
            <button
              onClick={() => automationInput.trim() && setParsedRule(parseAutomationDescription(automationInput))}
              className="px-4 py-2.5 bg-[#E35300] hover:bg-[#C44300] text-white text-xs font-bold rounded-xl transition-colors shrink-0"
            >
              Generate Rule
            </button>
          </div>

          {parsedRule && (
            <div className="p-4 bg-[#FFF5F0] border border-[#FFD2C2] rounded-xl text-xs space-y-1.5 font-mono">
              <p><span className="font-bold text-[#8C2C00]">WHEN</span> {parsedRule.when}</p>
              {parsedRule.and.map((cond, idx) => (
                <p key={idx}><span className="font-bold text-[#8C2C00]">AND</span> {cond}</p>
              ))}
              <p><span className="font-bold text-[#8C2C00]">THEN</span> {parsedRule.then}</p>
              <button
                onClick={() => {
                  addToast('Draft Automation Created', 'Rule added to the builder below — review before activating.');
                  setParsedRule(null);
                  setAutomationInput('');
                }}
                className="mt-2 px-3 py-1.5 bg-[#E35300] hover:bg-[#C44300] text-white font-sans font-bold rounded-lg transition-colors"
              >
                Use This Rule
              </button>
            </div>
          )}
        </div>
      )}

      {/* Automated Rules Builder */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Automated CRM Workflow Rules</h3>
            <p className="text-xs text-slate-500">Triggers that run automatically when candidate conditions match.</p>
          </div>
          <button
            onClick={() => addToast('Rule Created', 'New automated trigger saved.')}
            className="px-3.5 py-1.5 bg-[#E35300] text-white text-xs font-bold rounded-xl"
          >
            + Create Rule
          </button>
        </div>

        <div className="space-y-2.5 text-xs">
          {automations.map(rule => (
            <div key={rule.id} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900">{rule.name}</span>
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                    {rule.status}
                  </span>
                </div>
                <p className="text-slate-600 mt-0.5">
                  Trigger: <strong>{rule.trigger}</strong> → Action: <strong>{rule.action}</strong>
                </p>
              </div>
              <span className="text-slate-400 font-mono text-[11px]">
                Executed {rule.executionCount} times
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* AI Audit Logs */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
        <h3 className="font-bold text-slate-900 text-sm">AI Audit Logs & Action Lineage</h3>
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
                <th className="p-3">Time</th>
                <th className="p-3">User</th>
                <th className="p-3">AI Capability</th>
                <th className="p-3">Record ID</th>
                <th className="p-3">Outcome</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {aiLogs.map(log => (
                <tr key={log.id}>
                  <td className="p-3 text-slate-500 font-mono">{log.time}</td>
                  <td className="p-3 font-semibold text-slate-800">{log.user}</td>
                  <td className="p-3 text-[#E35300] font-bold">{log.feature}</td>
                  <td className="p-3 font-mono text-slate-600">{log.record}</td>
                  <td className="p-3 text-slate-700">{log.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Data Controls (PRD Section 207) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-3">
        <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#E35300]" />
          <span>AI Data Controls</span>
        </h3>
        <p className="text-xs text-slate-500">
          Demo configuration switches only — these do not provide real technical privacy isolation.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {[
            { key: 'leadData' as const, label: 'Allow AI assistance on lead data' },
            { key: 'communications' as const, label: 'Allow AI assistance on communications' },
            { key: 'applicationData' as const, label: 'Allow AI assistance on application data' },
            { key: 'documentMetadata' as const, label: 'Allow AI assistance on document metadata' }
          ].map(item => (
            <div
              key={item.key}
              className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between gap-3 text-xs"
            >
              <span className="font-semibold text-slate-800">{item.label}</span>
              <button
                onClick={() => toggleAIDataControl(item.key)}
                className={`p-1.5 rounded-lg text-[11px] font-bold transition-colors shrink-0 ${
                  aiDataControls[item.key] ? 'bg-[#E35300] text-white' : 'bg-slate-200 text-slate-500'
                }`}
              >
                {aiDataControls[item.key] ? 'ON' : 'OFF'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* AI Disclaimer (PRD Section 201) */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex items-start gap-3">
        <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-600 space-y-1.5">
          <p className="font-bold text-slate-800 text-[11px] uppercase tracking-wider">About AI Assistance</p>
          <p>
            AI features in this prototype provide simulated recommendations and summaries based on demo CRM data.
            They are designed to assist admission teams and do not replace authorized human decision-making.
          </p>
          <p>
            In a real implementation, additional governance, privacy, model configuration and institutional approval would be required.
          </p>
        </div>
      </div>

      </div>
    </div>
  );
};
