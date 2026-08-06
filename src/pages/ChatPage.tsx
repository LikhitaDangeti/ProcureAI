import React, { useState, useEffect, useRef } from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { MagneticButton } from '../components/reactbits/MagneticButton';
import { ShinyText } from '../components/reactbits/ShinyText';
import { useAuth } from '../components/auth/AuthContext';
import { useToast } from '../components/origin/Toast';
import { chatWithGemini, testGeminiConnection } from '../lib/geminiClient';
import { ChatMessage } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, Sparkles, Radio, Zap, ShieldCheck, DollarSign, FileText, TrendingDown, Wifi, WifiOff } from 'lucide-react';
import { ThinkingOrb } from 'thinking-orbs';

const suggestivePrompts = [
  { icon: <DollarSign className="w-3.5 h-3.5" />, label: 'ZOPA Pricing', text: 'What is the optimal ZOPA discount range for procuring 12 NVIDIA H100 workstations at $145,000 budget?' },
  { icon: <ShieldCheck className="w-3.5 h-3.5" />, label: 'Vendor Risk', text: 'Run a vendor risk assessment on Apex Hardware Global Solutions — check OFAC sanctions, SLA compliance, and delivery history.' },
  { icon: <TrendingDown className="w-3.5 h-3.5" />, label: 'Cost Savings', text: 'Analyze potential cost savings for a fleet of 50 MacBook Pro M3 Max laptops. Current market price is $3,700 each.' },
  { icon: <FileText className="w-3.5 h-3.5" />, label: 'Compliance', text: 'Check FCPA anti-bribery compliance for a $240,000 cloud infrastructure purchase from an overseas vendor.' },
  { icon: <Zap className="w-3.5 h-3.5" />, label: 'Approve PO', text: 'Generate a purchase order for 25 Apple Vision Pro units at $95,000 with CFO sign-off token.' },
  { icon: <Bot className="w-3.5 h-3.5" />, label: 'Agent Status', text: 'Show the current status of all 6 lead agents and 10 sub-agents in the procurement pipeline.' },
];

export const ChatPage: React.FC = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [aiStatus, setAiStatus] = useState<'checking' | 'connected' | 'disconnected'>('checking');
  const [activeModel, setActiveModel] = useState<string>('Local Simulation');
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Test Gemini connection on mount
  useEffect(() => {
    const checkConnection = async () => {
      setAiStatus('checking');
      const result = await testGeminiConnection();
      setAiStatus(result.connected ? 'connected' : 'disconnected');
      if (result.connected && result.model) {
        setActiveModel(result.model);
      }

      // Add initial system message based on connection status
      const welcomeMsg: ChatMessage = {
        id: 'msg-welcome',
        sender_id: 'bot-gemini',
        sender_name: 'Procure AI Coordinator Agent',
        sender_avatar: '',
        content: result.connected
          ? `✅ AI Client connected successfully (model: ${result.model}). I'm your Procure AI Executive Coordinator Agent. I supervise 6 Lead Agents & 10 Sub-Agents for autonomous procurement. Ask me anything about vendor sourcing, ZOPA pricing, compliance, or purchase orders.`
          : `⚠️ AI Client not connected: ${result.error || 'No API key found'}. Add a valid GROQ_API_KEY to your .env file. I'll still respond with simulated data in the meantime.`,
        created_at: new Date().toISOString(),
        is_bot: true,
      };
      setMessages([welcomeMsg]);

      if (result.connected) {
        showToast('AI CLIENT CONNECTED', `Live model: ${result.model}`, 'success');
      } else {
        showToast('AI CLIENT OFFLINE', result.error || 'No API key configured', 'warning');
      }
    };
    checkConnection();
  }, []);

  const sendMessage = async (messageText: string) => {
    if (!messageText.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender_id: user?.id || 'usr_guest',
      sender_name: user?.name || 'Executive',
      sender_avatar: user?.avatarUrl || '',
      content: messageText,
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await chatWithGemini(messageText);

      const botMsg: ChatMessage = {
        id: `msg-bot-${Date.now()}`,
        sender_id: 'bot-gemini',
        sender_name: 'Procure AI Coordinator Agent',
        sender_avatar: '',
        content: response,
        created_at: new Date().toISOString(),
        is_bot: true,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const errorMsg: ChatMessage = {
        id: `msg-err-${Date.now()}`,
        sender_id: 'bot-gemini',
        sender_name: 'Procure AI Coordinator Agent',
        sender_avatar: '',
        content: `❌ Error communicating with Gemini API. Please check your API key and try again.`,
        created_at: new Date().toISOString(),
        is_bot: true,
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleSuggestiveClick = (promptText: string) => {
    sendMessage(promptText);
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
                <ShinyText text="Procure AI Coordinator Agent" />
                <span className="px-2 py-0.5 text-[9px] font-mono rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                  {activeModel === 'Local Simulation' ? 'SIMULATION' : activeModel.replace(' (via Groq LPU)', '').toUpperCase()}
                </span>
              </h2>
              <p className="text-[10px] font-mono text-slate-400">
                6 Lead Agents • 10 Sub-Agents • {activeModel}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono">
            {aiStatus === 'connected' ? (
              <span className="flex items-center gap-1.5 text-emerald-400">
                <Wifi className="w-4 h-4" />
                <span>AI LIVE</span>
              </span>
            ) : aiStatus === 'disconnected' ? (
              <span className="flex items-center gap-1.5 text-amber-400">
                <WifiOff className="w-4 h-4" />
                <span>SIMULATION MODE</span>
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-slate-400 animate-pulse">
                <Radio className="w-4 h-4" />
                <span>CONNECTING...</span>
              </span>
            )}
          </div>
        </div>

        {/* Messages Stream Container */}
        <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-950/40">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`flex gap-3 max-w-3xl ${msg.is_bot ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                  msg.is_bot
                    ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                    : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                }`}>
                  {msg.is_bot ? <Bot className="w-4 h-4" /> : (msg.sender_name?.[0] || 'U')}
                </div>
                <div className="flex-1">
                  <div className={`flex items-center gap-2 mb-1 ${msg.is_bot ? '' : 'justify-end'}`}>
                    <span className="text-xs font-mono font-medium text-slate-300">{msg.sender_name}</span>
                    <span className="text-[10px] font-mono text-slate-500">
                      {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <div
                    className={`p-4 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                      msg.is_bot
                        ? 'glass-panel text-slate-200 border border-slate-800'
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
              <ThinkingOrb state="composing" size={20} speed={3.00} />
              <span>Procure AI Coordinator Agent processing query...</span>
            </motion.div>
          )}
        </div>

        {/* Suggestive Prompt Buttons — shown when few messages */}
        {messages.length <= 2 && !isTyping && (
          <div className="px-4 py-3 border-t border-slate-800/60 bg-slate-900/60">
            <p className="text-[10px] font-mono text-slate-400 uppercase mb-2 tracking-wider">
              💡 SUGGESTED PROCUREMENT QUERIES
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestivePrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestiveClick(prompt.text)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/80 text-[11px] font-mono text-slate-300 hover:text-emerald-300 hover:border-emerald-500/40 hover:bg-slate-800 transition-all"
                >
                  {prompt.icon}
                  <span>{prompt.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-4 border-t border-slate-800 bg-slate-900/90 flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about ZOPA pricing, vendor sourcing, compliance, purchase orders..."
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
