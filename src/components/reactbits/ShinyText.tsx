import React from 'react';

interface ShinyTextProps {
  text: string;
  className?: string;
  disabled?: boolean;
}

export const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  className = '',
  disabled = false,
}) => {
  return (
    <span
      className={`relative inline-block bg-clip-text text-transparent bg-[linear-gradient(110deg,#e2e8f0,45%,#10b981,55%,#e2e8f0)] bg-[length:200%_100%] ${
        disabled ? '' : 'animate-shimmer'
      } ${className}`}
    >
      {text}
    </span>
  );
};
