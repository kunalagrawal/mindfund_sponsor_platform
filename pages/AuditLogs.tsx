
import React from 'react';
import { History, ShieldCheck, Search, Filter, ArrowDownToLine } from 'lucide-react';
import { AuditLogEntry } from '../types';

const AuditLogs: React.FC = () => {
  const logs: AuditLogEntry[] = [
    { id: 'LOG-102', timestamp: '2023-10-25 14:22:10', user: 'James Miller', action: 'APPROVE_SPEND', details: 'Authorized $1,200 for Q4 Scholarship Ad Placement' },
    { id: 'LOG-101', timestamp: '2023-10-25 11:05:45', user: 'Sarah Chen', action: 'INITIATE_CAMPAIGN', details: 'Created draft for "Diversity in Tech" initiative' },
    { id: 'LOG-100', timestamp: '2023-10-24 09:12:33', user: 'System (Auth)', action: 'VERIFY_IDENTITY', details: 'KYB check completed successfully for Future Finance Corp' },
    { id: 'LOG-099', timestamp: '2023-10-23 16:45:12', user: 'Sarah Chen', action: 'UPDATE_PERMISSION', details: 'Modified data lease expiration for "Graduation Year"' },
  ];

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Governance Audit</h1>
          <p className="text-slate-500 mt-1">SP-6.3 Immutable attribution of all sponsor actions to authorized roles.</p>
        </div>
        <button className="text-slate-600 border border-slate-200 px-4 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm">
          <ArrowDownToLine size={18} /> Export WORM Archive
        </button>
      </header>

      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap gap-4 items-center bg-slate-50">
          <div className="flex-1 min-w-[200px] relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              placeholder="Search logs by user, action or ID..."
            />
          </div>
          <button className="flex items-center gap-2 text-sm font-bold text-slate-600 bg-white border border-slate-200 px-4 py-2 rounded-lg hover:border-indigo-500 transition-all">
            <Filter size={16} /> Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">ID</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Timestamp</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Authorized Actor</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Action Event</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Context / Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 font-medium">
              {logs.map(log => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-slate-400">{log.id}</td>
                  <td className="px-6 py-4 text-xs text-slate-600">{log.timestamp}</td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-900 font-bold">{log.user}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-1 rounded tracking-wide border border-slate-200">
                      {log.action}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-500 line-clamp-1">{log.details}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 text-slate-400 font-bold text-xs">
        <ShieldCheck size={14} className="text-green-500" />
        CRYPTOGRAPHICALLY SEALED LOG PREVENTING RETROACTIVE MODIFICATION
      </div>
    </div>
  );
};

export default AuditLogs;
