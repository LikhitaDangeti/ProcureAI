import React from 'react';

export const PerspectiveGrid: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Static 3D Perspective Plane */}
      <div className="absolute inset-0 [perspective:1000px]">
        <div className="absolute inset-0 [transform:rotateX(65deg)] origin-bottom">
          <div className="absolute -inset-[100%] bg-grid-pattern opacity-10" />
        </div>
      </div>

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/80 to-transparent" />
    </div>
  );
};
