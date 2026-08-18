import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { MOCK_PROGRAMS, MOCK_COUNSELLORS } from '../../data/mockData';
import { AIIndicator } from '../ai/AIIndicator';
import { Lead } from '../../types';
import { X, Sparkles, User, MapPin, BookOpen, UserCheck, Calendar, AlertTriangle } from 'lucide-react';

export const QuickAddModal: React.FC = () => {
  const {
    isAddLeadOpen, setIsAddLeadOpen,
    isAddTaskOpen, setIsAddTaskOpen,
    addLead, addTask, admissionCycle, aiConfig, checkDuplicateLead
  } = useCRM();

  // AI Duplicate Detection state (PRD Section 180)
  const [duplicateMatch, setDuplicateMatch] = useState<Lead | null>(null);

  // Lead Form state
  const [leadForm, setLeadForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: 'Jaipur',
    state: 'Rajasthan',
    country: 'India',
    programLevel: 'UG' as const,
    faculty: 'Faculty of Science, Technology and Architecture',
    program: 'B.Tech Computer Science & Engineering',
    source: 'Website',
    counsellor: 'Priya Mehta',
    priority: 'High' as const,
    followUpDate: '2026-08-13',
    followUpTime: '16:00',
    followUpPurpose: 'Application Assistance'
  });

  // Task Form state
  const [taskForm, setTaskForm] = useState({
    title: '',
    relatedLeadName: 'Aarav Sharma (LD-260842)',
    type: 'Call' as const,
    date: '2026-08-13',
    time: '15:00',
    priority: 'High' as const,
    assignedTo: 'Priya Mehta',
    description: ''
  });

  if (!isAddLeadOpen && !isAddTaskOpen) return null;

  const createLeadNow = () => {
    addLead({
      firstName: leadForm.firstName || 'Demo',
      lastName: leadForm.lastName || 'Student',
      email: leadForm.email || 'demo.student@example.com',
      phone: leadForm.phone || '+91 98765 00000',
      city: leadForm.city,
      state: leadForm.state,
      country: leadForm.country,
      programLevel: leadForm.programLevel,
      faculty: leadForm.faculty,
      program: leadForm.program,
      source: leadForm.source,
      counsellor: leadForm.counsellor,
      priority: leadForm.priority,
      nextFollowUp: `${leadForm.followUpDate}T${leadForm.followUpTime}:00Z`,
      followUpPurpose: leadForm.followUpPurpose,
      followUpStatus: 'Due Today'
    });
    setDuplicateMatch(null);
    setIsAddLeadOpen(false);
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // AI Duplicate Detection (PRD Section 180) — only when AI + Data Quality are on
    if (aiConfig.enabled && aiConfig.dataQuality) {
      const match = checkDuplicateLead(leadForm.email, leadForm.phone);
      if (match) {
        setDuplicateMatch(match);
        return;
      }
    }

    createLeadNow();
  };

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTask({
      title: taskForm.title || 'Follow-up Call',
      relatedLeadName: taskForm.relatedLeadName,
      type: taskForm.type,
      date: taskForm.date,
      time: taskForm.time,
      priority: taskForm.priority,
      assignedTo: taskForm.assignedTo,
      description: taskForm.description
    });
    setIsAddTaskOpen(false);
  };

  if (duplicateMatch) {
    return (
      <div className="fixed inset-0 z-[55] flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-in fade-in duration-150">
        <div className="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-sm w-full overflow-hidden">
          <div className="p-4 border-b border-amber-200 bg-amber-50 flex items-center gap-2">
            <AlertTriangle className="w-4.5 h-4.5 text-amber-600" />
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Possible Duplicate Lead</h3>
              <p className="text-[11px] text-slate-600">A similar lead already exists</p>
            </div>
          </div>
          <div className="p-4 space-y-1 text-xs">
            <p className="font-bold text-slate-900">{duplicateMatch.firstName} {duplicateMatch.lastName}</p>
            <p className="text-slate-500 font-mono">{duplicateMatch.id}</p>
            <p className="text-slate-500">{duplicateMatch.program}</p>
            <p className="text-slate-500">{duplicateMatch.stage}</p>
            <AIIndicator size="sm" label="Intelligent Match" className="mt-2" />
          </div>
          <div className="p-4 border-t border-slate-200 flex flex-col gap-2">
            <button
              onClick={() => { setDuplicateMatch(null); setIsAddLeadOpen(false); }}
              className="w-full px-4 py-2 bg-[#E35300] hover:bg-[#C44300] text-white text-xs font-semibold rounded-lg transition-colors"
            >
              View Existing Lead
            </button>
            <button
              onClick={createLeadNow}
              className="w-full px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors"
            >
              Continue Anyway
            </button>
            <button
              onClick={() => setDuplicateMatch(null)}
              className="w-full px-4 py-2 text-slate-500 hover:text-slate-800 text-xs font-semibold rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden my-8">

        {/* Modal Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              {isAddLeadOpen ? 'Add New Admission Lead' : 'Create Follow-up Task'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {isAddLeadOpen
                ? 'Register enquiry and schedule initial counsellor outreach'
                : 'Schedule counselling or application assistance task'}
            </p>
          </div>
          <button
            onClick={() => {
              setIsAddLeadOpen(false);
              setIsAddTaskOpen(false);
            }}
            className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* AI Smart Form Assistance Hint (PRD Section 183) */}
        {aiConfig.enabled && isAddLeadOpen && (
          <div className="px-4 py-2.5 bg-[#FFF5F0] border-b border-[#FFD2C2] text-xs text-[#8C2C00] flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#E35300]" />
              AI Smart Assistance pre-filled defaults based on current Rajasthan admissions surge.
            </span>
            <AIIndicator size="sm" />
          </div>
        )}

        {/* ADD LEAD FORM */}
        {isAddLeadOpen && (
          <form onSubmit={handleLeadSubmit} className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">

            {/* Student Info */}
            <div>
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#E35300]" /> Student Details
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">First Name *</label>
                  <input
                    type="text"
                    required
                    value={leadForm.firstName}
                    onChange={e => setLeadForm({ ...leadForm, firstName: e.target.value })}
                    placeholder="e.g. Aarav"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:border-[#E35300] focus:ring-1 focus:ring-[#E35300]"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Last Name *</label>
                  <input
                    type="text"
                    required
                    value={leadForm.lastName}
                    onChange={e => setLeadForm({ ...leadForm, lastName: e.target.value })}
                    placeholder="e.g. Sharma"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:border-[#E35300] focus:ring-1 focus:ring-[#E35300]"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Mobile Number *</label>
                  <input
                    type="text"
                    required
                    value={leadForm.phone}
                    onChange={e => setLeadForm({ ...leadForm, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:border-[#E35300] focus:ring-1 focus:ring-[#E35300]"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={leadForm.email}
                    onChange={e => setLeadForm({ ...leadForm, email: e.target.value })}
                    placeholder="aarav.sharma@example.com"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:border-[#E35300] focus:ring-1 focus:ring-[#E35300]"
                  />
                </div>
              </div>
            </div>

            {/* Location */}
            <div>
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#E35300]" /> Location
              </h4>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">City</label>
                  <input
                    type="text"
                    value={leadForm.city}
                    onChange={e => setLeadForm({ ...leadForm, city: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:border-[#E35300]"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">State</label>
                  <input
                    type="text"
                    value={leadForm.state}
                    onChange={e => setLeadForm({ ...leadForm, state: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:border-[#E35300]"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Country</label>
                  <input
                    type="text"
                    value={leadForm.country}
                    onChange={e => setLeadForm({ ...leadForm, country: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:border-[#E35300]"
                  />
                </div>
              </div>
            </div>

            {/* Academic Preference */}
            <div>
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#E35300]" /> Program Interest
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Preferred Program</label>
                  <select
                    value={leadForm.program}
                    onChange={e => setLeadForm({ ...leadForm, program: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:border-[#E35300]"
                  >
                    {MOCK_PROGRAMS.map(p => (
                      <option key={p.id} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Assigned Counsellor</label>
                  <select
                    value={leadForm.counsellor}
                    onChange={e => setLeadForm({ ...leadForm, counsellor: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:border-[#E35300]"
                  >
                    {MOCK_COUNSELLORS.map(c => (
                      <option key={c.id} value={c.name}>{c.name} ({c.team})</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Follow-up Schedule */}
            <div>
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#E35300]" /> Initial Follow-up
              </h4>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Date</label>
                  <input
                    type="date"
                    value={leadForm.followUpDate}
                    onChange={e => setLeadForm({ ...leadForm, followUpDate: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:border-[#E35300]"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Time</label>
                  <input
                    type="time"
                    value={leadForm.followUpTime}
                    onChange={e => setLeadForm({ ...leadForm, followUpTime: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:border-[#E35300]"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Purpose</label>
                  <select
                    value={leadForm.followUpPurpose}
                    onChange={e => setLeadForm({ ...leadForm, followUpPurpose: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:border-[#E35300]"
                  >
                    <option value="Application Assistance">Application Assistance</option>
                    <option value="Scholarship Discussion">Scholarship Discussion</option>
                    <option value="Parent Counselling">Parent Counselling</option>
                    <option value="Document Follow-up">Document Follow-up</option>
                    <option value="Fee Reminder">Fee Reminder</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsAddLeadOpen(false)}
                className="px-4 py-2 border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#E35300] hover:bg-[#C44300] text-white text-xs font-semibold rounded-lg transition-colors shadow-xs"
              >
                Save Lead
              </button>
            </div>

          </form>
        )}

        {/* ADD TASK FORM */}
        {isAddTaskOpen && (
          <form onSubmit={handleTaskSubmit} className="p-5 space-y-4">
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Task Title *</label>
                <input
                  type="text"
                  required
                  value={taskForm.title}
                  onChange={e => setTaskForm({ ...taskForm, title: e.target.value })}
                  placeholder="e.g. Call student regarding application submission"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:border-[#E35300]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Task Type</label>
                  <select
                    value={taskForm.type}
                    onChange={e => setTaskForm({ ...taskForm, type: e.target.value as any })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:border-[#E35300]"
                  >
                    <option value="Call">Phone Call</option>
                    <option value="WhatsApp">WhatsApp Message</option>
                    <option value="Email">Email Follow-up</option>
                    <option value="Application Assistance">Application Assistance</option>
                    <option value="Document Follow-up">Document Follow-up</option>
                    <option value="Fee Follow-up">Fee Follow-up</option>
                    <option value="Campus Visit">Campus Visit</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Priority</label>
                  <select
                    value={taskForm.priority}
                    onChange={e => setTaskForm({ ...taskForm, priority: e.target.value as any })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:border-[#E35300]"
                  >
                    <option value="High">High Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="Low">Low Priority</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Date</label>
                  <input
                    type="date"
                    value={taskForm.date}
                    onChange={e => setTaskForm({ ...taskForm, date: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:border-[#E35300]"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Time</label>
                  <input
                    type="time"
                    value={taskForm.time}
                    onChange={e => setTaskForm({ ...taskForm, time: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:border-[#E35300]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Description / Notes</label>
                <textarea
                  rows={3}
                  value={taskForm.description}
                  onChange={e => setTaskForm({ ...taskForm, description: e.target.value })}
                  placeholder="Provide context for counselling or document requirements..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-800 focus:border-[#E35300]"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsAddTaskOpen(false)}
                className="px-4 py-2 border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#E35300] hover:bg-[#C44300] text-white text-xs font-semibold rounded-lg transition-colors shadow-xs"
              >
                Schedule Task
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
