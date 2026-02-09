import { useMutation } from '@tanstack/react-query';

import axiosInstance, { endpoints } from 'src/utils/axios';

// ----------------------------------------------------------------------

type OAuthProvider = 'github' | 'vercel';

type OAuthStateResponse = {
  state: string;
};

async function generateOAuthState(provider: OAuthProvider): Promise<string> {
  const res = await axiosInstance.post<OAuthStateResponse>(endpoints.oauth.state, null, {
    params: { provider },
  });
  return res.data.state;
}

// ----------------------------------------------------------------------

export function useOAuthState(provider: OAuthProvider) {
  const mutation = useMutation({
    mutationFn: () => generateOAuthState(provider),
  });

  return {
    state: mutation.data ?? null,
    generate: mutation.mutate,
    generateAsync: mutation.mutateAsync,
    loading: mutation.isPending,
    error: mutation.error,
  };
}
