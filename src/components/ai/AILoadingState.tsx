import React from 'react';
import { Sparkles } from 'lucide-react';

interface AILoadingStateProps {
  label?: string;
}

// Simulated AI processing state. No real backend call is made — this purely
// gives the demo a believable "thinking" moment before the deterministic
// mock result renders. Never shows fake technical steps (PRD Section 205).
export const AILoadingState: React.FC<AILoadingStateProps> = ({
  label = 'Analyzing admission activity...'
}) => {
  return (
    <div className="bg-white rounded-xl border border-[#FFECE5] shadow-xs p-4 space-y-2.5 animate-pulse">
      <div className="flex items-center gap-2 text-xs font-semibold text-[#C44300]">
        <Sparkles className="w-3.5 h-3.5 text-[#E35300] animate-pulse" />
        <span>{label}</span>
      </div>
      <div className="h-2.5 bg-slate-100 rounded-full w-full" />
      <div className="h-2.5 bg-slate-100 rounded-full w-5/6" />
      <div className="h-2.5 bg-slate-100 rounded-full w-3/5" />
    </div>
  );
};
