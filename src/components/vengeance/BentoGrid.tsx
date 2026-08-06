import React from 'react';
import { motion } from 'framer-motion';
import { SpotlightCard } from '../reactbits/SpotlightCard';
import { ShinyText } from '../reactbits/ShinyText';
import { Cpu, ShieldCheck, Zap, Globe } from 'lucide-react';

interface BentoFeatureItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  accent: 'emerald' | 'indigo' | 'cyan';
  colSpan?: string;
}

const icons = {
  emerald: <Cpu className="w-6 h-6 text-emerald-400" />,
  indigo: <Zap className="w-6 h-6 text-indigo-400" />,
  cyan: <Globe className="w-6 h-6 text-cyan-400" />,
};

interface BentoGridProps {
  features?: BentoFeatureItem[];
}

export const BentoGrid: React.FC<BentoGridProps> = ({ features = [] }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
      {features.map((feature, idx) => (
        <motion.div
          key={feature.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: idx * 0.1 }}
          className={feature.colSpan || 'col-span-1'}
        >
          <SpotlightCard
            spotlightColor={
              feature.accent === 'emerald'
                ? 'rgba(16, 185, 129, 0.18)'
                : feature.accent === 'indigo'
                ? 'rgba(99, 102, 241, 0.18)'
                : 'rgba(6, 182, 212, 0.18)'
            }
            className="h-full flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/50">
                  {icons[feature.accent] || <Cpu className="w-6 h-6 text-emerald-400" />}
                </div>
                <span className="px-3 py-1 text-xs font-mono rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  {feature.tag}
                </span>
              </div>
              <p className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-1">
                {feature.subtitle}
              </p>
              <h3 className="text-xl font-semibold text-slate-100 mb-3 group-hover:text-emerald-300 transition-colors">
                <ShinyText text={feature.title} />
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
            </div>
          </SpotlightCard>
        </motion.div>
      ))}
    </div>
  );
};
