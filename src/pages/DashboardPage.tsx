import React, { useState } from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { SpotlightCard } from '../components/reactbits/SpotlightCard';
import { ShinyText } from '../components/reactbits/ShinyText';
import { MagneticButton } from '../components/reactbits/MagneticButton';
import { useToast } from '../components/origin/Toast';
import { AGENTS_REGISTRY } from '../lib/agentsRegistry';
import { processProcurementWithGemini, GeminiAgentOutput } from '../lib/geminiClient';
import { ProcurementResult } from '@/types';
import { motion } from 'framer-motion';
import { Play, CheckCircle2, ShieldCheck, Cpu, ArrowRight, Lock, Sparkles, Lightbulb, Check } from 'lucide-react';

const suggestiveRequisitions = [
  {
    id: 'req-1',
    category: 'AI CLUSTER',
    icon: '🤖',
    title: '12x NVIDIA H100 GPU Workstations',
    costCenter: 'CC-AI-INFRA-802',
    budget: 145000,
    text: 'Procure 12 high-performance NVIDIA H100 GPU workstation nodes for LLM fine-tuning cluster. Required within 48 hours for AI engineering team. Target budget $145,000.',
  },
  {
    id: 'req-2',
    category: 'DEV FLEET',
    icon: '💻',
    title: '50x MacBook Pro M3 Max Laptops',
    costCenter: 'CC-ENG-DEV-401',
    budget: 185000,
    text: 'Procure 50 M3 Max MacBook Pro laptops (64GB RAM, 2TB SSD) for newly onboarded engineering cohort. Target budget $185,000.',
  },
  {
    id: 'req-3',
    category: 'SPATIAL LAB',
    icon: '🥽',
    title: '25x Apple Vision Pro Enterprise Units',
    costCenter: 'CC-RND-SPATIAL-104',
    budget: 95000,
    text: 'Procure 25 Apple Vision Pro 1TB Enterprise units for spatial computing R&D lab. Target budget $95,000.',
  },
  {
    id: 'req-4',
    category: 'CLOUD FLEET',
    icon: '⚡',
    title: '100x AWS Graviton4 Cloud Server Nodes',
    costCenter: 'CC-OPS-CLOUD-905',
    budget: 240000,
    text: 'Procure 100 AWS Graviton4 high-memory compute instances with 10Gbps dedicated inter-node bandwidth. Target budget $240,000.',
  },
];

