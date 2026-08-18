import { Lead, Application, Task, CommunicationThread, Program, AIFeatureConfig } from '../../types';

/**
 * AI MOCK ENGINE
 * Operates strictly locally using deterministic client-side logic & predefined scenarios.
 * No external LLM or backend network call is ever made.
 */

// 1. AI LEAD SUMMARY (PRD Section 142)
export function getLeadSummary(lead: Lead): { summary: string; lastUpdated: string; factors: string[] } {
  if (lead.id === 'LD-260842') {
    return {
      summary: 'Aarav is a high-intent B.Tech CSE prospect from Jaipur. He has completed counselling, requested scholarship information and interacted through WhatsApp twice. His application has not yet been started. His parent is actively involved in the decision.',
      lastUpdated: 'Today, 11:45 AM',
      factors: [
        'Replied to counsellor within 10 minutes',
        'Visited application workflow twice',
        'Requested 85%+ Class 12 merit scholarship info',
        'Father (Rajesh Sharma) participated in counselling',
        'High engagement score (86/100)'
      ]
    };
  }

  if (lead.id === 'LD-260843') {
    return {
      summary: 'Kavya is a high-performing BBA applicant from Delhi. Her provisional offer letter was released 2 days ago and her family is currently reviewing the fee deposit instructions. Low risk of drop-off.',
      lastUpdated: 'Today, 10:30 AM',
      factors: [
        'Class 12 aggregate above 88%',
        'Offer letter generated and viewed',
        'Responded positively to email communication',
        'Parent acknowledged offer details'
      ]
    };
  }

  return {
    summary: `${lead.firstName} is a ${lead.priority.toLowerCase()}-priority prospect from ${lead.city} interested in ${lead.program}. Current stage is ${lead.stage} with a lead score of ${lead.score}/100.`,
    lastUpdated: 'Today, 11:00 AM',
    factors: [
      `Active engagement in ${lead.source}`,
      `Selected primary preference ${lead.program}`,
      `Assigned to counsellor ${lead.counsellor}`,
      `Last activity recorded ${lead.lastActivity}`
    ]
  };
}

// 2. AI NEXT BEST ACTION (PRD Section 143)
export function getNextBestAction(lead: Lead): {
  recommendedAction: string;
  reason: string;
  suggestedTime: string;
  suggestedChannel: string;
  badge: string;
} {
  if (lead.id === 'LD-260842') {
    return {
      recommendedAction: 'Assist with application submission',
      reason: 'Aarav has completed counselling and shown high engagement, but the application form has not been started.',
      suggestedTime: 'Call today between 4:00 PM–5:00 PM',
      suggestedChannel: 'Phone Call',
      badge: 'AI Assisted'
    };
  }

  if (lead.stage === 'Offer Released' || lead.stage === 'Fee Pending') {
    return {
      recommendedAction: 'Follow up on fee payment deposit',
      reason: 'Offer released and deadline is approaching within 48 hours.',
      suggestedTime: 'Tomorrow at 11:00 AM',
      suggestedChannel: 'WhatsApp',
      badge: 'AI Assisted'
    };
  }

  return {
    recommendedAction: 'Schedule follow-up counselling session',
    reason: `Student stage is ${lead.stage} and shows moderate intent.`,
    suggestedTime: 'Tomorrow at 3:00 PM',
    suggestedChannel: 'Phone Call',
    badge: 'AI Assisted'
  };
}

// 3. AI CONVERSATION SUMMARY & SMART REPLIES (PRD Section 146, 147, 148, 149)
export function getConversationSummary(thread: CommunicationThread): {
  summary: string;
  openItems: string[];
  sentiment: string;
} {
  if (thread.leadId === 'LD-260842') {
    return {
      summary: 'Student is interested in B.Tech CSE and asked about scholarship eligibility, hostel accommodation and application deadlines. The counsellor shared scholarship information yesterday. Student indicated they will discuss the fee structure with their parent tonight.',
      openItems: [
        'Confirm 85%+ Class 12 scholarship eligibility',
        'Share 2026 hostel fee brochure',
        'Schedule parent callback after 4 PM'
      ],
      sentiment: 'Positive / Interested'
    };
  }

  return {
    summary: `Recent discussion regarding ${thread.program} admission steps. Student responded via ${thread.channel} and is reviewing details.`,
    openItems: ['Follow up regarding application completion', 'Confirm document readiness'],
    sentiment: thread.sentiment || 'Positive'
  };
}

