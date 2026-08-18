import { Lead, AIProviderConfig, IntegrationConfig, Application, Counsellor, Program, Campaign, Task, CommunicationThread, ActivityRecord, NotificationItem, AutomationRule, AIUsageLog, AIFeatureConfig, AIDataControls, LeadStage, LeadPriority, ApplicationStatus } from '../types';

export const defaultAIProviderConfig: AIProviderConfig = {
  provider: 'gemini',
  model: 'gemini-2.5-flash',
  temperature: 0.3
};

export const defaultIntegrationConfig: IntegrationConfig = {
  whatsappEnabled: true,
  emailEnabled: true,
  whatsappMode: 'demo',
  emailMode: 'demo'
};

export const defaultAIDataControls: AIDataControls = {
  leadData: true,
  communications: true,
  applicationData: true,
  documentMetadata: true
};

export const defaultAIConfig: AIFeatureConfig = {
  enabled: true,
  leadInsights: true,
  leadPrioritization: true,
  nextBestAction: true,
  conversationSummary: true,
  smartReplies: true,
  followUpSuggestions: true,
  applicationRisk: true,
  documentInsights: true,
  naturalLanguageSearch: true,
  reportSummary: true,
  campaignInsights: true,
  copilot: true,
  automationSuggestions: true,
  dataQuality: true,
  enrollmentForecast: true
};

export const MOCK_COUNSELLORS: Counsellor[] = [
  { id: 'COU-101', name: 'Priya Mehta', email: 'priya.mehta@jaipur.manipal.edu', role: 'Senior Admission Counsellor', avatarInitials: 'PM', team: 'Engineering Admissions', activeLeads: 148, followUpsDueToday: 18, applicationsCount: 64, enrollmentsCount: 42, conversionRate: 28.4, avgResponseTimeMin: 12, availability: 'Online' },
  { id: 'COU-102', name: 'Rahul Verma', email: 'rahul.verma@jaipur.manipal.edu', role: 'Admission Counsellor', avatarInitials: 'RV', team: 'Management Admissions', activeLeads: 112, followUpsDueToday: 14, applicationsCount: 48, enrollmentsCount: 29, conversionRate: 25.8, avgResponseTimeMin: 18, availability: 'In Call' },
  { id: 'COU-103', name: 'Neha Kapoor', email: 'neha.kapoor@jaipur.manipal.edu', role: 'Senior Admission Counsellor', avatarInitials: 'NK', team: 'Computer Applications', activeLeads: 135, followUpsDueToday: 16, applicationsCount: 58, enrollmentsCount: 38, conversionRate: 28.1, avgResponseTimeMin: 14, availability: 'Online' },
  { id: 'COU-104', name: 'Arjun Singh', email: 'arjun.singh@jaipur.manipal.edu', role: 'Admission Counsellor', avatarInitials: 'AS', team: 'Law & Commerce', activeLeads: 94, followUpsDueToday: 10, applicationsCount: 36, enrollmentsCount: 21, conversionRate: 22.3, avgResponseTimeMin: 22, availability: 'Offline' },
  { id: 'COU-105', name: 'Meenal Jain', email: 'meenal.jain@jaipur.manipal.edu', role: 'Lead Counsellor', avatarInitials: 'MJ', team: 'Design & Architecture', activeLeads: 108, followUpsDueToday: 12, applicationsCount: 42, enrollmentsCount: 26, conversionRate: 24.0, avgResponseTimeMin: 16, availability: 'Online' },
  { id: 'COU-106', name: 'Rohan Gupta', email: 'rohan.gupta@jaipur.manipal.edu', role: 'Admission Counsellor', avatarInitials: 'RG', team: 'Engineering Admissions', activeLeads: 120, followUpsDueToday: 15, applicationsCount: 50, enrollmentsCount: 31, conversionRate: 25.0, avgResponseTimeMin: 19, availability: 'In Call' },
];

