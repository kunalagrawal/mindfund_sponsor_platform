
import React, { useState } from 'react';
import { Database, ShieldCheck, Clock, Lock, Info, ExternalLink } from 'lucide-react';
import { DataLease } from '../types';

const PrivacyVault: React.FC = () => {
  const [leases, setLeases] = useState<DataLease[]>([
    { id: '1', field: 'Graduation Year', purpose: 'Scholarship Eligibility Calculation', expiresAt: '2024-12-31', status: 'ACTIVE' },
    { id: '2', field: 'Major / Area of Study', purpose: 'Targeted Program Offerings', expiresAt: '2024-11-15', status: 'ACTIVE' },
  ]);

  const [newRequest, setNewRequest] = useState({ field: '', purpose: '' });

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Privacy Vault</h1>
          <p className="text-slate-500 mt-1">SP-4.1 Data is leased for specific approved purposes, never owned.</p>
        </div>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <Database size={18} className="text-indigo-600" />
                Active Data Leases
              </h3>
              <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded tracking-widest uppercase">Encryption Enabled</span>
            </div>
            <div className="divide-y divide-slate-100">
              {leases.map(lease => (
                <div key={lease.id} className="p-6 flex items-center gap-6">
                  <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                    <Database size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-slate-900">{lease.field}</h4>
                      <div className="bg-green-50 text-green-600 text-[10px] font-bold px-1.5 py-0.5 rounded border border-green-100">AUTHORIZED</div>
                    </div>
                    <p className="text-sm text-slate-500 italic">Purpose: {lease.purpose}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-slate-400 text-xs font-bold uppercase mb-1">
                      <Clock size={12} /> Expires
                    </div>
                    <p className="font-mono text-sm font-bold text-slate-700">{lease.expiresAt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 p-6 rounded-3xl">
            <h4 className="font-bold text-amber-900 flex items-center gap-2 mb-2">
              <Info size={18} />
              SP-4.4 Unauthorized Release Protection
            </h4>
            <p className="text-sm text-amber-800 leading-relaxed">
              Automated API blocks are active. Exporting or transferring student PII to third parties 
              without explicit institutional whitelist results in immediate token revocation and legal audit.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Lock size={120} />
            </div>
            <h3 className="text-xl font-bold mb-4 relative z-10">Request Data Scope</h3>
            <p className="text-slate-400 text-sm mb-6 relative z-10">
              Select specific fields and declare your institution-approved purpose.
            </p>
            
            <div className="space-y-4 relative z-10">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Data Field</label>
                <select className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none">
                  <option>Select field...</option>
                  <option>GPA Range</option>
                  <option>Extracurricular Tags</option>
                  <option>Institutional Email (PII - High Risk)</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Purpose Declaration</label>
                <textarea 
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none h-24"
                  placeholder="SP-4.2 Mandatory purpose text..."
                />
              </div>
              <button className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-xl font-bold transition-all">
                Submit Lease Request
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-800 mb-4">Security Policies</h4>
            <div className="space-y-3">
              {[
                'PII Hidden by Default',
                'Lease Expiry Autopurge',
                'Purpose-Bound Scoping',
                'Audit-Trail Persistence'
              ].map(policy => (
                <div key={policy} className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                  <ShieldCheck size={16} className="text-green-500" />
                  {policy}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyVault;
