
import React, { useState } from 'react';
import { Plus, FileText, ExternalLink, ShieldCheck, AlertTriangle, RefreshCw } from 'lucide-react';
import { AssetStatus, ContentAsset } from '../types';
import { scanContentForViolations } from '../services/geminiService';

const ContentSandbox: React.FC = () => {
  const [assets, setAssets] = useState<ContentAsset[]>([
    { id: '1', title: 'Future Finance Scholarship Banner', type: 'IMAGE', status: AssetStatus.LIVE, version: 1, placementZone: 'Scholarship Search Page' },
    { id: '2', title: 'Q4 Program Copy - Diversity Focus', type: 'COPY', status: AssetStatus.APPROVED, version: 2, placementZone: 'Institutional Dashboard' },
    { id: '3', title: 'Campus Tour Video Integration', type: 'VIDEO', status: AssetStatus.PENDING_REVIEW, version: 1, placementZone: 'Student Welcome Portal' },
  ]);

  const [isScanning, setIsScanning] = useState(false);
  const [newCopy, setNewCopy] = useState("");
  const [scanResult, setScanResult] = useState<{ isSafe: boolean, flags: string[] } | null>(null);

  const handleScan = async () => {
    setIsScanning(true);
    const result = await scanContentForViolations(newCopy);
    setScanResult(result);
    setIsScanning(false);
  };

  const requestChange = (id: string) => {
    // SP-3.4 Version Locking logic
    setAssets(assets.map(a => {
      if (a.id === id) {
        return { ...a, status: AssetStatus.DRAFT, version: a.version + 1 };
      }
      return a;
    }));
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Asset Sandbox</h1>
          <p className="text-slate-500 mt-1">SP-3.1 All commercial content must be authorized prior to publication.</p>
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all">
          <Plus size={18} /> Upload New Asset
        </button>
      </header>

      {/* Upload & AI Scan Section */}
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <ShieldCheck size={20} className="text-indigo-600" />
          SP-3.3 Pre-submission Compliance Scan
        </h3>
        <div className="space-y-4">
          <textarea 
            className="w-full h-32 p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Paste advertising copy here for automated policy scanning..."
            value={newCopy}
            onChange={(e) => setNewCopy(e.target.value)}
          />
          <div className="flex justify-between items-center">
            <button 
              onClick={handleScan}
              disabled={!newCopy || isScanning}
              className="bg-slate-900 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all disabled:opacity-50"
            >
              {isScanning ? <RefreshCw className="animate-spin" /> : <ShieldCheck size={18} />}
              Scan Content with Gemini AI
            </button>
            
            {scanResult && (
              <div className={`px-4 py-2 rounded-xl font-bold text-sm ${scanResult.isSafe ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                {scanResult.isSafe ? 'No Prohibited Keywords Detected' : `Violation Flagged: ${scanResult.flags.join(', ')}`}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Asset Kanban/List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.values(AssetStatus).map(status => (
          <div key={status} className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{status.replace('_', ' ')}</span>
              <span className="bg-slate-100 px-2 py-0.5 rounded text-[10px] font-bold text-slate-500">
                {assets.filter(a => a.status === status).length}
              </span>
            </div>
            {assets.filter(a => a.status === status).map(asset => (
              <div key={asset.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2 rounded-lg ${asset.type === 'IMAGE' ? 'bg-blue-50 text-blue-600' : asset.type === 'VIDEO' ? 'bg-purple-50 text-purple-600' : 'bg-orange-50 text-orange-600'}`}>
                    <FileText size={18} />
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-slate-100 px-1.5 rounded text-slate-500">v{asset.version}</span>
                </div>
                <h4 className="font-bold text-slate-800 text-sm mb-1 leading-tight">{asset.title}</h4>
                <p className="text-[10px] text-slate-400 uppercase font-bold mb-4 tracking-tight">{asset.placementZone}</p>
                
                <div className="pt-3 border-t border-slate-50 flex gap-2">
                  {asset.status === AssetStatus.LIVE || asset.status === AssetStatus.APPROVED ? (
                    <button 
                      onClick={() => requestChange(asset.id)}
                      className="text-indigo-600 text-xs font-bold hover:underline flex items-center gap-1"
                    >
                      <RefreshCw size={12} /> Request Change
                    </button>
                  ) : (
                    <button className="text-slate-400 text-xs font-bold hover:text-slate-600 flex items-center gap-1">
                      Edit Draft
                    </button>
                  )}
                  <button className="ml-auto text-slate-300 hover:text-slate-600">
                    <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentSandbox;
