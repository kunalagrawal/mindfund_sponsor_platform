
import React, { useState } from 'react';
import { Sponsor, SponsorStatus } from '../types';
import { CheckCircle2, Lock, Landmark, Briefcase, FileSignature, AlertCircle } from 'lucide-react';
import { verifySponsorIndustry } from '../services/geminiService';

const Onboarding: React.FC<{ sponsor: Sponsor, setSponsor: (s: Sponsor) => void }> = ({ sponsor, setSponsor }) => {
  const [step, setStep] = useState(1);
  const [isVerifying, setIsVerifying] = useState(false);
  const [industryError, setIndustryError] = useState<string | null>(null);

  const steps = [
    { id: 1, title: 'Entity Identity', icon: Landmark, status: sponsor.status !== SponsorStatus.PENDING_IDENTITY ? 'complete' : 'active' },
    { id: 2, title: 'Category Declaration', icon: Briefcase, status: sponsor.status === SponsorStatus.PENDING_CONTRACT || sponsor.status === SponsorStatus.ACTIVE ? 'complete' : step === 2 ? 'active' : 'locked' },
    { id: 3, title: 'Contract Execution', icon: FileSignature, status: sponsor.status === SponsorStatus.ACTIVE ? 'complete' : step === 3 ? 'active' : 'locked' },
  ];

  const handleIdentitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    setTimeout(() => {
      setSponsor({ ...sponsor, status: SponsorStatus.PENDING_CATEGORY });
      setStep(2);
      setIsVerifying(false);
    }, 1500);
  };

  const handleIndustryCheck = async (industry: string) => {
    setIsVerifying(true);
    setIndustryError(null);
    const result = await verifySponsorIndustry(industry);
    if (result.isAllowed) {
      setSponsor({ ...sponsor, industry, status: SponsorStatus.PENDING_CONTRACT });
      setStep(3);
    } else {
      setIndustryError(result.reason || "Category violates institutional policy.");
    }
    setIsVerifying(false);
  };

  const handleSignContract = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setSponsor({ ...sponsor, status: SponsorStatus.ACTIVE, contractSigned: true });
      setIsVerifying(false);
    }, 2000);
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-slate-900">Sponsor Verification</h1>
        <p className="text-slate-500 mt-2">MindFund requires multi-stage compliance clearing before any commercial surface is exposed.</p>
      </div>

      {/* Progress Wizard */}
      <div className="flex justify-between items-center mb-12 relative">
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -z-10" />
        {steps.map((s, idx) => (
          <div key={s.id} className="flex flex-col items-center bg-slate-50 px-4">
            <div className={`
              w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all
              ${s.status === 'complete' ? 'bg-indigo-600 border-indigo-600 text-white' : 
                s.status === 'active' ? 'bg-white border-indigo-600 text-indigo-600 shadow-md' : 
                'bg-slate-100 border-slate-200 text-slate-400'}
            `}>
              {s.status === 'complete' ? <CheckCircle2 size={24} /> : s.status === 'locked' ? <Lock size={20} /> : <s.icon size={24} />}
            </div>
            <span className={`text-xs font-bold mt-2 uppercase tracking-wider ${s.status === 'active' ? 'text-indigo-600' : 'text-slate-400'}`}>
              {s.title}
            </span>
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm min-h-[400px]">
        {step === 1 && (
          <form onSubmit={handleIdentitySubmit} className="space-y-6">
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex gap-4 text-indigo-800">
              <Landmark size={24} className="flex-shrink-0" />
              <div>
                <p className="font-bold">SP-1.1 Identity Verification</p>
                <p className="text-sm">Legal identity must be cross-referenced with federal business registries.</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Legal Business Name</label>
              <input 
                defaultValue={sponsor.legalName}
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Tax ID / EIN</label>
              <input 
                defaultValue={sponsor.taxId}
                required
                placeholder="XX-XXXXXXX"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>
            <button 
              disabled={isVerifying}
              className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
            >
              {isVerifying ? 'Scanning Registry...' : 'Submit for KYB Check'}
            </button>
          </form>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex gap-4 text-indigo-800">
              <Briefcase size={24} className="flex-shrink-0" />
              <div>
                <p className="font-bold">SP-1.3 Category Declaration</p>
                <p className="text-sm">Participation is strictly controlled by industry category to ensure institutional alignment.</p>
              </div>
            </div>
            
            {industryError && (
              <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex gap-3 text-red-700 animate-pulse">
                <AlertCircle size={20} />
                <p className="text-sm font-bold">{industryError}</p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              {['Financial Services', 'Technology', 'Health & Wellness', 'Consumer Goods', 'Gambling', 'Predatory Lending'].map(cat => (
                <button
                  key={cat}
                  onClick={() => handleIndustryCheck(cat)}
                  disabled={isVerifying}
                  className={`
                    p-6 border-2 rounded-2xl text-left transition-all group
                    ${sponsor.industry === cat ? 'border-indigo-600 bg-indigo-50' : 'border-slate-100 hover:border-indigo-200'}
                  `}
                >
                  <span className={`font-bold block ${sponsor.industry === cat ? 'text-indigo-900' : 'text-slate-700'}`}>{cat}</span>
                  <span className="text-xs text-slate-400 group-hover:text-indigo-400">Select for Review</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
             <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex gap-4 text-indigo-800">
              <FileSignature size={24} className="flex-shrink-0" />
              <div>
                <p className="font-bold">SP-1.4 Agreement Execution</p>
                <p className="text-sm">Final activation is blocked until legal agreements are digitally signed.</p>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl p-8 bg-slate-50 text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-200 text-indigo-600">
                <FileSignature size={32} />
              </div>
              <h3 className="font-bold text-slate-900 text-xl mb-2">Ready for Signature</h3>
              <p className="text-slate-500 text-sm mb-6 max-w-sm mx-auto">Master Sponsorship Agreement v2.1 (MindFund Platform Terminology Compliant)</p>
              
              <button 
                onClick={handleSignContract}
                disabled={isVerifying || sponsor.status === SponsorStatus.ACTIVE}
                className={`
                  px-8 py-4 rounded-xl font-bold transition-all
                  ${sponsor.status === SponsorStatus.ACTIVE ? 'bg-green-600 text-white cursor-default' : 'bg-indigo-600 text-white hover:bg-indigo-700'}
                `}
              >
                {sponsor.status === SponsorStatus.ACTIVE ? 'Activated Successfully' : 'Sign & Activate Account'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
