import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { Application, DocumentItem, ApplicationStatus } from '../types';
import { AIIndicator } from '../components/ai/AIIndicator';
import { getApplicationRisk, getDocumentCheck } from '../lib/ai-demo';
import {
  FileText, CheckCircle2, AlertTriangle, XCircle, Search, Filter,
  Award, Eye, Check, X, FileCheck, Download, RefreshCw, Sparkles, Send,
  ShieldAlert, ShieldCheck, ClipboardList
} from 'lucide-react';

export const ApplicationsPage: React.FC = () => {
  const {
    applications, updateDocumentStatus, addToast, role, aiConfig
  } = useCRM();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [activeApp, setActiveApp] = useState<Application | null>(null);

  // Offer Letter Generator Modal state
  const [offerModalApp, setOfferModalApp] = useState<Application | null>(null);
  const [scholarshipPercent, setScholarshipPercent] = useState('20% Merit Scholarship');

  const filteredApps = applications.filter(a => {
    const textMatch =
      a.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.program.toLowerCase().includes(searchTerm.toLowerCase());

    if (!textMatch) return false;
    if (selectedStatus !== 'all' && a.status !== selectedStatus) return false;
    return true;
  });

  const handleDocAction = (appId: string, docId: string, newStatus: DocumentItem['status'], issue?: string) => {
    updateDocumentStatus(appId, docId, newStatus, issue);
    if (activeApp && activeApp.id === appId) {
      // Refresh activeApp state reference
      const updated = applications.find(a => a.id === appId);
      if (updated) setActiveApp(updated);
    }
  };

  const handleReleaseOffer = (app: Application) => {
    addToast('Offer Letter Issued', `Official admission offer released to ${app.applicantName} (${app.id}) with ${scholarshipPercent}.`);
    setOfferModalApp(null);
  };

  return (
    <div className="muj-canvas">
      <div className="muj-canvas-inner space-y-6">

        {/* Page Header */}
        <div className="muj-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="muj-heading text-2xl font-normal">
                Applications & Document Verification Portal
              </h1>
              <span className="muj-badge muj-badge-orange">
                {filteredApps.length} Applications
              </span>
            </div>
            <p className="text-xs text-[#77736c] mt-1">
              Review academic marksheets, verify identity OCR extraction, assess eligibility, and issue official MUJ admission offers.
            </p>
          </div>
        </div>

      {/* Filter Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center gap-3 text-xs">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search candidate name, APP ID, email, program..."
            className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-slate-800 focus:border-[#E35300]"
          />
        </div>

        <select
          value={selectedStatus}
          onChange={e => setSelectedStatus(e.target.value)}
          className="px-3 py-2 border border-slate-300 rounded-xl text-slate-800 focus:border-[#E35300]"
        >
          <option value="all">All Application Statuses</option>
          <option value="Submitted">Submitted</option>
          <option value="Under Review">Under Review</option>
          <option value="Documents Pending">Documents Pending</option>
          <option value="Eligible">Eligible</option>
          <option value="Offer Released">Offer Released</option>
          <option value="Fee Pending">Fee Pending</option>
          <option value="Enrolled">Enrolled</option>
        </select>
      </div>

      {/* Grid Layout: App List + Active Document Inspection Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Applications Data List */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <th className="p-3.5">APP ID & Applicant</th>
                  <th className="p-3.5">Program</th>
                  <th className="p-3.5">Doc Verification</th>
                  <th className="p-3.5">Eligibility Status</th>
                  <th className="p-3.5">Fee Status</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {filteredApps.map(app => {
                  const verifiedDocs = app.documents.filter(d => d.status === 'Verified').length;
                  const isSelected = activeApp?.id === app.id;

                  return (
                    <tr
                      key={app.id}
                      className={`hover:bg-slate-50 transition-colors ${isSelected ? 'bg-orange-50/50' : ''}`}
                    >
                      <td className="p-3.5">
                        <div className="font-bold text-slate-900">{app.applicantName}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{app.id}</div>
                      </td>

                      <td className="p-3.5">
                        <div className="font-semibold text-slate-800">{app.program}</div>
                        <div className="text-[10px] text-slate-500">{app.faculty}</div>
                      </td>

                      {/* Doc Progress */}
                      <td className="p-3.5">
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                            <div
                              className="bg-[#E35300] h-full rounded-full"
                              style={{ width: `${app.completionPercentage}%` }}
                            />
                          </div>
                          <span className="text-[11px] font-bold text-slate-700">
                            {verifiedDocs}/{app.documents.length}
                          </span>
                        </div>
                      </td>

                      {/* Eligibility Status Badge */}
                      <td className="p-3.5">
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          app.eligibilityStatus === 'Eligible'
                            ? 'bg-emerald-100 text-emerald-800'
                            : app.eligibilityStatus === 'Needs Review'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {app.eligibilityStatus}
                        </span>
                      </td>

                      {/* Fee Status */}
                      <td className="p-3.5">
                        <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                          app.feeStatus === 'Paid'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}>
                          {app.feeStatus}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setActiveApp(app)}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-[11px]"
                          >
                            Inspect
                          </button>
                          <button
                            onClick={() => setOfferModalApp(app)}
                            className="px-2.5 py-1 rounded-lg bg-[#E35300] hover:bg-[#C44300] text-white font-bold text-[11px]"
                          >
                            Offer Letter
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

        {/* Selected Application Document Inspector Box */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          {activeApp ? (
            <div className="space-y-4 text-xs">

              {/* Header */}
              <div className="pb-3 border-b border-slate-200 flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-900 text-sm">{activeApp.applicantName}</h3>
                    {aiConfig.enabled && aiConfig.documentInsights && (
                      <AIIndicator size="sm" label="OCR Scanner Active" />
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 font-mono mt-0.5">{activeApp.id} · {activeApp.program}</p>
                </div>
                <button onClick={() => setActiveApp(null)} className="text-slate-400 hover:text-slate-700">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* AI Application Risk (PRD Section 154) */}
              {aiConfig.enabled && aiConfig.applicationRisk && (() => {
                const risk = getApplicationRisk(activeApp);
                const isHighOrMedium = risk.riskLevel !== 'Low Risk';
                return (
                  <div className={`p-3 rounded-xl border space-y-2 ${
                    isHighOrMedium ? 'bg-amber-50 border-amber-200' : 'bg-emerald-50 border-emerald-200'
                  }`}>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800 text-[11px] uppercase tracking-wider flex items-center gap-1.5">
                        {isHighOrMedium ? <ShieldAlert className="w-3.5 h-3.5 text-amber-600" /> : <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />}
                        Application Completion Risk
                      </span>
                      <AIIndicator label={`${risk.riskLevel} · ${risk.confidence}`} />
                    </div>
                    <ul className="space-y-0.5 text-slate-700">
                      {risk.reasons.map((r, i) => (
                        <li key={i} className="flex items-start gap-1.5"><span className="w-1 h-1 rounded-full bg-slate-400 mt-1.5 shrink-0" /> {r}</li>
                      ))}
                    </ul>
                    <div className="pt-1.5 border-t border-slate-200/70 space-y-1">
                      <p className="font-semibold text-slate-700 text-[11px]">Recommended steps:</p>
                      {risk.recommendedSteps.map((s, i) => (
                        <p key={i} className="text-slate-600">· {s}</p>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => addToast('Recovery workflow started', `Drawer opened for ${activeApp.applicantName}.`)}
                        className="px-2.5 py-1 bg-[#E35300] hover:bg-[#C44300] text-white font-bold rounded-lg text-[10px]"
                      >
                        Start Recovery Workflow
                      </button>
                      <button
                        onClick={() => addToast('Reminder sent', 'Application fee/document reminder sent (demo).')}
                        className="px-2.5 py-1 bg-white border border-slate-300 text-slate-700 font-bold rounded-lg text-[10px]"
                      >
                        Send Reminder
                      </button>
                    </div>
                  </div>
                );
              })()}

              {/* AI Eligibility Assistant (PRD Section 157) */}
              {aiConfig.enabled && aiConfig.applicationRisk && (
                <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800 text-[11px] uppercase tracking-wider flex items-center gap-1.5">
                      <ClipboardList className="w-3.5 h-3.5 text-blue-600" /> AI Eligibility Assistant
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      activeApp.eligibilityStatus === 'Eligible' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {activeApp.eligibilityStatus === 'Eligible' ? 'Likely Eligible' : activeApp.eligibilityStatus}
                    </span>
                  </div>
                  <ul className="space-y-0.5 text-slate-700">
                    <li>· Qualifying examination requirement met</li>
                    <li>· Required subjects present in academic record</li>
                    <li>· Entrance score above demo eligibility threshold</li>
                  </ul>
                  <p className="text-[10px] text-slate-500 pt-1 border-t border-blue-200/70">
                    AI assistance is informational. Final eligibility decisions must be reviewed by authorized admission staff.
                  </p>
                </div>
              )}

              {/* Academic Scores extracted */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1">
                <h4 className="font-bold text-slate-800 text-[11px] uppercase tracking-wider flex items-center gap-1.5">
                  {aiConfig.enabled && aiConfig.documentInsights ? 'Extracted Academic Performance' : 'Academic Performance (Manual Entry)'}
                </h4>
                <p><strong>12th / Qualifying Percentage:</strong> {activeApp.academicPercentage || '88.5%'}</p>
                <p><strong>Entrance Test Score (JEE/CUET):</strong> {activeApp.entranceScore || '92 Percentile'}</p>
                <p><strong>Scholarship Recommendation:</strong> <span className="text-[#E35300] font-bold">{activeApp.scholarshipRecommendation || 'Eligible for 20% Merit Waiver'}</span></p>
              </div>

              {/* Documents Checklist with optional OCR / mismatch insight */}
              <div className="space-y-2.5">
                <h4 className="font-bold text-slate-800 text-[11px] uppercase tracking-wider">Mandatory Uploaded Verification Items</h4>

                {activeApp.documents.map(doc => {
                  const showDocAI = aiConfig.enabled && aiConfig.documentInsights;
                  const docCheck = showDocAI ? getDocumentCheck(doc.name, activeApp.applicantName) : null;

                  return (
                    <div key={doc.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">{doc.name}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          doc.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {doc.status}
                        </span>
                      </div>

                      {/* OCR extraction comparison (Section 155) — manual review still possible when off */}
                      {showDocAI && doc.extractedData && (
                        <div className="bg-white p-2 rounded border border-slate-200 font-mono text-[10px] text-slate-600 space-y-0.5">
                          <div className="flex items-center justify-between font-sans">
                            <span className="font-bold text-[#C44300] not-italic">Demo AI Extraction</span>
                          </div>
                          <div>OCR Student Name: <strong className="text-slate-900">{doc.extractedData.studentName}</strong></div>
                          <div>Board / Year: <strong>{doc.extractedData.board} ({doc.extractedData.year})</strong></div>
                          <div>Percentage Extracted: <strong className="text-emerald-700">{doc.extractedData.percentage}</strong></div>
                        </div>
                      )}

                      {/* Document mismatch insight (Section 156) — never auto-rejects */}
                      {showDocAI && docCheck?.mismatch && (
                        <div className="bg-amber-50 border border-amber-200 p-2 rounded text-[10px] text-amber-900 space-y-1">
                          <p className="font-bold flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> Possible name mismatch</p>
                          <p>Application: <strong>{docCheck.mismatch.appRecordName}</strong> vs Document: <strong>{docCheck.mismatch.docName}</strong></p>
                          <p className="text-amber-700">{docCheck.mismatch.suggestedAction}</p>
                        </div>
                      )}

                      <div className="flex items-center justify-end gap-1.5 pt-1">
                        <button
                          onClick={() => handleDocAction(activeApp.id, doc.id, 'Verified')}
                          className="px-2.5 py-1 bg-emerald-600 text-white font-bold rounded text-[10px] hover:bg-emerald-700 flex items-center gap-1"
                        >
                          <Check className="w-3 h-3" /> Approve
                        </button>
                        <button
                          onClick={() => handleDocAction(activeApp.id, doc.id, 'Re-upload Required', 'Blurry marksheet image')}
                          className="px-2.5 py-1 bg-rose-100 text-rose-700 font-bold rounded text-[10px] hover:bg-rose-200 flex items-center gap-1"
                        >
                          <X className="w-3 h-3" /> Request Re-upload
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          ) : (
            <div className="py-12 text-center text-slate-400 space-y-2">
              <FileCheck className="w-10 h-10 mx-auto text-slate-300" />
              <p className="text-xs font-semibold">Select an application from the table to inspect marksheets & OCR data.</p>
            </div>
          )}
        </div>

      </div>

      {/* Offer Letter Generator Modal */}
      {offerModalApp && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full space-y-4 border border-slate-200 shadow-2xl">
            <div className="flex justify-between items-center pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-[#E35300]" />
                <h3 className="font-bold text-slate-900 text-sm">Issue Official Admission Offer Letter</h3>
              </div>
              <button onClick={() => setOfferModalApp(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <p><strong>Candidate:</strong> {offerModalApp.applicantName} ({offerModalApp.id})</p>
              <p><strong>Offered Program:</strong> {offerModalApp.program}</p>
              <p><strong>Faculty:</strong> {offerModalApp.faculty}</p>
              <div>
                <label className="block text-slate-700 font-bold mb-1">Scholarship / Fee Waiver Tier:</label>
                <select
                  value={scholarshipPercent}
                  onChange={e => setScholarshipPercent(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded-lg bg-white text-xs font-bold text-[#E35300]"
                >
                  <option value="No Waiver (Standard Fee)">Standard Fee (No Scholarship)</option>
                  <option value="10% Merit Waiver">10% Merit Waiver</option>
                  <option value="20% Merit Scholarship">20% Merit Scholarship</option>
                  <option value="30% Top Rank Waiver">30% Top Rank Waiver</option>
                  <option value="50% Chairman's Scholarship">50% Chairman's Scholarship</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setOfferModalApp(null)}
                className="px-4 py-2 border border-slate-300 text-slate-700 rounded-xl text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => handleReleaseOffer(offerModalApp)}
                className="px-5 py-2 bg-[#E35300] text-white rounded-xl text-xs font-bold hover:bg-[#C44300]"
              >
                Release Offer & Email Student
              </button>
            </div>
          </div>
        </div>
      )}

      </div>
    </div>
  );
};
