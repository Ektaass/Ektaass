import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { getCopilotResponse } from '../../lib/ai-demo';
import { AIIndicator } from './AIIndicator';
import { Sparkles, X, Send, Bot, User, MessageSquare, Calendar, RefreshCw } from 'lucide-react';

export const AICopilot: React.FC = () => {
  const { isCopilotOpen, setIsCopilotOpen, copilotContextLead, aiConfig, addTask, addToast, setIsAddTaskOpen } = useCRM();

  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; time: string }>>([
    {
      sender: 'ai',
      text: copilotContextLead
        ? `Hello! I am your MUJ Admission Copilot. Currently viewing context for ${copilotContextLead.firstName} ${copilotContextLead.lastName} (${copilotContextLead.id}). How can I assist you with this candidate?`
        : `Hello! I am your MUJ Admission Copilot. How can I help you analyze enquiries, prioritize follow-ups, or draft student communications today?`,
      time: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isCopilotOpen) return null;

  const promptSuggestions = copilotContextLead
    ? [
        'Summarize this lead',
        'What should I do next?',
        'Draft a WhatsApp message',
        'Show pending tasks',
        'Explain lead score',
        'Create follow-up plan'
      ]
    : [
        'Which leads should I contact first today?',
        'Show applications requiring urgent attention',
        'How is B.Tech CSE performing this month?',
        'Which counsellor has the highest conversion?'
      ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = { sender: 'user' as const, text: query, time: 'Just now' };
    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsProcessing(true);

    setTimeout(() => {
      const resp = getCopilotResponse(query, copilotContextLead);
      setMessages(prev => [
        ...prev,
        { sender: 'ai', text: resp, time: 'Just now' }
      ]);
      setIsProcessing(false);
    }, 600);
  };

  const handleQuickAction = (actionType: string) => {
    if (actionType === 'schedule') {
      if (copilotContextLead) {
        addTask({
          relatedLeadId: copilotContextLead.id,
          relatedLeadName: `${copilotContextLead.firstName} ${copilotContextLead.lastName}`,
          program: copilotContextLead.program,
          title: 'Follow-up via Copilot Suggestion',
          description: 'Scheduled via Admission Copilot helper'
        });
      } else {
        setIsAddTaskOpen(true);
      }
    } else if (actionType === 'whatsapp') {
      addToast('WhatsApp Draft Copied', 'Message ready to paste in WhatsApp composer');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-slate-200">

        {/* Header */}
        <div className="p-4 border-b border-slate-200 bg-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#FFF5F0] border border-[#FFD2C2] flex items-center justify-center">
              <Bot className="w-4 h-4 text-[#E35300]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-900 text-sm">Admission Copilot</h3>
                <AIIndicator size="sm" />
              </div>
              {copilotContextLead ? (
                <p className="text-xs text-[#E35300] font-semibold mt-0.5">
                  Context: {copilotContextLead.firstName} {copilotContextLead.lastName} · {copilotContextLead.id}
                </p>
              ) : (
                <p className="text-xs text-slate-500 mt-0.5">MUJ Admission Assistant</p>
              )}
            </div>
          </div>

          <button
            onClick={() => setIsCopilotOpen(false)}
            className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Global AI Switch Notice if disabled */}
        {!aiConfig.enabled && (
          <div className="p-3 bg-amber-50 border-b border-amber-200 text-amber-800 text-xs flex items-center justify-between">
            <span>AI Assistance is currently disabled in Settings.</span>
          </div>
        )}

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/50">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'ai' && (
                <div className="w-7 h-7 rounded-full bg-[#FFF5F0] border border-[#FFD2C2] flex items-center justify-center shrink-0">
                  <Sparkles className="w-3.5 h-3.5 text-[#E35300]" />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-xl p-3 text-xs leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-[#E35300] text-white rounded-br-none shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-xs'
                }`}
              >
                <p className="whitespace-pre-wrap">{m.text}</p>

                {/* Copilot Action buttons if AI response */}
                {m.sender === 'ai' && idx > 0 && (
                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                    <button
                      onClick={() => handleQuickAction('schedule')}
                      className="px-2 py-1 rounded bg-[#FFF5F0] text-[#C44300] hover:bg-orange-100 font-medium flex items-center gap-1 text-[11px] transition-colors"
                    >
                      <Calendar className="w-3 h-3" />
                      <span>Schedule Follow-up</span>
                    </button>
                    <button
                      onClick={() => handleQuickAction('whatsapp')}
                      className="px-2 py-1 rounded bg-slate-100 text-slate-700 hover:bg-slate-200 font-medium flex items-center gap-1 text-[11px] transition-colors"
                    >
                      <MessageSquare className="w-3 h-3" />
                      <span>Draft WhatsApp</span>
                    </button>
                  </div>
                )}
              </div>

              {m.sender === 'user' && (
                <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs shrink-0">
                  <User className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          ))}

          {isProcessing && (
            <div className="flex gap-2.5 items-center text-xs text-slate-500 italic">
              <div className="w-7 h-7 rounded-full bg-[#FFF5F0] border border-[#FFD2C2] flex items-center justify-center">
                <RefreshCw className="w-3.5 h-3.5 text-[#E35300] animate-spin" />
              </div>
              <span>Analyzing admission activity...</span>
            </div>
          )}
        </div>

        {/* Prompt Suggestion Chips */}
        <div className="p-3 border-t border-slate-200 bg-white">
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Suggested Prompts
          </p>
          <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
            {promptSuggestions.map((sug, i) => (
              <button
                key={i}
                onClick={() => handleSend(sug)}
                className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-[#FFF5F0] hover:text-[#C44300] hover:border-[#FFD2C2] border border-slate-200 text-slate-700 text-xs font-medium transition-colors text-left"
              >
                {sug}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-3 border-t border-slate-200 bg-white">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask MUJ Admission Copilot..."
              className="flex-1 bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#E35300] focus:ring-1 focus:ring-[#E35300]"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="p-2 bg-[#E35300] hover:bg-[#C44300] disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-lg transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <p className="text-[10px] text-slate-400 text-center mt-1.5">
            Demo AI operates locally on front-end CRM data.
          </p>
        </div>

      </div>
    </div>
  );
};
