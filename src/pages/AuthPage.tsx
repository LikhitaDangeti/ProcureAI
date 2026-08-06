import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { TiltCard } from '../components/vengeance/TiltCard';
import { FloatingInput } from '../components/origin/FloatingInput';
import { MagneticButton } from '../components/reactbits/MagneticButton';
import { DecryptedText } from '../components/reactbits/DecryptedText';
import { useAuth } from '../components/auth/AuthContext';
import { useToast } from '../components/origin/Toast';
import { ShieldCheck, Cpu, ArrowRight, Github, KeyRound } from 'lucide-react';

export const AuthPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();

  const isSignUp = location.pathname === '/signup';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState('');

  const validateEmail = (val: string) => {
    setEmail(val);
    if (val && !/\S+@\S+\.\S+/.test(val)) {
      setEmailError('Please enter a valid operator email address');
    } else {
      setEmailError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || emailError) {
      setEmailError('Valid operator email is required');
      return;
    }

    setIsLoading(true);
    try {
      await login(email);
      showToast(
        isSignUp ? 'ACCOUNT CREATED' : 'ACCESS GRANTED',
        `Welcome to Procure AI, ${email.split('@')[0]}`,
        'success'
      );
      navigate('/dashboard');
    } catch (err) {
      showToast('AUTHENTICATION FAILED', 'Invalid credentials provided.', 'warning');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center px-4 relative z-10">
      <div className="w-full max-w-md">
        <TiltCard maxRotate={10} className="p-8 border-slate-800/90 shadow-2xl glass-panel">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex p-3 rounded-2xl bg-slate-900 border border-slate-800 text-emerald-400 mb-4 shadow-neon-emerald">
              <Cpu className="w-6 h-6 animate-pulse" />
            </div>
            <h2 className="text-2xl font-bold text-slate-100 tracking-tight">
              {isSignUp ? 'Create Operator Account' : 'Authenticate Session'}
            </h2>
            <p className="text-xs font-mono text-slate-400 mt-1">
              <DecryptedText text={isSignUp ? 'LOGTO OIDC ENCRYPTED SIGNUP' : 'ENTERPRISE ZERO-TRUST PORTAL'} speed={30} />
            </p>
          </div>

          {/* Social Auth Buttons (Logto OIDC simulation) */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              onClick={() => {
                login('github.operator@procure-ai.io');
                showToast('LOGTO SSO', 'Authenticated via GitHub Provider', 'success');
                navigate('/dashboard');
              }}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
            >
              <Github className="w-4 h-4" /> GitHub SSO
            </button>
            <button
              type="button"
              onClick={() => {
                login('passkey.operator@procure-ai.io');
                showToast('LOGTO PASSKEY', 'Biometric Passkey Verified', 'success');
                navigate('/dashboard');
              }}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
            >
              <KeyRound className="w-4 h-4 text-emerald-400" /> Passkey ID
            </button>
          </div>

          <div className="relative flex items-center justify-center mb-6">
            <div className="border-t border-slate-800 w-full" />
            <span className="absolute bg-[#0c0d12] px-3 text-[10px] font-mono text-slate-500 uppercase">
              OR CREDENTIALS
            </span>
          </div>

          {/* Credentials Form */}
          <form onSubmit={handleSubmit}>
            {isSignUp && (
              <FloatingInput
                label="OPERATOR FULL NAME"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            )}

            <FloatingInput
              label="OPERATOR EMAIL ADDRESS"
              type="email"
              value={email}
              onChange={(e) => validateEmail(e.target.value)}
              error={emailError}
              success={!!email && !emailError}
              required
            />

            <FloatingInput
              label="SECURITY ACCESS KEY"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <MagneticButton
              variant="emerald"
              className="w-full py-3.5 mt-2 text-xs font-mono tracking-wider uppercase"
              disabled={isLoading}
            >
              {isLoading ? (
                <span>VERIFYING CREDENTIALS...</span>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>{isSignUp ? 'INITIALIZE ACCOUNT' : 'AUTHENTICATE SESSION'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </MagneticButton>
          </form>

          {/* Footer link */}
          <div className="text-center mt-6 text-xs text-slate-400 font-mono">
            {isSignUp ? (
              <p>
                Already registered?{' '}
                <Link to="/login" className="text-emerald-400 hover:underline">
                  Authenticate Here
                </Link>
              </p>
            ) : (
              <p>
                Need access privileges?{' '}
                <Link to="/signup" className="text-emerald-400 hover:underline">
                  Request Credentials
                </Link>
              </p>
            )}
          </div>
        </TiltCard>
      </div>
    </div>
  );
};