export const MOCK_PROGRAMS: Program[] = [
  { id: 'PRG-101', code: 'BTECH-CSE', name: 'B.Tech Computer Science & Engineering', level: 'UG', faculty: 'Faculty of Science, Technology and Architecture', duration: '4 Years', seats: 360, enrolled: 318, applications: 1842, enquiries: 4850, tuitionFeeINR: 385000, applicationFeeINR: 1000, eligibility: 'Class 12 with 60% aggregate in Physics, Mathematics and English + MET / JEE Main score', status: 'Active' },
  { id: 'PRG-102', code: 'BTECH-AIML', name: 'B.Tech Artificial Intelligence & Machine Learning', level: 'UG', faculty: 'Faculty of Science, Technology and Architecture', duration: '4 Years', seats: 180, enrolled: 165, applications: 1120, enquiries: 3100, tuitionFeeINR: 395000, applicationFeeINR: 1000, eligibility: 'Class 12 with 60% in Physics & Maths', status: 'Active' },
  { id: 'PRG-103', code: 'BTECH-DS', name: 'B.Tech Data Science', level: 'UG', faculty: 'Faculty of Science, Technology and Architecture', duration: '4 Years', seats: 120, enrolled: 108, applications: 840, enquiries: 2200, tuitionFeeINR: 385000, applicationFeeINR: 1000, eligibility: 'Class 12 with 60% in Physics & Maths', status: 'Active' },
  { id: 'PRG-104', code: 'BBA', name: 'Bachelor of Business Administration (BBA)', level: 'UG', faculty: 'Faculty of Management, Commerce and Arts', duration: '3 Years', seats: 240, enrolled: 201, applications: 1250, enquiries: 3800, tuitionFeeINR: 225000, applicationFeeINR: 1000, eligibility: 'Class 12 with 50% minimum aggregate', status: 'Active' },
  { id: 'PRG-105', code: 'BCA', name: 'Bachelor of Computer Applications (BCA)', level: 'UG', faculty: 'Faculty of Science, Technology and Architecture', duration: '3 Years', seats: 180, enrolled: 163, applications: 980, enquiries: 2900, tuitionFeeINR: 195000, applicationFeeINR: 1000, eligibility: 'Class 12 with 50% aggregate + Mathematics/CS', status: 'Active' },
  { id: 'PRG-106', code: 'MBA', name: 'Master of Business Administration (MBA)', level: 'PG', faculty: 'Faculty of Management, Commerce and Arts', duration: '2 Years', seats: 120, enrolled: 94, applications: 620, enquiries: 1950, tuitionFeeINR: 480000, applicationFeeINR: 1500, eligibility: 'Graduation with 50% + CAT/MAT/XAT/GMAT or MUJ Test', status: 'Active' },
  { id: 'PRG-107', code: 'BCOM', name: 'Bachelor of Commerce (B.Com Hons)', level: 'UG', faculty: 'Faculty of Management, Commerce and Arts', duration: '3 Years', seats: 150, enrolled: 128, applications: 740, enquiries: 2100, tuitionFeeINR: 165000, applicationFeeINR: 1000, eligibility: 'Class 12 Commerce with 50% aggregate', status: 'Active' },
  { id: 'PRG-108', code: 'BDES-INT', name: 'B.Des Interaction & Communication Design', level: 'UG', faculty: 'Faculty of Science, Technology and Architecture', duration: '4 Years', seats: 60, enrolled: 48, applications: 380, enquiries: 1100, tuitionFeeINR: 290000, applicationFeeINR: 1000, eligibility: 'Class 12 + UCEED / NID / MUJ DAT', status: 'Active' },
  { id: 'PRG-109', code: 'BARCH', name: 'Bachelor of Architecture (B.Arch)', level: 'UG', faculty: 'Faculty of Science, Technology and Architecture', duration: '5 Years', seats: 80, enrolled: 68, applications: 450, enquiries: 1400, tuitionFeeINR: 320000, applicationFeeINR: 1000, eligibility: 'Class 12 with Maths + NATA score', status: 'Active' },
  { id: 'PRG-110', code: 'BSC-PSY', name: 'B.Sc Psychology (Hons)', level: 'UG', faculty: 'Faculty of Management, Commerce and Arts', duration: '3 Years', seats: 90, enrolled: 81, applications: 560, enquiries: 1650, tuitionFeeINR: 155000, applicationFeeINR: 1000, eligibility: 'Class 12 with 50% aggregate', status: 'Active' },
  { id: 'PRG-111', code: 'BALLB', name: 'B.A. LL.B. (Hons) Integrated', level: 'UG', faculty: 'Faculty of Law', duration: '5 Years', seats: 120, enrolled: 102, applications: 690, enquiries: 2050, tuitionFeeINR: 245000, applicationFeeINR: 1000, eligibility: 'Class 12 with 50% aggregate + CLAT/LSAT/MUJ SAT', status: 'Active' },
  { id: 'PRG-112', code: 'PHD-CS', name: 'Ph.D. Computer Science & Engineering', level: 'PhD', faculty: 'Faculty of Science, Technology and Architecture', duration: '3-5 Years', seats: 20, enrolled: 14, applications: 110, enquiries: 340, tuitionFeeINR: 95000, applicationFeeINR: 2000, eligibility: 'Master degree with 55% + MUJ Entrance & Interview', status: 'Active' }
];

