'use client';

import { useState, useEffect /** , useCallback */ } from 'react';

// import { paths } from 'src/routes/paths';
// import { useRouter, usePathname, useSearchParams } from 'src/routes/hooks';

// import { CONFIG } from 'src/config-global';

import { SplashScreen } from 'src/components/loading-screen';

import { useAuthContext } from '../hooks';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export function AuthGuard({ children }: Props) {
  // const router = useRouter();

  // const pathname = usePathname();

  // const searchParams = useSearchParams();

  const { authenticated, loading, signIn } = useAuthContext();

  const [isChecking, setIsChecking] = useState<boolean>(true);

  // const createQueryString = useCallback(
  //   (name: string, value: string) => {
  //     const params = new URLSearchParams(searchParams.toString());
  //     params.set(name, value);

  //     return params.toString();
  //   },
  //   [searchParams]
  // );

  const checkPermissions = async (): Promise<void> => {
    console.log('checkPermissions', loading, authenticated);
    if (loading) {
      return;
    }

    if (!authenticated) {
      // const { method } = CONFIG.auth;

      // // NOTE: JWT auth is disabled, project uses wallet connection
      // const signInPath =
      //   method === 'jwt'
      //     ? '/' // Redirect to home if JWT is selected (not used)
      //     : {
      //   auth0: paths.auth.auth0.signIn,
      //   amplify: paths.auth.amplify.signIn,
      //   firebase: paths.auth.firebase.signIn,
      //   supabase: paths.auth.supabase.signIn,
      //       }[method] || '/';

      // const href = `${signInPath}?${createQueryString('returnTo', pathname)}`;

      // router.replace(href);
      await signIn?.();
      return;
    }

    setIsChecking(false);
  };

  useEffect(() => {
    checkPermissions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authenticated, loading, signIn]);

  if (isChecking) {
    return <SplashScreen />;
  }

  return <>{children}</>;
}