// Smart quick reply suggestions for communications console
export function getSmartReplySuggestions(studentName: string, program: string): string[] {
  const name = studentName.split(' ')[0];
  return [
    `Hi ${name}, here is the detailed fee structure and hostel brochure for ${program} at MUJ Jaipur.`,
    `Dear ${name}, your 12th percentage makes you eligible for a 20% Merit Scholarship at MUJ!`,
    `Greetings ${name}, would you and your parents be free for a campus visit or video counselling session today?`,
    `Hi ${name}, following up on your application form submission. Let me know if you need assistance with document upload!`
  ];
}

export function getSmartReplies(thread: CommunicationThread, tone: string = 'Professional'): {
  text: string;
  tone: string;
  options: string[];
}[] {
  const studentName = thread.studentName.split(' ')[0];

  if (tone === 'Warm') {
    return [
      {
        text: `Warm greetings ${studentName}! It was wonderful speaking with you about your interest in ${thread.program} at Manipal University Jaipur. I'd love to help you with the next simple steps for your application! Would you be free for a quick chat after 4 PM today?`,
        tone: 'Warm',
        options: ['Use Reply', 'Regenerate', 'Shorten']
      },
      {
        text: `Hi ${studentName}, hope you are having a great day! Just checking in to see if you and your parents had a chance to discuss the scholarship & hostel details for ${thread.program}. Let me know whenever you're ready to chat!`,
        tone: 'Warm',
        options: ['Use Reply', 'Regenerate']
      }
    ];
  }

  if (tone === 'Concise') {
    return [
      {
        text: `Hi ${studentName}, following up on your ${thread.program} application at MUJ Jaipur. Need any assistance completing your form or fee details today?`,
        tone: 'Concise',
        options: ['Use Reply', 'Regenerate']
      }
    ];
  }

  if (tone === 'Parent Friendly') {
    return [
      {
        text: `Respected Parent / ${studentName}, greetings from Manipal University Jaipur. We are delighted by your interest in ${thread.program}. I am available to discuss our scholarship structure, campus facilities, and career placements at your convenience.`,
        tone: 'Parent Friendly',
        options: ['Use Reply', 'Regenerate']
      }
    ];
  }

  // Default Professional
  return [
    {
      text: `Hi ${studentName}, thank you for your interest in ${thread.program} at Manipal University Jaipur. I can help you with the remaining application steps and scholarship-related queries. Would you be available for a quick call after 4 PM today?`,
      tone: 'Professional',
      options: ['Use Reply', 'Regenerate', 'Shorten', 'Make Formal']
    },
    {
      text: `Dear ${studentName}, following up regarding your enquiry for ${thread.program} at MUJ. Please let me know if you require any assistance with document verification or fee details.`,
      tone: 'Professional',
      options: ['Use Reply', 'Regenerate']
    }
  ];
}

// 4. AI APPLICATION RISK (PRD Section 154)
export function getApplicationRisk(app: Application): {
  riskLevel: 'Low Risk' | 'Medium Risk' | 'High Risk';
  confidence: string;
  reasons: string[];
  recommendedSteps: string[];
} {
  if (app.status === 'Documents Pending' || app.completionPercentage < 85) {
    return {
      riskLevel: 'Medium Risk',
      confidence: '78%',
      reasons: [
        'No student portal activity for 3 days',
        `${app.totalDocuments - app.documentsUploaded} essential documents pending upload`,
        'Application fee is still pending',
        'Previous WhatsApp automated reminder unopened'
      ],
      recommendedSteps: [
        'Request Class 12 Mark sheet clarification',
        'Send WhatsApp application fee reminder link',
        'Schedule brief counsellor call to resolve document blockers'
      ]
    };
  }

  return {
    riskLevel: 'Low Risk',
    confidence: '92%',
    reasons: ['High application completion percentage', 'Regular communication engagement', 'All core documents uploaded'],
    recommendedSteps: ['Proceed to final admission offer review']
  };
}

