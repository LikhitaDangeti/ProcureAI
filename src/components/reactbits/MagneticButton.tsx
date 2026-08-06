import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'emerald' | 'indigo' | 'glass';
  className?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  variant = 'emerald',
  className = '',
  onClick,
  ...props
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const distanceX = (e.clientX - centerX) * 0.35;
    const distanceY = (e.clientY - centerY) * 0.35;
    setPosition({ x: distanceX, y: distanceY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const variantStyles = {
    emerald: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold shadow-neon-emerald',
    indigo: 'bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-neon-indigo',
    glass: 'glass-panel text-slate-100 hover:text-emerald-300 hover:border-emerald-500/50',
  };

  return (
    <motion.button
      ref={ref}
      className={`relative px-6 py-3.5 rounded-xl transition-colors duration-200 overflow-hidden group ${variantStyles[variant]} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 180, damping: 15, mass: 0.1 }}
      onClick={onClick}
      {...(props as any)}
    >
      <span className="relative z-10 flex items-center gap-2 justify-center">
        {children}
      </span>
      {/* Light sheen effect */}
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
    </motion.button>
  );
};