export const MOCK_CAMPAIGNS: Campaign[] = [
  { id: 'CMP-201', name: 'Google Search | B.Tech 2026', source: 'Google Ads', medium: 'cpc', leadsGenerated: 3420, qualifiedLeads: 2150, applications: 1280, enrollments: 480, costPerLeadINR: 420, totalBudgetINR: 1500000, conversionRate: 14.0, status: 'Active' },
  { id: 'CMP-202', name: 'Meta | Jaipur Admissions', source: 'Meta Ads', medium: 'paid_social', leadsGenerated: 2850, qualifiedLeads: 1420, applications: 760, enrollments: 280, costPerLeadINR: 310, totalBudgetINR: 1000000, conversionRate: 9.8, status: 'Active' },
  { id: 'CMP-203', name: 'Organic Website Enquiries', source: 'Organic Website', medium: 'organic', leadsGenerated: 2450, qualifiedLeads: 1820, applications: 1150, enrollments: 520, costPerLeadINR: 0, totalBudgetINR: 0, conversionRate: 21.2, status: 'Active' },
  { id: 'CMP-204', name: 'CUET Campaign 2026', source: 'CUET Portal', medium: 'referral', leadsGenerated: 1650, qualifiedLeads: 980, applications: 540, enrollments: 210, costPerLeadINR: 180, totalBudgetINR: 500000, conversionRate: 12.7, status: 'Active' },
  { id: 'CMP-205', name: 'BBA Admissions 2026', source: 'Google Ads', medium: 'cpc', leadsGenerated: 1120, qualifiedLeads: 740, applications: 410, enrollments: 160, costPerLeadINR: 380, totalBudgetINR: 600000, conversionRate: 14.2, status: 'Active' },
  { id: 'CMP-206', name: 'Education Fair Jaipur', source: 'Education Fair', medium: 'offline', leadsGenerated: 680, qualifiedLeads: 510, applications: 320, enrollments: 145, costPerLeadINR: 520, totalBudgetINR: 350000, conversionRate: 21.3, status: 'Completed' },
  { id: 'CMP-207', name: 'Student Referral Campaign', source: 'Referral', medium: 'direct', leadsGenerated: 420, qualifiedLeads: 360, applications: 280, enrollments: 155, costPerLeadINR: 200, totalBudgetINR: 100000, conversionRate: 36.9, status: 'Active' },
];

// Helper data for generating ~100 leads
const INDIAN_FIRST_NAMES = [
  'Aarav', 'Riya', 'Arjun', 'Ishita', 'Vivaan', 'Ananya', 'Aditya', 'Kavya', 'Yash', 'Diya',
  'Harsh', 'Meera', 'Naman', 'Aditi', 'Kartik', 'Sanya', 'Siddharth', 'Tanvi', 'Dev', 'Pooja',
  'Rohit', 'Shreya', 'Kabir', 'Anushka', 'Rohan', 'Sneha', 'Karan', 'Priya', 'Manav', 'Kriti',
  'Ayan', 'Bhavya', 'Chirag', 'Drishti', 'Eshan', 'Gauri', 'Hrithik', 'Isha', 'Jatin', 'Khushi',
  'Laksh', 'Muskan', 'Nikhil', 'Ojas', 'Parth', 'Radhika', 'Sahil', 'Tara', 'Utkarsh', 'Vanya'
];

const INDIAN_LAST_NAMES = [
  'Sharma', 'Gupta', 'Mehta', 'Jain', 'Singh', 'Agarwal', 'Rathore', 'Verma', 'Kapoor', 'Vardhan',
  'Joshi', 'Bansal', 'Yadav', 'Meena', 'Choudhary', 'Trivedi', 'Bhatia', 'Saxena', 'Deshmukh', 'Mishra'
];

const CITIES_RAJASTHAN = ['Jaipur', 'Kota', 'Jodhpur', 'Udaipur', 'Ajmer', 'Bikaner', 'Bhilwara', 'Alwar'];
const CITIES_NORTH = ['Delhi', 'Gurugram', 'Noida', 'Lucknow', 'Chandigarh', 'Indore', 'Patna', 'Ahmedabad', 'Mumbai', 'Pune'];

const LEAD_SOURCES = ['Google Ads', 'Organic Website', 'Meta Ads', 'WhatsApp', 'Education Fair', 'Walk-in', 'Referral', 'CUET'];

