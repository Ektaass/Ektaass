import React from 'react';
import { useCRM } from '../../context/CRMContext';
import { Sparkles, CheckCircle2, X } from 'lucide-react';

export const AIOnboardingModal: React.FC = () => {
  const { isAIOnboardingOpen, setIsAIOnboardingOpen } = useCRM();

  if (!isAIOnboardingOpen) return null;

  const dismiss = () => {
    localStorage.setItem('muj_crm_ai_onboarding_seen', 'true');
    setIsAIOnboardingOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full overflow-hidden">
        <div className="p-5 flex items-start justify-between border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-[#FFF5F0] border border-[#FFD2C2] flex items-center justify-center">
              <Sparkles className="w-4.5 h-4.5 text-[#E35300]" />
            </div>
            <h3 className="font-black text-slate-900 text-base">AI Assistance</h3>
          </div>
          <button onClick={dismiss} className="text-slate-400 hover:text-slate-700 p-1 rounded-lg">
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-sm text-slate-600 leading-relaxed">
            Use optional AI-powered tools to summarize interactions, prioritize work, draft communications
            and surface admission insights.
          </p>

          <ul className="space-y-2.5 text-xs text-slate-700">
            {[
              'AI suggestions are optional.',
              'You remain in control of all CRM actions.',
              'AI can be disabled at any time.'
            ].map(point => (
              <li key={point} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 border-t border-slate-100 flex items-center justify-end gap-2">
          <button
            onClick={dismiss}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
          >
            Not Now
          </button>
          <button
            onClick={dismiss}
            className="px-4 py-2 bg-[#E35300] hover:bg-[#C44300] text-white text-xs font-bold rounded-lg transition-colors shadow-xs"
          >
            Enable AI Assistance
          </button>
        </div>
      </div>
    </div>
  );
};
