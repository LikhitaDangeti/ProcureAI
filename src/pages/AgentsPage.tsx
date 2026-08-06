import React from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { SpotlightCard } from '../components/reactbits/SpotlightCard';
import { ShinyText } from '../components/reactbits/ShinyText';
import { AGENTS_REGISTRY } from '../lib/agentsRegistry';
import { Cpu, ShieldCheck, Zap, Layers, FileCode, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AgentsPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-28 pb-16 px-6 max-w-7xl mx-auto flex gap-8 relative z-10">
      <Sidebar />

      <main className="flex-1 space-y-8">
        {/* Header */}
        <div className="glass-panel p-8 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                12 AUTONOMOUS AGENTS ARCHITECTURE
              </span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-100 mb-2">
              <ShinyText text="6 Lead Agents & 10 Sub-Agents Suite" />
            </h1>
            <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
              Powered by Google Gemini 2.5 Pro & Flash models. Each agent handles a specialized phase of the procurement workflow with strict Zod schemas and SHA-256 cryptographic audit trails.
            </p>
          </div>

          <Link to="/dashboard">
            <button className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold rounded-xl text-xs font-mono flex items-center gap-2 shadow-neon-emerald transition-all">
              <span>TEST AGENTS PIPELINE</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>

        {/* Lead Agents & Sub-Agents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {AGENTS_REGISTRY.map((agent) => (
            <SpotlightCard
              key={agent.id}
              spotlightColor="rgba(16, 185, 129, 0.14)"
              className="p-6 border-slate-800/90 flex flex-col justify-between"
            >
              <div>
                {/* Agent Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 text-xs font-mono font-bold rounded-lg bg-slate-800 text-emerald-300 border border-slate-700">
                    {agent.name}
                  </span>
                  <span className="px-2.5 py-1 text-[10px] font-mono rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {agent.geminiModel}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 mb-3">
                  <FileCode className="w-3.5 h-3.5 text-slate-500" />
                  <span>{agent.fileRef}</span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-6">{agent.description}</p>

                {/* Sub-Agents List */}
                {agent.subAgents.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-slate-800/80">
                    <p className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">SUB-AGENTS ({agent.subAgents.length})</p>
                    {agent.subAgents.map((sub) => (
                      <div key={sub.id} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-mono font-semibold text-slate-200">{sub.name}</span>
                          <span className="text-[9px] font-mono text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> READY
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-normal">{sub.description}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span>STATUS: OPERATIONAL</span>
                <span className="text-emerald-400">GEMINI API READY</span>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </main>
    </div>
  );
};