export function generateInitialLeads(): Lead[] {
  const leads: Lead[] = [];

  // Specific lead requested in PRD: Aarav Sharma (LD-260842)
  leads.push({
    id: 'LD-260842',
    firstName: 'Aarav',
    lastName: 'Sharma',
    email: 'aarav.sharma@example.com',
    phone: '+91 98765 43210',
    city: 'Jaipur',
    state: 'Rajasthan',
    country: 'India',
    programLevel: 'UG',
    faculty: 'Faculty of Science, Technology and Architecture',
    program: 'B.Tech Computer Science & Engineering',
    secondaryProgram: 'B.Tech Artificial Intelligence & Machine Learning',
    admissionCycle: 'Admissions 2026–27',
    stage: 'Qualified',
    score: 86,
    priority: 'High',
    source: 'Google Ads',
    campaign: 'Google Search | B.Tech 2026',
    counsellor: 'Priya Mehta',
    tags: ['High Intent', 'Jaipur', 'Scholarship Query', 'Parent Engaged'],
    createdAt: '2026-08-01T10:30:00Z',
    updatedAt: '2026-08-12T11:45:00Z',
    lastActivity: '18 min ago',
    nextFollowUp: '2026-08-13T16:30:00Z',
    followUpPurpose: 'Application Assistance',
    followUpStatus: 'Due Today',
    parentName: 'Rajesh Sharma',
    parentRelation: 'Father',
    parentPhone: '+91 98765 11111',
    parentEmail: 'rajesh.sharma@example.com',
    scholarshipInterest: true,
    scholarshipType: 'Merit Based (85%+ Class 12)',
    applicationId: 'APP-2026-10482'
  });

  // Specific lead requested in PRD: Kavya Gupta
  leads.push({
    id: 'LD-260843',
    firstName: 'Kavya',
    lastName: 'Gupta',
    email: 'kavya.gupta@example.com',
    phone: '+91 98123 45678',
    city: 'Delhi',
    state: 'Delhi',
    country: 'India',
    programLevel: 'UG',
    faculty: 'Faculty of Management, Commerce and Arts',
    program: 'Bachelor of Business Administration (BBA)',
    admissionCycle: 'Admissions 2026–27',
    stage: 'Offer Released',
    score: 91,
    priority: 'High',
    source: 'Meta Ads',
    campaign: 'Meta | Jaipur Admissions',
    counsellor: 'Rahul Verma',
    tags: ['Fee Pending', 'Offer Released', 'Delhi'],
    createdAt: '2026-08-02T14:15:00Z',
    updatedAt: '2026-08-12T09:20:00Z',
    lastActivity: '2 hours ago',
    nextFollowUp: '2026-08-13T11:15:00Z',
    followUpPurpose: 'Fee Follow-up',
    followUpStatus: 'Due Today',
    parentName: 'Sanjay Gupta',
    parentRelation: 'Father',
    parentPhone: '+91 98123 99999',
    scholarshipInterest: false,
    applicationId: 'APP-2026-10483'
  });

  // Specific lead requested: Ishita Gupta
  leads.push({
    id: 'LD-260844',
    firstName: 'Ishita',
    lastName: 'Gupta',
    email: 'ishita.gupta@example.com',
    phone: '+91 98987 65432',
    city: 'Kota',
    state: 'Rajasthan',
    country: 'India',
    programLevel: 'UG',
    faculty: 'Faculty of Science, Technology and Architecture',
    program: 'Bachelor of Computer Applications (BCA)',
    admissionCycle: 'Admissions 2026–27',
    stage: 'Application Started',
    score: 82,
    priority: 'High',
    source: 'Organic Website',
    counsellor: 'Neha Kapoor',
    tags: ['Kota', 'Hostel Needed'],
    createdAt: '2026-08-03T11:00:00Z',
    updatedAt: '2026-08-11T16:00:00Z',
    lastActivity: 'Yesterday',
    nextFollowUp: '2026-08-13T12:00:00Z',
    followUpPurpose: 'Document Follow-up',
    followUpStatus: 'Due Today',
    applicationId: 'APP-2026-10484'
  });

  // Specific lead: Aditya Meena
  leads.push({
    id: 'LD-260845',
    firstName: 'Aditya',
    lastName: 'Meena',
    email: 'aditya.meena@example.com',
    phone: '+91 97766 55443',
    city: 'Udaipur',
    state: 'Rajasthan',
    country: 'India',
    programLevel: 'UG',
    faculty: 'Faculty of Science, Technology and Architecture',
    program: 'Bachelor of Computer Applications (BCA)',
    admissionCycle: 'Admissions 2026–27',
    stage: 'Documents Pending',
    score: 78,
    priority: 'Medium',
    source: 'Education Fair',
    counsellor: 'Priya Mehta',
    tags: ['Udaipur', 'Documents Pending'],
    createdAt: '2026-08-04T09:30:00Z',
    updatedAt: '2026-08-10T14:10:00Z',
    lastActivity: '2 days ago',
    nextFollowUp: '2026-08-13T14:00:00Z',
    followUpPurpose: 'Document Verification',
    followUpStatus: 'Due Today',
    applicationId: 'APP-2026-10485'
  });

  // Generate 90+ additional realistic leads across different stages
  const stages: LeadStage[] = [
    'New Enquiry', 'Attempted Contact', 'Contacted', 'Qualified',
    'Application Started', 'Application Submitted', 'Documents Pending',
    'Offer Released', 'Fee Pending', 'Fee Paid', 'Enrolled', 'On Hold', 'Lost'
  ];

  for (let i = 6; i <= 95; i++) {
    const fn = INDIAN_FIRST_NAMES[i % INDIAN_FIRST_NAMES.length];
    const ln = INDIAN_LAST_NAMES[i % INDIAN_LAST_NAMES.length];
    const isRaj = i % 2 === 0;
    const city = isRaj ? CITIES_RAJASTHAN[i % CITIES_RAJASTHAN.length] : CITIES_NORTH[i % CITIES_NORTH.length];
    const state = isRaj ? 'Rajasthan' : (city === 'Delhi' || city === 'Gurugram' || city === 'Noida' ? 'NCR' : 'Other');
    const stage = stages[i % stages.length];
    const prog = MOCK_PROGRAMS[i % MOCK_PROGRAMS.length];
    const counsellorObj = MOCK_COUNSELLORS[i % MOCK_COUNSELLORS.length];
    const source = LEAD_SOURCES[i % LEAD_SOURCES.length];
    const score = 35 + (i * 7) % 62;
    const priority: LeadPriority = score > 75 ? 'High' : (score > 50 ? 'Medium' : 'Low');

    leads.push({
      id: `LD-${260840 + i}`,
      firstName: fn,
      lastName: ln,
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}${i}@example.com`,
      phone: `+91 ${9800000000 + i * 111111 % 90000000}`,
      city,
      state,
      country: 'India',
      programLevel: prog.level,
      faculty: prog.faculty,
      program: prog.name,
      admissionCycle: 'Admissions 2026–27',
      stage,
      score,
      priority,
      source,
      counsellor: counsellorObj.name,
      tags: [city, prog.code, priority === 'High' ? 'High Intent' : 'Standard'],
      createdAt: `2026-08-${1 + (i % 10)}T10:00:00Z`,
      updatedAt: `2026-08-${8 + (i % 4)}T12:00:00Z`,
      lastActivity: i % 3 === 0 ? 'Today' : (i % 3 === 1 ? 'Yesterday' : `${(i % 5) + 2} days ago`),
      nextFollowUp: i % 4 === 0 ? `2026-08-13T${10 + (i % 7)}:00:00Z` : undefined,
      followUpPurpose: i % 4 === 0 ? 'Counselling Follow-up' : undefined,
      followUpStatus: i % 4 === 0 ? (i % 2 === 0 ? 'Due Today' : 'Pending') : undefined,
      lostReason: stage === 'Lost' ? (i % 2 === 0 ? 'Fee Concern' : 'Joined Another University') : undefined
    });
  }

  return leads;
}

export function generateInitialApplications(leads: Lead[]): Application[] {
  const applications: Application[] = [];

  // App 1 for Aarav Sharma
  applications.push({
    id: 'APP-2026-10482',
    leadId: 'LD-260842',
    applicantName: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    phone: '+91 98765 43210',
    program: 'B.Tech Computer Science & Engineering',
    faculty: 'Faculty of Science, Technology and Architecture',
    admissionCycle: 'Admissions 2026–27',
    status: 'Documents Pending',
    completionPercentage: 82,
    eligibilityStatus: 'Eligible',
    documentsUploaded: 5,
    totalDocuments: 7,
    feeStatus: 'Unpaid',
    counsellor: 'Priya Mehta',
    createdAt: '2026-08-05T12:00:00Z',
    updatedAt: '2026-08-12T11:00:00Z',
    academicPercentage: '86.4%',
    entranceScore: 'MET Score: 148 / 240',
    documents: [
      { id: 'DOC-1', name: 'Class 10 Mark Sheet', category: 'Academic', status: 'Verified', uploadedAt: '2026-08-05', fileUrl: 'class10_aarav.pdf', extractedData: { studentName: 'Aarav Sharma', board: 'CBSE', year: '2024', percentage: '91.2%' } },
      { id: 'DOC-2', name: 'Class 12 Mark Sheet', category: 'Academic', status: 'Under Review', uploadedAt: '2026-08-06', fileUrl: 'class12_aarav.pdf', issueDescription: 'Name formatting differs slightly from application record (Aarav K. Sharma vs Aarav Sharma)', extractedData: { studentName: 'Aarav K. Sharma', board: 'CBSE', year: '2026', percentage: '86.4%' } },
      { id: 'DOC-3', name: 'Transfer Certificate', category: 'Transfer', status: 'Not Uploaded' },
      { id: 'DOC-4', name: 'Migration Certificate', category: 'Transfer', status: 'Not Uploaded' },
      { id: 'DOC-5', name: 'Aadhaar Card / Govt ID', category: 'Identity', status: 'Verified', uploadedAt: '2026-08-05', fileUrl: 'aadhaar_aarav.pdf' },
      { id: 'DOC-6', name: 'Passport Size Photograph', category: 'Identity', status: 'Verified', uploadedAt: '2026-08-05', fileUrl: 'photo_aarav.jpg' },
      { id: 'DOC-7', name: 'Entrance Scorecard (MET)', category: 'Entrance', status: 'Verified', uploadedAt: '2026-08-07', fileUrl: 'met_scorecard.pdf' }
    ]
  });

  // App 2 for Kavya Gupta
  applications.push({
    id: 'APP-2026-10483',
    leadId: 'LD-260843',
    applicantName: 'Kavya Gupta',
    email: 'kavya.gupta@example.com',
    phone: '+91 98123 45678',
    program: 'Bachelor of Business Administration (BBA)',
    faculty: 'Faculty of Management, Commerce and Arts',
    admissionCycle: 'Admissions 2026–27',
    status: 'Offer Released',
    completionPercentage: 100,
    eligibilityStatus: 'Eligible',
    documentsUploaded: 7,
    totalDocuments: 7,
    feeStatus: 'Unpaid',
    counsellor: 'Rahul Verma',
    createdAt: '2026-08-03T10:00:00Z',
    submittedAt: '2026-08-06T14:30:00Z',
    updatedAt: '2026-08-10T16:00:00Z',
    academicPercentage: '88.0%',
    reviewerDecision: 'Proceed to Offer - Provisional Admission Granted',
    reviewerNotes: 'Strong academic record. Class 12 score exceeds 85%. Offer letter generated on Aug 10.',
    documents: [
      { id: 'DOC-21', name: 'Class 10 Mark Sheet', category: 'Academic', status: 'Verified' },
      { id: 'DOC-22', name: 'Class 12 Mark Sheet', category: 'Academic', status: 'Verified' },
      { id: 'DOC-23', name: 'Transfer Certificate', category: 'Transfer', status: 'Verified' },
      { id: 'DOC-24', name: 'Migration Certificate', category: 'Transfer', status: 'Verified' },
      { id: 'DOC-25', name: 'Aadhaar Card / Govt ID', category: 'Identity', status: 'Verified' },
      { id: 'DOC-26', name: 'Passport Photograph', category: 'Identity', status: 'Verified' },
      { id: 'DOC-27', name: 'Signature', category: 'Identity', status: 'Verified' }
    ]
  });

  // Generate 45 additional applications from other leads
  leads.forEach((lead, idx) => {
    if (lead.id === 'LD-260842' || lead.id === 'LD-260843') return;
    if (['Application Started', 'Application Submitted', 'Documents Pending', 'Offer Released', 'Fee Pending', 'Fee Paid', 'Enrolled'].includes(lead.stage)) {
      const appId = `APP-2026-${10484 + idx}`;
      lead.applicationId = appId;

      const comp = lead.stage === 'Enrolled' || lead.stage === 'Fee Paid' ? 100 : (lead.stage === 'Offer Released' ? 92 : (lead.stage === 'Documents Pending' ? 75 : 55));
      const feeSt = lead.stage === 'Enrolled' || lead.stage === 'Fee Paid' ? 'Paid' : (lead.stage === 'Fee Pending' || lead.stage === 'Offer Released' ? 'Unpaid' : 'Unpaid');
      const appStatus: ApplicationStatus = lead.stage === 'Enrolled' ? 'Enrolled' : (lead.stage === 'Fee Paid' ? 'Fee Pending' : (lead.stage === 'Offer Released' ? 'Offer Released' : (lead.stage === 'Documents Pending' ? 'Documents Pending' : 'Submitted')));

      applications.push({
        id: appId,
        leadId: lead.id,
        applicantName: `${lead.firstName} ${lead.lastName}`,
        email: lead.email,
        phone: lead.phone,
        program: lead.program,
        faculty: lead.faculty,
        admissionCycle: lead.admissionCycle,
        status: appStatus,
        completionPercentage: comp,
        eligibilityStatus: 'Eligible',
        documentsUploaded: Math.floor(comp / 15),
        totalDocuments: 7,
        feeStatus: feeSt,
        counsellor: lead.counsellor,
        createdAt: lead.createdAt,
        updatedAt: lead.updatedAt,
        academicPercentage: `${70 + (idx % 25)}%`,
        documents: [
          { id: `DOC-${idx}-1`, name: 'Class 10 Mark Sheet', category: 'Academic', status: 'Verified' },
          { id: `DOC-${idx}-2`, name: 'Class 12 Mark Sheet', category: 'Academic', status: comp > 70 ? 'Verified' : 'Under Review' },
          { id: `DOC-${idx}-3`, name: 'Aadhaar Card / Govt ID', category: 'Identity', status: 'Verified' },
          { id: `DOC-${idx}-4`, name: 'Transfer Certificate', category: 'Transfer', status: comp > 85 ? 'Verified' : 'Not Uploaded' }
        ]
      });
    }
  });

  return applications;
}

export const INITIAL_TASKS: Task[] = [
  { id: 'TSK-301', type: 'Call', title: 'Assist with application submission', description: 'Aarav has completed counselling and shown high engagement, but the application form is incomplete.', relatedLeadId: 'LD-260842', relatedLeadName: 'Aarav Sharma', program: 'B.Tech CSE', date: '2026-08-13', time: '16:30', priority: 'High', assignedTo: 'Priya Mehta', status: 'Due Today', createdAt: '2026-08-12T10:00:00Z', aiSuggested: true },
  { id: 'TSK-302', type: 'Fee Follow-up', title: 'Fee payment reminder', description: 'Offer letter released 2 days ago. Remind parent regarding fee payment deadline.', relatedLeadId: 'LD-260843', relatedLeadName: 'Kavya Gupta', program: 'BBA', date: '2026-08-13', time: '11:15', priority: 'High', assignedTo: 'Rahul Verma', status: 'Due Today', createdAt: '2026-08-12T09:00:00Z', aiSuggested: true },
  { id: 'TSK-303', type: 'Document Follow-up', title: 'Class 12 Mark sheet clarification', description: 'Check name mismatch in uploaded Class 12 mark sheet.', relatedLeadId: 'LD-260844', relatedLeadName: 'Ishita Gupta', program: 'BCA', date: '2026-08-13', time: '12:00', priority: 'Medium', assignedTo: 'Neha Kapoor', status: 'Due Today', createdAt: '2026-08-11T14:00:00Z' },
  { id: 'TSK-304', type: 'Parent Discussion', title: 'Parent callback regarding scholarship', description: 'Father requested breakdown of merit-based scholarship criteria.', relatedLeadId: 'LD-260842', relatedLeadName: 'Aarav Sharma', program: 'B.Tech CSE', date: '2026-08-14', time: '17:00', priority: 'High', assignedTo: 'Priya Mehta', status: 'Upcoming', createdAt: '2026-08-12T11:00:00Z', aiSuggested: true },
  { id: 'TSK-305', type: 'Campus Visit', title: 'Campus visit tour & lab walk-through', description: 'Student & family visiting MUJ campus. Coordinate with student ambassador.', relatedLeadId: 'LD-260845', relatedLeadName: 'Aditya Meena', program: 'BCA', date: '2026-08-15', time: '11:00', priority: 'Medium', assignedTo: 'Priya Mehta', status: 'Upcoming', createdAt: '2026-08-10T16:00:00Z' },
  { id: 'TSK-306', type: 'WhatsApp', title: 'Send Hostel Fee structure brochure', description: 'Send updated 2026 hostel fee PDF on WhatsApp.', relatedLeadId: 'LD-260846', relatedLeadName: 'Riya Mehta', program: 'B.Tech AIML', date: '2026-08-12', time: '15:00', priority: 'High', assignedTo: 'Neha Kapoor', status: 'Overdue', createdAt: '2026-08-11T09:00:00Z' }
];

export const INITIAL_COMMUNICATIONS: CommunicationThread[] = [
  {
    id: 'TH-401',
    leadId: 'LD-260842',
    studentName: 'Aarav Sharma',
    phone: '+91 98765 43210',
    email: 'aarav.sharma@example.com',
    program: 'B.Tech CSE',
    counsellor: 'Priya Mehta',
    channel: 'WhatsApp',
    lastMessage: 'Sure, I will discuss the fee structure with my parent tonight and get back to you.',
    timestamp: '18 min ago',
    unread: true,
    sentiment: 'Positive',
    messages: [
      { id: 'M-1', sender: 'counsellor', senderName: 'Priya Mehta', content: 'Hi Aarav! Thank you for inquiring about B.Tech CSE at Manipal University Jaipur. Have you had a chance to review the curriculum and scholarship guidelines?', channel: 'WhatsApp', timestamp: 'Yesterday, 10:30 AM', status: 'read' },
      { id: 'M-2', sender: 'student', senderName: 'Aarav Sharma', content: 'Hello ma’am, yes! I saw the MET threshold requirement. I had a query about hostel accommodation and the 85%+ merit scholarship applicability.', channel: 'WhatsApp', timestamp: 'Yesterday, 11:15 AM', status: 'read' },
      { id: 'M-3', sender: 'counsellor', senderName: 'Priya Mehta', content: 'Great question! Students scoring above 85% in Class 12 qualify for a 20% tuition waiver in year 1. I can schedule a quick 10-minute call with your parents to clarify.', channel: 'WhatsApp', timestamp: 'Yesterday, 11:45 AM', status: 'read' },
      { id: 'M-4', sender: 'student', senderName: 'Aarav Sharma', content: 'Sure, I will discuss the fee structure with my parent tonight and get back to you.', channel: 'WhatsApp', timestamp: '18 min ago', status: 'delivered' }
    ]
  },
  {
    id: 'TH-402',
    leadId: 'LD-260843',
    studentName: 'Kavya Gupta',
    phone: '+91 98123 45678',
    email: 'kavya.gupta@example.com',
    program: 'BBA',
    counsellor: 'Rahul Verma',
    channel: 'Email',
    lastMessage: 'Thank you for releasing the provisional offer letter. We are reviewing the deposit instructions.',
    timestamp: '2 hours ago',
    unread: false,
    sentiment: 'Positive',
    messages: [
      { id: 'M-21', sender: 'counsellor', senderName: 'Rahul Verma', content: 'Dear Kavya, Congratulations! Your provisional admission offer for BBA 2026-27 has been released.', channel: 'Email', subject: 'Admission Offer: BBA at Manipal University Jaipur', timestamp: 'Aug 10, 04:00 PM', status: 'read' },
      { id: 'M-22', sender: 'student', senderName: 'Kavya Gupta', content: 'Thank you for releasing the provisional offer letter. We are reviewing the deposit instructions.', channel: 'Email', subject: 'Re: Admission Offer: BBA at Manipal University Jaipur', timestamp: '2 hours ago', status: 'read' }
    ]
  }
];

export const INITIAL_ACTIVITIES: ActivityRecord[] = [
  { id: 'ACT-501', leadId: 'LD-260842', leadName: 'Aarav Sharma', type: 'stage_change', title: 'Stage changed to Qualified', actorName: 'Priya Mehta', timestamp: 'Today, 11:42 AM', details: 'Contacted → Qualified after successful telephone counselling session.' },
  { id: 'ACT-502', leadId: 'LD-260842', leadName: 'Aarav Sharma', type: 'call', title: 'Outgoing call completed (6m 28s)', actorName: 'Priya Mehta', timestamp: 'Today, 10:15 AM', details: 'Discussed CSE curriculum, hostel facilities, and scholarship criteria.' },
  { id: 'ACT-503', leadId: 'LD-260843', leadName: 'Kavya Gupta', type: 'application', title: 'Offer Letter Released', actorName: 'Rahul Verma', timestamp: 'Aug 10, 04:00 PM', details: 'Provisional offer generated for BBA.' },
  { id: 'ACT-504', leadId: 'LD-260844', leadName: 'Ishita Gupta', type: 'document', title: 'Class 12 Marksheet Uploaded', actorName: 'Ishita Gupta', timestamp: 'Yesterday, 03:20 PM', details: 'Awaiting verification by Document Executive.' },
  { id: 'ACT-505', leadId: 'LD-260845', leadName: 'Aditya Meena', type: 'task', title: 'Follow-up scheduled for Document Verification', actorName: 'Priya Mehta', timestamp: 'Yesterday, 01:10 PM', details: 'Follow-up set for Aug 13 at 12:00 PM.' }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  { id: 'NTF-1', title: '12 leads are unassigned', description: 'New website enquiries from Rajasthan require counsellor allocation.', timestamp: '10 min ago', read: false, type: 'lead' },
  { id: 'NTF-2', title: 'Document verification required', description: 'Application APP-2026-10482 (Aarav Sharma) has uploaded Class 12 mark sheet.', timestamp: '45 min ago', read: false, type: 'application', relatedId: 'APP-2026-10482' },
  { id: 'NTF-3', title: 'Follow-up overdue', description: 'Follow-up with Riya Mehta for B.Tech AIML was due at 03:00 PM.', timestamp: '2 hours ago', read: false, type: 'task' },
  { id: 'NTF-4', title: 'Target Reached!', description: 'BCA enrollment target has reached 90% of total capacity (163/180).', timestamp: 'Yesterday', read: true, type: 'alert' }
];

export const INITIAL_AUTOMATIONS: AutomationRule[] = [
  { id: 'AUT-1', name: 'New Lead Auto Round-Robin Assignment', trigger: 'WHEN New Website Enquiry received', conditions: ['Program = B.Tech (Any)', 'State = Rajasthan/NCR'], action: 'THEN Assign to available Engineering Counsellors via Round Robin', status: 'Active', executionCount: 1420 },
  { id: 'AUT-2', name: 'Application Completion 48h Reminder', trigger: 'WHEN Lead Stage = Qualified & Application = Incomplete > 48h', conditions: ['No future follow-up scheduled'], action: 'THEN Send WhatsApp Template: Application Reminder & Create Task', status: 'Active', executionCount: 680, aiSuggested: true },
  { id: 'AUT-3', name: 'High Intent Lead Alert', trigger: 'WHEN Lead Score > 80', conditions: ['Counsellor assigned'], action: 'THEN Notify assigned counsellor instantly & tag #HighIntent', status: 'Active', executionCount: 510 },
  { id: 'AUT-4', name: 'Offer Fee Deadline Alert', trigger: 'WHEN Offer Released & Fee Unpaid after 3 days', conditions: ['Fee Status = Unpaid'], action: 'THEN Send Fee Payment Reminder Email & Schedule Parent Callback', status: 'Active', executionCount: 390 }
];

export const INITIAL_AI_LOGS: AIUsageLog[] = [
  { id: 'LOG-1', user: 'Priya Mehta', feature: 'AI Lead Summary', record: 'Aarav Sharma (LD-260842)', time: '10:42 AM', action: 'Generated Summary' },
  { id: 'LOG-2', user: 'Rahul Verma', feature: 'AI Smart Reply', record: 'Kavya Gupta (LD-260843)', time: '10:35 AM', action: 'Drafted WhatsApp Message' },
  { id: 'LOG-3', user: 'Ananya Sharma (Head)', feature: 'AI Executive Report Summary', record: 'Enrollment Forecast Report', time: '09:55 AM', action: 'Exported Summary' },
  { id: 'LOG-4', user: 'Neha Kapoor', feature: 'AI Next Best Action', record: 'Ishita Gupta (LD-260844)', time: '09:20 AM', action: 'Scheduled Follow-up' }
];
