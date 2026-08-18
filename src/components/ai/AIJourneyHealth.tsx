import React from 'react';
import { useCRM } from '../../context/CRMContext';
import { AIIndicator } from './AIIndicator';
import { Lead } from '../../types';
import { getJourneyHealth } from '../../lib/ai-demo';
import { CheckCircle2, AlertCircle, Circle } from 'lucide-react';

interface AIJourneyHealthProps {
  lead: Lead;
}

const statusColors: Record<string, string> = {
  Good: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Fair: 'bg-amber-50 text-amber-700 border-amber-200',
  'Needs Attention': 'bg-rose-50 text-rose-700 border-rose-200'
};

export const AIJourneyHealth: React.FC<AIJourneyHealthProps> = ({ lead }) => {
  const { aiConfig } = useCRM();
  if (!aiConfig.enabled || !aiConfig.leadInsights) return null;

  const health = getJourneyHealth(lead);

  return (
    <div className="bg-white rounded-xl border border-[#FFECE5] shadow-xs p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#C44300]">Journey Health</span>
        <AIIndicator label="AI Insight" />
      </div>

      <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full border ${statusColors[health.status]}`}>
        {health.status}
      </span>

      <div className="flex items-center gap-1.5 flex-wrap">
        {health.stages.map((stage, idx) => (
          <React.Fragment key={stage.label}>
            <div className="flex items-center gap-1 text-[11px] font-medium">
              {stage.state === 'done' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
              {stage.state === 'needs_attention' && <AlertCircle className="w-3.5 h-3.5 text-amber-500" />}
              {stage.state === 'not_started' && <Circle className="w-3.5 h-3.5 text-slate-300" />}
              <span className={stage.state === 'not_started' ? 'text-slate-400' : 'text-slate-700'}>
                {stage.label}
              </span>
            </div>
            {idx < health.stages.length - 1 && <span className="text-slate-200 text-xs">→</span>}
          </React.Fragment>
        ))}
      </div>

      <p className="text-xs text-slate-600 pt-2 border-t border-slate-100">
        <span className="font-semibold text-slate-700">Recommended:</span> {health.recommended}
      </p>
    </div>
  );
};
