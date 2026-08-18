import React, { useMemo, useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { MOCK_COUNSELLORS } from '../data/mockData';
import {
  ArrowUpRight, CalendarDays, Check, ChevronRight, Clock3, FileCheck2,
  Phone, Plus, Search, UserRound, MapPin, ExternalLink, MoreHorizontal
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const format = (n:number) => n.toLocaleString('en-IN');

const stages = [
  { key:'enquiry', label:'Enquiry', short:'ENQ' },
  { key:'qualified', label:'Qualified', short:'QLF' },
  { key:'application', label:'Application', short:'APP' },
  { key:'documents', label:'Documents', short:'DOC' },
  { key:'fee', label:'Fee', short:'FEE' },
  { key:'enrolled', label:'Enrolled', short:'ENR' },
];

export const DashboardPage: React.FC = () => {
  const { leads, applications, tasks, activities, admissionCycle, setIsAddLeadOpen, setIsAddTaskOpen, toggleTaskComplete } = useCRM();
  const navigate = useNavigate();
  const [selectedStage, setSelectedStage] = useState('application');

  const qualified = leads.filter(l => ['Qualified','Application Started','Application Submitted','Offer Released','Enrolled'].includes(l.stage)).length;
  const submitted = applications.filter(a => ['Submitted','Under Review','Documents Pending','Eligible','Ineligible','Offer Released','Fee Pending','Enrolled'].includes(a.status)).length;
  const offers = applications.filter(a => ['Offer Released','Fee Pending','Enrolled'].includes(a.status)).length;
  const enrolled = applications.filter(a => a.status === 'Enrolled' || a.feeStatus === 'Paid').length;
  const docsPending = applications.filter(a => a.documentsUploaded < a.totalDocuments || a.documents.some(d => ['Not Uploaded','Re-upload Required'].includes(d.status))).length;
  const dueToday = tasks.filter(t => t.status === 'Due Today' || t.status === 'Overdue').slice(0,5);

  const stageValues: Record<string,number> = {
    enquiry: leads.length,
    qualified,
    application: applications.length,
    documents: docsPending,
    fee: offers,
    enrolled
  };

  const programMap = applications.reduce((acc, app) => {
    acc[app.program] = (acc[app.program] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const programs = (Object.entries(programMap) as [string, number][]).sort((a,b)=>b[1]-a[1]).slice(0,5);

  const sourceMap = leads.reduce((acc, lead) => {
    acc[lead.source] = (acc[lead.source] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const sources = (Object.entries(sourceMap) as [string, number][]).sort((a,b)=>b[1]-a[1]).slice(0,4);

  const pulse = useMemo(() => [
    {time:'08:42', label:'New application', value:'+12', tone:'orange'},
    {time:'09:06', label:'Documents received', value:'+18', tone:'ink'},
    {time:'09:21', label:'Fee payments', value:'+7', tone:'green'},
    {time:'09:38', label:'Enquiries', value:'+24', tone:'orange'},
    {time:'09:54', label:'Applications reviewed', value:'+9', tone:'ink'},
  ],[]);

  const stageRecordLabel = selectedStage === 'documents' ? 'requiring document review'
    : selectedStage === 'fee' ? 'with fee activity'
    : selectedStage === 'enrolled' ? 'enrolled this cycle'
    : 'in this stage';

  return (
    <div className="muj-canvas">
      <div className="muj-canvas-inner">
        <header className="muj-hero">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="hero-mark"></span> MANIPAL UNIVERSITY JAIPUR <span>/</span> ADMISSIONS OFFICE</div>
            <div className="hero-title-row">
              <h1>Admissions, in motion.</h1>
              <span className="hero-cycle">{admissionCycle}</span>
            </div>
            <p>One view of the people, applications and decisions moving through the admission journey.</p>
          </div>
          <div className="hero-actions">
            <button className="muj-ghost" onClick={()=>setIsAddTaskOpen(true)}><CalendarDays size={15}/> Schedule follow-up</button>
            <button className="muj-primary" onClick={()=>setIsAddLeadOpen(true)}><Plus size={15}/> New enquiry</button>
          </div>
        </header>

        <section className="muj-metrics">
          <div className="metric-feature"><span>LIVE INTAKE</span><strong>{format(leads.length)}</strong><small>enquiries in the current cycle</small></div>
          <div><span>QUALIFIED</span><strong>{format(qualified)}</strong><small>active conversations</small></div>
          <div><span>APPLICATIONS</span><strong>{format(applications.length)}</strong><small>started or submitted</small></div>
          <div><span>ENROLLED</span><strong className="orange">{format(enrolled)}</strong><small>fee confirmed</small></div>
          <div className="metric-note"><span>TODAY</span><strong>14 AUG</strong><small>Friday · 09:58 IST</small></div>
        </section>

        <section className="journey-section">
          <div className="journey-top">
            <div><span className="section-index">01</span><div><h2>The admission journey</h2><p>Click a stage to change the working view.</p></div></div>
            <div className="journey-legend"><span><i className="legend-dot active"></i> Active volume</span><span><i className="legend-dot"></i> Stage</span></div>
          </div>
          <div className="journey-line">
            {stages.map((stage,index)=>{
              const value=stageValues[stage.key] || 0;
              const active=selectedStage===stage.key;
              const pct=leads.length ? Math.max(5,Math.round(value/leads.length*100)) : 5;
              return <button key={stage.key} className={`journey-stage ${active?'selected':''}`} onClick={()=>setSelectedStage(stage.key)}>
                <div className="stage-meta"><span>{stage.short}</span><strong>{format(value)}</strong></div>
                <div className="stage-track"><i style={{width:`${Math.min(100,pct)}%`}}></i></div>
                <div className="stage-name">{stage.label}</div>
                {index<stages.length-1 && <ChevronRight className="stage-arrow" size={14}/>}
              </button>
            })}
          </div>
          <div className="journey-detail">
            <div><span>WORKING VIEW</span><strong>{stages.find(s=>s.key===selectedStage)?.label}</strong><small>{format(stageValues[selectedStage]||0)} records {stageRecordLabel}</small></div>
            <button onClick={()=>navigate(selectedStage==='enquiry'||selectedStage==='qualified'?'/leads':'/applications')}>Open records <ArrowUpRight size={14}/></button>
          </div>
        </section>

        <div className="command-grid">
          <section className="today-panel">
            <div className="panel-head"><div><span className="section-index">02</span><div><h2>Today's desk</h2><p>Work that should move before the day closes.</p></div></div><button onClick={()=>navigate('/tasks')}>All follow-ups <ArrowUpRight size={14}/></button></div>
            <div className="desk-list">
              {dueToday.map((task,i)=><div className="desk-row" key={task.id}>
                <div className="desk-time"><Clock3 size={13}/>{task.time}</div>
                <div className="desk-person"><strong>{task.relatedLeadName}</strong><span>{task.program} · {task.title}</span></div>
                <div className="desk-owner">{task.assignedTo}</div>
                <em className={task.status==='Overdue'?'overdue':''}>{task.status}</em>
                <button className="desk-check" onClick={()=>toggleTaskComplete(task.id)}><Check size={14}/></button>
              </div>)}
              {!dueToday.length && <div className="empty-row">Nothing due today.</div>}
            </div>
          </section>

          <aside className="campus-panel">
            <div className="campus-photo-wrap">
              <iframe title="MUJ official photo gallery" src="https://jaipur.manipal.edu/photo-gallery.php" className="campus-iframe" loading="lazy" />
              <div className="campus-overlay">
                <span>MUJ · CAMPUS</span>
                <strong>Where the journey continues.</strong>
                <a href="https://jaipur.manipal.edu/photo-gallery.php" target="_blank" rel="noreferrer">Open official gallery <ExternalLink size={12}/></a>
              </div>
            </div>
            <div className="campus-caption"><MapPin size={13}/><span>Dehmi Kalan · Jaipur</span><small>Official MUJ gallery</small></div>
          </aside>
        </div>

        <section className="pulse-section">
          <div className="pulse-head"><div><span className="section-index">03</span><div><h2>Admissions pulse</h2><p>Activity recorded across the office this morning.</p></div></div><span className="live-indicator"><i></i> LIVE</span></div>
          <div className="pulse-rail">
            {pulse.map((p,i)=><div className={`pulse-item ${i===3?'pulse-current':''}`} key={p.time}>
              <span className="pulse-time">{p.time}</span><i className={`pulse-node ${p.tone}`}></i><div><strong>{p.value}</strong><span>{p.label}</span></div>
            </div>)}
          </div>
        </section>

        <div className="lower-grid">
          <section className="data-panel">
            <div className="panel-head"><div><span className="section-index">04</span><div><h2>Programme demand</h2><p>Applications entering each programme.</p></div></div><button onClick={()=>navigate('/programs')}>Programme list <ArrowUpRight size={14}/></button></div>
            <div className="programme-table">
              <div className="data-head"><span>PROGRAMME</span><span>APPLICATIONS</span><span>SHARE</span><span></span></div>
              {programs.map(([name,count],i)=><div className="data-row" key={name}><span><b>{String(i+1).padStart(2,'0')}</b>{name}</span><strong>{count}</strong><span>{applications.length?Math.round(Number(count)/applications.length*100):0}%</span><button onClick={()=>navigate('/applications')}><ArrowUpRight size={13}/></button></div>)}
            </div>
          </section>

          <section className="data-panel source-panel">
            <div className="panel-head"><div><span className="section-index">05</span><div><h2>Where enquiries begin</h2><p>Source mix for the current cycle.</p></div></div><button onClick={()=>navigate('/reports')}>View report <ArrowUpRight size={14}/></button></div>
            <div className="source-visual">
              {sources.map(([name,count],i)=><div className="source-item" key={name}><div className="source-top"><span>{name}</span><strong>{count}</strong></div><div className="source-bar"><i style={{width:`${Math.max(8,Number(count)/Number(sources[0]?.[1]||1)*100)}%`}}></i></div></div>)}
            </div>
          </section>
        </div>

        <section className="activity-strip">
          <div className="activity-title"><span className="section-index">06</span><div><h2>Office log</h2><p>Latest recorded movement.</p></div></div>
          <div className="activity-marquee">
            {activities.slice(0,6).map((a)=><div key={a.id}><span>{a.timestamp}</span><strong>{a.title}</strong><small>{a.actorName}</small></div>)}
          </div>
          <button className="more-button" onClick={()=>navigate('/reports')}><MoreHorizontal size={16}/></button>
        </section>

        <footer className="muj-footer"><span>MANIPAL UNIVERSITY JAIPUR · ADMISSIONS OPERATIONS</span><a href="https://jaipur.manipal.edu/" target="_blank" rel="noreferrer">jaipur.manipal.edu <ExternalLink size={11}/></a></footer>
      </div>
    </div>
  );
};
