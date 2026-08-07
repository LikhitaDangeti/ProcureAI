import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '@/types';
import { useLogto } from '@logto/react';

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLogtoConnected: boolean;
  login: (email?: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Check if Logto is fully configured in current environment
  const isLogtoEnabled = 
    import.meta.env.VITE_LOGTO_ENDPOINT && 
    import.meta.env.VITE_LOGTO_ENDPOINT !== 'https://mock.logto.app' &&
    import.meta.env.VITE_LOGTO_APPID;

  // Local sandbox storage fallback
  const [localUser, setLocalUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('procure_user');
    return saved ? JSON.parse(saved) : {
      id: 'usr_01h9x',
      name: 'Alex Vance',
      email: 'alex.vance@procure-ai.io',
      role: 'Lead Full-Stack Architect',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
    };
  });

  // Logto Hook Integrations
  const { isAuthenticated: logtoIsAuthenticated, signIn, signOut, getIdTokenClaims } = useLogto();
  const [logtoUser, setLogtoUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    const syncLogtoUser = async () => {
      if (isLogtoEnabled && logtoIsAuthenticated) {
        try {
          const claims = await getIdTokenClaims();
          if (claims) {
            setLogtoUser({
              id: claims.sub || 'usr_logto',
              name: claims.name || claims.username || 'Logto Operator',
              email: claims.email || 'operator@logto.io',
              role: 'Logto Certified Agent',
              avatarUrl: claims.picture || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
            });
          }
        } catch (err) {
          console.error('Error fetching Logto claims:', err);
        }
      } else {
        setLogtoUser(null);
      }
    };
    syncLogtoUser();
  }, [logtoIsAuthenticated, getIdTokenClaims, isLogtoEnabled]);

  const login = async (email?: string) => {
    if (isLogtoEnabled) {
      const redirectUri = `${window.location.origin}/callback`;
      await signIn(redirectUri);
    } else if (email) {
      const rawName = email.split('@')[0].replace(/[._-]/g, ' ');
      const formattedName = rawName
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

      const newUser: UserProfile = {
        id: `usr_${Math.random().toString(36).substr(2, 6)}`,
        name: formattedName || 'Operator',
        email,
        role: 'Senior Platform Specialist',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
      };
      setLocalUser(newUser);
      localStorage.setItem('procure_user', JSON.stringify(newUser));
    }
  };

  const logout = () => {
    if (isLogtoEnabled) {
      const redirectUri = window.location.origin;
      signOut(redirectUri);
    } else {
      setLocalUser(null);
      localStorage.removeItem('procure_user');
    }
  };

  const activeUser = isLogtoEnabled ? logtoUser : localUser;
  const isAuth = isLogtoEnabled ? logtoIsAuthenticated : !!localUser;

  return (
    <AuthContext.Provider value={{ user: activeUser, isAuthenticated: isAuth, isLogtoConnected: !!isLogtoEnabled, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
