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
            <span className="font-mono text-lg font-bold text-slate-100">AURA // OPS</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Ultra-premium 3D WebGL operational platform featuring real-time neural visualization, dynamic parallax, and high-velocity workflow automation.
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
          <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-4">ARCHITECTURE</h4>
          <ul className="space-y-2.5 text-xs text-slate-400 font-mono">
            <li><a href="#" className="hover:text-slate-200 transition-colors">React Three Fiber</a></li>
            <li><a href="#" className="hover:text-slate-200 transition-colors">GLSL Custom Shaders</a></li>
            <li><a href="#" className="hover:text-slate-200 transition-colors">Lenis Smooth Scroll</a></li>
            <li><a href="#" className="hover:text-slate-200 transition-colors">Supabase Realtime Engine</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-4">RESOURCES</h4>
          <ul className="space-y-2.5 text-xs text-slate-400 font-mono">
            <li><a href="#" className="hover:text-slate-200 transition-colors">Documentation</a></li>
            <li><a href="#" className="hover:text-slate-200 transition-colors">Security Whitepaper</a></li>
            <li><a href="#" className="hover:text-slate-200 transition-colors">API References</a></li>
            <li><a href="#" className="hover:text-slate-200 transition-colors">System Changelog</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-4">PLATFORM UPDATES</h4>
          <p className="text-xs text-slate-400 mb-3">Subscribe to real-time release digests and developer telemetry logs.</p>
          <div className="flex items-center gap-2">
            <input
              type="email"
              placeholder="operator@aura.io"
              className="px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 flex-1"
            />
            <button className="p-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg transition-colors">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800/60 flex flex-col md:flex-row items-center justify-between text-xs font-mono text-slate-500 gap-4">
        <span>© 2026 AURA PLATFORM INC. ALL RIGHTS RESERVED.</span>
        <div className="flex items-center gap-2 text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <DecryptedText text="ALL SYSTEMS FULLY OPERATIONAL" speed={50} />
        </div>
      </div>
    </footer>
  );
};
