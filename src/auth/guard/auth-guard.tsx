'use client';

import { useRef, useState, useEffect } from 'react';

import { SplashScreen } from 'src/components/loading-screen';

import { useAuthContext } from '../hooks';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export function AuthGuard({ children }: Props) {
  const { authenticated, loading, signIn } = useAuthContext();

  const [isChecking, setIsChecking] = useState<boolean>(true);

  // Prevent calling signIn multiple times (e.g. StrictMode double-mount or dep changes)
  const signInCalled = useRef(false);

  useEffect(() => {
    if (loading) {
      return;
    }

    if (authenticated) {
      signInCalled.current = false;
      setIsChecking(false);
      return;
    }

    // Not authenticated – trigger sign-in only once
    if (!signInCalled.current) {
      signInCalled.current = true;
      signIn?.();
    }
  }, [authenticated, loading, signIn]);

  if (isChecking) {
    return <SplashScreen />;
  }

  return <>{children}</>;
}
