import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { TiltCard } from '../components/vengeance/TiltCard';
import { FloatingInput } from '../components/origin/FloatingInput';
import { MagneticButton } from '../components/reactbits/MagneticButton';
import { DecryptedText } from '../components/reactbits/DecryptedText';
import { useAuth } from '../components/auth/AuthContext';
import { useToast } from '../components/origin/Toast';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Cpu, ArrowRight, Github, KeyRound, Sparkles, AlertCircle, CheckCircle } from 'lucide-react';

export const AuthPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { login, isLogtoConnected } = useAuth();
  const { showToast } = useToast();

  const isSignUp = location.pathname === '/signup';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('Procure Operator');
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
    if (!isLogtoConnected && (!email || emailError)) {
      setEmailError('Valid operator email is required');
      return;
    }

    setIsLoading(true);
    try {
      if (isLogtoConnected) {
        // Triggers the real Logto OIDC redirect
        await login();
      } else {
        // Fallback local auth simulation
        await login(email);
        showToast(
          isSignUp ? 'ACCOUNT CREATED' : 'ACCESS GRANTED',
          `Welcome to Procure AI, ${name || email.split('@')[0]}`,
          'success'
        );
        navigate('/dashboard');
      }
    } catch (err) {
      showToast('AUTHENTICATION FAILED', 'Invalid credentials or connection timeout.', 'warning');
    } finally {
      setIsLoading(false);
    }
  };

  const triggerSSO = async (provider: string) => {
    setIsLoading(true);
    try {
      if (isLogtoConnected) {
        await login();
      } else {
        const mockEmail = `${provider}.operator@procure-ai.io`;
        await login(mockEmail);
        showToast('LOGTO SSO', `Authenticated via ${provider} Provider`, 'success');
        navigate('/dashboard');
      }
    } catch (err) {
      showToast('SSO ERROR', 'Could not initialize OAuth redirect.', 'warning');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center px-4 relative z-10">
      {/* Decorative background glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md relative">
        {/* Dynamic header notification badge */}
        <div className="absolute -top-12 left-0 right-0 flex justify-center">
          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-mono uppercase tracking-widest ${
            isLogtoConnected 
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
              : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
          }`}>
            {isLogtoConnected ? (
              <>
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Logto Cloud Connected</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-3.5 h-3.5 animate-pulse" />
                <span>Logto Simulated Sandbox</span>
              </>
            )}
          </div>
        </div>

        <TiltCard maxRotate={8} className="p-8 border-slate-800/90 shadow-2xl glass-panel relative overflow-hidden">
          {/* Subtle top reflection strip */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex p-3 rounded-2xl bg-slate-900 border border-slate-800 text-emerald-400 mb-4 shadow-neon-emerald">
              <Cpu className="w-6 h-6 animate-pulse" />
            </div>
            <h2 className="text-2xl font-bold text-slate-100 tracking-tight">
              {isSignUp ? 'Initialize Operator Account' : 'Authenticate Session'}
            </h2>
            <p className="text-xs font-mono text-slate-400 mt-1">
              <DecryptedText text={isSignUp ? 'LOGTO OIDC SECURED REGISTER' : 'LOGTO SSO IDENTITY PORTAL'} speed={30} />
            </p>
          </div>

          {/* Real Logto redirection state info */}
          {isLogtoConnected ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 font-mono text-xs text-slate-300 leading-relaxed text-center">
                <Sparkles className="w-4 h-4 text-emerald-400 mx-auto mb-2" />
                You are connecting to the secure Logto OIDC server. Click the action button below to sign in or register via your configured Single Sign-On flow.
              </div>

              <MagneticButton
                variant="emerald"
                onClick={handleSubmit}
                className="w-full py-4 text-xs font-mono tracking-wider uppercase flex items-center justify-center gap-2"
                disabled={isLoading}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>REDIRECT TO LOGTO AUTH</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          ) : (
            <>
              {/* Social Auth Buttons (Simulated Logto SSO providers) */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button
                  type="button"
                  onClick={() => triggerSSO('github')}
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
                >
                  <Github className="w-4 h-4" /> GitHub SSO
                </button>
                <button
                  type="button"
                  onClick={() => triggerSSO('passkey')}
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

              {/* Form Input fields */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {isSignUp && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      <FloatingInput
                        label="OPERATOR FULL NAME"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                      <FloatingInput
                        label="SYSTEM ASSIGNED ROLE"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        required
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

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
            </>
          )}

          {/* Footer Toggle link */}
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
export default AuthPage;
