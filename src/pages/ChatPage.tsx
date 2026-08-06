import React, { useState, useEffect, useRef } from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { MagneticButton } from '../components/reactbits/MagneticButton';
import { ShinyText } from '../components/reactbits/ShinyText';
import { useAuth } from '../components/auth/AuthContext';
import { useToast } from '../components/origin/Toast';
import { ChatMessage } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, Cpu, ShieldCheck, Sparkles, CheckCircle2, Lock, Radio } from 'lucide-react';

const initialMessages: ChatMessage[] = [
  {
    id: 'msg-1',
    sender_id: 'bot-gemini',
    sender_name: 'Gemini Executive Coordinator Agent',
    sender_avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80',
    content: 'Greetings, Executive. I am your Gemini 2.5 Pro Executive Coordinator Agent (/server/agents/coordinatorAgent.js). All 5 Sub-Agent pipelines are standing by for procurement requisitions.',
    created_at: new Date(Date.now() - 60000).toISOString(),
    is_bot: true,
  },
  {
    id: 'msg-2',
    sender_id: 'usr_01h9x',
    sender_name: 'Alex Vance',
    sender_avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
    content: 'What is the current ZOPA discount range negotiated for the 12 NVIDIA H100 Workstation nodes?',
    created_at: new Date(Date.now() - 30000).toISOString(),
  },
  {
    id: 'msg-3',
    sender_id: 'bot-gemini',
    sender_name: 'Gemini Executive Coordinator Agent',
    sender_avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80',
    content: 'Sub-Agent 3A (Game-Theoretic Strategy) calculated a ZOPA range of $125k - $135k. Sub-Agent 3B successfully closed the counter-proposal at $129,500 ($12,500 savings, 8.8% discount). Awaiting your CFO HITL token sign-off to issue the PO to ERP.',
    created_at: new Date(Date.now() - 5000).toISOString(),
    is_bot: true,
  },
];

export const ChatPage: React.FC = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender_id: user?.id || 'usr_guest',
      sender_name: user?.name || 'Executive',
      sender_avatar: user?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
      content: input,
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let replyContent = '';
      const text = input.toLowerCase();

      if (text.includes('approve') || text.includes('po') || text.includes('token') || text.includes('sign')) {
        replyContent = 'CFO HITL Token verified! Executed Purchase Order PO-2026-849102. Transmitted to ERP database and compiled SHA-256 audit dossier.';
        showToast('CFO APPROVAL VERIFIED', 'PO-2026-849102 issued to ERP database.', 'success');
      } else if (text.includes('vendor') || text.includes('sourcing') || text.includes('risk')) {
        replyContent = 'Sub-Agent 2B screened Apex Hardware Global Solutions against OFAC and global watchlists (0 matches, risk score 0.02). Sub-Agent 2A confirmed 99.4% SLA delivery compliance.';
      } else {
        replyContent = `Received executive prompt: "${input}". Querying Gemini 2.5 Pro Coordinator Agent. Sub-agents 1A through 5B report all systems operational.`;
      }

      const botMsg: ChatMessage = {
        id: `msg-bot-${Date.now()}`,
        sender_id: 'bot-gemini',
        sender_name: 'Gemini Executive Coordinator Agent',
        sender_avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80',
        content: replyContent,
        created_at: new Date().toISOString(),
        is_bot: true,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1100);
  };

  return (
    <div className="min-h-screen pt-28 pb-16 px-6 max-w-7xl mx-auto flex gap-8 relative z-10">
      <Sidebar />

      <main className="flex-1 flex flex-col h-[calc(100vh-8rem)] glass-panel rounded-2xl border border-slate-800 overflow-hidden">
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-800 bg-slate-900/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                <ShinyText text="Gemini Executive Coordinator Agent" />
                <span className="px-2 py-0.5 text-[9px] font-mono rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                  GEMINI 2.5 PRO
                </span>
              </h2>
              <p className="text-[10px] font-mono text-slate-400">
                MODULE: /server/agents/coordinatorAgent.js
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
            <Radio className="w-4 h-4 animate-pulse" />
            <span>EXECUTIVE CHANNEL</span>
          </div>
        </div>

        {/* Messages Stream Container */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-950/40">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`flex gap-3 max-w-2xl ${msg.is_bot ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
              >
                <img
                  src={msg.sender_avatar}
                  alt={msg.sender_name}
                  className="w-8 h-8 rounded-full border border-slate-700 shrink-0"
                />
                <div>
                  <div className={`flex items-center gap-2 mb-1 ${msg.is_bot ? '' : 'justify-end'}`}>
                    <span className="text-xs font-mono font-medium text-slate-300">{msg.sender_name}</span>
                    <span className="text-[10px] font-mono text-slate-500">
                      {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <div
                    className={`p-4 rounded-2xl text-xs leading-relaxed ${
                      msg.is_bot
                        ? 'glass-panel text-slate-200 border-slate-800'
                        : 'bg-emerald-500 text-slate-950 font-medium shadow-neon-emerald'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 text-xs font-mono text-indigo-400"
            >
              <Sparkles className="w-4 h-4 animate-spin-slow" />
              <span>Gemini 2.5 Pro Agent processing executive query...</span>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-4 border-t border-slate-800 bg-slate-900/90 flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Gemini Coordinator Agent (e.g. 'Approve CFO token', 'Show vendor ZOPA')..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs font-mono text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
          <MagneticButton variant="emerald" type="submit" className="py-2.5 px-5 text-xs">
            <Send className="w-3.5 h-3.5" />
            <span>TRANSMIT</span>
          </MagneticButton>
        </form>
      </main>
    </div>
  );
};
