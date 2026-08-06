import React from 'react';
import { motion } from 'framer-motion';

interface DecryptedTextProps {
  text: string;
  className?: string;
  speed?: number;
}

export const DecryptedText: React.FC<DecryptedTextProps> = ({
  text,
  className = '',
}) => {
  return (
    <motion.span
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={`inline-block font-mono tracking-tight ${className}`}
    >
      {text}
    </motion.span>
  );
};
