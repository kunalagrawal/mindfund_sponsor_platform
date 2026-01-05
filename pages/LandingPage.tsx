
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Zap, 
  Lock, 
  BarChart3, 
  ArrowRight, 
  CheckCircle,
  Globe,
  Database,
  Users
} from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="bg-white selection:bg-indigo-100 selection:text-indigo-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200">M</div>
            <div className="flex flex-col">
              <span className="font-bold text-slate-900 leading-none text-lg">MindFund</span>
              <span className="text-[10px] text-indigo-600 font-bold tracking-[0.2em] uppercase">Sponsor System</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
            <a href="#governance" className="hover:text-indigo-600 transition-colors">Governance</a>
            <a href="#security" className="hover:text-indigo-600 transition-colors">Security</a>
          </div>
          <Link 
            to="/portal" 
            className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-slate-800 transition-all hover:shadow-xl hover:shadow-slate-200"
          >
            Access Portal
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-4 py-1.5 rounded-full text-indigo-700 text-sm font-bold mb-8 animate-fade-in">
            <ShieldCheck size={16} />
            <span>ISO 27001 & SOC2 Compliant Ecosystem</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight leading-[1.1]">
            The Gateway to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
              Purpose-Driven
            </span> Sponsorship
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            A high-security commercial sandbox for sponsors to engage with institutions under strict regulatory governance and privacy-first data protocols.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/portal" 
              className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 group shadow-2xl shadow-indigo-200"
            >
              Enter Sponsor Portal <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="w-full sm:w-auto bg-white text-slate-600 border border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all">
              Institutional Documentation
            </button>
          </div>

          {/* Abstract Portal Preview */}
          <div className="mt-20 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10" />
            <div className="bg-slate-900 rounded-3xl p-4 shadow-2xl shadow-indigo-100 max-w-5xl mx-auto border border-slate-800 transform rotate-1">
               <div className="bg-slate-800 rounded-2xl h-96 w-full flex items-center justify-center overflow-hidden">
                 <div className="grid grid-cols-4 gap-4 p-8 w-full h-full opacity-40">
                   {[...Array(12)].map((_, i) => (
                     <div key={i} className="bg-slate-700 rounded-xl animate-pulse" />
                   ))}
                 </div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl text-white text-center max-w-md">
                      <Lock size={48} className="mx-auto mb-4 text-indigo-400" />
                      <h3 className="text-2xl font-bold mb-2">Zero-Trust Environment</h3>
                      <p className="text-slate-300 text-sm">Commercial actions are blocked until explicit verification and legal clearing.</p>
                    </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-[0.3em] mb-10">Trusted by Tier-1 Institutions</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale">
             <div className="font-bold text-2xl tracking-tighter text-slate-900">UNIVERSITY.EDU</div>
             <div className="font-bold text-2xl tracking-tighter text-slate-900">GLOBAL.CORP</div>
             <div className="font-bold text-2xl tracking-tighter text-slate-900">FINTECH.ALLIANCE</div>
             <div className="font-bold text-2xl tracking-tighter text-slate-900">EDU.PARTNERS</div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">Enterprise Governance at Scale</h2>
            <p className="text-slate-500 max-w-xl mx-auto font-medium">Built for the modern commercial entity, MindFund SP manages the complex intersection of institutional policy and commercial interest.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Compliance Gate",
                desc: "Sequential verification wizard including identity (KYB), industry screening, and contract execution (SP-1.0)."
              },
              {
                icon: Users,
                title: "Authority Matrix",
                desc: "Granular control over representatives with mandatory segregation of duties (SP-2.4)."
              },
              {
                icon: Zap,
                title: "Content Sandbox",
                desc: "AI-powered policy scanning and version locking for all brand assets (SP-3.0)."
              },
              {
                icon: Database,
                title: "Privacy Vault",
                desc: "Purpose-bound data leasing with automated retention timers and student PII protection (SP-4.0)."
              },
              {
                icon: BarChart3,
                title: "WORM Audit Logs",
                desc: "Immutable activity tracking ensuring every commercial action is cryptographically attributed (SP-6.3)."
              },
              {
                icon: Globe,
                title: "Global Scalability",
                desc: "Multi-institutional deployment support with local regulatory policy overrides."
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200 hover:border-indigo-200 transition-all hover:shadow-2xl hover:shadow-indigo-50 group">
                <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="governance" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 text-white flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
              <span className="text-indigo-400 font-bold text-sm tracking-widest uppercase mb-4 block">Our Philosophy</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight leading-tight">Deny-by-Default Architecture</h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                Most platforms fix security after the breach. We built MindFund to be fundamentally inert. No sponsor access is valid until explicitly verified, authorized, and contractually bound.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-indigo-500" size={20} />
                  <span className="font-semibold">Institutional Policy Primacy</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-indigo-500" size={20} />
                  <span className="font-semibold">Zero Anonymous Commercial Actors</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-indigo-500" size={20} />
                  <span className="font-semibold">Purpose-Bound Data Usage Only</span>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full max-w-sm">
               <div className="bg-gradient-to-br from-indigo-500 to-violet-700 rounded-3xl p-8 aspect-square flex items-center justify-center shadow-2xl shadow-indigo-500/20">
                 <Lock size={120} strokeWidth={1.5} />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
               <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">M</div>
                <span className="font-bold text-slate-900 text-xl tracking-tight">MindFund</span>
              </div>
              <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
                The leading governance layer for academic and commercial partnerships. Secure, compliant, and mission-aligned.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Platform</h4>
              <ul className="space-y-4 text-sm font-medium text-slate-500">
                <li><a href="#" className="hover:text-indigo-600">Onboarding Flow</a></li>
                <li><a href="#" className="hover:text-indigo-600">Compliance Specs</a></li>
                <li><a href="#" className="hover:text-indigo-600">Privacy Standards</a></li>
                <li><a href="#" className="hover:text-indigo-600">API Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Company</h4>
              <ul className="space-y-4 text-sm font-medium text-slate-500">
                <li><a href="#" className="hover:text-indigo-600">About Us</a></li>
                <li><a href="#" className="hover:text-indigo-600">Sustainability</a></li>
                <li><a href="#" className="hover:text-indigo-600">Legal & Privacy</a></li>
                <li><a href="#" className="hover:text-indigo-600">Security Center</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">© 2024 MindFund Inc. All rights reserved. SOC2 Type II Certified.</p>
            <div className="flex gap-6 text-slate-400">
               <span className="hover:text-indigo-600 cursor-pointer">Twitter</span>
               <span className="hover:text-indigo-600 cursor-pointer">LinkedIn</span>
               <span className="hover:text-indigo-600 cursor-pointer">Security Portal</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
