import React from 'react';
import { Cpu, Github, Twitter, Disc as Discord, ArrowRight } from 'lucide-react';
import { DecryptedText } from '../reactbits/DecryptedText';

export const Footer: React.FC = () => {
  return (
    <footer className="relative border-t border-slate-800/80 bg-slate-950/80 backdrop-blur-xl pt-16 pb-12 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/20 border border-emerald-500/30">
              <Cpu className="w-5 h-5 text-emerald-400" />
            </div>
            <span className="font-mono text-lg font-bold text-slate-100">PROCURE AI</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Autonomous enterprise procurement & sourcing platform powered by 12 specialized autonomous AI Agents with game-theoretic ZOPA counter-offers and SHA-256 cryptographic audit proofs.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-emerald-400 transition-colors">
              <Github className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-emerald-400 transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-emerald-400 transition-colors">
              <Discord className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-4">12 AI AGENTS</h4>
          <ul className="space-y-2.5 text-xs text-slate-400 font-mono">
            <li><a href="#" className="hover:text-slate-200 transition-colors">Requirement Parser Agent</a></li>
            <li><a href="#" className="hover:text-slate-200 transition-colors">Vendor Sourcing Agent</a></li>
            <li><a href="#" className="hover:text-slate-200 transition-colors">Negotiation Agent</a></li>
            <li><a href="#" className="hover:text-slate-200 transition-colors">Compliance & Fraud Agent</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-4">AGENT STACK</h4>
          <ul className="space-y-2.5 text-xs text-slate-400 font-mono">
            <li><a href="#" className="hover:text-slate-200 transition-colors">Executive Coordinator</a></li>
            <li><a href="#" className="hover:text-slate-200 transition-colors">ZOPA Negotiation Engine</a></li>
            <li><a href="#" className="hover:text-slate-200 transition-colors">Audit Dossier Compiler</a></li>
            <li><a href="#" className="hover:text-slate-200 transition-colors">FCPA Compliance Scanner</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-4">ENTERPRISE UPDATES</h4>
          <p className="text-xs text-slate-400 mb-3">Subscribe to real-time procurement digests and agent telemetry logs.</p>
          <div className="flex items-center gap-2">
            <input
              type="email"
              placeholder="cfo@procure-ai.io"
              className="px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 flex-1"
            />
            <button className="p-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg transition-colors">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800/60 flex flex-col md:flex-row items-center justify-between text-xs font-mono text-slate-500 gap-4">
        <span>© 2026 PROCURE AI PLATFORM INC. ALL RIGHTS RESERVED.</span>
        <div className="flex items-center gap-2 text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <DecryptedText text="12 AI AGENTS ONLINE" />
        </div>
      </div>
    </footer>
  );
};
