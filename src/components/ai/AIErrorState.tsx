import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface AIErrorStateProps {
  onRetry: () => void;
  onContinue: () => void;
}

// Even when this state appears, standard CRM features remain fully
// functional — AI is optional (PRD Section 206).
export const AIErrorState: React.FC<AIErrorStateProps> = ({ onRetry, onContinue }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 space-y-3">
      <div className="flex items-start gap-2.5">
        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <p className="text-sm font-semibold text-slate-800">AI assistance is temporarily unavailable</p>
          <p className="text-xs text-slate-500">You can continue using the CRM normally.</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={onRetry}
          className="px-3 py-1.5 rounded-lg bg-[#E35300] hover:bg-[#C44300] text-white text-xs font-semibold transition-colors"
        >
          Try Again
        </button>
        <button
          onClick={onContinue}
          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
        >
          Continue Without AI
        </button>
      </div>
    </div>
  );
};
