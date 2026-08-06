import React from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { useTheme, ThemeName } from '../components/theme/ThemeContext';
import { useToast } from '../components/origin/Toast';
import { SpotlightCard } from '../components/reactbits/SpotlightCard';
import { ShinyText } from '../components/reactbits/ShinyText';
import { motion } from 'framer-motion';
import { Palette, Shield, Sparkles, Check } from 'lucide-react';

interface ThemeOption {
  id: ThemeName;
  name: string;
  dotColor: string;
  glowColor: string;
  description: string;
  bgGradient: string;
}

const themeOptions: ThemeOption[] = [
  {
    id: 'emerald',
    name: 'Emerald Cyber (Default)',
    dotColor: 'bg-emerald-400',
    glowColor: 'shadow-emerald-500/50',
    description: 'High-tech default cockpit featuring bright matrix greens and deep digital greys.',
    bgGradient: 'from-emerald-500/20 via-emerald-600/5 to-transparent',
  },
  {
    id: 'indigo',
    name: 'Oceanic Indigo',
    dotColor: 'bg-indigo-400',
    glowColor: 'shadow-indigo-500/50',
    description: 'Sleek corporate profile emphasizing deep indigos, oceanic blues, and calm accents.',
    bgGradient: 'from-indigo-500/20 via-indigo-600/5 to-transparent',
  },
  {
    id: 'violet',
    name: 'Cyberpunk Violet',
    dotColor: 'bg-violet-400',
    glowColor: 'shadow-violet-500/50',
    description: 'Vibrant neon purple hue, designed for terminal customizers and night developers.',
    bgGradient: 'from-violet-500/20 via-violet-600/5 to-transparent',
  },
  {
    id: 'crimson',
    name: 'Crimson Carbon',
    dotColor: 'bg-rose-500',
    glowColor: 'shadow-rose-500/50',
    description: 'Alert-driven hot crimson theme, ideal for active operations and high-priority audits.',
    bgGradient: 'from-rose-500/20 via-rose-600/5 to-transparent',
  },
  {
    id: 'amber',
    name: 'Solar Amber',
    dotColor: 'bg-amber-400',
    glowColor: 'shadow-amber-500/50',
    description: 'Warm solar gold tones matching high-end dashboards and premium dark consoles.',
    bgGradient: 'from-amber-500/20 via-amber-600/5 to-transparent',
  },
  {
    id: 'mono',
    name: 'Monochrome Modern',
    dotColor: 'bg-slate-100',
    glowColor: 'shadow-white/50',
    description: 'Clean, minimalist black and white palette offering maximum readability and contrast.',
    bgGradient: 'from-slate-100/10 via-slate-100/5 to-transparent',
  },
];

export const SettingsPage: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const { showToast } = useToast();

  const handleThemeSelect = (newTheme: ThemeName) => {
    setTheme(newTheme);
    showToast(
      'THEME APPLIED',
      `Color scheme shifted to ${themeOptions.find((t) => t.id === newTheme)?.name}.`,
      'success'
    );
  };

  return (
    <div className="min-h-screen pt-28 pb-16 px-6 max-w-7xl mx-auto flex gap-8 relative z-10">
      <Sidebar />

      <main className="flex-1 space-y-8">
        {/* Header Block */}
        <div className="glass-panel p-8 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                COCKPIT CONFIGURATION
              </span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-100 mb-2">
              <ShinyText text="Platform Personalization" />
            </h1>
            <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
              Personalize the visual highlights and color accents of your autonomous enterprise procurement workspace. Themes apply dynamically across all pages instantly.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 flex items-center gap-2 font-mono text-xs max-w-xs self-start md:self-center">
            <Palette className="w-4 h-4 text-emerald-400" />
            <span>Theme Cache: Persisted</span>
          </div>
        </div>

        {/* Theme Grid */}
        <div className="space-y-4">
          <h2 className="text-xs font-mono text-emerald-400 uppercase tracking-widest flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" /> Accent Color Highlight Themes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {themeOptions.map((option) => {
              const isSelected = theme === option.id;
              return (
                <div
                  key={option.id}
                  id={`theme-card-${option.id}`}
                  onClick={() => handleThemeSelect(option.id)}
                  className="cursor-pointer group"
                >
                  <SpotlightCard
                    spotlightColor="rgba(255, 255, 255, 0.05)"
                    className={`h-full border transition-all p-6 ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-500/[0.02]'
                        : 'border-slate-800/80 bg-slate-950/40 group-hover:border-slate-700/80'
                    }`}
                  >
                    <div className="flex flex-col justify-between h-full space-y-4">
                      <div>
                        {/* Title Bar */}
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-mono font-bold text-slate-100">
                            {option.name}
                          </span>
                          <div className={`w-3 h-3 rounded-full ${option.dotColor} shadow-lg ${option.glowColor}`} />
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed font-mono">
                          {option.description}
                        </p>
                      </div>

                      {/* Accent Preview Strip */}
                      <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                        <div className="flex gap-1.5">
                          <div className={`w-6 h-2 rounded ${option.dotColor} opacity-20`} />
                          <div className={`w-12 h-2 rounded ${option.dotColor} opacity-50`} />
                          <div className={`w-4 h-2 rounded ${option.dotColor} opacity-80`} />
                        </div>

                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 font-bold"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>ACTIVE</span>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </div>

        {/* Security & Audit Compliance Settings Banner */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800/80 flex items-start gap-4">
          <div className="p-3 rounded-xl bg-slate-900/60 text-emerald-400 border border-slate-800 shrink-0">
            <Shield className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-xs font-mono font-bold text-slate-200">
              Personalized User Access Cockpit
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Cockpit themes are applied securely to your local browser storage context, ensuring zero latency adjustments. Your selections do not impact or alter system-wide immutable SHA-256 audit dossiers generated by the Audit Compiler Agent.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};
export default SettingsPage;
