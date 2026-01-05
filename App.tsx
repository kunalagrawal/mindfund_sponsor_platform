
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShieldCheck, 
  FileText, 
  Users, 
  Database, 
  LogOut,
  ChevronRight,
  Menu,
  X,
  History
} from 'lucide-react';
import { Sponsor, SponsorStatus } from './types.ts';
import LandingPage from './pages/LandingPage.tsx';
import Dashboard from './pages/Dashboard.tsx';
import Onboarding from './pages/Onboarding.tsx';
import AuthorityMatrix from './pages/AuthorityMatrix.tsx';
import ContentSandbox from './pages/ContentSandbox.tsx';
import PrivacyVault from './pages/PrivacyVault.tsx';
import AuditLogs from './pages/AuditLogs.tsx';

const PortalLayout: React.FC<{ sponsor: Sponsor | null, setSponsor: any }> = ({ sponsor, setSponsor }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  if (!sponsor) return <Navigate to="/" />;

  const isPortalActive = sponsor.status === SponsorStatus.ACTIVE;

  const NavItem = ({ to, icon: Icon, label, disabled = false }: { to: string, icon: any, label: string, disabled?: boolean }) => {
    const isActive = location.pathname === to;
    
    if (disabled) {
      return (
        <div className="flex items-center gap-3 px-4 py-3 text-slate-400 cursor-not-allowed opacity-50">
          <Icon size={20} />
          <span className="font-medium">{label}</span>
          <ShieldCheck size={14} className="ml-auto" />
        </div>
      );
    }

    return (
      <Link 
        to={to} 
        onClick={() => setSidebarOpen(false)}
        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
          isActive 
            ? 'bg-indigo-600 text-white shadow-lg' 
            : 'text-slate-600 hover:bg-slate-100'
        }`}
      >
        <Icon size={20} />
        <span className="font-medium">{label}</span>
        {isActive && <ChevronRight size={16} className="ml-auto" />}
      </Link>
    );
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 flex items-center px-4 z-50 justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-bold">M</div>
          <span className="font-bold text-indigo-900">MindFund SP</span>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 w-64 bg-white border-r border-slate-200 z-40 transition-transform transform
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 flex flex-col
      `}>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">M</div>
              <div className="flex flex-col">
                <span className="font-bold text-slate-900 leading-none">MindFund</span>
                <span className="text-xs text-indigo-600 font-semibold tracking-wider">SPONSOR PORTAL</span>
              </div>
            </Link>
          </div>

          <nav className="space-y-1">
            <NavItem to="/portal" icon={LayoutDashboard} label="Overview" />
            <NavItem to="/portal/onboarding" icon={ShieldCheck} label="Compliance Onboarding" />
            <NavItem to="/portal/authority" icon={Users} label="Authority Matrix" disabled={!isPortalActive} />
            <NavItem to="/portal/content" icon={FileText} label="Content Sandbox" disabled={!isPortalActive} />
            <NavItem to="/portal/privacy" icon={Database} label="Privacy Vault" disabled={!isPortalActive} />
            <NavItem to="/portal/audit" icon={History} label="Governance Audit" disabled={!isPortalActive} />
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-slate-100">
          <div className="bg-slate-50 rounded-xl p-4 mb-4">
            <div className="flex items-center gap-2 mb-1">
              <div className={`w-2 h-2 rounded-full ${isPortalActive ? 'bg-green-500' : 'bg-amber-500'}`} />
              <span className="text-xs font-bold text-slate-500 uppercase">System Status</span>
            </div>
            <p className="text-xs text-slate-600 font-medium">
              {isPortalActive ? 'Access Authorized' : 'Pending Verification'}
            </p>
          </div>
          <Link to="/" className="flex items-center gap-2 text-slate-500 hover:text-red-600 font-medium transition-colors w-full px-2 py-2">
            <LogOut size={18} />
            <span>Sign Out</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:p-8 pt-20 p-4">
        <div className="max-w-6xl mx-auto">
          <Routes>
            <Route index element={<Dashboard sponsor={sponsor} />} />
            <Route path="onboarding" element={<Onboarding sponsor={sponsor} setSponsor={setSponsor} />} />
            <Route path="authority" element={isPortalActive ? <AuthorityMatrix /> : <Navigate to="/portal/onboarding" />} />
            <Route path="content" element={isPortalActive ? <ContentSandbox /> : <Navigate to="/portal/onboarding" />} />
            <Route path="privacy" element={isPortalActive ? <PrivacyVault /> : <Navigate to="/portal/onboarding" />} />
            <Route path="audit" element={isPortalActive ? <AuditLogs /> : <Navigate to="/portal/onboarding" />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  const [sponsor, setSponsor] = useState<Sponsor | null>({
    id: 'SP-9921',
    legalName: 'Future Finance Corp',
    taxId: 'XX-XXXXX12',
    industry: 'Financial Services',
    status: SponsorStatus.PENDING_IDENTITY,
    contractSigned: false
  });

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/portal/*" element={<PortalLayout sponsor={sponsor} setSponsor={setSponsor} />} />
      </Routes>
    </Router>
  );
};

export default App;