// 5. AI DOCUMENT CHECK & MISMATCH (PRD Section 155, 156)
export function getDocumentCheck(docName: string, studentName: string): {
  detected: {
    studentName: string;
    board: string;
    year: string;
    percentage: string;
  };
  potentialIssue?: string;
  mismatch?: {
    appRecordName: string;
    docName: string;
    aiInsight: string;
    suggestedAction: string;
  };
} {
  if (docName.includes('Class 12')) {
    return {
      detected: {
        studentName: 'Aarav K. Sharma',
        board: 'CBSE',
        year: '2026',
        percentage: '86.4%'
      },
      potentialIssue: 'Name formatting differs slightly from application record',
      mismatch: {
        appRecordName: studentName,
        docName: 'Aarav K. Sharma',
        aiInsight: 'Possible middle initial abbreviation mismatch (Aarav Sharma vs Aarav K. Sharma)',
        suggestedAction: 'Review manually before verification. Do not automatically reject.'
      }
    };
  }

  return {
    detected: {
      studentName: studentName,
      board: 'CBSE',
      year: '2024',
      percentage: '91.2%'
    }
  };
}

// 6. AI NATURAL LANGUAGE SEARCH PARSER (PRD Section 159, 160)
export function parseNaturalLanguageQuery(query: string): {
  interpreted: string;
  chips: { label: string; key: string; value: string }[];
} {
  const q = query.toLowerCase();

  if (q.includes('high-intent') || q.includes('high intent') || q.includes('jaipur')) {
    return {
      interpreted: 'Program = B.Tech | City = Jaipur | Intent = High | Follow-up = Today',
      chips: [
        { label: 'B.Tech', key: 'program', value: 'B.Tech' },
        { label: 'City: Jaipur', key: 'city', value: 'Jaipur' },
        { label: 'High Intent (80+)', key: 'priority', value: 'High' },
        { label: 'Follow-up: Today', key: 'followUp', value: 'Today' }
      ]
    };
  }

  if (q.includes('pending') || q.includes('document')) {
    return {
      interpreted: 'Application Status = Documents Pending | Inactive > 3 days',
      chips: [
        { label: 'Documents Pending', key: 'stage', value: 'Documents Pending' },
        { label: 'Pending > 3 days', key: 'inactive', value: '3' }
      ]
    };
  }

  if (q.includes('fee') || q.includes('bba') || q.includes('unpaid')) {
    return {
      interpreted: 'Program = BBA | Fee Status = Unpaid / Fee Pending',
      chips: [
        { label: 'Program: BBA', key: 'program', value: 'BBA' },
        { label: 'Fee Pending', key: 'stage', value: 'Fee Pending' }
      ]
    };
  }

  return {
    interpreted: `Query filter matches for "${query}"`,
    chips: [{ label: query, key: 'query', value: query }]
  };
}

// 7. AI COPILOT MOCK RESPONSES (PRD Section 162, 163, 164)
export function getCopilotResponse(prompt: string, contextLead?: Lead | null): string {
  const p = prompt.toLowerCase();

  if (contextLead) {
    if (p.includes('summarize') || p.includes('summary')) {
      return `${contextLead.firstName} ${contextLead.lastName} (ID: ${contextLead.id}) is interested in ${contextLead.program}. Current stage is ${contextLead.stage} with a lead score of ${contextLead.score}/100. Last interaction was recorded ${contextLead.lastActivity}. Assigned counsellor is ${contextLead.counsellor}.`;
    }
    if (p.includes('next') || p.includes('do')) {
      return `${contextLead.firstName} has completed initial counselling but application form is pending. Recommend calling today after 4 PM to offer step-by-step assistance with Class 12 mark sheet upload and fee payment.`;
    }
    if (p.includes('whatsapp') || p.includes('draft')) {
      return `Suggested WhatsApp Draft for ${contextLead.firstName}:\n"Hi ${contextLead.firstName}, greetings from Manipal University Jaipur! Your application for ${contextLead.program} is almost complete. Let me know if you need any assistance uploading remaining documents or reviewing scholarship criteria today."`;
    }
  }

  if (p.includes('first') || p.includes('prioritize') || p.includes('contact')) {
    return `Based on today's queue, you should prioritize Aarav Sharma (LD-260842) - High intent, follow-up due today; and Kavya Gupta (LD-260843) - Fee pending after offer release.`;
  }

  if (p.includes('decrease') || p.includes('down') || p.includes('performance')) {
    return `Applications are down 8.2% compared with the previous week. The largest decline is from Google Ads leads for B.Tech CSE, while organic enquiries remained stable. Recommend reviewing 32 high-intent leads that haven't received follow-up.`;
  }

  return `I analyzed your CRM data. Currently, there are 128 follow-ups due today across 6 active counsellors. B.Tech CSE and BCA leads show highest conversion intent. How can I assist you further with this view?`;
}

