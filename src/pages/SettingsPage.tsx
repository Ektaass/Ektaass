import React from 'react';
import { useCRM } from '../context/CRMContext';
import { DemoRole } from '../types';
import { AIIndicator } from '../components/ai/AIIndicator';
import { Settings, Shield, User, RefreshCw, Sparkles, Brain, MessageCircle, Mail, CheckCircle2 } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const {
    role, setRole, admissionCycle, setAdmissionCycle,
    aiConfig, toggleGlobalAI, applyAIPreset, addToast,
    aiProviderConfig, setAIProviderConfig, integrationConfig, setIntegrationConfig
  } = useCRM();

  const handleResetDemoData = () => {
    localStorage.removeItem('muj_crm_ai_config');
    addToast('Demo Data Reset', 'Reset CRM state to default Manipal University Jaipur demo parameters.');
    window.location.reload();
  };

  return (
    <div className="muj-canvas">
      <div className="muj-canvas-inner space-y-6 max-w-4xl mx-auto">

        {/* Header */}
        <div className="muj-card p-5">
          <h1 className="muj-heading text-2xl font-normal">
            CRM System Settings & User Persona Configuration
          </h1>
          <p className="text-xs text-[#77736c] mt-1">
            Switch active user roles, configure admission intake cycles, and manage AI system behavior.
          </p>
        </div>

      {/* Role Switcher Section */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
          <User className="w-4 h-4 text-[#E35300]" />
          <span>Active Role Persona</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {[
            { key: 'admission_head', label: 'Admission Head', desc: 'Full executive view, reports, AI briefs, and counsellor management.' },
            { key: 'counsellor', label: 'Lead Counsellor (Priya Mehta)', desc: 'Focus on daily follow-ups, student outreach, and smart replies.' },
            { key: 'marketing_manager', label: 'Marketing Manager', desc: 'Focus on lead sources, digital campaign ROI, and channel analytics.' },
            { key: 'doc_verifier', label: 'Document Verifier', desc: 'Focus on 10th/12th marksheets, OCR extraction, and eligibility verification.' }
          ].map(r => (
            <div
              key={r.key}
              onClick={() => {
                setRole(r.key as DemoRole);
                addToast('Role Switched', `Active Persona: ${r.label}`);
              }}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                role === r.key
                  ? 'border-[#E35300] bg-[#FFF5F0] ring-1 ring-orange-200'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="font-bold text-slate-900">{r.label}</div>
              <p className="text-slate-500 text-[11px] mt-1">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Cycle Settings */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3 text-xs">
        <h3 className="font-bold text-slate-900 text-sm">Admission Intake Cycle</h3>
        <p className="text-slate-500">Selected cycle filters all active enquiries and applications across the CRM.</p>
        <select
          value={admissionCycle}
          onChange={e => {
            setAdmissionCycle(e.target.value);
            addToast('Cycle Updated', `Active Intake Cycle: ${e.target.value}`);
          }}
          className="p-2.5 border border-slate-300 rounded-xl bg-slate-50 text-slate-800 font-bold focus:border-[#E35300]"
        >
          <option value="Admissions 2026–27">Admissions 2026–27 (Current)</option>
          <option value="Spring Intake 2026">Spring Intake 2026</option>
          <option value="Admissions 2025–26">Admissions 2025–26 (Archive)</option>
        </select>
      </div>

      {/* AI Master Quick Presets */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#E35300]" />
            <span>AI Assistance Controls</span>
          </h3>
          <AIIndicator size="sm" />
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <button
            onClick={() => applyAIPreset('full')}
            className="px-3.5 py-2 bg-[#E35300] text-white font-bold rounded-xl"
          >
            Full Assistance
          </button>
          <button
            onClick={() => applyAIPreset('counsellor')}
            className="px-3.5 py-2 bg-slate-100 border border-slate-200 font-bold text-slate-800 rounded-xl"
          >
            Counsellor Productivity
          </button>
          <button
            onClick={() => applyAIPreset('off')}
            className="px-3.5 py-2 bg-slate-100 border border-slate-200 text-slate-600 rounded-xl"
          >
            Turn Off AI
          </button>
        </div>
      </div>


      {/* AI Model Gateway */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Brain className="w-4 h-4 text-[#E35300]" />
              AI Model Gateway
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Choose which model powers smart replies, summaries, copilot and admission insights.
            </p>
          </div>
          <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Configured
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { id: 'gemini', name: 'Google Gemini', model: 'gemini-2.5-flash', note: 'Fast • strong reasoning' },
            { id: 'openai', name: 'OpenAI / ChatGPT', model: 'gpt-5.4', note: 'General purpose • premium' },
            { id: 'anthropic', name: 'Anthropic Claude', model: 'claude-sonnet', note: 'Long context • writing' },
            { id: 'xai', name: 'xAI Grok', model: 'grok-4', note: 'Fast • conversational' },
            { id: 'ollama', name: 'Ollama (Local)', model: 'llama3.2', note: 'Private • self-hosted' }
          ].map(p => (
            <button
              key={p.id}
              onClick={() => {
                setAIProviderConfig(prev => ({ ...prev, provider: p.id as any, model: p.model }));
                addToast('AI Model Selected', `${p.name} · ${p.model}`);
              }}
              className={`text-left p-4 rounded-xl border transition-all ${
                aiProviderConfig.provider === p.id
                  ? 'border-[#E35300] bg-[#FFF5F0] ring-1 ring-orange-200'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-slate-900">{p.name}</span>
                {aiProviderConfig.provider === p.id && <CheckCircle2 className="w-4 h-4 text-[#E35300]" />}
              </div>
              <div className="font-mono text-[11px] text-slate-700 mt-2">{p.model}</div>
              <div className="text-[10px] text-slate-500 mt-1">{p.note}</div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <label className="text-xs text-slate-600">
            Model
            <input
              value={aiProviderConfig.model}
              onChange={e => setAIProviderConfig(prev => ({ ...prev, model: e.target.value }))}
              className="mt-1.5 w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 font-mono text-xs"
            />
          </label>
          <label className="text-xs text-slate-600">
            Temperature: <b>{aiProviderConfig.temperature}</b>
            <input
              type="range" min="0" max="1" step="0.1"
              value={aiProviderConfig.temperature}
              onChange={e => setAIProviderConfig(prev => ({ ...prev, temperature: Number(e.target.value) }))}
              className="mt-3 w-full accent-[#E35300]"
            />
          </label>
        </div>
        <p className="text-[10px] text-slate-400">
          Production note: API keys should stay server-side. This console stores only the selected provider/model in browser state.
        </p>
      </div>

      {/* Communication Integrations */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
        <div>
          <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-[#E35300]" />
            Communication Integrations
          </h3>
          <p className="text-xs text-slate-500 mt-1">Control WhatsApp and Email channels from the admissions inbox.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs flex items-center gap-2"><MessageCircle className="w-4 h-4" /> WhatsApp</span>
              <button onClick={() => setIntegrationConfig(p => ({...p, whatsappEnabled: !p.whatsappEnabled}))}
                className={`w-10 h-5 rounded-full p-0.5 transition ${integrationConfig.whatsappEnabled ? 'bg-emerald-500' : 'bg-slate-300'}`}>
                <span className={`block w-4 h-4 rounded-full bg-white transition ${integrationConfig.whatsappEnabled ? 'translate-x-5' : ''}`} />
              </button>
            </div>
            <select value={integrationConfig.whatsappMode}
              onChange={e => setIntegrationConfig(p => ({...p, whatsappMode: e.target.value as any}))}
              className="w-full p-2 border border-slate-300 rounded-lg text-xs bg-slate-50">
              <option value="demo">Demo / WhatsApp Web</option>
              <option value="cloud_api">WhatsApp Cloud API</option>
            </select>
            <p className="text-[10px] text-slate-500">Cloud API is the production option for automated outbound messages and delivery status.</p>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs flex items-center gap-2"><Mail className="w-4 h-4" /> Email</span>
              <button onClick={() => setIntegrationConfig(p => ({...p, emailEnabled: !p.emailEnabled}))}
                className={`w-10 h-5 rounded-full p-0.5 transition ${integrationConfig.emailEnabled ? 'bg-emerald-500' : 'bg-slate-300'}`}>
                <span className={`block w-4 h-4 rounded-full bg-white transition ${integrationConfig.emailEnabled ? 'translate-x-5' : ''}`} />
              </button>
            </div>
            <select value={integrationConfig.emailMode}
              onChange={e => setIntegrationConfig(p => ({...p, emailMode: e.target.value as any}))}
              className="w-full p-2 border border-slate-300 rounded-lg text-xs bg-slate-50">
              <option value="demo">Demo / mail client</option>
              <option value="smtp">SMTP</option>
              <option value="provider_api">Email Provider API</option>
            </select>
            <p className="text-[10px] text-slate-500">SMTP/provider API enables reliable sending, templates, tracking and automation.</p>
          </div>
        </div>
      </div>

      {/* Reset System Data */}
      <div className="bg-rose-50 border border-rose-200 p-6 rounded-2xl space-y-3 text-xs text-rose-900">
        <h3 className="font-bold text-sm">Reset Demo State</h3>
        <p>Restores mock leads, applications, communications, and AI preferences to default factory parameters.</p>
        <button
          onClick={handleResetDemoData}
          className="px-4 py-2 bg-rose-600 text-white font-bold rounded-xl hover:bg-rose-700 transition-colors flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Demo Data</span>
        </button>
      </div>

      </div>
    </div>
  );
};
