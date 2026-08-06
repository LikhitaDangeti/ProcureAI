import React from 'react';

export const GlobalCanvas: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#09090b]">
      {/* Soft, clean, static CSS ambient glow spots (no Three.js, no moving DJ lights) */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-[140px]" />
      <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] rounded-full bg-indigo-500/5 blur-[160px]" />

      {/* Subtle Origin UI grid backdrop */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />

      {/* Vignette overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#09090b]/70 to-[#09090b]" />
    </div>
  );
};
