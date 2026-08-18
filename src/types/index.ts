export type DemoRole =
  | 'super_admin'
  | 'admission_head'
  | 'counsellor'
  | 'marketing_manager'
  | 'doc_verifier';

export type LeadStage =
  | 'New Enquiry'
  | 'Attempted Contact'
  | 'Contacted'
  | 'Qualified'
  | 'Application Started'
  | 'Application Submitted'
  | 'Documents Pending'
  | 'Offer Released'
  | 'Fee Pending'
  | 'Fee Paid'
  | 'Enrolled'
  | 'On Hold'
  | 'Lost';

export type LeadPriority = 'Low' | 'Medium' | 'High';

export type ProgramLevel = 'UG' | 'PG' | 'PhD';

export interface Lead {
  id: string; // e.g. LD-260842
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  alternatePhone?: string;
  city: string;
  state: string;
  country: string;
  programLevel: ProgramLevel;
  faculty: string;
  program: string;
  secondaryProgram?: string;
  admissionCycle: string;
  stage: LeadStage;
  score: number; // 0 - 100
  priority: LeadPriority;
  source: string;
  campaign?: string;
  counsellor: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  lastActivity: string;
  nextFollowUp?: string;
  followUpPurpose?: string;
  followUpStatus?: 'Pending' | 'Due Today' | 'Overdue' | 'Completed';
  parentName?: string;
  parentRelation?: string;
  parentPhone?: string;
  parentEmail?: string;
  scholarshipInterest?: boolean;
  scholarshipType?: string;
  lostReason?: string;
  lostNotes?: string;
  applicationId?: string;
}

export type ApplicationStatus =
  | 'Draft'
  | 'Started'
  | 'Submitted'
  | 'Under Review'
  | 'Documents Pending'
  | 'Eligible'
  | 'Ineligible'
  | 'Offer Released'
  | 'Fee Pending'
  | 'Enrolled'
  | 'Rejected';

export interface DocumentItem {
  id: string;
  name: string;
  category: string;
  status: 'Not Uploaded' | 'Uploaded' | 'Under Review' | 'Verified' | 'Re-upload Required';
  uploadedAt?: string;
  verifiedAt?: string;
  fileUrl?: string;
  fileSize?: string;
  issueDescription?: string;
  extractedData?: {
    studentName?: string;
    board?: string;
    year?: string;
    percentage?: string;
  };
}

export interface Application {
  id: string; // e.g. APP-2026-10482
  leadId: string;
  applicantName: string;
  email: string;
  phone: string;
  program: string;
  faculty: string;
  admissionCycle: string;
  status: ApplicationStatus;
  completionPercentage: number;
  eligibilityStatus: 'Eligible' | 'Needs Review' | 'Ineligible' | 'Pending';
  documentsUploaded: number;
  totalDocuments: number;
  feeStatus: 'Unpaid' | 'Partial' | 'Paid' | 'Waived';
  counsellor: string;
  createdAt: string;
  submittedAt?: string;
  updatedAt: string;
  documents: DocumentItem[];
  reviewerNotes?: string;
  reviewerDecision?: string;
  scholarshipRecommendation?: string;
  entranceScore?: string;
  academicPercentage?: string;
}

export interface Task {
  id: string;
  type: 'Call' | 'WhatsApp' | 'Email' | 'Application Assistance' | 'Document Follow-up' | 'Fee Follow-up' | 'Counselling' | 'Parent Discussion' | 'Campus Visit';
  title: string;
  description: string;
  relatedLeadId: string;
  relatedLeadName: string;
  program: string;
  date: string;
  time: string;
  priority: LeadPriority;
  assignedTo: string;
  status: 'Upcoming' | 'Due Today' | 'Overdue' | 'Completed';
  createdAt: string;
  aiSuggested?: boolean;
}

export interface CommunicationMessage {
  id: string;
  sender: 'counsellor' | 'student' | 'system';
  senderName: string;
  content: string;
  channel: 'WhatsApp' | 'Email' | 'SMS' | 'Call Log';
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  subject?: string;
}

export interface CommunicationThread {
  id: string;
  leadId: string;
  studentName: string;
  phone: string;
  email: string;
  program: string;
  counsellor: string;
  channel: 'WhatsApp' | 'Email' | 'SMS' | 'Call Log';
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  messages: CommunicationMessage[];
  sentiment?: 'Positive' | 'Neutral' | 'Concerned' | 'Unresponsive';
}

export interface Campaign {
  id: string;
  name: string;
  source: string;
  medium: string;
  leadsGenerated: number;
  qualifiedLeads: number;
  applications: number;
  enrollments: number;
  costPerLeadINR: number;
  totalBudgetINR: number;
  conversionRate: number;
  status: 'Active' | 'Paused' | 'Completed';
}

export interface Counsellor {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarInitials: string;
  team: string;
  activeLeads: number;
  followUpsDueToday: number;
  applicationsCount: number;
  enrollmentsCount: number;
  conversionRate: number;
  avgResponseTimeMin: number;
  availability: 'Online' | 'In Call' | 'Offline';
}

export interface Program {
  id: string;
  code: string;
  name: string;
  level: ProgramLevel;
  faculty: string;
  duration: string;
  seats: number;
  enrolled: number;
  applications: number;
  enquiries: number;
  tuitionFeeINR: number;
  applicationFeeINR: number;
  eligibility: string;
  status: 'Active' | 'Full' | 'Upcoming';
}

export interface ActivityRecord {
  id: string;
  leadId: string;
  leadName: string;
  type: string;
  title: string;
  actorName: string;
  timestamp: string;
  details?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  type: 'lead' | 'application' | 'task' | 'alert' | 'system';
  relatedId?: string;
}

export interface AutomationRule {
  id: string;
  name: string;
  trigger: string;
  conditions: string[];
  action: string;
  status: 'Active' | 'Draft' | 'Paused';
  executionCount: number;
  aiSuggested?: boolean;
}


export type AIProvider = 'openai' | 'gemini' | 'anthropic' | 'xai' | 'ollama';

export interface AIProviderConfig {
  provider: AIProvider;
  model: string;
  temperature: number;
}

export interface IntegrationConfig {
  whatsappEnabled: boolean;
  emailEnabled: boolean;
  whatsappMode: 'demo' | 'cloud_api';
  emailMode: 'demo' | 'smtp' | 'provider_api';
}

export interface AIFeatureConfig {
  enabled: boolean; // Global AI toggle
  leadInsights: boolean;
  leadPrioritization: boolean;
  nextBestAction: boolean;
  conversationSummary: boolean;
  smartReplies: boolean;
  followUpSuggestions: boolean;
  applicationRisk: boolean;
  documentInsights: boolean;
  naturalLanguageSearch: boolean;
  reportSummary: boolean;
  campaignInsights: boolean;
  copilot: boolean;
  automationSuggestions: boolean;
  dataQuality: boolean;
  enrollmentForecast: boolean;
}

export interface AIDataControls {
  leadData: boolean;
  communications: boolean;
  applicationData: boolean;
  documentMetadata: boolean;
}

export interface AIUsageLog {
  id: string;
  user: string;
  feature: string;
  record: string;
  time: string;
  action: string;
}
