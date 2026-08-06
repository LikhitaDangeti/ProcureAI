import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SplitText } from '../components/reactbits/SplitText';
import { MagneticButton } from '../components/reactbits/MagneticButton';
import { ShinyText } from '../components/reactbits/ShinyText';
import { SpotlightCard } from '../components/reactbits/SpotlightCard';
import { AGENTS_REGISTRY } from '../lib/agentsRegistry';
import { ArrowRight, Sparkles, Cpu, ShieldCheck, Zap, Layers, CheckCircle2, Lock, DollarSign } from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="relative min-h-screen pt-28 pb-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 pt-12 pb-20 z-10 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-emerald-500/30 text-emerald-300 text-xs font-mono mb-6 shadow-neon-emerald">
            <Cpu className="w-3.5 h-3.5 text-emerald-400" />
            <span>AUTONOMOUS PROCUREMENT PLATFORM // DEEPSEEK-V3 & LLAMA 3.1</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-100 tracking-tight leading-[1.15] mb-6">
            Autonomous Enterprise Procurement Powered by{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400">
              12 DeepSeek AI Agents
            </span>
          </h1>

          <p className="text-base md:text-lg text-slate-300 mb-10 leading-relaxed max-w-2xl mx-auto font-light">
            Automate Jira/ServiceNow requisition parsing, vendor sanctions screening, game-theoretic price negotiations, fraud detection, and cryptographic audit proofs.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/dashboard">
              <MagneticButton variant="emerald" className="py-4 px-8 text-sm">
                <Sparkles className="w-4 h-4" />
                <ShinyText text="Execute Requisition Pipeline" />
                <ArrowRight className="w-4 h-4 ml-1" />
              </MagneticButton>
            </Link>
            <Link to="/agents">
              <MagneticButton variant="glass" className="py-4 px-8 text-sm">
                <Layers className="w-4 h-4 text-emerald-400" />
                View 12 Agents Architecture
              </MagneticButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Metrics Banner */}
      <section className="relative max-w-7xl mx-auto px-6 py-10 z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: 'COST SAVINGS', value: '8.8% - 15%', sub: 'Game-Theoretic ZOPA Negotiation' },
            { label: 'PROCESSING TIME', value: '< 4.2 Seconds', sub: 'From Requisition to PO Issuance' },
            { label: 'COMPLIANCE CLEARANCE', value: '100%', sub: 'FCPA, GDPR & OFAC Sanctions' },
            { label: 'AUDIT PROOF', value: 'SHA-256', sub: 'Cryptographic PDF Dossier' },
          ].map((stat, i) => (
            <div key={i} className="glass-panel p-6 rounded-2xl border border-slate-800/80">
              <p className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <h3 className="text-2xl md:text-3xl font-extrabold font-mono text-slate-100 mb-1">{stat.value}</h3>
              <p className="text-xs text-slate-400">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6 Lead Agents & 10 Sub-Agents Architecture Showcase */}
      <section className="relative max-w-7xl mx-auto px-6 py-16 z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-2">AUTONOMOUS MULTI-AGENT PIPELINE</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 tracking-tight">
            How the 6 Lead Agents & 10 Sub-Agents Work
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AGENTS_REGISTRY.map((agent) => (
            <SpotlightCard
              key={agent.id}
              spotlightColor="rgba(16, 185, 129, 0.14)"
              className="p-6 border-slate-800/80 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold text-emerald-400 uppercase">{agent.id}</span>
                  <span className="px-2 py-0.5 text-[9px] font-mono rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {agent.geminiModel}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-100 mb-2">{agent.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">{agent.description}</p>

                {agent.subAgents.length > 0 && (
                  <div className="space-y-2 pt-3 border-t border-slate-800/60">
                    {agent.subAgents.map((sub) => (
                      <div key={sub.id} className="text-[11px] font-mono text-slate-300 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span className="truncate">{sub.name.split(':')[1] || sub.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </div>
  );
};
