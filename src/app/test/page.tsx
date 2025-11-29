'use client';

import { useAuthContext } from 'src/auth/hooks';

export default function Page() {
  const { authenticated, loading, signIn } = useAuthContext();

  if (loading) {
    return <div>Authenticating...</div>;
  }

  if (!authenticated) {
    return (
      <div>
        <button type="button" onClick={() => signIn?.()}>
          Sign in
        </button>
      </div>
    );
  }

  return <div>Test</div>;
}
