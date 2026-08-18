import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CRMProvider } from './context/CRMContext';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { CommandPalette } from './components/layout/CommandPalette';
import { NotificationDrawer } from './components/layout/NotificationDrawer';
import { QuickAddModal } from './components/layout/QuickAddModal';
import { ToastContainer } from './components/ui/ToastContainer';

import { DashboardPage } from './pages/DashboardPage';
import { LeadsPage } from './pages/LeadsPage';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { TasksPage } from './pages/TasksPage';
import { CommunicationsPage } from './pages/CommunicationsPage';
import { AICenterPage } from './pages/AICenterPage';
import { ReportsPage } from './pages/ReportsPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  return (
    <Router>
      <CRMProvider>
        <div className="flex h-screen bg-[#f7f7f5] text-slate-800 font-sans overflow-hidden">

          {/* Professional Polish Sidebar */}
          <Sidebar />

          {/* Main App Content Area */}
          <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">

            {/* Header Navbar */}
            <Header />

            {/* Scrollable Main View */}
            <main className="flex-1 overflow-y-auto">
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/leads" element={<LeadsPage />} />
                <Route path="/applications" element={<ApplicationsPage />} />
                <Route path="/applications/:id" element={<ApplicationsPage />} />
                <Route path="/tasks" element={<TasksPage />} />
                <Route path="/communications" element={<CommunicationsPage />} />
                <Route path="/ai-center" element={<AICenterPage />} />
                <Route path="/reports" element={<ReportsPage />} />
                <Route path="/programs" element={<ProgramsPage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Routes>
            </main>

          </div>

          {/* Global Drawers & Modals */}
          <CommandPalette />
          <NotificationDrawer />
          <QuickAddModal />
          <ToastContainer />

        </div>
      </CRMProvider>
    </Router>
  );
}