// 8. AI EXECUTIVE REPORT SUMMARY (PRD Section 177)
export function getReportSummary(reportType: string): {
  executiveSummary: string;
  recommendedAttention: string[];
} {
  return {
    executiveSummary: 'Admissions remain on track against the current enrollment target (1,642 enrolled vs 2,000 target - 82.1% achievement). B.Tech CSE and BCA are performing strongly, while MBA applications are below expected pace. The primary operational bottleneck is the transition from qualified lead to application started.',
    recommendedAttention: [
      'MBA lead-to-application conversion (currently 15.2% vs 24% target)',
      '32 high-intent leads without follow-up in the last 48 hours',
      '18 applications blocked by missing academic documents',
      '14 offered students with pending tuition fee deposits'
    ]
  };
}

// 9. AI LEAD PRIORITIZATION & EXPLANATION (PRD Section 144, 145)
export function getLeadPriorityScore(lead: Lead): {
  score: number;
  reason: string;
  positiveFactors: string[];
  riskFactors: string[];
} {
  // Pinned demo anchors so the canonical scenario leads always match the PRD examples
  if (lead.id === 'LD-260842') {
    return {
      score: 94,
      reason: 'High intent · Follow-up due today · Application not started',
      positiveFactors: [
        'Recent counsellor interaction',
        'High lead score (86/100)',
        'Program selected (B.Tech CSE)',
        'Parent engaged',
        'Follow-up due today'
      ],
      riskFactors: ['Application not started']
    };
  }
  if (lead.id === 'LD-260843') {
    return {
      score: 91,
      reason: 'Offer released · Fee pending for 2 days',
      positiveFactors: [
        'Offer letter generated and viewed',
        'High academic score',
        'Positive email engagement',
        'Parent acknowledged offer'
      ],
      riskFactors: ['Fee deposit pending 2+ days']
    };
  }

  let score = 45;
  const positiveFactors: string[] = [];
  const riskFactors: string[] = [];

  if (lead.score >= 85) { score += 18; positiveFactors.push('High lead score'); }
  else if (lead.score >= 70) { score += 11; positiveFactors.push('Above-average lead score'); }
  else if (lead.score < 45) { score -= 8; riskFactors.push('Below-average lead score'); }

  if (lead.priority === 'High') { score += 9; positiveFactors.push('Marked high priority'); }
  if (lead.priority === 'Low') { score -= 6; }

  if (lead.followUpStatus === 'Overdue') { score += 15; positiveFactors.push('Follow-up overdue'); riskFactors.push('No recent counsellor outreach'); }
  else if (lead.followUpStatus === 'Due Today') { score += 12; positiveFactors.push('Follow-up due today'); }
  else if (lead.followUpStatus === 'Pending') { score += 4; }

  if (lead.stage === 'Offer Released' || lead.stage === 'Fee Pending') { score += 13; positiveFactors.push('Offer released, awaiting fee decision'); }
  if (lead.stage === 'Qualified' || lead.stage === 'Application Started') { score += 6; positiveFactors.push('Program selected'); }
  if (lead.stage === 'Application Started' || lead.stage === 'Qualified') { riskFactors.push('Application not started'); }
  if (lead.stage === 'Documents Pending') { score += 5; riskFactors.push('Documents pending'); }
  if (lead.stage === 'New Enquiry' || lead.stage === 'Attempted Contact') { score -= 10; riskFactors.push('Early-stage enquiry, intent unconfirmed'); }
  if (lead.stage === 'Lost' || lead.stage === 'On Hold') { score -= 25; }

  if (lead.parentName || lead.parentPhone) { score += 4; positiveFactors.push('Parent engaged'); }
  if (lead.scholarshipInterest) { score += 3; positiveFactors.push('Requested scholarship information'); }

  score = Math.max(10, Math.min(99, Math.round(score)));

  const reasonBits: string[] = [];
  if (lead.score >= 80) reasonBits.push('High intent');
  if (lead.followUpStatus === 'Due Today') reasonBits.push('Follow-up due today');
  else if (lead.followUpStatus === 'Overdue') reasonBits.push('Follow-up overdue');
  if (lead.stage === 'Offer Released' || lead.stage === 'Fee Pending') reasonBits.push('Offer released, fee pending');
  if (riskFactors.includes('Application not started')) reasonBits.push('Application not started');
  if (reasonBits.length === 0) reasonBits.push(`${lead.stage} · Score ${lead.score}/100`);

  return {
    score,
    reason: reasonBits.slice(0, 3).join(' · '),
    positiveFactors: positiveFactors.length ? positiveFactors : ['Standard engagement pattern for this stage'],
    riskFactors: riskFactors.length ? riskFactors : ['No immediate risk factors detected']
  };
}

