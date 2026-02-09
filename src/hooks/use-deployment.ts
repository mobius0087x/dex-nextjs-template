import type { DeploymentProgressDto } from 'src/types/deployment';

import { useQuery } from '@tanstack/react-query';

import axiosInstance, { endpoints } from 'src/utils/axios';

// ----------------------------------------------------------------------

async function fetchDeployment(): Promise<DeploymentProgressDto | null> {
  const res = await axiosInstance.get(endpoints.deployment.current);
  return res.data;
}

// ----------------------------------------------------------------------

export function useDeployment() {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['deployment', 'current'],
    queryFn: fetchDeployment,
    // Auto-poll every 5 seconds while deployment is running or pending
    refetchInterval: (query) => {
      const deployment = query.state.data;
      if (deployment && (deployment.status === 'running' || deployment.status === 'pending')) {
        return 5000;
      }
      return false;
    },
  });

  return {
    deployment: data ?? null,
    loading: isLoading,
    error,
    refetch,
  };
}
