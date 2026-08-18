import React, { useState } from 'react';
import { useCRM } from '../../context/CRMContext';
import { Bell, CalendarDays, ChevronDown, Command, Search, LogIn, UserPlus, X, Lock } from 'lucide-react';
import { DemoRole } from '../../types';

export const Header: React.FC = () => {
  const { role, setRole, admissionCycle, setAdmissionCycle, notifications, setIsNotificationDrawerOpen, setIsCommandPaletteOpen, addToast } = useCRM();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [email, setEmail] = useState('counsellor@jaipur.manipal.edu');
  const [password, setPassword] = useState('••••••••');

  const unread = notifications.filter(n => !n.read).length;
  const roles: Array<{key: DemoRole; label: string}> = [
    {key:'admission_head',label:'Admission Head'}, {key:'counsellor',label:'Counsellor'}, {key:'marketing_manager',label:'Marketing Manager'}, {key:'doc_verifier',label:'Document Verifier'}, {key:'super_admin',label:'Super Admin'}
  ];

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
    setIsLoginModalOpen(false);
    addToast('Logged in successfully', `Welcome back, ${email}`);
  };

  return (
    <>
      <header className="h-[58px] bg-[#faf9f7] border-b border-[#cbc8c1] px-6 flex items-center justify-between sticky top-0 z-30">
        <button onClick={() => setIsCommandPaletteOpen(true)} className="flex items-center gap-2 text-[11px] text-[#77736d] hover:text-[#252525] min-w-0">
          <Search size={15}/><span className="hidden sm:inline">Search admissions, applicants or ID</span><span className="sm:hidden">Search</span><kbd className="hidden lg:flex items-center gap-1 ml-3 border border-[#d3d0c9] bg-white px-1.5 py-0.5 text-[9px]"><Command size={9}/>K</kbd>
        </button>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 text-[10px] text-[#706d67] uppercase tracking-[.07em]"><CalendarDays size={13}/><select value={admissionCycle} onChange={e=>setAdmissionCycle(e.target.value)} className="bg-transparent border-0 outline-none font-semibold text-[#494641]"><option>Admissions 2026–27</option><option>Spring Intake 2026</option><option>Admissions 2025–26 (Archive)</option></select></div>
          <button onClick={()=>setIsNotificationDrawerOpen(true)} className="relative p-1.5 text-[#5f5c56] hover:text-[#171717]" title="Notifications"><Bell size={16}/>{unread>0&&<span className="absolute right-0 top-0 w-1.5 h-1.5 bg-[#9f3f0d]"/>}</button>
          <div className="h-5 w-px bg-[#d6d3cc]"/>
          <label className="hidden md:flex items-center gap-2 text-[10px] text-[#5f5c56]"><span className="uppercase tracking-[.06em]">View as</span><select value={role} onChange={e=>setRole(e.target.value as DemoRole)} className="bg-transparent outline-none font-semibold text-[#292826]">{roles.map(r=><option key={r.key} value={r.key}>{r.label}</option>)}</select><ChevronDown size={11}/></label>

          <div className="h-5 w-px bg-[#d6d3cc]"/>

          {/* Login & Signup Buttons */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="muj-btn-ghost text-[10px] px-2.5 py-1 h-7 rounded border border-[#cbc8c1]"
            >
              <LogIn size={12} className="text-[#a94312]" />
              <span>{isLoggedIn ? 'Account' : 'Login'}</span>
            </button>
            <button
              onClick={() => addToast('Sign Up Notice', 'Student / Counsellor registration is handled via MUJ Admissions Portal.')}
              className="muj-btn-primary text-[10px] px-2.5 py-1 h-7 rounded"
            >
              <UserPlus size={12} />
              <span>Sign Up</span>
            </button>
          </div>
        </div>
      </header>

      {/* Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#f8f6f1] border border-[#c2bdb4] border-t-4 border-t-[#a94312] rounded-lg max-w-sm w-full p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-start border-b border-[#d8d3ca] pb-3">
              <div className="flex items-center gap-2">
                <img src="/muj-logo.svg" alt="MUJ Logo" className="h-8 w-auto object-contain bg-white p-1 rounded" />
                <div>
                  <h3 className="font-serif font-bold text-base text-[#191918]">MUJ Portal Login</h3>
                  <p className="text-[10px] text-[#77736c]">Manipal University Jaipur Operations</p>
                </div>
              </div>
              <button onClick={() => setIsLoginModalOpen(false)} className="text-[#817c74] hover:text-[#191918]">
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-[#5f5c56] uppercase tracking-wider mb-1">Official Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full muj-input rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-[#5f5c56] uppercase tracking-wider mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full muj-input rounded"
                  required
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsLoginModalOpen(false)}
                  className="muj-btn-ghost text-xs px-3 py-1.5 h-8 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="muj-btn-primary text-xs px-4 py-1.5 h-8 rounded"
                >
                  <Lock size={12} />
                  <span>Authenticate</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
