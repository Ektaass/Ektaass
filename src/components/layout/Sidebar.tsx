import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, FileText, Calendar, MessageSquare, BarChart3, GraduationCap, Settings, Plus, ClipboardCheck } from 'lucide-react';
import { useCRM } from '../../context/CRMContext';

export const Sidebar: React.FC = () => {
  const { role, admissionCycle, setIsAddLeadOpen, setIsAddTaskOpen, leads, applications, tasks } = useCRM();
  const location = useLocation();
  const pending = tasks.filter(t=>t.status==='Due Today'||t.status==='Overdue').length;
  const newLeads = leads.filter(l=>l.stage==='New Enquiry').length;
  const pendingDocs = applications.filter(a=>a.status==='Documents Pending'||a.eligibilityStatus==='Needs Review').length;
  const items=[
    {path:'/',label:'Dashboard',icon:LayoutDashboard},
    {path:'/leads',label:'Enquiries & Leads',icon:Users,badge:newLeads},
    {path:'/applications',label:'Applications',icon:FileText,badge:pendingDocs},
    {path:'/tasks',label:'Follow-ups',icon:Calendar,badge:pending},
    {path:'/communications',label:'Communications',icon:MessageSquare},
    {path:'/reports',label:'Reports',icon:BarChart3},
    {path:'/programs',label:'Programmes',icon:GraduationCap},
  ];
  const admin=[{path:'/settings',label:'Settings',icon:Settings}];
  const roleName:Record<string,string>={super_admin:'Super Admin',admission_head:'Admission Head',counsellor:'Counsellor',marketing_manager:'Marketing Manager',doc_verifier:'Document Verification'};
  const user=role==='counsellor'?'Priya Mehta':'Ananya Sharma';
  const Nav=({item}:{item:any;key?:string})=>{const Icon=item.icon;const active=item.path==='/'?location.pathname==='/':location.pathname.startsWith(item.path);return <NavLink to={item.path} className={`side-link ${active?'active':''}`}><span><Icon size={15}/>{item.label}</span>{item.badge? <b>{item.badge}</b>:null}</NavLink>};
  return <aside className="w-[238px] bg-[#eeeae4] border-r border-[#cbc8c1] h-screen sticky top-0 shrink-0 flex flex-col">
    <div className="px-4 pt-4 pb-4 border-b border-[#3b3935] space-y-2">
      <div className="bg-white p-2 rounded shadow-xs flex items-center justify-center">
        <img src="/muj-logo.svg" alt="Manipal University Jaipur" className="h-10 w-auto object-contain" />
      </div>
      <div className="text-[10px] font-bold text-[#a94312] uppercase tracking-widest text-center">Admissions Operations</div>
    </div>
    <div className="px-4 py-4 border-b border-[#d1cec7]"><div className="text-[9px] uppercase tracking-[.12em] text-[#88847d] mb-2">Quick actions</div><div className="grid grid-cols-2 gap-1.5"><button onClick={()=>setIsAddLeadOpen(true)} className="side-action primary"><Plus size={13}/>Enquiry</button><button onClick={()=>setIsAddTaskOpen(true)} className="side-action"><ClipboardCheck size={13}/>Task</button></div></div>
    <nav className="flex-1 px-3 py-4 overflow-y-auto"><div className="side-group-title">Admissions</div>{items.map(item=><Nav key={item.path} item={item}/>)}<div className="side-group-title mt-5">Administration</div>{admin.map(item=><Nav key={item.path} item={item}/>)}</nav>
    <div className="px-4 py-4 border-t border-[#d1cec7]"><div className="text-[9px] uppercase tracking-[.12em] text-[#88847d]">Current cycle</div><div className="text-[11px] font-semibold mt-1">{admissionCycle}</div><div className="flex items-center gap-2 mt-4"><div className="w-7 h-7 rounded-full bg-[#4d4a45] text-white flex items-center justify-center text-[9px] font-bold">{role==='counsellor'?'PM':'AS'}</div><div><div className="text-[10px] font-semibold">{user}</div><div className="text-[9px] text-[#85817a]">{roleName[role]||'Admission Head'}</div></div></div></div>
  </aside>;
};
