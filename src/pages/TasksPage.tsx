import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { Task } from '../types';
import {
  Calendar, CheckCircle2, Clock, Plus, PhoneCall, MessageSquare,
  Filter, Search, UserCheck, AlertCircle, ChevronRight, Check
} from 'lucide-react';

export const TasksPage: React.FC = () => {
  const {
    tasks, toggleTaskComplete, setIsAddTaskOpen, MOCK_COUNSELLORS
  } = useCRM();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');

  const filteredTasks = tasks.filter(t => {
    const matchText =
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.relatedLeadName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.program.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchText) return false;
    if (selectedStatus !== 'all' && t.status !== selectedStatus) return false;
    if (selectedPriority !== 'all' && t.priority !== selectedPriority) return false;
    return true;
  });

  const dueTodayCount = tasks.filter(t => t.status === 'Due Today').length;
  const overdueCount = tasks.filter(t => t.status === 'Overdue').length;

  return (
    <div className="muj-canvas">
      <div className="muj-canvas-inner space-y-6">

        {/* Header */}
        <div className="muj-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="muj-heading text-2xl font-normal">
                Counsellor Follow-ups & Daily Agenda
              </h1>
              <span className="muj-badge muj-badge-orange">
                {tasks.length} Total Tasks
              </span>
            </div>
            <p className="text-xs text-[#77736c] mt-1">
              Schedule candidate calls, WhatsApp follow-ups, scholarship discussions, and parent campus visits.
            </p>
          </div>

          <button
            onClick={() => setIsAddTaskOpen(true)}
            className="muj-btn-primary"
          >
            <Plus className="w-4 h-4" />
            <span>Schedule Task</span>
          </button>
        </div>

      {/* Quick Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Due Today</span>
            <div className="text-2xl font-black text-slate-900 mt-0.5">{dueTodayCount}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-orange-50 text-[#E35300]">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Overdue</span>
            <div className="text-2xl font-black text-rose-600 mt-0.5">{overdueCount}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Completed</span>
            <div className="text-2xl font-black text-emerald-600 mt-0.5">
              {tasks.filter(t => t.status === 'Completed').length}
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center gap-3 text-xs">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search task title, candidate name, program..."
            className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-slate-800 focus:border-[#E35300]"
          />
        </div>

        <select
          value={selectedStatus}
          onChange={e => setSelectedStatus(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-xl text-slate-800 focus:border-[#E35300]"
        >
          <option value="all">All Task Statuses</option>
          <option value="Due Today">Due Today</option>
          <option value="Overdue">Overdue</option>
          <option value="Upcoming">Upcoming</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          value={selectedPriority}
          onChange={e => setSelectedPriority(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-xl text-slate-800 focus:border-[#E35300]"
        >
          <option value="all">All Priorities</option>
          <option value="High">High Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="Low">Low Priority</option>
        </select>
      </div>

      {/* Task List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-3">
        {filteredTasks.map(task => (
          <div
            key={task.id}
            className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
              task.status === 'Completed'
                ? 'bg-slate-50 border-slate-200 opacity-60'
                : 'bg-white border-slate-200 hover:border-orange-200 shadow-2xs'
            }`}
          >
            <div className="flex items-start gap-3">
              <button
                onClick={() => toggleTaskComplete(task.id)}
                className={`p-1.5 rounded-lg border transition-colors mt-0.5 ${
                  task.status === 'Completed'
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'border-slate-300 hover:border-[#E35300] text-transparent'
                }`}
              >
                <Check className="w-4 h-4" />
              </button>

              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h3 className={`font-bold text-slate-900 text-xs ${task.status === 'Completed' ? 'line-through text-slate-500' : ''}`}>
                    {task.title}
                  </h3>
                  {task.aiSuggested && (
                    <span className="text-[10px] bg-[#FFF5F0] border border-[#FFD2C2] text-[#C44300] font-semibold px-2 py-0.5 rounded">
                      AI Suggested
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-600">
                  Candidate: <strong>{task.relatedLeadName}</strong> ({task.program})
                </p>

                <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 pt-1">
                  <span>Type: {task.type}</span>
                  <span>Date: {task.date} at {task.time}</span>
                  <span>Assigned: {task.assignedTo}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full ${
                task.priority === 'High' ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700'
              }`}>
                {task.priority} Priority
              </span>

              <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full ${
                task.status === 'Completed'
                  ? 'bg-emerald-100 text-emerald-800'
                  : task.status === 'Overdue'
                  ? 'bg-rose-100 text-rose-800'
                  : 'bg-orange-100 text-[#C44300]'
              }`}>
                {task.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      </div>
    </div>
  );
};
