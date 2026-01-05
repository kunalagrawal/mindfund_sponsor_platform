
import React from 'react';
import { Sponsor, SponsorStatus } from '../types';
// Added AlertCircle to the imports
import { ShieldAlert, CheckCircle2, AlertTriangle, ArrowRight, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC<{ sponsor: Sponsor }> = ({ sponsor }) => {
  const isPending = sponsor.status !== SponsorStatus.ACTIVE;

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Partner Overview</h1>
          <p className="text-slate-500 mt-1">Manage your commercial standing and campaign compliance.</p>
        </div>
        <div className="text-right">
          <span className="text-xs font-semibold text-slate-400 block uppercase mb-1">Entity ID</span>
          <span className="font-mono text-sm bg-slate-200 px-2 py-1 rounded">{sponsor.id}</span>
        </div>
      </header>

      {isPending && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 shadow-sm">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 flex-shrink-0">
            <ShieldAlert size={32} />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-amber-900">Access Restricted</h2>
            <p className="text-amber-800 mt-1">
              Your account is currently in <strong>Deny-by-Default</strong> mode. To activate commercial surfaces, you must complete identity verification and contract execution.
            </p>
          </div>
          <Link to="/onboarding" className="bg-amber-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-amber-700 transition-all flex items-center gap-2 whitespace-nowrap">
            Resume Onboarding <ArrowRight size={18} />
          </Link>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-slate-500 font-semibold text-sm mb-4">COMPLIANCE STATUS</h3>
          <div className="flex items-center justify-between">
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${isPending ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
              {sponsor.status.replace('_', ' ')}
            </span>
            <CheckCircle2 className={sponsor.contractSigned ? 'text-green-500' : 'text-slate-200'} size={20} />
          </div>
          <div className="mt-4 pt-4 border-t border-slate-50">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-slate-500">Identity Clearance</span>
              <span className="font-bold text-slate-700">65%</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full">
              <div className="bg-indigo-500 h-full rounded-full w-[65%]" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-slate-500 font-semibold text-sm mb-4">ACTIVE CAMPAIGNS</h3>
          <div className="text-3xl font-bold text-slate-900">0</div>
          <p className="text-slate-400 text-xs mt-2 uppercase font-bold tracking-tight">Active content placement requires authorization</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-slate-500 font-semibold text-sm mb-4">DATA LEASES</h3>
          <div className="text-3xl font-bold text-slate-900">0</div>
          <p className="text-slate-400 text-xs mt-2 uppercase font-bold tracking-tight">Requires approved purpose declaration</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-slate-800">Compliance Notifications</h3>
          <button className="text-indigo-600 text-sm font-bold hover:underline">Mark all read</button>
        </div>
        <div className="divide-y divide-slate-50">
          {[
            { id: 1, type: 'warning', text: 'Institutional policy update: Restricted category expansion.', time: '2h ago' },
            { id: 2, type: 'info', text: 'Contract signature requested for Q4 placement.', time: '1d ago' },
            { id: 3, type: 'alert', text: 'Audit Required: Monthly user access review pending.', time: '3d ago' },
          ].map(item => (
            <div key={item.id} className="px-6 py-4 flex items-start gap-4 hover:bg-slate-50 transition-colors cursor-pointer">
              <div className={`mt-1 ${item.type === 'warning' ? 'text-amber-500' : item.type === 'alert' ? 'text-red-500' : 'text-blue-500'}`}>
                {item.type === 'warning' ? <AlertTriangle size={18} /> : item.type === 'alert' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-700">{item.text}</p>
                <span className="text-xs text-slate-400 uppercase font-bold">{item.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
