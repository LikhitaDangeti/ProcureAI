import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { LayoutDashboard, MessageSquare, Cpu, Layers, Activity, CheckCircle2, Settings } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const location = useLocation();
  const { user } = useAuth();

  const links = [
    { name: 'Requisition Execution', path: '/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { name: '12 AI Agents Pipeline', path: '/agents', icon: <Layers className="w-4 h-4" />, badge: '6 LEAD / 10 SUB' },
    { name: 'Executive AI Chat', path: '/chat', icon: <MessageSquare className="w-4 h-4" />, badge: 'AI LIVE' },
    { name: 'Cockpit Settings', path: '/settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <aside className="w-64 glass-panel border-r border-slate-800/80 flex flex-col justify-between p-4 h-[calc(100vh-6rem)] sticky top-24 rounded-2xl">
      <div>
        <div className="px-3 py-2 mb-6">
          <p className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" /> AI AGENT ORCHESTRATOR
          </p>
        </div>

        <nav className="space-y-1.5">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-mono transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-500/20 to-indigo-500/10 text-emerald-300 border border-emerald-500/30 font-semibold shadow-neon-emerald'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  {link.icon}
                  <span>{link.name}</span>
                </div>
                {link.badge && (
                  <span className="px-2 py-0.5 text-[9px] rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                    {link.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div>
        {/* AI Active Models Telemetry */}
        <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 mb-4">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-2">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <Activity className="w-3.5 h-3.5" /> AI ENGINE STATUS
            </span>
            <span className="text-emerald-400 font-bold">ONLINE</span>
          </div>
          <p className="text-[10px] font-mono text-slate-400">6 Lead Agents & 10 Sub-Agents Ready</p>
        </div>

        {/* User profile snippet */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
          <img
            src={user?.avatarUrl}
            alt={user?.name}
            className="w-8 h-8 rounded-full border border-emerald-500/40"
          />
          <div className="flex flex-col truncate">
            <span className="text-xs font-semibold text-slate-200 truncate">{user?.name}</span>
            <span className="text-[10px] font-mono text-slate-400 truncate">{user?.role}</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
