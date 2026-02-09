import { useMutation, useQueryClient } from '@tanstack/react-query';

import axios, { endpoints } from 'src/utils/axios';

import type { DeployDto, DeploymentProgressDto } from 'src/types/deployment';

// ----------------------------------------------------------------------

export function useCreateDeployment() {
  const queryClient = useQueryClient();

  const mutation = useMutation<DeploymentProgressDto, Error, DeployDto>({
    mutationFn: async (dto: DeployDto) => {
      const response = await axios.post(endpoints.deployment.create, dto);
      return response.data;
    },
    onSuccess: () => {
      // Invalidate deployment query so BlankView switches to DeploymentDetail
      queryClient.invalidateQueries({ queryKey: ['deployment', 'current'] });
    },
  });

  return {
    createDeployment: mutation.mutate,
    createDeploymentAsync: mutation.mutateAsync,
    isCreating: mutation.isPending,
    error: mutation.error,
    data: mutation.data,
  };
}
