import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Lead, Application, Task, CommunicationThread, ActivityRecord,
  NotificationItem, AutomationRule, AIUsageLog, AIFeatureConfig, AIDataControls,
  AIProviderConfig, IntegrationConfig,
  DemoRole, LeadStage, LeadPriority
} from '../types';
import {
  defaultAIConfig, defaultAIDataControls, defaultAIProviderConfig, defaultIntegrationConfig, MOCK_COUNSELLORS, MOCK_PROGRAMS, MOCK_CAMPAIGNS,
  generateInitialLeads, generateInitialApplications, INITIAL_TASKS,
  INITIAL_COMMUNICATIONS, INITIAL_ACTIVITIES, INITIAL_NOTIFICATIONS,
  INITIAL_AUTOMATIONS, INITIAL_AI_LOGS
} from '../data/mockData';
import { findPossibleDuplicateLead } from '../lib/ai-demo';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'info' | 'warning' | 'error';
}

interface CRMContextType {
  // State
  role: DemoRole;
  setRole: (role: DemoRole) => void;
  admissionCycle: string;
  setAdmissionCycle: (cycle: string) => void;
  dateFilter: string;
  setDateFilter: (filter: string) => void;
  aiConfig: AIFeatureConfig;
  aiProviderConfig: AIProviderConfig;
  setAIProviderConfig: React.Dispatch<React.SetStateAction<AIProviderConfig>>;
  integrationConfig: IntegrationConfig;
  setIntegrationConfig: React.Dispatch<React.SetStateAction<IntegrationConfig>>;
  setAIConfig: React.Dispatch<React.SetStateAction<AIFeatureConfig>>;
  toggleGlobalAI: () => void;
  toggleAIFeature: (featureKey: keyof AIFeatureConfig) => void;
  applyAIPreset: (preset: 'full' | 'counsellor' | 'analytics' | 'off') => void;
  aiDataControls: AIDataControls;
  toggleAIDataControl: (key: keyof AIDataControls) => void;
  isAIOnboardingOpen: boolean;
  setIsAIOnboardingOpen: (open: boolean) => void;
  checkDuplicateLead: (email: string, phone: string) => Lead | null;

  leads: Lead[];
  applications: Application[];
  tasks: Task[];
  communications: CommunicationThread[];
  activities: ActivityRecord[];
  notifications: NotificationItem[];
  automations: AutomationRule[];
  aiLogs: AIUsageLog[];
  toasts: ToastMessage[];

  // UI Drawers & Modals
  isCopilotOpen: boolean;
  setIsCopilotOpen: (open: boolean) => void;
  copilotContextLead: Lead | null;
  openCopilotForLead: (lead: Lead) => void;
  isCommandPaletteOpen: boolean;
  setIsCommandPaletteOpen: (open: boolean) => void;
  isNotificationDrawerOpen: boolean;
  setIsNotificationDrawerOpen: (open: boolean) => void;
  isAddLeadOpen: boolean;
  setIsAddLeadOpen: (open: boolean) => void;
  isAddTaskOpen: boolean;
  setIsAddTaskOpen: (open: boolean) => void;

  // Actions
  addToast: (title: string, description?: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;

  addLead: (leadData: Partial<Lead>) => Lead;
  updateLeadStage: (leadId: string, newStage: LeadStage, lostReason?: string, lostNotes?: string) => void;
  assignLeads: (leadIds: string[], counsellorName: string) => void;
  addTask: (taskData: Partial<Task>) => Task;
  toggleTaskComplete: (taskId: string) => void;
  addActivity: (leadId: string, leadName: string, type: string, title: string, details?: string) => void;
  addCommunicationMessage: (threadId: string, content: string, channel: 'WhatsApp' | 'Email' | 'SMS' | 'Call Log', subject?: string) => void;
  updateDocumentStatus: (appId: string, docId: string, newStatus: any, issue?: string) => void;
  markNotificationsAsRead: () => void;
}

const CRMContext = createContext<CRMContextType | undefined>(undefined);

export const CRMProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Demo Role
  const [role, setRole] = useState<DemoRole>('admission_head');
  const [admissionCycle, setAdmissionCycle] = useState<string>('Admissions 2026–27');
  const [dateFilter, setDateFilter] = useState<string>('Last 30 Days');

