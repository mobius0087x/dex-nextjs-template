'use client';

import type { WalletWithMetadata } from '@privy-io/react-auth';
import type { UserType, AuthContextValue } from 'src/auth/types';

import { useMemo, useState, useEffect, useCallback } from 'react';
import { toSolanaWalletConnectors } from '@privy-io/react-auth/solana';
import { useUser, usePrivy, PrivyProvider, useIdentityToken } from '@privy-io/react-auth';

import { CONFIG } from 'src/config-global';

import { authenticate } from './actions';
import { AuthContext } from '../auth-context';

type Props = {
  children: React.ReactNode;
};

export function AuthProvider({ children }: Props) {
  return (
    <PrivyProvider
      appId={CONFIG.privy.appId}
      config={{
        // Customize Privy's appearance in your app
        appearance: {
          theme: 'dark',
          accentColor: '#BCFF2E',
          logo: 'https://liberfi-web.vercel.app/brand.png',
          landingHeader: 'Sign in or sign up to Liberfi',
          walletList: ['phantom', 'okx_wallet', 'solflare', 'backpack', 'detected_solana_wallets'],
          walletChainType: 'solana-only',
        },
        loginMethods: ['email', 'google', 'twitter', 'discord', 'github', 'wallet'],
        // Create embedded wallets for users who don't have a wallet
        embeddedWallets: {
          ethereum: {
            createOnLogin: 'users-without-wallets',
          },
          solana: {
            createOnLogin: 'users-without-wallets',
          },
        },
        externalWallets: {
          solana: {
            connectors: toSolanaWalletConnectors({
              shouldAutoConnect: true,
            }),
          },
        },
      }}
    >
      <PrivyAuthProvider>{children}</PrivyAuthProvider>
    </PrivyProvider>
  );
}

function PrivyAuthProvider({ children }: Props) {
  // privy auth status
  const { ready, authenticated, getAccessToken, login, logout } = usePrivy();

  // privy user info
  const { user: privyUser } = useUser();

  // privy id token
  const { identityToken } = useIdentityToken();

  // privy access token
  const [privyAccessToken, setPrivyAccessToken] = useState<string | null>(null);

  // exchanged backend access token
  const [accessToken, setAccessToken] = useState<string | null>(null);

  // exchange privy access token on sign-in
  useEffect(() => {
    if (ready && authenticated) {
      getAccessToken().then((val) => {
        setPrivyAccessToken(val);
      });
    }
  }, [ready, authenticated, getAccessToken]);

  // exchange privy access token for backend access token
  useEffect(() => {
    if (privyAccessToken && identityToken) {
      authenticate({ accessToken: privyAccessToken, identityToken })
        .then((res) => {
          setAccessToken(res.accessToken);
        })
        .catch((err) => {
          console.error(
            'PrivyAuthProvider: exchange privy access token to backend access token failed',
            err
          );
        });
    }
  }, [privyAccessToken, identityToken]);

  // calculate auth status
  const status = useMemo(() => {
    // privy is authenticating
    if (!ready) return 'loading';
    // privy is unauthenticated
    if (!authenticated) return 'unauthenticated';
    // backend is authenticating
    if (!accessToken) return 'loading';
    // backend is authenticated
    return 'authenticated';
  }, [ready, authenticated, accessToken]);

  // calculate user info
  const user = useMemo<UserType>(() => {
    if (!privyUser) return null;

    const solanaAccount = privyUser.linkedAccounts.find(
      (it) => it.type === 'wallet' && it.chainType === 'solana'
    );
    const solanaAddress = solanaAccount ? (solanaAccount as WalletWithMetadata).address : undefined;

    const ethereumAccount = privyUser.linkedAccounts.find(
      (it) => it.type === 'wallet' && it.chainType === 'ethereum'
    );
    const ethereumAddress = ethereumAccount
      ? (ethereumAccount as WalletWithMetadata).address
      : undefined;

    return {
      ...privyUser,
      ethereumAddress,
      solanaAddress,
    };
  }, [privyUser]);

  const signIn = useCallback(async () => {
    login();
  }, [login]);

  const signOut = useCallback(async () => {
    logout();
  }, [logout]);

  // auth strategy
  const memoizedValue = useMemo<AuthContextValue>(
    () => ({
      user: status === 'authenticated' ? user : null,
      loading: status === 'loading',
      authenticated: status === 'authenticated',
      unauthenticated: status === 'unauthenticated',
      signIn,
      signOut,
    }),
    [status, user, signIn, signOut]
  );

  return <AuthContext.Provider value={memoizedValue}>{children}</AuthContext.Provider>;
}
