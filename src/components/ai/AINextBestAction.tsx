import React, { useState } from 'react';
import { AIIndicator } from './AIIndicator';
import { PhoneCall, Calendar, Check, X, ArrowRight } from 'lucide-react';
import { useCRM } from '../../context/CRMContext';
import { Lead } from '../../types';
import { getNextBestAction } from '../../lib/ai-demo';

interface AINextBestActionProps {
  lead: Lead;
  recommendedAction?: string;
  reason?: string;
  suggestedAction?: string;
  onSchedule?: () => void;
  onCall?: () => void;
}

export const AINextBestAction: React.FC<AINextBestActionProps> = ({
  lead,
  recommendedAction,
  reason,
  suggestedAction,
  onSchedule,
  onCall
}) => {
  const { aiConfig, addToast, addTask } = useCRM();

  // Fall back to the deterministic mock engine, keyed on this specific lead,
  // rather than a single hardcoded default (Section 143).
  const computed = getNextBestAction(lead);
  const finalRecommendedAction = recommendedAction ?? computed.recommendedAction;
  const finalReason = reason ?? computed.reason;
  const finalSuggestedAction = suggestedAction ?? computed.suggestedTime;
  const [dismissed, setDismissed] = useState(false);
  const [dismissReason, setDismissReason] = useState<string | null>(null);
  const [showDismissFeedback, setShowDismissFeedback] = useState(false);

  if (!aiConfig.enabled || !aiConfig.nextBestAction || dismissed) return null;

  const handleDismissOption = (opt: string) => {
    setDismissReason(opt);
    setDismissed(true);
    addToast('Recommendation dismissed', `Reason: ${opt}`);
  };

  const handleScheduleDefault = () => {
    addTask({
      relatedLeadId: lead.id,
      relatedLeadName: `${lead.firstName} ${lead.lastName}`,
      program: lead.program,
      title: finalRecommendedAction,
      description: finalReason,
      type: 'Call',
      priority: lead.priority,
      aiSuggested: true
    });
    if (onSchedule) onSchedule();
  };

  const handleCallDefault = () => {
    addToast('Simulated Call', `Initiating call to ${lead.phone}...`);
    if (onCall) onCall();
  };

  return (
    <div className="bg-white rounded-xl border border-[#FFECE5] shadow-xs p-4 relative overflow-hidden transition-all">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#C44300]">
          Recommended Next Action
        </span>
        <div className="flex items-center gap-2">
          <AIIndicator label="AI Assisted" />
          <button
            onClick={() => setShowDismissFeedback(true)}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-md transition-colors"
            title="Dismiss recommendation"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <h4 className="text-base font-bold text-slate-900 mb-1">
        {finalRecommendedAction}
      </h4>

      <p className="text-xs text-slate-600 mb-2.5">
        <span className="font-semibold text-slate-700">Reason:</span> {finalReason}
      </p>

      <div className="bg-[#FFF5F0] px-3 py-2 rounded-lg border border-[#FFD2C2] text-xs font-medium text-[#8C2C00] mb-3.5 flex items-center justify-between">
        <span>Suggested: {finalSuggestedAction}</span>
      </div>

      {!showDismissFeedback ? (
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleScheduleDefault}
            className="px-3 py-1.5 rounded-lg bg-[#E35300] hover:bg-[#C44300] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Schedule Follow-up</span>
          </button>

          <button
            onClick={handleCallDefault}
            className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#E35300]" />
            <span>Call Now</span>
          </button>

          <button
            onClick={() => setShowDismissFeedback(true)}
            className="px-2.5 py-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors ml-auto"
          >
            Dismiss
          </button>
        </div>
      ) : (
        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-2 animate-in fade-in">
          <p className="font-semibold text-slate-800">Why are you dismissing this recommendation?</p>
          <div className="flex flex-wrap gap-1.5">
            {[
              'Already completed',
              'Not relevant',
              'Student requested later contact',
              'Incorrect recommendation',
              'Other'
            ].map(opt => (
              <button
                key={opt}
                onClick={() => handleDismissOption(opt)}
                className="px-2.5 py-1 rounded bg-white border border-slate-200 hover:bg-orange-50 hover:border-orange-300 hover:text-[#C44300] text-slate-700 font-medium transition-colors"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