// 11. AI DUPLICATE LEAD DETECTION (PRD Section 180)
export function findPossibleDuplicateLead(
  email: string,
  phone: string,
  leads: Lead[]
): Lead | null {
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedPhone = phone.replace(/[\s-]/g, '');
  return (
    leads.find(l => {
      const lEmail = l.email.trim().toLowerCase();
      const lPhone = l.phone.replace(/[\s-]/g, '');
      return (normalizedEmail && lEmail === normalizedEmail) || (normalizedPhone && lPhone === normalizedPhone);
    }) || null
  );
}

// 12. AI ADMISSION JOURNEY HEALTH (PRD Section 188)
export function getJourneyHealth(lead: Lead): {
  status: 'Good' | 'Fair' | 'Needs Attention';
  stages: { label: string; state: 'done' | 'needs_attention' | 'not_started' }[];
  recommended: string;
} {
  const hasCounselling = lead.stage !== 'New Enquiry' && lead.stage !== 'Attempted Contact';
  const applicationStarted = ['Application Started', 'Application Submitted', 'Documents Pending', 'Offer Released', 'Fee Pending', 'Enrolled'].includes(lead.stage);
  const applicationSubmitted = ['Application Submitted', 'Documents Pending', 'Offer Released', 'Fee Pending', 'Enrolled'].includes(lead.stage);
  const docsDone = ['Offer Released', 'Fee Pending', 'Enrolled'].includes(lead.stage);
  const feeDone = lead.stage === 'Enrolled';

  const stages: { label: string; state: 'done' | 'needs_attention' | 'not_started' }[] = [
    { label: 'Enquiry', state: 'done' },
    { label: 'Counselling', state: hasCounselling ? 'done' : 'not_started' },
    { label: 'Application', state: applicationSubmitted ? 'done' : applicationStarted ? 'needs_attention' : 'not_started' },
    { label: 'Documents', state: docsDone ? 'done' : applicationSubmitted ? 'needs_attention' : 'not_started' },
    { label: 'Fee', state: feeDone ? 'done' : docsDone ? 'needs_attention' : 'not_started' }
  ];

  const attentionCount = stages.filter(s => s.state === 'needs_attention').length;
  const status = lead.stage === 'Lost' || lead.stage === 'On Hold'
    ? 'Needs Attention'
    : attentionCount >= 2 ? 'Needs Attention' : attentionCount === 1 ? 'Fair' : 'Good';

  const firstAttention = stages.find(s => s.state === 'needs_attention' || s.state === 'not_started');
  const recommended = firstAttention
    ? `Focus on starting ${firstAttention.label.toLowerCase()}`
    : 'Continue standard admission cadence';

  return { status, stages, recommended };
}