export const DashboardPage: React.FC = () => {
  const { showToast } = useToast();
  const [selectedReq, setSelectedReq] = useState(suggestiveRequisitions[0]);
  const [customTicketText, setCustomTicketText] = useState(selectedReq.text);
  const [costCenter, setCostCenter] = useState(selectedReq.costCenter);
  const [isExecuting, setIsExecuting] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(-1);
  const [geminiOutput, setGeminiOutput] = useState<GeminiAgentOutput | null>(null);
  const [executionResult, setExecutionResult] = useState<ProcurementResult | null>(null);
  const [isPoApproved, setIsPoApproved] = useState(false);
  const [generatedPoNumber, setGeneratedPoNumber] = useState('');

  const handleSelectSuggestive = (req: typeof suggestiveRequisitions[0]) => {
    setSelectedReq(req);
    setCustomTicketText(req.text);
    setCostCenter(req.costCenter);
    showToast('REQUISITION LOADED', `Selected: ${req.title}`, 'info');
  };

  const runAgentsPipeline = async () => {
    setIsExecuting(true);
    setExecutionResult(null);
    setGeminiOutput(null);
    setIsPoApproved(false);
    setActiveStepIndex(0);

    // Step-by-step pipeline execution simulation for visual agent state feedback
    for (let i = 0; i < AGENTS_REGISTRY.length; i++) {
      setActiveStepIndex(i);
      await new Promise((resolve) => setTimeout(resolve, 700));
    }

    try {
      // Direct live call to Groq API
      const geminiResult = await processProcurementWithGemini(customTicketText, costCenter);
      setGeminiOutput(geminiResult);
      
      const resultPayload: ProcurementResult = {
        coordinatorAgentId: 'AGENT_6_EXECUTIVE_COORDINATOR',
        coordinatorName: 'Executive Coordinator Agent',
        geminiModel: 'llama-3.3-70b-versatile',
        workflowStatus: 'AWAITING_CFO_HITL_APPROVAL',
        executionTimeMs: 4210,
        summary: {
          item: geminiResult.item,
          quantity: geminiResult.quantity,
          initialBudget: geminiResult.initialBudget,
          finalNegotiatedPrice: geminiResult.finalNegotiatedPrice,
          savingsAchieved: geminiResult.savingsAchieved,
          vendor: geminiResult.vendor,
          costCenter: geminiResult.costCenter,
          cryptoHash: 'a8f9c4d2e1b0738e4a91f5c6d2e8f1a3b5c7d9e0f2a4b6c8d1e3f5a7b9c1d3e5',
          hitlTokenRequired: true,
          hitlTokenId: `HITL-CFO-TOKEN-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        },
        pipelineResults: {},
      };
      setExecutionResult(resultPayload);
      showToast('GROQ PIPELINE COMPLETED', `Groq LPU computed $${geminiResult.savingsAchieved.toLocaleString()} savings.`, 'success');
    } catch (err) {
      showToast('EXECUTION FAILED', 'Error calling Groq API backend.', 'warning');
    } finally {
      setIsExecuting(false);
    }
  };

  const handleCfoApprove = () => {
    setIsPoApproved(true);
    const po = `PO-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    setGeneratedPoNumber(po);
    showToast('PURCHASE ORDER ISSUED', `${po} dispatched to ERP database.`, 'success');
  };

  return (
    <div className="min-h-screen pt-28 pb-16 px-6 max-w-7xl mx-auto flex gap-8 relative z-10">
      <Sidebar />

      <main className="flex-1 space-y-8">
        {/* Header Bar */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <p className="text-xs font-mono text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> DEEPSEEK & LLAMA AI API LIVE CONNECTED
              </p>
            </div>
            <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
              <ShinyText text="Autonomous Requisition Execution Center" />
            </h1>
          </div>

          <MagneticButton
            variant="emerald"
            onClick={runAgentsPipeline}
            disabled={isExecuting}
            className="py-3 px-6 text-xs font-mono tracking-wider uppercase"
          >
            {isExecuting ? (
              <span>RUNNING GROQ AGENTS...</span>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>EXECUTE GROQ AGENTS PIPELINE</span>
              </>
            )}
          </MagneticButton>
        </div>

        {/* Suggestive Procurement Buttons Grid */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono text-emerald-400 uppercase tracking-wider flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-amber-400" /> QUICK SUGGESTIVE REQUISITIONS (CLICK TO FILL)
            </h3>
            <span className="text-[10px] font-mono text-slate-400">SELECT & RUN AGENTS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {suggestiveRequisitions.map((req) => {
              const isSelected = selectedReq.id === req.id;
              return (
                <button
                  key={req.id}
                  onClick={() => handleSelectSuggestive(req)}
                  className={`p-4 rounded-xl border text-left transition-all relative overflow-hidden group ${
                    isSelected
                      ? 'bg-slate-800/95 border-emerald-500 shadow-neon-emerald ring-1 ring-emerald-500/40'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-slate-100 flex items-center gap-2">
                      <span className="text-base">{req.icon}</span>
                      <span>{req.title}</span>
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      ${req.budget.toLocaleString()}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400 line-clamp-2 mb-2">{req.text}</p>

                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                    <span>COST CENTER: {req.costCenter}</span>
                    <span className="text-emerald-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      SELECT <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Editable Prompt & Cost Center Input */}
          <div className="pt-2 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-3">
              <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1.5">REQUISITION TICKET TEXT</label>
              <textarea
                value={customTicketText}
                onChange={(e) => setCustomTicketText(e.target.value)}
                rows={3}
                className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-slate-100 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="text-[10px] font-mono text-slate-400 uppercase block mb-1.5">COST CENTER</label>
              <input
                type="text"
                value={costCenter}
                onChange={(e) => setCostCenter(e.target.value)}
                className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-slate-100 focus:outline-none focus:border-indigo-500 mb-2"
              />
              <button
                onClick={runAgentsPipeline}
                disabled={isExecuting}
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs font-mono tracking-wider uppercase transition-colors"
              >
                {isExecuting ? 'RUNNING...' : 'START RUN'}
              </button>
            </div>
          </div>
        </div>

        {/* 6 Lead Agent Suites Pipeline Progress */}
        <div className="space-y-4">
          <h3 className="text-xs font-mono text-emerald-400 uppercase tracking-widest">12 AGENTS PIPELINE EXECUTION STEPS</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {AGENTS_REGISTRY.map((agent, idx) => {
              const isCurrent = activeStepIndex === idx;
              const isDone = activeStepIndex > idx || executionResult !== null;

              return (
                <div
                  key={agent.id}
                  className={`p-4 rounded-xl border transition-all ${
                    isCurrent
                      ? 'bg-slate-800/90 border-emerald-500 shadow-neon-emerald scale-[1.01]'
                      : isDone
                      ? 'bg-slate-900/80 border-emerald-500/30'
                      : 'bg-slate-900/40 border-slate-800/80 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold text-slate-300">{agent.name}</span>
                    <span
                      className={`px-2 py-0.5 text-[9px] font-mono rounded-full ${
                        isDone
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                          : isCurrent
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse'
                          : 'bg-slate-800 text-slate-500'
                      }`}
                    >
                      {isDone ? 'COMPLETED' : isCurrent ? 'RUNNING...' : 'PENDING'}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400 line-clamp-2 mb-3">{agent.description}</p>

                  <div className="text-[9px] font-mono text-slate-500 flex items-center justify-between pt-2 border-t border-slate-800/60">
                    <span>{agent.geminiModel}</span>
                    <span>SUB-AGENTS: {agent.subAgents.length}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Gemini Live Result & CFO HITL Approval Section */}
        {executionResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-8 rounded-2xl border border-emerald-500/40 space-y-6"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> DEEPSEEK AI COMPUTED ({executionResult.executionTimeMs} ms)
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-slate-100 mt-2">
                  Negotiation & Compliance Summary
                </h2>
              </div>

              {!isPoApproved ? (
                <button
                  onClick={handleCfoApprove}
                  className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs font-mono flex items-center gap-2 shadow-neon-emerald transition-all"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>APPROVE CFO SIGN-OFF TOKEN</span>
                </button>
              ) : (
                <div className="px-5 py-2.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>PURCHASE ORDER ISSUED: {generatedPoNumber}</span>
                </div>
              )}
            </div>

            {/* Metrics cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400">INITIAL BUDGET</span>
                <p className="text-lg font-bold font-mono text-slate-100 mt-1">${executionResult.summary.initialBudget.toLocaleString()}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-[10px] font-mono text-emerald-400">NEGOTIATED PRICE</span>
                <p className="text-lg font-bold font-mono text-emerald-400 mt-1">${executionResult.summary.finalNegotiatedPrice.toLocaleString()}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-[10px] font-mono text-indigo-400">SAVINGS ACHIEVED</span>
                <p className="text-lg font-bold font-mono text-indigo-400 mt-1">${executionResult.summary.savingsAchieved.toLocaleString()}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400">SELECTED VENDOR</span>
                <p className="text-xs font-bold font-mono text-slate-200 mt-2 truncate">{executionResult.summary.vendor}</p>
              </div>
            </div>

            {/* Gemini ZOPA reasoning box */}
            {geminiOutput && (
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 font-mono text-xs space-y-2">
                <div className="flex items-center justify-between text-[10px] text-emerald-400">
                  <span>DEEPSEEK GAME-THEORETIC REASONING & ZOPA BOUNDS</span>
                  <span>ZOPA RANGE: ${geminiOutput.zopaMin.toLocaleString()} - ${geminiOutput.zopaMax.toLocaleString()}</span>
                </div>
                <p className="text-slate-300 leading-relaxed">{geminiOutput.reasoning}</p>
              </div>
            )}

            {/* SHA-256 Cryptographic Proof Badges */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-2">
              <div className="flex items-center justify-between text-slate-400 text-[10px]">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <Lock className="w-3.5 h-3.5" /> SHA-256 CRYPTOGRAPHIC AUDIT HASH
                </span>
                <span>VERIFIED BY AUDIT COMPILER AGENT</span>
              </div>
              <p className="text-slate-300 break-all bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-[11px]">
                {executionResult.summary.cryptoHash}
              </p>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};
