'use client';

import { useMemo } from 'react';

import { AuthContext } from './auth-context';

import type { AuthContextValue } from '../types';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

/**
 * Mock AuthProvider - Replaces JWT AuthProvider
 * NOTE: JWT auth is disabled, project uses wallet connection
 * This Provider provides default unauthenticated state to avoid component errors
 * Can be replaced with wallet connection Provider later
 */
export function MockAuthProvider({ children }: Props) {
  const value = useMemo<AuthContextValue>(
    () => ({
      user: null,
      loading: false,
      authenticated: false,
      unauthenticated: true,
    }),
    []
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