// 13. AI MEETING PREPARATION (PRD Section 217)
export function getMeetingPreparation(lead: Lead): {
  studentSnapshot: string;
  programInterest: string;
  leadStage: string;
  topQuestions: string;
  lastInteraction: string;
  recommendedDiscussion: string;
} {
  return {
    studentSnapshot: `${lead.firstName} ${lead.lastName} · ${lead.city}, ${lead.state}`,
    programInterest: lead.program,
    leadStage: lead.stage,
    topQuestions: lead.scholarshipInterest
      ? 'Scholarship eligibility, hostel accommodation, application deadline'
      : 'Program curriculum, placements, application process',
    lastInteraction: `${lead.source === 'Website' ? 'WhatsApp' : 'Call'} · ${lead.lastActivity}`,
    recommendedDiscussion: lead.stage === 'Qualified' || lead.stage === 'Application Started'
      ? 'Application process and required documents'
      : 'Program fit, scholarships, and next steps'
  };
}

// 14. AI RE-ENGAGEMENT PLAN FOR LOST LEADS (PRD Section 174)
export function getReEngagementPlan(lead: Lead): {
  summary: string;
  suggestedMessage: string;
} {
  const reason = lead.lostReason || 'general disengagement';
  return {
    summary: `This lead previously showed interest in ${lead.program} but was marked lost due to ${reason.toLowerCase()}. Consider reaching out regarding currently available scholarship or fee-assistance information.`,
    suggestedMessage: `Hi ${lead.firstName}, we noticed your earlier interest in ${lead.program} at Manipal University Jaipur. We now have updated scholarship options available — would you like to revisit your application?`
  };
}

// 15. AI TEXT-TO-RULE AUTOMATION BUILDER (PRD Section 182)
export function parseAutomationDescription(description: string): {
  when: string;
  and: string[];
  then: string;
} {
  const d = description.toLowerCase();

  if (d.includes('qualified') && (d.includes('follow-up') || d.includes('followup'))) {
    return {
      when: 'Lead becomes Qualified',
      and: ['No future follow-up exists'],
      then: 'Create follow-up for assigned counsellor within 4 hours'
    };
  }

  if (d.includes('application') && (d.includes('reminder') || d.includes('not started') || d.includes('48'))) {
    return {
      when: 'Lead Stage = Qualified',
      and: ['Application = Not Started', 'Time in Stage > 48 hours'],
      then: 'Send WhatsApp Template: Application Reminder'
    };
  }

  if (d.includes('fee') || d.includes('payment')) {
    return {
      when: 'Application Status = Offer Released',
      and: ['Fee Status = Unpaid', 'Time Since Offer > 24 hours'],
      then: 'Send fee payment reminder via WhatsApp and Email'
    };
  }

  if (d.includes('document')) {
    return {
      when: 'Application Status = Documents Pending',
      and: ['Time in Stage > 72 hours'],
      then: 'Create Document Follow-up task for assigned counsellor'
    };
  }

  return {
    when: 'Lead matches described condition',
    and: ['Condition parsed from natural language input'],
    then: 'Create follow-up task for assigned counsellor'
  };
}

// 10. AI ENROLLMENT FORECAST (PRD Section 175)
export function getEnrollmentForecast() {
  return {
    currentEnrolled: 1642,
    target: 2000,
    projected: 2086,
    status: 'On Track',
    confidenceRange: '1,970 – 2,160',
    disclaimer: 'Demo forecast based on current application pipeline and predefined simulation logic.',
    programs: [
      { name: 'B.Tech CSE', target: 360, enrolled: 318, projected: 374, status: 'Likely to exceed target' },
      { name: 'BBA', target: 240, enrolled: 201, projected: 232, status: 'On Track' },
      { name: 'BCA', target: 180, enrolled: 163, projected: 185, status: 'Likely to exceed target' },
      { name: 'MBA', target: 120, enrolled: 94, projected: 111, status: 'At Risk' }
    ]
  };
}