  // AI Configuration with localStorage persistence
  const [aiProviderConfig, setAIProviderConfig] = useState<AIProviderConfig>(() => {
    const saved = localStorage.getItem('muj_crm_ai_provider');
    if (saved) { try { return JSON.parse(saved); } catch (e) {} }
    return defaultAIProviderConfig;
  });
  const [integrationConfig, setIntegrationConfig] = useState<IntegrationConfig>(() => {
    const saved = localStorage.getItem('muj_crm_integrations');
    if (saved) { try { return JSON.parse(saved); } catch (e) {} }
    return defaultIntegrationConfig;
  });
  useEffect(() => localStorage.setItem('muj_crm_ai_provider', JSON.stringify(aiProviderConfig)), [aiProviderConfig]);
  useEffect(() => localStorage.setItem('muj_crm_integrations', JSON.stringify(integrationConfig)), [integrationConfig]);

  const [aiConfig, setAIConfig] = useState<AIFeatureConfig>(() => {
    const saved = localStorage.getItem('muj_crm_ai_config');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return defaultAIConfig;
  });

  useEffect(() => {
    localStorage.setItem('muj_crm_ai_config', JSON.stringify(aiConfig));
  }, [aiConfig]);

  // AI Data Controls (privacy toggles) with localStorage persistence (PRD Section 207)
  const [aiDataControls, setAIDataControls] = useState<AIDataControls>(() => {
    const saved = localStorage.getItem('muj_crm_ai_data_controls');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return defaultAIDataControls;
  });

  useEffect(() => {
    localStorage.setItem('muj_crm_ai_data_controls', JSON.stringify(aiDataControls));
  }, [aiDataControls]);

