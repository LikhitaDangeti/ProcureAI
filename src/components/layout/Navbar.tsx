import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MagneticButton } from '../reactbits/MagneticButton';
import { ShinyText } from '../reactbits/ShinyText';
import { useAuth } from '../auth/AuthContext';
import { Cpu, LayoutDashboard, MessageSquare, LogIn, LogOut, Sparkles, Layers } from 'lucide-react';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();

  const navItems = [
    { label: 'Overview', path: '/' },
    { label: 'Requisition Execution', path: '/dashboard' },
    { label: '12 AI Agents Suite', path: '/agents' },
    { label: 'Executive AI Chat', path: '/chat' },
    { label: 'Settings', path: '/settings' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-6 py-4">
      <nav className="max-w-7xl mx-auto glass-panel rounded-2xl px-6 py-3.5 border border-slate-800/80 flex items-center justify-between shadow-2xl backdrop-blur-xl">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-emerald-500/20 to-indigo-500/20 border border-emerald-500/30 group-hover:border-emerald-400/60 transition-colors">
            <Cpu className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-base font-bold tracking-wider text-slate-100 flex items-center gap-1.5">
              PROCURE AI <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-normal">LIVE AI</span>
            </span>
            <span className="text-[10px] font-mono text-slate-400">AUTONOMOUS PROCUREMENT & SOURCING</span>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-xl border border-slate-800">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-4 py-2 text-xs font-mono rounded-lg transition-colors ${
                  isActive
                    ? 'text-slate-100 bg-slate-800/80 border border-slate-700/80 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link to="/dashboard" className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-emerald-400 transition-colors">
                <img
                  src={user?.avatarUrl}
                  alt={user?.name}
                  className="w-7 h-7 rounded-full border border-emerald-500/40"
                />
                <span>{user?.name}</span>
              </Link>
              <button
                onClick={logout}
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-red-400 hover:border-red-500/40 transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="px-4 py-2 text-xs font-mono text-slate-300 hover:text-slate-100 transition-colors">
                Log In
              </Link>
              <Link to="/dashboard">
                <MagneticButton variant="emerald" className="py-2 px-4 text-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                  <ShinyText text="Run Agents Demo" />
                </MagneticButton>
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};
