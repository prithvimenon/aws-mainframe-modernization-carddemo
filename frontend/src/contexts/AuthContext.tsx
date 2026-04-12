import { useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { User, AuthState, LoginCredentials } from '@/types';
import { AuthContext } from './authContextDef';

// Mock user database matching COBOL USRSEC file records
const MOCK_USERS: Record<string, { password: string; user: User }> = {
  USER0001: {
    password: 'USER0001',
    user: {
      userId: 'USER0001',
      firstName: 'FIRST01',
      lastName: 'LAST01',
      userType: 'U',
    },
  },
  ADMIN001: {
    password: 'ADMIN001',
    user: {
      userId: 'ADMIN001',
      firstName: 'ADMIN',
      lastName: 'USER',
      userType: 'A',
    },
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
  });

  const login = useCallback(
    (credentials: LoginCredentials): { success: boolean; error?: string } => {
      const uid = credentials.userId.toUpperCase().trim();
      const pwd = credentials.password.toUpperCase().trim();

      if (!uid) {
        return { success: false, error: 'Please enter User ID ...' };
      }
      if (!pwd) {
        return { success: false, error: 'Please enter Password ...' };
      }

      const record = MOCK_USERS[uid];
      if (!record) {
        return { success: false, error: 'User not found. Try again ...' };
      }
      if (record.password !== pwd) {
        return { success: false, error: 'Wrong Password. Try again ...' };
      }

      setAuthState({ isAuthenticated: true, user: record.user });
      return { success: true };
    },
    [],
  );

  const logout = useCallback(() => {
    setAuthState({ isAuthenticated: false, user: null });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
