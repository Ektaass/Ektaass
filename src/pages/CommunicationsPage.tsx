import React, { useState, useEffect } from 'react';
import { useCRM } from '../context/CRMContext';
import { AIIndicator } from '../components/ai/AIIndicator';
import { getSmartReplySuggestions, getConversationSummary } from '../lib/ai-demo';
import {
  MessageSquare, Send, Phone, Mail, Sparkles, User, Search, MessageCircle, ExternalLink,
  CheckCheck, Smile, Paperclip, ChevronRight, FileText, X
} from 'lucide-react';

export const CommunicationsPage: React.FC = () => {
  const {
    communications, addCommunicationMessage, aiConfig, addToast, integrationConfig
  } = useCRM();

  const [selectedThreadId, setSelectedThreadId] = useState<string>(communications[0]?.id || '');
  const [msgInput, setMsgInput] = useState('');
  const [activeChannel, setActiveChannel] = useState<'WhatsApp' | 'Email' | 'SMS'>('WhatsApp');
  const [searchTerm, setSearchTerm] = useState('');
  const [showSummary, setShowSummary] = useState(false);

  const activeThread = communications.find(c => c.id === selectedThreadId) || communications[0];

  useEffect(() => {
    setShowSummary(false);
  }, [selectedThreadId]);

  const smartReplies = getSmartReplySuggestions(
    activeThread?.studentName || 'Student',
    activeThread?.program || 'B.Tech CSE'
  );

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgInput.trim() || !activeThread) return;

    addCommunicationMessage(activeThread.id, msgInput, activeChannel);

    // Demo integrations: use the user's own WhatsApp/Email client.
    // Production mode can be wired to Cloud API/SMTP through a server endpoint.
    if (activeChannel === 'WhatsApp' && integrationConfig.whatsappEnabled && integrationConfig.whatsappMode === 'demo') {
      const phone = activeThread.phone.replace(/[^0-9]/g, '');
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msgInput)}`, '_blank', 'noopener,noreferrer');
      addToast('WhatsApp opened', 'Message is ready in WhatsApp Web. Click Send there.', 'success');
    } else if (activeChannel === 'Email' && integrationConfig.emailEnabled && integrationConfig.emailMode === 'demo') {
      window.location.href = `mailto:${activeThread.email}?subject=${encodeURIComponent('MUJ Admissions Follow-up')}&body=${encodeURIComponent(msgInput)}`;
      addToast('Email composer opened', 'Message is ready in your default mail client.', 'success');
    } else {
      addToast(`${activeChannel} queued`, 'Demo mode recorded the communication in the CRM.', 'info');
    }
    setMsgInput('');
  };

  const handleUseSmartReply = (replyText: string) => {
    setMsgInput(replyText);
    addToast('Smart Reply Loaded', 'Review and click send to dispatch message.');
  };

  const filteredThreads = communications.filter(c => {
    return (
      c.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.program.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.phone.includes(searchTerm)
    );
  });

  return (
    <div className="muj-canvas">
      <div className="muj-canvas-inner space-y-4 h-[calc(100vh-5rem)] flex flex-col">

        {/* Page Header */}
        <div className="muj-card p-4 flex items-center justify-between shrink-0">
          <div>
            <h1 className="muj-heading text-2xl font-normal">
              Omnichannel Communication Inbox
            </h1>
            <p className="text-xs text-[#77736c] mt-0.5">
              Unified WhatsApp, Email, and SMS outreach console for Manipal University Jaipur prospective students.
            </p>
          </div>
          <AIIndicator label="Smart Reply Engine Active" />
        </div>

        {/* Main Split Chat Layout */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">

        {/* Left Column: Thread List */}
        <div className="border-r border-slate-200 flex flex-col bg-slate-50/50">

          {/* Thread Search */}
          <div className="p-3 border-b border-slate-200">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Search candidate or phone..."
                className="w-full pl-9 pr-3 py-1.5 border border-slate-300 rounded-xl text-xs bg-white text-slate-800 focus:border-[#E35300]"
              />
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-200/60">
            {filteredThreads.map(th => {
              const isSelected = th.id === activeThread?.id;

              return (
                <div
                  key={th.id}
                  onClick={() => setSelectedThreadId(th.id)}
                  className={`p-3.5 transition-colors cursor-pointer space-y-1 ${
                    isSelected ? 'bg-orange-50/80 border-l-4 border-[#E35300]' : 'hover:bg-slate-100/80'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900">{th.studentName}</span>
                    <span className="text-[10px] text-slate-400">{th.timestamp}</span>
                  </div>

                  <p className="text-[11px] text-slate-600 truncate font-mono">
                    {th.phone} · {th.channel}
                  </p>

                  <p className="text-xs text-slate-500 truncate line-clamp-1">
                    {th.lastMessage}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Chat History & Composer */}
        <div className="lg:col-span-2 flex flex-col bg-white">

          {/* Active Thread Header */}
          {activeThread ? (
            <>
              <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-900 text-sm">{activeThread.studentName}</h3>
                    <span className="text-[10px] font-bold bg-orange-100 text-[#C44300] px-2 py-0.5 rounded-full">
                      {activeThread.program}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Phone: {activeThread.phone} · Email: {activeThread.email} · Counsellor: {activeThread.counsellor}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {aiConfig.enabled && aiConfig.conversationSummary && (
                    <button
                      onClick={() => setShowSummary(v => !v)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                        showSummary
                          ? 'bg-[#E35300] text-white shadow-xs'
                          : 'bg-white border border-[#FFD2C2] text-[#C44300] hover:bg-[#FFF5F0]'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Summarize Conversation</span>
                    </button>
                  )}
                  {(['WhatsApp', 'Email', 'SMS'] as const).map(ch => (
                    <button
                      key={ch}
                      onClick={() => setActiveChannel(ch)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        activeChannel === ch
                          ? 'bg-[#E35300] text-white shadow-xs'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {ch}
                    </button>
                  ))}
                </div>
              </div>

              <div className="px-4 py-2 border-b border-slate-200 bg-white flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-3">
                  <span className={`flex items-center gap-1 ${integrationConfig.whatsappEnabled ? 'text-emerald-700' : 'text-slate-400'}`}>
                    <MessageCircle className="w-3.5 h-3.5" /> WhatsApp {integrationConfig.whatsappEnabled ? 'Connected' : 'Off'}
                  </span>
                  <span className={`flex items-center gap-1 ${integrationConfig.emailEnabled ? 'text-emerald-700' : 'text-slate-400'}`}>
                    <Mail className="w-3.5 h-3.5" /> Email {integrationConfig.emailEnabled ? 'Connected' : 'Off'}
                  </span>
                </div>
                <span className="text-slate-400">Outbound: {activeChannel === 'WhatsApp' ? integrationConfig.whatsappMode : activeChannel === 'Email' ? integrationConfig.emailMode : 'CRM demo'}</span>
              </div>

              {/* AI Conversation Summary Panel (PRD Section 146) */}
              {showSummary && aiConfig.enabled && aiConfig.conversationSummary && (() => {
                const summaryData = getConversationSummary(activeThread);
                return (
                  <div className="p-4 bg-[#FFF5F0] border-b border-[#FFD2C2] text-xs space-y-2.5">
                    <div className="flex items-center justify-between">
                      <AIIndicator label="AI Conversation Summary" />
                      <button
                        onClick={() => setShowSummary(false)}
                        className="text-slate-400 hover:text-slate-700 p-1 rounded-md"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-slate-800 leading-relaxed">{summaryData.summary}</p>
                    <div>
                      <p className="font-semibold text-[#8C2C00] mb-1">Open Items</p>
                      <ul className="space-y-1 text-slate-700">
                        {summaryData.openItems.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <ChevronRight className="w-3.5 h-3.5 text-[#E35300] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="pt-1.5 border-t border-orange-200/60">
                      <span className="font-semibold text-[#8C2C00]">Sentiment:</span> {summaryData.sentiment}
                    </p>
                  </div>
                );
              })()}

              {/* Messages Feed */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/40">
                {activeThread.messages.map(m => (
                  <div
                    key={m.id}
                    className={`flex ${m.sender === 'counsellor' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[75%] rounded-2xl p-3.5 text-xs shadow-2xs space-y-1 ${
                        m.sender === 'counsellor'
                          ? 'bg-[#E35300] text-white rounded-br-none'
                          : 'bg-white border border-slate-200 text-slate-900 rounded-bl-none'
                      }`}
                    >
                      <div className={`flex justify-between items-center text-[10px] font-semibold ${
                        m.sender === 'counsellor' ? 'text-orange-200' : 'text-slate-400'
                      }`}>
                        <span>{m.senderName} ({m.channel})</span>
                        <span>{m.timestamp}</span>
                      </div>
                      <p className="whitespace-pre-wrap leading-relaxed">{m.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* AI Smart Reply Quick Bar */}
              {aiConfig.enabled && (
                <div className="p-3 bg-[#FFF5F0] border-t border-[#FFD2C2] text-xs space-y-1.5">
                  <div className="flex items-center justify-between font-bold text-[#8C2C00]">
                    <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5 text-[#E35300]" />
                      AI Smart Response Recommendations:
                    </span>
                    <AIIndicator size="sm" />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {smartReplies.map((reply, i) => (
                      <button
                        key={i}
                        onClick={() => handleUseSmartReply(reply)}
                        className="px-2.5 py-1 bg-white hover:bg-orange-100 border border-[#FFD2C2] text-[#C44300] font-semibold text-[11px] rounded-lg transition-colors text-left truncate max-w-xs"
                      >
                        {reply}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Composer Input Bar */}
              <form onSubmit={handleSend} className="p-3 border-t border-slate-200 bg-white flex items-center gap-2">
                <input
                  type="text"
                  value={msgInput}
                  onChange={e => setMsgInput(e.target.value)}
                  placeholder={`Write ${activeChannel} message to ${activeThread.studentName}...`}
                  className="flex-1 p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#E35300] focus:ring-1 focus:ring-[#E35300]"
                />
                <button
                  type="submit"
                  disabled={!msgInput.trim()}
                  className="px-4 py-2 bg-[#E35300] hover:bg-[#C44300] disabled:bg-slate-200 text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-slate-400 text-xs font-semibold">
              Select a conversation thread from the left menu.
            </div>
          )}

        </div>

      </div>
      </div>
    </div>
  );
};
