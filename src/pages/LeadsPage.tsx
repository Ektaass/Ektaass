import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCRM } from '../context/CRMContext';
import { Lead, LeadStage, LeadPriority } from '../types';
import { MOCK_PROGRAMS, MOCK_COUNSELLORS } from '../data/mockData';
import { AIIndicator } from '../components/ai/AIIndicator';
import { LeadDetailModal } from '../components/leads/LeadDetailModal';
import { getLeadPriorityScore } from '../lib/ai-demo';
import {
  Search, Filter, Plus, LayoutGrid, List, Sparkles, UserCheck,
  Phone, Mail, Calendar, ArrowUpDown, ChevronRight, CheckSquare,
  Square, Download, UserPlus, RefreshCw, Bookmark, Trophy, PhoneCall,
  CalendarPlus, ChevronDown, ChevronUp, ShieldOff
} from 'lucide-react';

export const LeadsPage: React.FC = () => {
  const {
    leads, updateLeadStage, assignLeads, setIsAddLeadOpen,
    openCopilotForLead, aiConfig, toggleGlobalAI, addToast, addTask
  } = useCRM();

  const [searchParams, setSearchParams] = useSearchParams();

  // Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState<string>('all');
  const [selectedProgram, setSelectedProgram] = useState<string>('all');
  const [selectedStage, setSelectedStage] = useState<string>('all');
  const [selectedCounsellor, setSelectedCounsellor] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [aiFilterView, setAiFilterView] = useState<'all' | 'high_intent' | 'hot_score' | 'followup_due'>('all');

  // Display mode: table vs kanban vs the dedicated AI Priority Queue (PRD Section 144)
  const [viewMode, setViewMode] = useState<'table' | 'kanban' | 'ai-priority'>('table');
  const [expandedPriorityId, setExpandedPriorityId] = useState<string | null>(null);

  // Bulk selections
  const [selectedLeadIds, setSelectedLeadIds] = useState<string[]>([]);
  const [bulkCounsellorModal, setBulkCounsellorModal] = useState(false);
  const [targetCounsellor, setTargetCounsellor] = useState(MOCK_COUNSELLORS[0].name);

  // Modal detail state
  const [activeLeadDetail, setActiveLeadDetail] = useState<Lead | null>(null);

  // Deep-link handling: /leads?view=ai-priority (Section 144) and /leads?openLead=<id> (Cmd+K search result)
  useEffect(() => {
    const viewParam = searchParams.get('view');
    if (viewParam === 'ai-priority') {
      setViewMode('ai-priority');
    }
    const openLeadId = searchParams.get('openLead');
    if (openLeadId) {
      const match = leads.find(l => l.id === openLeadId);
      if (match) setActiveLeadDetail(match);
    }
    const searchParam = searchParams.get('search');
    if (searchParam) setSearchTerm(searchParam);
    // Clear the query string once handled so it doesn't re-trigger on manual nav
    if (viewParam || openLeadId || searchParam) {
      setSearchParams({}, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Ranked AI Priority Queue (top 20 by simulated priority score)
  const priorityQueue = useMemo(() => {
    return leads
      .filter(l => l.stage !== 'Enrolled' && l.stage !== 'Lost')
      .map(l => ({ lead: l, ...getLeadPriorityScore(l) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 20);
  }, [leads]);

  // Pipeline stages for Kanban
  const kanbanStages: LeadStage[] = [
    'New Enquiry',
    'Attempted Contact',
    'Contacted',
    'Qualified',
    'Application Started',
    'Application Submitted',
    'Documents Pending',
    'Offer Released',
    'Fee Pending',
    'Fee Paid',
    'Enrolled',
    'Lost'
  ];

  // Filtering logic
  const filteredLeads = useMemo(() => {
    return leads.filter(l => {
      // Search
      const textMatch =
        l.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.phone.includes(searchTerm) ||
        l.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.city.toLowerCase().includes(searchTerm.toLowerCase());

      if (!textMatch) return false;

      // Faculty filter
      if (selectedFaculty !== 'all' && l.faculty !== selectedFaculty) return false;

      // Program filter
      if (selectedProgram !== 'all' && l.program !== selectedProgram) return false;

      // Stage filter
      if (selectedStage !== 'all' && l.stage !== selectedStage) return false;

      // Counsellor filter
      if (selectedCounsellor !== 'all' && l.counsellor !== selectedCounsellor) return false;

      // Priority filter
      if (selectedPriority !== 'all' && l.priority !== selectedPriority) return false;

      // AI Special Views
      if (aiFilterView === 'high_intent') return l.score >= 80;
      if (aiFilterView === 'hot_score') return l.priority === 'High';
      if (aiFilterView === 'followup_due') return l.followUpStatus === 'Due Today' || l.followUpStatus === 'Overdue';

      return true;
    });
  }, [
    leads, searchTerm, selectedFaculty, selectedProgram,
    selectedStage, selectedCounsellor, selectedPriority, aiFilterView
  ]);

  // Bulk actions
  const toggleSelectAll = () => {
    if (selectedLeadIds.length === filteredLeads.length) {
      setSelectedLeadIds([]);
    } else {
      setSelectedLeadIds(filteredLeads.map(l => l.id));
    }
  };

  const toggleSelectOne = (id: string) => {
    if (selectedLeadIds.includes(id)) {
      setSelectedLeadIds(selectedLeadIds.filter(i => i !== id));
    } else {
      setSelectedLeadIds([...selectedLeadIds, id]);
    }
  };

  const handleBulkAssign = () => {
    if (selectedLeadIds.length === 0) return;
    assignLeads(selectedLeadIds, targetCounsellor);
    setSelectedLeadIds([]);
    setBulkCounsellorModal(false);
  };

  const handleExportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['ID,First Name,Last Name,Email,Phone,City,Program,Stage,Score,Counsellor']
        .concat(
          filteredLeads.map(
            l => `${l.id},${l.firstName},${l.lastName},${l.email},${l.phone},${l.city},"${l.program}",${l.stage},${l.score},"${l.counsellor}"`
          )
        )
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `muj_crm_leads_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addToast('Leads exported', `${filteredLeads.length} leads exported to CSV file.`);
  };

  return (
    <div className="muj-canvas">
      <div className="muj-canvas-inner space-y-6">

        {/* Top Header Controls */}
        <div className="muj-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="muj-heading text-2xl font-normal">
                Enquiries & Lead Management
              </h1>
              <span className="muj-badge muj-badge-orange">
                {filteredLeads.length} Enquiries
              </span>
            </div>
            <p className="text-xs text-[#77736c] mt-1">
              Filter, assign, score, and transition prospective candidate enquiries across MUJ admissions pipeline.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* View Toggle */}
            <div className="flex items-center bg-[#eeebe4] p-1 border border-[#c2bdb4]">
              <button
                onClick={() => setViewMode('table')}
                className={`px-3 py-1 text-xs font-extrabold flex items-center gap-1.5 transition-all ${
                  viewMode === 'table'
                    ? 'bg-white text-[#191918]'
                    : 'text-[#77736c] hover:text-[#191918]'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>Data Grid</span>
              </button>
              <button
                onClick={() => setViewMode('kanban')}
                className={`px-3 py-1 text-xs font-extrabold flex items-center gap-1.5 transition-all ${
                  viewMode === 'kanban'
                    ? 'bg-white text-[#191918]'
                    : 'text-[#77736c] hover:text-[#191918]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Kanban Board</span>
              </button>
              {aiConfig.enabled && aiConfig.leadPrioritization && (
                <button
                  onClick={() => setViewMode('ai-priority')}
                  className={`px-3 py-1 text-xs font-extrabold flex items-center gap-1.5 transition-all ${
                    viewMode === 'ai-priority'
                      ? 'bg-white text-[#a94312]'
                      : 'text-[#77736c] hover:text-[#191918]'
                  }`}
                >
                  <Trophy className="w-3.5 h-3.5 text-[#a94312]" />
                  <span>AI Priority</span>
                </button>
              )}
            </div>

            <button
              onClick={() => setIsAddLeadOpen(true)}
              className="muj-btn-primary"
            >
              <Plus className="w-4 h-4" />
              <span>Add Enquiry</span>
            </button>
          </div>
        </div>

      {/* Filter Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 text-xs">

          {/* Search Box */}
          <div className="lg:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search name, phone, email, ID, city..."
              className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-slate-800 placeholder:text-slate-400 focus:border-[#E35300] focus:ring-1 focus:ring-[#E35300]"
            />
          </div>

          {/* Program Filter */}
          <div>
            <select
              value={selectedProgram}
              onChange={e => setSelectedProgram(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-slate-800 focus:border-[#E35300]"
            >
              <option value="all">All Programs</option>
              {MOCK_PROGRAMS.map(p => (
                <option key={p.id} value={p.name}>{p.name}</option>
              ))}
            </select>
          </div>

          {/* Stage Filter */}
          <div>
            <select
              value={selectedStage}
              onChange={e => setSelectedStage(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-slate-800 focus:border-[#E35300]"
            >
              <option value="all">All Stages</option>
              {kanbanStages.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Counsellor Filter */}
          <div>
            <select
              value={selectedCounsellor}
              onChange={e => setSelectedCounsellor(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-slate-800 focus:border-[#E35300]"
            >
              <option value="all">All Counsellors</option>
              {MOCK_COUNSELLORS.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Priority Filter */}
          <div>
            <select
              value={selectedPriority}
              onChange={e => setSelectedPriority(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-slate-800 focus:border-[#E35300]"
            >
              <option value="all">All Priorities</option>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>
          </div>

        </div>

        {/* AI Quick Filter Switcher Pills */}
        {aiConfig.enabled && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs">
            <span className="font-bold text-slate-500 flex items-center gap-1 text-[11px] uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#E35300]" />
              AI Priority Views:
            </span>

            {[
              { id: 'all', label: 'All Results' },
              { id: 'high_intent', label: 'High Intent (Score 80+)' },
              { id: 'hot_score', label: 'High Priority Leads' },
              { id: 'followup_due', label: 'Follow-up Due Today' }
            ].map(v => (
              <button
                key={v.id}
                onClick={() => setAiFilterView(v.id as any)}
                className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
                  aiFilterView === v.id
                    ? 'bg-[#E35300] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Bulk Action Toolbar if selected */}
      {selectedLeadIds.length > 0 && (
        <div className="bg-[#FFF5F0] border border-[#FFD2C2] p-3 rounded-2xl flex items-center justify-between text-xs text-[#8C2C00]">
          <span className="font-bold">
            {selectedLeadIds.length} lead(s) selected
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setBulkCounsellorModal(true)}
              className="px-3 py-1.5 bg-[#E35300] text-white rounded-lg font-bold hover:bg-[#C44300]"
            >
              Reassign Counsellor
            </button>
            <button
              onClick={handleExportCSV}
              className="px-3 py-1.5 bg-white border border-[#FFD2C2] text-[#C44300] rounded-lg font-bold hover:bg-orange-100"
            >
              Export Selected CSV
            </button>
          </div>
        </div>
      )}

      {/* VIEW 1: DATA GRID TABLE */}
      {viewMode === 'table' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <th className="p-3.5 w-10 text-center">
                    <button onClick={toggleSelectAll}>
                      {selectedLeadIds.length === filteredLeads.length && filteredLeads.length > 0 ? (
                        <CheckSquare className="w-4 h-4 text-[#E35300]" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400" />
                      )}
                    </button>
                  </th>
                  <th className="p-3.5">Candidate Name & ID</th>
                  <th className="p-3.5">Contact Details</th>
                  <th className="p-3.5">Program & City</th>
                  <th className="p-3.5">Pipeline Stage</th>
                  <th className="p-3.5">Lead Score</th>
                  <th className="p-3.5">Assigned Counsellor</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {filteredLeads.map(lead => {
                  const isSelected = selectedLeadIds.includes(lead.id);

                  return (
                    <tr
                      key={lead.id}
                      className={`hover:bg-slate-50/80 transition-colors ${
                        isSelected ? 'bg-orange-50/40' : ''
                      }`}
                    >
                      <td className="p-3.5 text-center">
                        <button onClick={() => toggleSelectOne(lead.id)}>
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 text-[#E35300]" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-300" />
                          )}
                        </button>
                      </td>

                      {/* Name & ID */}
                      <td className="p-3.5">
                        <button
                          onClick={() => setActiveLeadDetail(lead)}
                          className="font-bold text-slate-900 hover:text-[#E35300] text-left block"
                        >
                          {lead.firstName} {lead.lastName}
                        </button>
                        <span className="text-[10px] text-slate-400 font-mono block">
                          {lead.id} · {lead.source}
                        </span>
                      </td>

                      {/* Contact */}
                      <td className="p-3.5 space-y-0.5">
                        <div className="text-slate-800 font-mono">{lead.phone}</div>
                        <div className="text-slate-500 text-[11px] truncate max-w-[160px]">{lead.email}</div>
                      </td>

                      {/* Program & City */}
                      <td className="p-3.5">
                        <div className="font-semibold text-slate-800">{lead.program}</div>
                        <div className="text-slate-500 text-[11px]">{lead.city}, {lead.state}</div>
                      </td>

                      {/* Stage Badge */}
                      <td className="p-3.5">
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-800 border border-slate-200 inline-block">
                          {lead.stage}
                        </span>
                      </td>

                      {/* Lead Score */}
                      <td className="p-3.5">
                        <span className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                          lead.score >= 80
                            ? 'bg-emerald-100 text-emerald-800'
                            : lead.score >= 60
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {lead.score} / 100
                        </span>
                      </td>

                      {/* Counsellor */}
                      <td className="p-3.5 font-semibold text-slate-700">
                        {lead.counsellor}
                      </td>

                      {/* Actions */}
                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => openCopilotForLead(lead)}
                            className="p-1.5 rounded-lg bg-[#FFF5F0] text-[#C44300] hover:bg-orange-100 text-xs font-semibold"
                            title="Ask Copilot"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setActiveLeadDetail(lead)}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold"
                          >
                            View
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 2: KANBAN BOARD */}
      {viewMode === 'kanban' && (
        <div className="flex gap-4 overflow-x-auto pb-6">
          {kanbanStages.map(stage => {
            const stageLeads = filteredLeads.filter(l => l.stage === stage);

            return (
              <div
                key={stage}
                onDragOver={e => e.preventDefault()}
                onDrop={e => {
                  e.preventDefault();
                  const leadId = e.dataTransfer.getData('text/plain');
                  if (leadId) {
                    updateLeadStage(leadId, stage);
                  }
                }}
                className="w-72 bg-slate-100/80 rounded-2xl border border-slate-200 p-3 shrink-0 flex flex-col max-h-[75vh]"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200">
                  <h3 className="font-bold text-slate-800 text-xs truncate max-w-[160px]">
                    {stage}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-white text-slate-700 font-bold text-[11px] shadow-2xs">
                    {stageLeads.length}
                  </span>
                </div>

                      {/* Cards Container */}
                      <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
                        {stageLeads.map(lead => (
                          <div
                            key={lead.id}
                            draggable
                            onDragStart={e => e.dataTransfer.setData('text/plain', lead.id)}
                            onClick={() => setActiveLeadDetail(lead)}
                            className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs hover:border-[#E35300] transition-all cursor-grab active:cursor-grabbing space-y-2 group"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-bold text-xs text-slate-900 group-hover:text-[#E35300] truncate">
                                {lead.firstName} {lead.lastName}
                              </span>
                              <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-orange-50 text-[#C44300] shrink-0">
                                {lead.score}
                              </span>
                            </div>

                            <p className="text-[11px] text-slate-600 line-clamp-1 font-medium">
                              {lead.program}
                            </p>

                            <div className="flex items-center justify-between text-[10px] pt-1.5 border-t border-slate-100">
                              <span className={`font-bold px-1.5 py-0.5 rounded ${
                                lead.priority === 'High' ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-600'
                              }`}>
                                {lead.priority}
                              </span>
                              <span className="text-slate-500 font-semibold truncate max-w-[110px]">
                                {lead.counsellor}
                              </span>
                            </div>

                            <div className="flex items-center justify-between text-[10px] text-slate-400">
                              <span>Next Follow-up:</span>
                              <span className="font-semibold text-slate-700">{lead.nextFollowUp || 'Today @ 15:00'}</span>
                            </div>
                          </div>
                        ))}
                      </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW 3: AI PRIORITY QUEUE (PRD Section 144–145) */}
      {viewMode === 'ai-priority' && aiConfig.enabled && aiConfig.leadPrioritization && (
        <div className="space-y-3">
          <div className="bg-white p-4 rounded-2xl border border-[#FFECE5] shadow-xs flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Trophy className="w-4.5 h-4.5 text-[#E35300]" />
              <div>
                <h3 className="font-bold text-slate-900 text-sm">AI Priority Queue</h3>
                <p className="text-[11px] text-slate-500">Ranked by simulated urgency across lead score, engagement, follow-up status and application progress.</p>
              </div>
            </div>
            <AIIndicator label="Demo AI" />
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs divide-y divide-slate-100">
            {priorityQueue.map((item, idx) => (
              <div key={item.lead.id} className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#FFF5F0] border border-[#FFD2C2] text-[#C44300] font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <button
                        onClick={() => setActiveLeadDetail(item.lead)}
                        className="font-bold text-slate-900 text-sm hover:text-[#E35300] transition-colors text-left truncate"
                      >
                        {item.lead.firstName} {item.lead.lastName}
                      </button>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Priority Score</span>
                        <span className="text-sm font-black text-[#E35300]">{item.score}</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-500 font-mono mt-0.5">{item.lead.id} · {item.lead.program}</p>
                    <p className="text-xs text-slate-600 mt-1.5">
                      <span className="font-semibold text-slate-700">Reason:</span> {item.reason}
                    </p>

                    <div className="flex items-center gap-2 mt-2.5 flex-wrap">
                      <button
                        onClick={() => {
                          addTask({
                            relatedLeadId: item.lead.id,
                            relatedLeadName: `${item.lead.firstName} ${item.lead.lastName}`,
                            program: item.lead.program,
                            title: 'Priority follow-up',
                            description: item.reason,
                            type: 'Call',
                            priority: item.lead.priority,
                            aiSuggested: true
                          });
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#E35300] hover:bg-[#C44300] text-white text-[11px] font-semibold flex items-center gap-1"
                      >
                        <CalendarPlus className="w-3 h-3" />
                        <span>Schedule Follow-up</span>
                      </button>
                      <button
                        onClick={() => addToast('Simulated Call', `Initiating call to ${item.lead.phone}...`)}
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-[11px] font-semibold flex items-center gap-1"
                      >
                        <PhoneCall className="w-3 h-3 text-[#E35300]" />
                        <span>Call Now</span>
                      </button>
                      <button
                        onClick={() => setExpandedPriorityId(expandedPriorityId === item.lead.id ? null : item.lead.id)}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-500 hover:text-[#C44300] flex items-center gap-1 ml-auto"
                      >
                        <span>Why this lead is prioritized</span>
                        {expandedPriorityId === item.lead.id ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                      </button>
                    </div>

                    {expandedPriorityId === item.lead.id && (
                      <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2.5 animate-in fade-in">
                        <div>
                          <p className="font-bold text-emerald-700 mb-1">Positive factors</p>
                          <ul className="space-y-0.5 text-slate-700">
                            {item.positiveFactors.map((f, i) => (
                              <li key={i} className="flex items-center gap-1.5">
                                <span className="w-1 h-1 rounded-full bg-emerald-500" /> {f}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-bold text-rose-700 mb-1">Risk factors</p>
                          <ul className="space-y-0.5 text-slate-700">
                            {item.riskFactors.map((f, i) => (
                              <li key={i} className="flex items-center gap-1.5">
                                <span className="w-1 h-1 rounded-full bg-rose-500" /> {f}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-200">
                          This recommendation is intended to help prioritize outreach and does not determine admission eligibility.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Priority Queue requested but AI is off (PRD Section 195) */}
      {viewMode === 'ai-priority' && (!aiConfig.enabled || !aiConfig.leadPrioritization) && (
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs text-center space-y-3">
          <ShieldOff className="w-8 h-8 text-slate-300 mx-auto" />
          <h3 className="font-bold text-slate-900 text-sm">AI Assistance is turned off</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Enable AI Assistance to use summaries, recommendations and smart productivity features like the AI Priority Queue.
          </p>
          <div className="flex items-center justify-center gap-2 pt-1">
            <button
              onClick={toggleGlobalAI}
              className="px-4 py-2 bg-[#E35300] hover:bg-[#C44300] text-white text-xs font-bold rounded-xl"
            >
              Enable AI Assistance
            </button>
            <button
              onClick={() => setViewMode('table')}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
            >
              Go Back
            </button>
          </div>
        </div>
      )}

      {/* Reassign Modal */}
      {bulkCounsellorModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-5 max-w-md w-full space-y-4 border border-slate-200 shadow-2xl">
            <h3 className="font-bold text-slate-900 text-sm">Bulk Assign Counsellor</h3>
            <p className="text-xs text-slate-600">
              Select counsellor to assign {selectedLeadIds.length} lead(s):
            </p>
            <select
              value={targetCounsellor}
              onChange={e => setTargetCounsellor(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg text-xs"
            >
              {MOCK_COUNSELLORS.map(c => (
                <option key={c.id} value={c.name}>{c.name} ({c.team})</option>
              ))}
            </select>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setBulkCounsellorModal(false)}
                className="px-3 py-1.5 border border-slate-300 text-slate-700 text-xs rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleBulkAssign}
                className="px-4 py-1.5 bg-[#E35300] text-white text-xs font-bold rounded-lg hover:bg-[#C44300]"
              >
                Assign
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lead Detail Modal */}
      {activeLeadDetail && (
        <LeadDetailModal
          lead={activeLeadDetail}
          onClose={() => setActiveLeadDetail(null)}
        />
      )}

      </div>
    </div>
  );
};