  const toggleAIDataControl = (key: keyof AIDataControls) => {
    setAIDataControls(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // AI Onboarding modal — shown the first time AI Assistance is switched on (PRD Section 220)
  const [isAIOnboardingOpen, setIsAIOnboardingOpen] = useState(false);

  const toggleGlobalAI = () => {
    setAIConfig(prev => {
      const nextEnabled = !prev.enabled;
      const nextState = { ...prev, enabled: nextEnabled };
      addToast(
        nextEnabled ? 'AI Assistance enabled' : 'AI Assistance has been turned off',
        nextEnabled ? 'AI features are now active across the CRM.' : 'Core CRM features will continue to work normally.',
        'info'
      );
      if (nextEnabled && !localStorage.getItem('muj_crm_ai_onboarding_seen')) {
        setIsAIOnboardingOpen(true);
      }
      return nextState;
    });
  };



  const toggleAIFeature = (featureKey: keyof AIFeatureConfig) => {
    setAIConfig(prev => ({
      ...prev,
      [featureKey]: !prev[featureKey]
    }));
  };

  const applyAIPreset = (preset: 'full' | 'counsellor' | 'analytics' | 'off') => {
    if (preset === 'off') {
      setAIConfig(prev => ({ ...prev, enabled: false }));
      addToast('AI Preset: Off', 'All AI features have been disabled.');
      return;
    }

    if (preset === 'full') {
      setAIConfig(defaultAIConfig);
      addToast('AI Preset: Full Assistance', 'All supported AI capabilities enabled.');
      return;
    }

    if (preset === 'counsellor') {
      setAIConfig({
        ...defaultAIConfig,
        enabled: true,
        leadInsights: true,
        nextBestAction: true,
        conversationSummary: true,
        smartReplies: true,
        followUpSuggestions: true,
        copilot: true,
        reportSummary: false,
        enrollmentForecast: false,
        campaignInsights: false
      });
      addToast('AI Preset: Counsellor Assistance', 'Features tailored for counsellor productivity enabled.');
      return;
    }

    if (preset === 'analytics') {
      setAIConfig({
        ...defaultAIConfig,
        enabled: true,
        reportSummary: true,
        campaignInsights: true,
        enrollmentForecast: true,
        leadInsights: false,
        smartReplies: false,
        copilot: false
      });
      addToast('AI Preset: Analytics Only', 'Report and forecast AI features enabled.');
      return;
    }
  };

  // Main Datasets
  const [leads, setLeads] = useState<Lead[]>(() => generateInitialLeads());
  const [applications, setApplications] = useState<Application[]>(() => generateInitialApplications(leads));
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [communications, setCommunications] = useState<CommunicationThread[]>(INITIAL_COMMUNICATIONS);
  const [activities, setActivities] = useState<ActivityRecord[]>(INITIAL_ACTIVITIES);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [automations] = useState<AutomationRule[]>(INITIAL_AUTOMATIONS);
  const [aiLogs, setAILogs] = useState<AIUsageLog[]>(INITIAL_AI_LOGS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Drawers & Modals
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [copilotContextLead, setCopilotContextLead] = useState<Lead | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isNotificationDrawerOpen, setIsNotificationDrawerOpen] = useState(false);
  const [isAddLeadOpen, setIsAddLeadOpen] = useState(false);
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);

  const openCopilotForLead = (lead: Lead) => {
    setCopilotContextLead(lead);
    setIsCopilotOpen(true);
  };

  const checkDuplicateLead = (email: string, phone: string): Lead | null => {
    return findPossibleDuplicateLead(email, phone, leads);
  };

  const addToast = (title: string, description?: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts(prev => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const addActivity = (leadId: string, leadName: string, type: string, title: string, details?: string) => {
    const newAct: ActivityRecord = {
      id: `ACT-${Date.now()}`,
      leadId,
      leadName,
      type,
      title,
      actorName: role === 'counsellor' ? 'Priya Mehta' : 'Admission Head',
      timestamp: 'Just now',
      details
    };
    setActivities(prev => [newAct, ...prev]);
  };

  const addLead = (leadData: Partial<Lead>): Lead => {
    const id = `LD-${260840 + leads.length + 10}`;
    const newLead: Lead = {
      id,
      firstName: leadData.firstName || 'New',
      lastName: leadData.lastName || 'Prospect',
      email: leadData.email || 'prospect@example.com',
      phone: leadData.phone || '+91 98000 00000',
      city: leadData.city || 'Jaipur',
      state: leadData.state || 'Rajasthan',
      country: leadData.country || 'India',
      programLevel: leadData.programLevel || 'UG',
      faculty: leadData.faculty || 'Faculty of Science, Technology and Architecture',
      program: leadData.program || 'B.Tech Computer Science & Engineering',
      admissionCycle: admissionCycle,
      stage: leadData.stage || 'New Enquiry',
      score: leadData.score || 65,
      priority: leadData.priority || 'Medium',
      source: leadData.source || 'Website',
      counsellor: leadData.counsellor || 'Priya Mehta',
      tags: leadData.tags || ['New Lead'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastActivity: 'Just now'
    };

    setLeads(prev => [newLead, ...prev]);
    addActivity(newLead.id, `${newLead.firstName} ${newLead.lastName}`, 'lead_created', 'New Lead Created');
    addToast('Demo mode: Lead added successfully', `${newLead.firstName} ${newLead.lastName} (${newLead.id})`);
    return newLead;
  };

  const updateLeadStage = (leadId: string, newStage: LeadStage, lostReason?: string, lostNotes?: string) => {
    setLeads(prev => prev.map(l => {
      if (l.id === leadId) {
        const updated = {
          ...l,
          stage: newStage,
          lostReason: lostReason || l.lostReason,
          lostNotes: lostNotes || l.lostNotes,
          updatedAt: new Date().toISOString(),
          lastActivity: 'Just now'
        };
        addActivity(l.id, `${l.firstName} ${l.lastName}`, 'stage_change', `Stage updated to ${newStage}`, `Previous stage: ${l.stage}`);
        return updated;
      }
      return l;
    }));
    addToast('Demo mode: Lead stage updated', `Moved to ${newStage}`);
  };

  const assignLeads = (leadIds: string[], counsellorName: string) => {
    setLeads(prev => prev.map(l => {
      if (leadIds.includes(l.id)) {
        return { ...l, counsellor: counsellorName, updatedAt: new Date().toISOString() };
      }
      return l;
    }));
    addToast('Demo mode: Assignment updated', `${leadIds.length} lead(s) assigned to ${counsellorName}`);
  };

  const addTask = (taskData: Partial<Task>): Task => {
    const newTask: Task = {
      id: `TSK-${Date.now()}`,
      type: taskData.type || 'Call',
      title: taskData.title || 'Follow-up Task',
      description: taskData.description || 'Routine admission follow-up',
      relatedLeadId: taskData.relatedLeadId || 'LD-260842',
      relatedLeadName: taskData.relatedLeadName || 'Aarav Sharma',
      program: taskData.program || 'B.Tech CSE',
      date: taskData.date || new Date().toISOString().split('T')[0],
      time: taskData.time || '15:00',
      priority: taskData.priority || 'Medium',
      assignedTo: taskData.assignedTo || 'Priya Mehta',
      status: 'Upcoming',
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [newTask, ...prev]);
    addToast('Demo mode: Follow-up scheduled', `${newTask.title} for ${newTask.relatedLeadName}`);
    return newTask;
  };

  const toggleTaskComplete = (taskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const nextStatus = t.status === 'Completed' ? 'Due Today' : 'Completed';
        if (nextStatus === 'Completed') {
          addActivity(t.relatedLeadId, t.relatedLeadName, 'task_complete', `Task completed: ${t.title}`);
        }
        return { ...t, status: nextStatus };
      }
      return t;
    }));
    addToast('Demo mode: Task status updated');
  };

