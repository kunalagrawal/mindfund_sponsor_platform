
import React, { useState } from 'react';
import { ShieldCheck, UserPlus, Trash2, AlertCircle } from 'lucide-react';
import { UserRole } from '../types';

const AuthorityMatrix: React.FC = () => {
  const [users, setUsers] = useState<UserRole[]>([
    { id: '1', name: 'Sarah Chen', canInitiateCampaign: true, canApproveSpend: false, canAccessData: true, verificationStatus: 'VERIFIED' },
    { id: '2', name: 'James Miller', canInitiateCampaign: false, canApproveSpend: true, canAccessData: false, verificationStatus: 'VERIFIED' },
  ]);

  const [error, setError] = useState<string | null>(null);

  const togglePermission = (userId: string, field: keyof UserRole) => {
    setError(null);
    const updatedUsers = users.map(u => {
      if (u.id === userId) {
        const newValue = !u[field];
        
        // SP-2.4 Enforce separation of duties (Initiator cannot be Approver)
        if (field === 'canInitiateCampaign' && newValue && u.canApproveSpend) {
          setError("Compliance Violation: Segregation of Duties required. User cannot both Initiate and Approve campaigns.");
          return u;
        }
        if (field === 'canApproveSpend' && newValue && u.canInitiateCampaign) {
          setError("Compliance Violation: Segregation of Duties required. User cannot both Initiate and Approve campaigns.");
          return u;
        }

        return { ...u, [field]: newValue };
      }
      return u;
    });
    setUsers(updatedUsers);
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Authority Matrix</h1>
          <p className="text-slate-500 mt-1">SP-2.0 Control sponsor access via validated governance roles.</p>
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all">
          <UserPlus size={18} /> Add Representative
        </button>
      </header>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-2xl flex items-center gap-3 animate-bounce">
          <AlertCircle size={20} className="flex-shrink-0" />
          <p className="font-bold text-sm">{error}</p>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Authorized Rep</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-center">Initiate Campaign</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-center">Approve Spend</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-center">Data Access</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {users.map(user => (
              <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-500">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{user.name}</p>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-1 rounded inline-flex">
                        <ShieldCheck size={10} /> {user.verificationStatus}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <PermissionToggle 
                    checked={user.canInitiateCampaign} 
                    onChange={() => togglePermission(user.id, 'canInitiateCampaign')} 
                  />
                </td>
                <td className="px-6 py-4 text-center">
                  <PermissionToggle 
                    checked={user.canApproveSpend} 
                    onChange={() => togglePermission(user.id, 'canApproveSpend')} 
                  />
                </td>
                <td className="px-6 py-4 text-center">
                  <PermissionToggle 
                    checked={user.canAccessData} 
                    onChange={() => togglePermission(user.id, 'canAccessData')} 
                  />
                </td>
                <td className="px-6 py-4">
                  <button className="text-slate-300 hover:text-red-500 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="bg-slate-100 p-6 rounded-2xl border-2 border-dashed border-slate-200">
        <h4 className="text-slate-500 font-bold text-xs uppercase mb-2">Governance Note</h4>
        <p className="text-slate-600 text-sm">
          SP-2.5: Any change to authority roles is recorded in the immutable audit log. 
          Verification of real-world identity is required before any user can perform commercial actions.
        </p>
      </div>
    </div>
  );
};

const PermissionToggle: React.FC<{ checked: boolean, onChange: () => void }> = ({ checked, onChange }) => (
  <button 
    onClick={onChange}
    className={`w-12 h-6 rounded-full relative transition-all ${checked ? 'bg-indigo-600' : 'bg-slate-200'}`}
  >
    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${checked ? 'right-1' : 'left-1'}`} />
  </button>
);

export default AuthorityMatrix;
