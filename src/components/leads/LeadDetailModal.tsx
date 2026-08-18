import React, { useState } from 'react';
import { Lead, LeadStage, LeadPriority, DocumentItem } from '../../types';
import { useCRM } from '../../context/CRMContext';
import { AIIndicator } from '../ai/AIIndicator';
import { AIInsightCard } from '../ai/AIInsightCard';
import { AINextBestAction } from '../ai/AINextBestAction';
import { AIJourneyHealth } from '../ai/AIJourneyHealth';
import { getLeadSummary, getApplicationRisk, getMeetingPreparation, getReEngagementPlan } from '../../lib/ai-demo';
import { MOCK_COUNSELLORS } from '../../data/mockData';
import {
  X, User, Phone, Mail, MapPin, BookOpen, Calendar,
  MessageSquare, History, Tag, Award, Sparkles, Send, CheckCircle2,
  AlertCircle, Clock, Plus, ShieldCheck, FileCheck, Check, Edit3,
  FileText, ArrowRight, UserCheck, PhoneCall, RotateCcw
} from 'lucide-react';

interface LeadDetailModalProps {
  lead: Lead | null;
  onClose: () => void;
}

export const LeadDetailModal: React.FC<LeadDetailModalProps> = ({ lead, onClose }) => {
  const {
    updateLeadStage, assignLeads, addCommunicationMessage, addActivity,
    addTask, toggleTaskComplete, updateDocumentStatus,
    activities, communications, applications, tasks, aiConfig, addToast, openCopilotForLead
  } = useCRM();

  const [activeTab, setActiveTab] = useState<'profile' | 'application' | 'communication' | 'tasks' | 'notes' | 'ai'>('profile');
  const [stageSelect, setStageSelect] = useState<LeadStage>(lead?.stage || 'New Enquiry');
  const [counsellorSelect, setCounsellorSelect] = useState<string>(lead?.counsellor || MOCK_COUNSELLORS[0].name);

  // Quick Message state
  const [quickMsg, setQuickMsg] = useState('');
  const [msgChannel, setMsgChannel] = useState<'WhatsApp' | 'Email' | 'SMS' | 'Call Log'>('WhatsApp');

  // Internal Notes state
  const [newNote, setNewNote] = useState('');
  const [internalNotes, setInternalNotes] = useState<{ id: string; text: string; author: string; time: string }[]>([
    {
      id: 'note-1',
      text: 'Student inquired about hostel room availability and 2026 fee installment options during afternoon phone call.',
      author: lead?.counsellor || 'Priya Mehta',
      time: 'Yesterday, 3:20 PM'
    }
  ]);

  // Schedule Task State
  const [showMeetingPrep, setShowMeetingPrep] = useState(false);
  const [showReEngagement, setShowReEngagement] = useState(false);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskType, setTaskType] = useState<any>('Call');
  const [taskDate, setTaskDate] = useState(new Date().toISOString().split('T')[0]);
  const [taskTime, setTaskTime] = useState('15:00');
  const [taskPriority, setTaskPriority] = useState<LeadPriority>('High');

  if (!lead) return null;

  const leadActivities = activities.filter(a => a.leadId === lead.id);
  const commThread = communications.find(c => c.leadId === lead.id);
  const linkedApp = applications.find(a => a.leadId === lead.id || a.id === lead.applicationId);
  const leadTasks = tasks.filter(t => t.relatedLeadId === lead.id);
  const aiSummary = getLeadSummary(lead);
  const appRisk = linkedApp ? getApplicationRisk(linkedApp) : null;

  const stages: LeadStage[] = [
    'New Enquiry', 'Attempted Contact', 'Contacted', 'Qualified',
    'Application Started', 'Application Submitted', 'Documents Pending',
    'Offer Released', 'Fee Pending', 'Fee Paid', 'Enrolled', 'On Hold', 'Lost'
  ];

  const handleStageChange = (newStage: LeadStage) => {
    setStageSelect(newStage);
    updateLeadStage(lead.id, newStage);
  };

  const handleCounsellorChange = (newCounsellor: string) => {
    setCounsellorSelect(newCounsellor);
    assignLeads([lead.id], newCounsellor);
  };

  const handleSendQuickMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickMsg.trim()) return;

    if (commThread) {
      addCommunicationMessage(commThread.id, quickMsg, msgChannel);
    } else {
      addActivity(lead.id, `${lead.firstName} ${lead.lastName}`, 'communication', `${msgChannel} sent`, quickMsg);
      addToast('Message logged', `Sent via ${msgChannel}`);
    }
    setQuickMsg('');
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    const noteObj = {
      id: `note-${Date.now()}`,
      text: newNote,
      author: counsellorSelect,
      time: 'Just now'
    };

    setInternalNotes(prev => [noteObj, ...prev]);
    addActivity(lead.id, `${lead.firstName} ${lead.lastName}`, 'note_added', 'Internal Note Added', newNote);
    addToast('Internal note saved');
    setNewNote('');
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    addTask({
      title: taskTitle,
      type: taskType,
      relatedLeadId: lead.id,
      relatedLeadName: `${lead.firstName} ${lead.lastName}`,
      program: lead.program,
      date: taskDate,
      time: taskTime,
      priority: taskPriority,
      assignedTo: counsellorSelect
    });

    setTaskTitle('');
    setShowTaskForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div className="w-full max-w-3xl bg-[#f8f6f1] h-full shadow-2xl flex flex-col border-l border-[#c2bdb4]">

        {/* Top Header */}
        <div className="p-5 border-b border-[#d8d3ca] bg-[#eeebe4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono font-bold text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded-md">
                {lead.id}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-[#C44300] font-black text-xs">
                Score: {lead.score}/100
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                lead.priority === 'High' ? 'bg-rose-100 text-rose-700' : 'bg-slate-200 text-slate-700'
              }`}>
                {lead.priority} Priority
              </span>
              <span className="text-xs text-slate-500 font-semibold">
                Cycle: {lead.admissionCycle}
              </span>
            </div>

            <h2 className="text-xl font-black text-slate-900 mt-1 flex items-center gap-2">
              <span>{lead.firstName} {lead.lastName}</span>
              {lead.scholarshipInterest && (
                <span className="text-[11px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-amber-600" />
                  <span>Scholarship Applicant</span>
                </span>
              )}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {lead.program} · {lead.city}, {lead.state}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => openCopilotForLead(lead)}
              className="px-3.5 py-2 rounded-xl bg-[#FFF5F0] border border-[#FFD2C2] text-[#C44300] hover:bg-orange-100 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-2xs"
            >
              <Sparkles className="w-4 h-4 text-[#E35300]" />
              <span>Ask Copilot</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-xl transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Pipeline & Assignment Control Bar */}
        <div className="px-5 py-3 bg-white border-b border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700 shrink-0">Pipeline Stage:</span>
            <select
              value={stageSelect}
              onChange={e => handleStageChange(e.target.value as LeadStage)}
              className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 font-bold text-[#E35300] focus:outline-none focus:border-[#E35300]"
            >
              {stages.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700 shrink-0">Assigned Counsellor:</span>
            <select
              value={counsellorSelect}
              onChange={e => handleCounsellorChange(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 font-bold text-slate-800 focus:outline-none focus:border-[#E35300]"
            >
              {MOCK_COUNSELLORS.map(c => (
                <option key={c.id} value={c.name}>{c.name} ({c.team})</option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Summary Highlights Banner */}
        <div className="px-5 py-3 bg-slate-100/80 border-b border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase">Phone & Email</div>
            <div className="font-bold text-slate-800 truncate">{lead.phone}</div>
            <div className="text-[11px] text-slate-500 truncate">{lead.email}</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase">Parent Contact</div>
            <div className="font-bold text-slate-800 truncate">{lead.parentName || 'Not Provided'}</div>
            <div className="text-[11px] text-slate-500 truncate">{lead.parentPhone || '—'}</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase">Application Status</div>
            <div className="font-bold text-[#E35300]">
              {linkedApp ? linkedApp.status : 'Not Started'}
            </div>
            <div className="text-[11px] text-slate-500 font-semibold">
              {linkedApp ? `${linkedApp.completionPercentage}% docs uploaded` : 'No draft'}
            </div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase">Lead Source</div>
            <div className="font-bold text-slate-800">{lead.source}</div>
            <div className="text-[11px] text-slate-500">{lead.campaign || 'Direct Channel'}</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto border-b border-slate-200 bg-slate-50 px-5 text-xs font-bold text-slate-600 gap-6">
          {[
            { id: 'profile', label: 'Candidate Profile & Academics' },
            { id: 'application', label: `Application & Docs (${linkedApp ? linkedApp.documentsUploaded : 0})` },
            { id: 'communication', label: 'Outreach History' },
            { id: 'tasks', label: `Tasks (${leadTasks.length})` },
            { id: 'notes', label: `Notes & Audit (${internalNotes.length})` },
            { id: 'ai', label: 'AI Copilot Insights' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3 border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-[#E35300] text-[#E35300] font-black'
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* TAB 1: PROFILE & ACADEMICS */}
          {activeTab === 'profile' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">

              {/* Student Demographics */}
              <div className="bg-slate-50 p-4.5 rounded-2xl border border-slate-200 space-y-3">
                <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <User className="w-4 h-4 text-[#E35300]" />
                  <span>Personal & Demographics</span>
                </h3>
                <div className="space-y-2 text-slate-700">
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">Full Name:</span>
                    <span className="font-bold text-slate-900">{lead.firstName} {lead.lastName}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">Email Address:</span>
                    <span className="font-semibold text-blue-600">{lead.email}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">Mobile Phone:</span>
                    <span className="font-semibold text-slate-900">{lead.phone}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">Alternate Phone:</span>
                    <span className="font-semibold text-slate-900">{lead.alternatePhone || '+91 98112 00000'}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">City & Location:</span>
                    <span className="font-semibold text-slate-900">{lead.city}, {lead.state}, {lead.country}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Enquiry Date:</span>
                    <span className="font-semibold text-slate-700">{new Date(lead.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              {/* Parent & Guardian Info */}
              <div className="bg-slate-50 p-4.5 rounded-2xl border border-slate-200 space-y-3">
                <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  <span>Parent / Guardian Information</span>
                </h3>
                <div className="space-y-2 text-slate-700">
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">Parent Name:</span>
                    <span className="font-bold text-slate-900">{lead.parentName || 'Rajesh Sharma'}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">Relationship:</span>
                    <span className="font-semibold text-slate-800">{lead.parentRelation || 'Father'}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">Parent Phone:</span>
                    <span className="font-semibold text-slate-900">{lead.parentPhone || '+91 98765 43210'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Parent Email:</span>
                    <span className="font-semibold text-slate-800">{lead.parentEmail || 'rajesh.sharma@gmail.com'}</span>
                  </div>
                </div>
              </div>

              {/* Academic Scores & Background */}
              <div className="bg-slate-50 p-4.5 rounded-2xl border border-slate-200 space-y-3">
                <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-purple-600" />
                  <span>Academic History & Test Scores</span>
                </h3>
                <div className="space-y-2 text-slate-700">
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">Class 10 Score:</span>
                    <span className="font-bold text-slate-900">88.2% (CBSE Board)</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">Class 12 Score:</span>
                    <span className="font-bold text-emerald-700">86.4% Aggregate</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">Entrance Score (JEE / CUET):</span>
                    <span className="font-bold text-[#E35300]">JEE Percentile: 91.8</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Previous Institution:</span>
                    <span className="font-semibold text-slate-800">DPS Jaipur Campus</span>
                  </div>
                </div>
              </div>

              {/* Program Interest & Scholarship */}
              <div className="bg-slate-50 p-4.5 rounded-2xl border border-slate-200 space-y-3">
                <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-600" />
                  <span>Program Preference & Scholarship</span>
                </h3>
                <div className="space-y-2 text-slate-700">
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">Faculty:</span>
                    <span className="font-bold text-slate-900">{lead.faculty}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">Primary Program:</span>
                    <span className="font-bold text-[#E35300]">{lead.program}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                    <span className="text-slate-500">Secondary Preference:</span>
                    <span className="font-semibold text-slate-800">{lead.secondaryProgram || 'B.Tech AI & ML'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Scholarship Tier:</span>
                    <span className="font-bold text-emerald-700">Eligible for 20% Merit Waiver</span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: APPLICATION & DOCUMENTS */}
          {activeTab === 'application' && (
            <div className="space-y-5 text-xs">
              {linkedApp ? (
                <>
                  {/* Linked Application Overview */}
                  <div className="bg-slate-50 p-4.5 rounded-2xl border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-mono text-slate-400 text-[10px]">{linkedApp.id}</span>
                        <h3 className="font-bold text-slate-900 text-sm">{linkedApp.program}</h3>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        linkedApp.status === 'Offer Released' || linkedApp.status === 'Enrolled'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-orange-100 text-[#C44300]'
                      }`}>
                        Status: {linkedApp.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-2 text-slate-700">
                      <div>
                        <span className="text-slate-500 block">Eligibility Check:</span>
                        <span className="font-bold text-emerald-700">{linkedApp.eligibilityStatus}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Application Fee:</span>
                        <span className="font-bold text-slate-900">{linkedApp.feeStatus}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Submission Date:</span>
                        <span className="font-semibold text-slate-800">{linkedApp.submittedAt || 'Draft State'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Documents Verification Table */}
                  <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden space-y-2">
                    <div className="p-3.5 bg-slate-50 border-b border-slate-200 font-bold text-slate-800 uppercase tracking-wider text-[11px] flex justify-between items-center">
                      <span>Document Verification Checklist</span>
                      <span className="text-[#E35300]">{linkedApp.documentsUploaded} of {linkedApp.totalDocuments} Uploaded</span>
                    </div>

                    <div className="p-3.5 space-y-3">
                      {linkedApp.documents.map(doc => (
                        <div key={doc.id} className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-900">{doc.name}</span>
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                doc.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                              }`}>
                                {doc.status}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 mt-0.5">{doc.category} · {doc.uploadedAt || 'Uploaded'}</p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              onClick={() => updateDocumentStatus(linkedApp.id, doc.id, 'Verified')}
                              className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] rounded-lg transition-colors flex items-center gap-1"
                            >
                              <Check className="w-3 h-3" /> Verify
                            </button>
                            <button
                              onClick={() => updateDocumentStatus(linkedApp.id, doc.id, 'Re-upload Required', 'Image unreadable')}
                              className="px-3 py-1 bg-rose-100 text-rose-700 hover:bg-rose-200 font-bold text-[10px] rounded-lg transition-colors"
                            >
                              Flag Issue
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-slate-500 space-y-2">
                  <FileText className="w-8 h-8 mx-auto text-slate-400" />
                  <p className="font-bold text-slate-800">No application form submitted yet</p>
                  <p className="text-xs">Assist student in filling the MUJ online admission portal application.</p>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: COMMUNICATIONS */}
          {activeTab === 'communication' && (
            <div className="space-y-4 text-xs">

              {/* Quick Message Composer */}
              <form onSubmit={handleSendQuickMessage} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800">Send Communication / Log Interaction</span>
                  <div className="flex gap-1">
                    {(['WhatsApp', 'Email', 'SMS', 'Call Log'] as const).map(ch => (
                      <button
                        type="button"
                        key={ch}
                        onClick={() => setMsgChannel(ch)}
                        className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                          msgChannel === ch
                            ? 'bg-[#E35300] text-white shadow-2xs'
                            : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  rows={3}
                  value={quickMsg}
                  onChange={e => setQuickMsg(e.target.value)}
                  placeholder={`Type message to ${lead.firstName} via ${msgChannel}...`}
                  className="w-full p-3 bg-white border border-slate-300 rounded-xl text-slate-800 placeholder:text-slate-400 focus:border-[#E35300] focus:ring-1 focus:ring-[#E35300]"
                />

                {/* Smart AI Quick Reply Suggestions */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-[#C44300] uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#E35300]" /> AI Quick Suggestions:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      `Hi ${lead.firstName}, here is the B.Tech scholarship brochure for MUJ.`,
                      `Dear ${lead.firstName}, your 12th score makes you eligible for 20% waiver!`,
                      `Greetings! Would you and your parents like to schedule a campus visit?`
                    ].map((sugg, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setQuickMsg(sugg)}
                        className="px-2.5 py-1 bg-white border border-orange-200 hover:bg-orange-50 text-[#C44300] rounded-lg text-[11px] text-left truncate max-w-xs transition-colors"
                      >
                        {sugg}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    disabled={!quickMsg.trim()}
                    className="px-5 py-2 bg-[#E35300] hover:bg-[#C44300] disabled:bg-slate-200 text-white rounded-xl font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send {msgChannel}</span>
                  </button>
                </div>
              </form>

              {/* Communication History Thread */}
              {commThread ? (
                <div className="space-y-3">
                  <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">Message Thread</h4>
                  <div className="space-y-2.5">
                    {commThread.messages.map(m => (
                      <div
                        key={m.id}
                        className={`p-3.5 rounded-2xl border ${
                          m.sender === 'counsellor'
                            ? 'bg-orange-50/60 border-orange-200 ml-6'
                            : 'bg-slate-50 border-slate-200 mr-6'
                        }`}
                      >
                        <div className="flex justify-between text-[10px] text-slate-500 font-bold mb-1">
                          <span>{m.senderName} ({m.channel})</span>
                          <span>{m.timestamp}</span>
                        </div>
                        <p className="text-slate-800 text-xs leading-relaxed">{m.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-slate-500 text-center py-6">No previous message history logged for this candidate.</p>
              )}

            </div>
          )}

          {/* TAB 4: TASKS */}
          {activeTab === 'tasks' && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Follow-up Tasks & Reminders</h3>
                <button
                  onClick={() => setShowTaskForm(!showTaskForm)}
                  className="px-3 py-1.5 rounded-lg bg-[#E35300] text-white font-bold text-xs flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Schedule Task</span>
                </button>
              </div>

              {/* Inline Schedule Task Form */}
              {showTaskForm && (
                <form onSubmit={handleCreateTask} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                  <h4 className="font-bold text-slate-800">New Follow-up Task Details</h4>

                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={taskTitle}
                      onChange={e => setTaskTitle(e.target.value)}
                      placeholder="Task Title (e.g. Call for fee receipt)"
                      className="col-span-2 p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                    />
                    <select
                      value={taskType}
                      onChange={e => setTaskType(e.target.value as any)}
                      className="p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                    >
                      <option value="Call">Phone Call</option>
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Counselling">Counselling Session</option>
                      <option value="Fee Follow-up">Fee Follow-up</option>
                      <option value="Campus Visit">Campus Visit</option>
                    </select>

                    <select
                      value={taskPriority}
                      onChange={e => setTaskPriority(e.target.value as any)}
                      className="p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                    >
                      <option value="High">High Priority</option>
                      <option value="Medium">Medium Priority</option>
                      <option value="Low">Low Priority</option>
                    </select>

                    <input
                      type="date"
                      value={taskDate}
                      onChange={e => setTaskDate(e.target.value)}
                      className="p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                    />

                    <input
                      type="time"
                      value={taskTime}
                      onChange={e => setTaskTime(e.target.value)}
                      className="p-2.5 border border-slate-300 rounded-xl bg-white text-xs"
                    />
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowTaskForm(false)}
                      className="px-3 py-1.5 border border-slate-300 text-slate-700 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 bg-[#E35300] text-white font-bold rounded-lg"
                    >
                      Save Task
                    </button>
                  </div>
                </form>
              )}

              {/* Task List */}
              <div className="space-y-2">
                {leadTasks.length > 0 ? (
                  leadTasks.map(t => (
                    <div
                      key={t.id}
                      className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between"
                    >
                      <div className="flex items-start gap-3">
                        <button
                          onClick={() => toggleTaskComplete(t.id)}
                          className="mt-0.5 text-slate-400 hover:text-emerald-600"
                        >
                          <CheckCircle2 className={`w-4 h-4 ${t.status === 'Completed' ? 'text-emerald-600 fill-emerald-100' : ''}`} />
                        </button>
                        <div>
                          <h4 className={`font-bold text-slate-900 ${t.status === 'Completed' ? 'line-through text-slate-400' : ''}`}>
                            {t.title}
                          </h4>
                          <p className="text-[11px] text-slate-500">{t.type} · {t.date} @ {t.time}</p>
                        </div>
                      </div>

                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        t.priority === 'High' ? 'bg-rose-100 text-rose-700' : 'bg-slate-200 text-slate-700'
                      }`}>
                        {t.priority}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-500 text-center py-6">No scheduled tasks for this student.</p>
                )}
              </div>
            </div>
          )}

          {/* TAB 5: NOTES & AUDIT */}
          {activeTab === 'notes' && (
            <div className="space-y-5 text-xs">

              {/* Add Note Form */}
              <form onSubmit={handleAddNote} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <span className="font-bold text-slate-800">Add Internal Counsellor Note</span>
                <textarea
                  rows={2}
                  value={newNote}
                  onChange={e => setNewNote(e.target.value)}
                  placeholder="Record counsellor observation, parent concerns, or fee commitments..."
                  className="w-full p-3 bg-white border border-slate-300 rounded-xl text-slate-800 placeholder:text-slate-400 focus:border-[#E35300]"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={!newNote.trim()}
                    className="px-4 py-1.5 bg-[#E35300] text-white font-bold rounded-xl disabled:bg-slate-200"
                  >
                    Save Note
                  </button>
                </div>
              </form>

              {/* Internal Notes Feed */}
              <div className="space-y-2">
                <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">Saved Counsellor Notes</h4>
                {internalNotes.map(n => (
                  <div key={n.id} className="p-3.5 bg-amber-50/50 border border-amber-200 rounded-xl space-y-1">
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>By: {n.author}</span>
                      <span className="text-[10px] text-slate-400">{n.time}</span>
                    </div>
                    <p className="text-slate-800">{n.text}</p>
                  </div>
                ))}
              </div>

              {/* Audit Activity Feed */}
              <div className="space-y-2 pt-2">
                <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">System Audit Trail</h4>
                {leadActivities.map(a => (
                  <div key={a.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-0.5">
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>{a.title}</span>
                      <span className="text-[10px] text-slate-400">{a.timestamp}</span>
                    </div>
                    <p className="text-slate-600">{a.details || a.type}</p>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* TAB 6: AI COPILOT */}
          {activeTab === 'ai' && (
            <div className="space-y-4">
              {lead.stage === 'Lost' && aiConfig.enabled && (() => {
                const plan = getReEngagementPlan(lead);
                return (
                  <div className="bg-white rounded-xl border border-[#FFECE5] shadow-xs p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#C44300]">Lost Lead Re-engagement</span>
                      <AIIndicator label="AI Insight" />
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">{plan.summary}</p>
                    {!showReEngagement ? (
                      <button
                        onClick={() => setShowReEngagement(true)}
                        className="px-3 py-1.5 rounded-lg bg-[#E35300] hover:bg-[#C44300] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Generate Re-engagement Plan</span>
                      </button>
                    ) : (
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-2">
                        <p className="text-slate-700">{plan.suggestedMessage}</p>
                        <div className="flex flex-wrap gap-2">
                          <button
                            onClick={() => addToast('Draft ready', 'Re-engagement message copied to communications composer.')}
                            className="px-2.5 py-1 rounded bg-white border border-slate-200 hover:bg-orange-50 hover:border-orange-300 hover:text-[#C44300] text-slate-700 font-medium transition-colors"
                          >
                            Draft Message
                          </button>
                          <button
                            onClick={() => {
                              addTask({
                                relatedLeadId: lead.id,
                                relatedLeadName: `${lead.firstName} ${lead.lastName}`,
                                program: lead.program,
                                title: 'Re-engagement follow-up',
                                description: plan.summary,
                                type: 'Call',
                                priority: lead.priority,
                                aiSuggested: true
                              });
                            }}
                            className="px-2.5 py-1 rounded bg-white border border-slate-200 hover:bg-orange-50 hover:border-orange-300 hover:text-[#C44300] text-slate-700 font-medium transition-colors"
                          >
                            Schedule Follow-up
                          </button>
                          <button
                            onClick={() => setShowReEngagement(false)}
                            className="px-2.5 py-1 rounded bg-white border border-slate-200 hover:bg-slate-100 text-slate-500 font-medium transition-colors"
                          >
                            Dismiss
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

              <AINextBestAction lead={lead} />

              <AIJourneyHealth lead={lead} />

              {/* AI Meeting Preparation (PRD Section 217) */}
              <div className="bg-white rounded-xl border border-[#FFECE5] shadow-xs p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C44300]">Counselling Prep</span>
                  <button
                    onClick={() => setShowMeetingPrep(v => !v)}
                    className="px-3 py-1.5 rounded-lg bg-[#E35300] hover:bg-[#C44300] text-white text-xs font-semibold transition-colors"
                  >
                    {showMeetingPrep ? 'Hide' : 'Prepare for Counselling'}
                  </button>
                </div>
                {showMeetingPrep && (() => {
                  const prep = getMeetingPreparation(lead);
                  return (
                    <div className="text-xs text-slate-700 space-y-1.5 pt-2 border-t border-slate-100">
                      <p><span className="font-semibold text-slate-500">Student Snapshot:</span> {prep.studentSnapshot}</p>
                      <p><span className="font-semibold text-slate-500">Program Interest:</span> {prep.programInterest}</p>
                      <p><span className="font-semibold text-slate-500">Lead Stage:</span> {prep.leadStage}</p>
                      <p><span className="font-semibold text-slate-500">Top Questions:</span> {prep.topQuestions}</p>
                      <p><span className="font-semibold text-slate-500">Last Interaction:</span> {prep.lastInteraction}</p>
                      <p><span className="font-semibold text-slate-500">Recommended Discussion:</span> {prep.recommendedDiscussion}</p>
                    </div>
                  );
                })()}
              </div>

              <AIInsightCard
                title="AI Lead Summary"
                insight={aiSummary.summary}
                secondaryText={`Last updated: ${aiSummary.lastUpdated}`}
                explainableFactors={aiSummary.factors}
              />

              {appRisk && (
                <div className="bg-slate-50 p-4.5 rounded-2xl border border-slate-200 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 text-amber-600" />
                      <span>AI Application Drop-off Risk</span>
                    </span>
                    <span className="font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px]">
                      {appRisk.riskLevel} ({appRisk.confidence} Confidence)
                    </span>
                  </div>

                  <ul className="list-disc list-inside space-y-1 text-slate-600">
                    {appRisk.reasons.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
