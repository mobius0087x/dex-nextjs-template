import type { DeploymentStatusDto } from 'src/types/deployment';

import { useCallback } from 'react';

import { useQuery, useQueryClient } from '@tanstack/react-query';

import axiosInstance, { endpoints } from 'src/utils/axios';

// ----------------------------------------------------------------------

const QUERY_KEY = ['deployment', 'status'];

export function useDeploymentStatus() {
  const queryClient = useQueryClient();

  const { data: status, isLoading: loading, error } = useQuery<DeploymentStatusDto, Error>({
    queryKey: QUERY_KEY,
    queryFn: async () => {
      const res = await axiosInstance.get(endpoints.deployment.status);
      return res.data;
    },
    staleTime: 1000 * 60 * 2, // 2 minutes
    refetchOnWindowFocus: false,
    retry: 1,
  });

  /** Manually refetch deployment status (e.g. after OAuth callback). */
  const refetch = useCallback(
    () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
    [queryClient]
  );

  return { status: status ?? null, loading, error, refetch };
}
