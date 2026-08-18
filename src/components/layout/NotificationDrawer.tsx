import React from 'react';
import { useCRM } from '../../context/CRMContext';
import { AIIndicator } from '../ai/AIIndicator';
import { Bell, Check, X, FileText, UserPlus, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const NotificationDrawer: React.FC = () => {
  const {
    isNotificationDrawerOpen, setIsNotificationDrawerOpen,
    notifications, markNotificationsAsRead, aiConfig
  } = useCRM();
  const navigate = useNavigate();

  if (!isNotificationDrawerOpen) return null;

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/40 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div className="w-full max-w-sm bg-white h-full shadow-2xl flex flex-col border-l border-slate-200">

        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#E35300]" />
            <h3 className="font-bold text-slate-900 text-sm">Notifications</h3>
            {unreadCount > 0 && (
              <span className="bg-[#E35300] text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
                {unreadCount} new
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            {unreadCount > 0 && (
              <button
                onClick={markNotificationsAsRead}
                className="text-xs text-[#E35300] hover:underline font-medium px-2 py-1"
              >
                Mark all read
              </button>
            )}
            <button
              onClick={() => setIsNotificationDrawerOpen(false)}
              className="text-slate-400 hover:text-slate-700 p-1 rounded-md"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* AI Digest Section (PRD Section 189) */}
        {aiConfig.enabled && aiConfig.leadInsights && (
          <div className="p-3.5 bg-[#FFF5F0] border-b border-[#FFD2C2] text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#8C2C00] flex items-center gap-1">
                AI Digest Since Last Login
              </span>
              <AIIndicator size="sm" />
            </div>
            <ul className="space-y-1 text-slate-700 pl-4 list-disc text-[11px]">
              <li>24 new enquiries assigned</li>
              <li>8 high-intent leads need follow-up today</li>
              <li>6 applications submitted in B.Tech CSE</li>
              <li>3 documents require verification</li>
              <li>BCA reached 90% enrollment target</li>
            </ul>
            <button
              onClick={() => {
                navigate('/leads?view=ai-priority');
                setIsNotificationDrawerOpen(false);
              }}
              className="mt-1 text-[11px] font-semibold text-[#E35300] hover:underline flex items-center gap-1"
            >
              View Priorities →
            </button>
          </div>
        )}

        {/* List of Notifications */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-slate-50/50">
          {notifications.map(n => {
            let Icon = Bell;
            if (n.type === 'lead') Icon = UserPlus;
            if (n.type === 'application') Icon = FileText;
            if (n.type === 'alert') Icon = AlertTriangle;

            return (
              <div
                key={n.id}
                onClick={() => {
                  if (n.relatedId) navigate(`/applications/${n.relatedId}`);
                  setIsNotificationDrawerOpen(false);
                }}
                className={`p-3 rounded-lg border transition-all cursor-pointer ${
                  n.read
                    ? 'bg-white border-slate-200 opacity-75'
                    : 'bg-white border-orange-200 shadow-xs ring-1 ring-orange-100'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <div className="p-1.5 rounded-lg bg-orange-50 text-[#E35300] shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 leading-tight">
                      {n.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 leading-snug">
                      {n.description}
                    </p>
                    <span className="text-[10px] text-slate-400 mt-1.5 block">
                      {n.timestamp}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
