import React, { useState } from 'react';
import { Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react';

interface FloatingInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  success?: boolean;
}

export const FloatingInput: React.FC<FloatingInputProps> = ({
  label,
  error,
  success,
  type = 'text',
  value,
  onChange,
  className = '',
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isPassword = type === 'password';
  const currentType = isPassword ? (showPassword ? 'text' : 'password') : type;
  const hasValue = value !== undefined && value !== '';

  return (
    <div className="relative mb-5">
      <div className="relative">
        <input
          type={currentType}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder=" "
          className={`w-full px-4 pt-6 pb-2 bg-slate-900/80 border rounded-xl text-slate-100 text-sm focus:outline-none transition-all duration-200 ${
            error
              ? 'border-red-500/80 focus:border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]'
              : success
              ? 'border-emerald-500/80 focus:border-emerald-400 shadow-neon-emerald'
              : 'border-slate-800 focus:border-indigo-500 shadow-none'
          } ${className}`}
          {...props}
        />
        <label
          className={`absolute left-4 transition-all duration-200 pointer-events-none text-xs font-medium ${
            isFocused || hasValue
              ? 'top-2 text-slate-400 text-[10px] uppercase tracking-wider'
              : 'top-4 text-slate-500 text-sm'
          }`}
        >
          {label}
        </label>

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}

        {success && !isPassword && (
          <CheckCircle2 className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400" />
        )}
      </div>

      {error && (
        <p className="flex items-center gap-1.5 mt-1.5 text-xs text-red-400 font-mono">
          <AlertCircle className="w-3.5 h-3.5" />
          {error}
        </p>
      )}
    </div>
  );
};