  const addCommunicationMessage = (
    threadId: string,
    content: string,
    channel: 'WhatsApp' | 'Email' | 'SMS' | 'Call Log',
    subject?: string
  ) => {
    setCommunications(prev => prev.map(th => {
      if (th.id === threadId) {
        const newMsg = {
          id: `M-${Date.now()}`,
          sender: 'counsellor' as const,
          senderName: 'Priya Mehta',
          content,
          channel,
          timestamp: 'Just now',
          status: 'sent' as const,
          subject
        };
        addActivity(th.leadId, th.studentName, 'communication', `${channel} message sent`, content.substring(0, 80));
        return {
          ...th,
          lastMessage: content,
          timestamp: 'Just now',
          messages: [...th.messages, newMsg]
        };
      }
      return th;
    }));
    addToast('Demo mode: Message sent successfully', `Added to ${channel} activity history`);
  };

  const updateDocumentStatus = (appId: string, docId: string, newStatus: any, issue?: string) => {
    setApplications(prev => prev.map(app => {
      if (app.id === appId) {
        const updatedDocs = app.documents.map(d => {
          if (d.id === docId) {
            return {
              ...d,
              status: newStatus,
              verifiedAt: newStatus === 'Verified' ? new Date().toISOString() : d.verifiedAt,
              issueDescription: issue || d.issueDescription
            };
          }
          return d;
        });

        const verifiedCount = updatedDocs.filter(d => d.status === 'Verified').length;
        const comp = Math.round((verifiedCount / updatedDocs.length) * 100);

        addActivity(app.leadId, app.applicantName, 'document', `Document ${newStatus}`, `Document ID: ${docId}`);

        return {
          ...app,
          documents: updatedDocs,
          documentsUploaded: updatedDocs.filter(d => d.status !== 'Not Uploaded').length,
          completionPercentage: comp,
          updatedAt: new Date().toISOString()
        };
      }
      return app;
    }));
    addToast('Demo mode: Document status updated', `Marked as ${newStatus}`);
  };

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <CRMContext.Provider value={{
      role, setRole,
      admissionCycle, setAdmissionCycle,
      dateFilter, setDateFilter,
      aiConfig, setAIConfig, aiProviderConfig, setAIProviderConfig, integrationConfig, setIntegrationConfig,
      toggleGlobalAI, toggleAIFeature, applyAIPreset,
      aiDataControls, toggleAIDataControl,
      isAIOnboardingOpen, setIsAIOnboardingOpen,
      checkDuplicateLead,
      leads, applications, tasks, communications, activities,
      notifications, automations, aiLogs, toasts,
      isCopilotOpen, setIsCopilotOpen,
      copilotContextLead, openCopilotForLead,
      isCommandPaletteOpen, setIsCommandPaletteOpen,
      isNotificationDrawerOpen, setIsNotificationDrawerOpen,
      isAddLeadOpen, setIsAddLeadOpen,
      isAddTaskOpen, setIsAddTaskOpen,
      addToast, removeToast,
      addLead, updateLeadStage, assignLeads, addTask, toggleTaskComplete,
      addActivity, addCommunicationMessage, updateDocumentStatus,
      markNotificationsAsRead
    }}>
      {children}
    </CRMContext.Provider>
  );
};

export function useCRM() {
  const context = useContext(CRMContext);
  if (!context) {
    throw new Error('useCRM must be used within a CRMProvider');
  }
  return context;
}
