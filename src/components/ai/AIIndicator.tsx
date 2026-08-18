import React from 'react';
import { Sparkles } from 'lucide-react';

interface AIIndicatorProps {
  label?: string; // Default 'AI Assisted' or 'AI'
  size?: 'sm' | 'md';
  className?: string;
}

export const AIIndicator: React.FC<AIIndicatorProps> = ({
  label = 'AI Assisted',
  size = 'sm',
  className = ''
}) => {
  const isSm = size === 'sm';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-md bg-[#FFF5F0] border border-[#FFD2C2] text-[#C44300] ${
        isSm ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs'
      } ${className}`}
    >
      <Sparkles className={isSm ? 'w-3 h-3 text-[#E35300]' : 'w-3.5 h-3.5 text-[#E35300]'} />
      <span>{label}</span>
    </span>
  );
};
