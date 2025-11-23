'use client';

import { useState, useEffect } from 'react';

import { SplashScreen } from './splash-screen';

// ----------------------------------------------------------------------

type PageLoadingProps = {
  children: React.ReactNode;
};

export function PageLoading({ children }: PageLoadingProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Wait for page to be fully loaded and animations to start
    const handleLoad = () => {
      // Delay to ensure all resources are loaded and initial animations have started
      // This gives time for MotionContainer to trigger its animations
      setTimeout(() => {
        setIsLoading(false);
      }, 800);
    };

    if (document.readyState === 'complete') {
      handleLoad();
      return undefined;
    }

    window.addEventListener('load', handleLoad);
    return () => {
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  if (isLoading) {
    return <SplashScreen />;
  }

  return <>{children}</>;
}

