import React, { useState, useEffect, useMemo } from 'react';
import { useCRM } from '../../context/CRMContext';
import { parseNaturalLanguageQuery } from '../../lib/ai-demo';
import { AIIndicator } from '../ai/AIIndicator';
import {
  Search, Plus, FileText, Calendar, BarChart3, UserCheck, X, Sparkles, Command, User, CheckCircle2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const CommandPalette: React.FC = () => {
  const {
    isCommandPaletteOpen, setIsCommandPaletteOpen,
    aiConfig, setIsAddLeadOpen, setIsAddTaskOpen,
    setIsCopilotOpen, setRole, addToast,
    leads, applications, tasks
  } = useCRM();

  const [query, setQuery] = useState('');
  const [aiResult, setAIResult] = useState<any | null>(null);
  const navigate = useNavigate();

  // Keyboard shortcut Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(!isCommandPaletteOpen);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setIsCommandPaletteOpen]);

  // Live Entity Matching based on query
  const searchResults = useMemo(() => {
    if (!query.trim()) return null;
    const q = query.toLowerCase();

    const matchedLeads = leads.filter(l =>
      `${l.firstName} ${l.lastName}`.toLowerCase().includes(q) ||
      l.id.toLowerCase().includes(q) ||
      l.email.toLowerCase().includes(q) ||
      l.phone.includes(q) ||
      l.city.toLowerCase().includes(q) ||
      l.counsellor.toLowerCase().includes(q)
    );

    const matchedApps = applications.filter(a =>
      a.id.toLowerCase().includes(q) ||
      a.studentName.toLowerCase().includes(q) ||
      a.program.toLowerCase().includes(q)
    );

    const matchedTasks = tasks.filter(t =>
      t.title.toLowerCase().includes(q) ||
      t.relatedLeadName.toLowerCase().includes(q)
    );

    return {
      leads: matchedLeads,
      applications: matchedApps,
      tasks: matchedTasks
    };
  }, [query, leads, applications, tasks]);

  if (!isCommandPaletteOpen) return null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    if (aiConfig.enabled && aiConfig.naturalLanguageSearch) {
      const parsed = parseNaturalLanguageQuery(query);
      setAIResult(parsed);
    } else {
      navigate(`/leads?search=${encodeURIComponent(query)}`);
      setIsCommandPaletteOpen(false);
    }
  };

  const executeAction = (action: () => void) => {
    action();
    setIsCommandPaletteOpen(false);
  };

  const openLeadDetail = (lead: any) => {
    navigate(`/leads?openLead=${encodeURIComponent(lead.id)}`);
    setIsCommandPaletteOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-xs flex items-start justify-center pt-16 px-4 animate-in fade-in duration-150">
      <div
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-xl w-full overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <form onSubmit={handleSearchSubmit} className="p-4 border-b border-slate-200 flex items-center gap-3 bg-slate-50">
          <Search className="w-5 h-5 text-[#E35300] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              setAIResult(null);
            }}
            placeholder="Search leads, Lead ID (e.g. LD-260842), Apps, Tasks, Counsellors..."
            className="flex-1 bg-transparent border-none text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none"
            autoFocus
          />
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-bold text-slate-500 bg-white border border-slate-200 rounded-md shadow-2xs">
            ESC
          </kbd>
          <button
            type="button"
            onClick={() => setIsCommandPaletteOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        {/* AI Parsed Search Banner */}
        {aiResult && (
          <div className="p-3 bg-[#FFF5F0] border-b border-[#FFD2C2] text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#8C2C00] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#E35300]" />
                AI Natural Language Filter:
              </span>
              <AIIndicator size="sm" />
            </div>
            <p className="text-slate-700 font-mono text-[11px] bg-white p-2 rounded-lg border border-orange-200">
              {aiResult.interpreted}
            </p>
            <button
              onClick={() => {
                navigate('/leads?view=ai-priority');
                setIsCommandPaletteOpen(false);
              }}
              className="w-full py-1.5 bg-[#E35300] text-white text-xs font-bold rounded-lg hover:bg-[#C44300] transition-colors"
            >
              Apply Filter to Leads Pipeline
            </button>
          </div>
        )}

        {/* Search Results / Command Groups */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-4 text-xs">

          {/* LIVE MATCHED SEARCH RESULTS */}
          {searchResults ? (
            <div className="space-y-3">
              {/* Matched Students & Leads */}
              {searchResults.leads.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2">
                    Matching Students & Leads ({searchResults.leads.length})
                  </div>
                  {searchResults.leads.map(l => (
                    <button
                      key={l.id}
                      onClick={() => openLeadDetail(l)}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-orange-50 border border-transparent hover:border-orange-200 flex items-center justify-between transition-colors group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-orange-100 text-[#C44300] flex items-center justify-center font-bold text-xs">
                          {l.firstName[0]}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 group-hover:text-[#E35300] flex items-center gap-2">
                            <span>{l.firstName} {l.lastName}</span>
                            <span className="font-mono text-[10px] text-slate-400">{l.id}</span>
                          </div>
                          <div className="text-[11px] text-slate-500">{l.program} · {l.city} · Counsellor: {l.counsellor}</div>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-orange-100 text-[#C44300] font-black text-[10px]">
                        Score: {l.score}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Matched Applications */}
              {searchResults.applications.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2">
                    Matching Applications ({searchResults.applications.length})
                  </div>
                  {searchResults.applications.map(a => (
                    <button
                      key={a.id}
                      onClick={() => executeAction(() => navigate(`/applications`))}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-slate-100 border border-transparent flex items-center justify-between transition-colors"
                    >
                      <div>
                        <div className="font-bold text-slate-900 flex items-center gap-2">
                          <span>{a.studentName}</span>
                          <span className="font-mono text-[10px] text-slate-400">{a.id}</span>
                        </div>
                        <div className="text-[11px] text-slate-500">{a.program} · Status: {a.status}</div>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold text-[10px]">
                        {a.feeStatus}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Matched Tasks */}
              {searchResults.tasks.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2">
                    Matching Tasks ({searchResults.tasks.length})
                  </div>
                  {searchResults.tasks.map(t => (
                    <button
                      key={t.id}
                      onClick={() => executeAction(() => navigate(`/tasks`))}
                      className="w-full text-left p-2.5 rounded-xl hover:bg-slate-100 border border-transparent flex items-center justify-between transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <div>
                          <div className="font-bold text-slate-900">{t.title}</div>
                          <div className="text-[11px] text-slate-500">{t.relatedLeadName} · {t.date} @ {t.time}</div>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-bold text-[10px]">
                        {t.priority}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {searchResults.leads.length === 0 && searchResults.applications.length === 0 && searchResults.tasks.length === 0 && (
                <div className="p-6 text-center text-slate-400">
                  No matching student, application, task or counsellor found for "{query}".
                </div>
              )}
            </div>
          ) : (
            <>
              {/* DEFAULT COMMAND SHORTCUTS */}
              {aiConfig.enabled && aiConfig.copilot && (
                <div>
                  <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#C44300] flex items-center justify-between">
                    <span>Ask MUJ Copilot AI</span>
                    <AIIndicator size="sm" />
                  </div>
                  <div className="space-y-0.5">
                    {[
                      'Which leads should I contact first today?',
                      'Show applications requiring document verification',
                      'How is B.Tech CSE intake pacing vs target?',
                      'Which counsellor has the highest conversion?'
                    ].map((prompt, i) => (
                      <button
                        key={i}
                        onClick={() => executeAction(() => setIsCopilotOpen(true))}
                        className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-700 hover:bg-[#FFF5F0] hover:text-[#C44300] flex items-center justify-between group transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <Sparkles className="w-3.5 h-3.5 text-[#E35300] group-hover:scale-110 transition-transform" />
                          <span>{prompt}</span>
                        </span>
                        <span className="text-[10px] text-slate-400 group-hover:text-[#E35300]">Ask Copilot</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Core Actions */}
              <div>
                <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Quick Actions & Navigation
                </div>
                <div className="space-y-0.5">
                  <button
                    onClick={() => executeAction(() => setIsAddLeadOpen(true))}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-700 hover:bg-slate-100 flex items-center gap-2.5 transition-colors font-bold"
                  >
                    <Plus className="w-4 h-4 text-[#E35300]" />
                    <span>Add New Enquiry / Lead</span>
                  </button>

                  <button
                    onClick={() => executeAction(() => setIsAddTaskOpen(true))}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-700 hover:bg-slate-100 flex items-center gap-2.5 transition-colors font-bold"
                  >
                    <Calendar className="w-4 h-4 text-blue-600" />
                    <span>Schedule Follow-up Task</span>
                  </button>

                  <button
                    onClick={() => executeAction(() => navigate('/leads'))}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-700 hover:bg-slate-100 flex items-center gap-2.5 transition-colors"
                  >
                    <UserCheck className="w-4 h-4 text-emerald-600" />
                    <span>Open Leads Pipeline (Kanban & Data Grid)</span>
                  </button>

                  <button
                    onClick={() => executeAction(() => navigate('/applications'))}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-700 hover:bg-slate-100 flex items-center gap-2.5 transition-colors"
                  >
                    <FileText className="w-4 h-4 text-purple-600" />
                    <span>Open Applications & Document Verifier</span>
                  </button>

                  <button
                    onClick={() => executeAction(() => navigate('/reports'))}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-700 hover:bg-slate-100 flex items-center gap-2.5 transition-colors"
                  >
                    <BarChart3 className="w-4 h-4 text-amber-600" />
                    <span>Open Reports & Campaign Analytics</span>
                  </button>
                </div>
              </div>
            </>
          )}

        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-100 border-t border-slate-200 text-[11px] text-slate-500 flex items-center justify-between px-4">
          <span className="flex items-center gap-1 font-medium">
            <Command className="w-3.5 h-3.5" /> Type student name, ID, application or program to jump directly.
          </span>
          <span className="font-bold text-slate-700">MUJ Admission CRM</span>
        </div>

      </div>
    </div>
  );
};
