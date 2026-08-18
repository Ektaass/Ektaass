import React, { useState } from 'react';
import { AIIndicator } from './AIIndicator';
import { HelpCircle, ChevronRight, X, ThumbsUp, ThumbsDown } from 'lucide-react';
import { useCRM } from '../../context/CRMContext';

interface AIInsightCardProps {
  title?: string;
  insight: string;
  secondaryText?: string;
  explainableFactors?: string[];
  confidence?: string;
  onRefresh?: () => void;
}

export const AIInsightCard: React.FC<AIInsightCardProps> = ({
  title = 'AI Insight',
  insight,
  secondaryText = 'Demo AI insight · Based on recent CRM activities',
  explainableFactors = [
    'Replied to counsellor within 10 minutes',
    'Visited application workflow twice',
    'Requested scholarship information',
    'Parent participated in counselling',
    'Follow-up completed recently'
  ],
  confidence,
  onRefresh
}) => {
  const { aiConfig, addToast } = useCRM();
  const [showExplanation, setShowExplaination] = useState(false);
  const [feedback, setFeedback] = useState<'helpful' | 'not_helpful' | null>(null);

  if (!aiConfig.enabled) return null;

  const handleFeedback = (val: 'helpful' | 'not_helpful') => {
    setFeedback(val);
    addToast('Feedback saved', val === 'helpful' ? 'Thank you for marking this suggestion as helpful.' : 'Feedback recorded.');
  };

  return (
    <div className="bg-white rounded-xl border border-[#FFECE5] shadow-xs p-4 relative overflow-hidden transition-all">
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <AIIndicator label={title} />
          {confidence && (
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
              Confidence: {confidence}
            </span>
          )}
        </div>
        <button
          onClick={() => setShowExplaination(!showExplanation)}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#C44300] hover:text-[#A03700] hover:underline"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Why this?</span>
        </button>
      </div>

      <p className="text-sm font-medium text-slate-900 leading-relaxed">
        {insight}
      </p>

      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span>{secondaryText}</span>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleFeedback('helpful')}
            className={`p-1 rounded transition-colors ${
              feedback === 'helpful' ? 'bg-emerald-100 text-emerald-700' : 'hover:bg-slate-100 text-slate-400'
            }`}
            title="Helpful"
          >
            <ThumbsUp className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => handleFeedback('not_helpful')}
            className={`p-1 rounded transition-colors ${
              feedback === 'not_helpful' ? 'bg-rose-100 text-rose-700' : 'hover:bg-slate-100 text-slate-400'
            }`}
            title="Not Helpful"
          >
            <ThumbsDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Explanation Modal / Expanded Panel */}
      {showExplanation && (
        <div className="mt-3 p-3.5 bg-[#FFF5F0] rounded-lg border border-[#FFD2C2] text-xs space-y-2 animate-in fade-in">
          <div className="flex items-center justify-between font-semibold text-[#8C2C00]">
            <span>Explainable Factors</span>
            <button onClick={() => setShowExplaination(false)}>
              <X className="w-3.5 h-3.5 hover:text-black" />
            </button>
          </div>
          <ul className="space-y-1.5 text-slate-700">
            {explainableFactors.map((factor, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-[#E35300] shrink-0 mt-0.5" />
                <span>{factor}</span>
              </li>
            ))}
          </ul>
          <p className="text-[11px] text-slate-500 italic pt-1 border-t border-orange-200/60">
            This recommendation is intended to help prioritize outreach and does not determine admission eligibility.
          </p>
        </div>
      )}
    </div>
  );
};
