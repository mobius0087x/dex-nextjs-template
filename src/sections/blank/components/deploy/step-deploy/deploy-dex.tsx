'use client';

import { useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import { LinearProgress } from '@mui/material';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';

import { CONFIG } from 'src/config-global';
import { primary } from 'src/theme/core';

import { Iconify } from 'src/components/iconify';
import { useCreateDeployment } from 'src/hooks/use-create-deployment';

import type { DeployDto, DeploymentStatusDto, DeploymentProgressDto } from 'src/types/deployment';

import type { StepComponentProps } from '../../../types';

// ----------------------------------------------------------------------

/**
 * Convert a File to a base64-encoded string (without the data URI prefix).
 */
function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // Remove "data:image/png;base64," prefix
      const base64 = result.split(',')[1] || result;
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}


// ----------------------------------------------------------------------

export function DeployDex({ formData }: StepComponentProps) {
  const [isDeploying, setIsDeploying] = useState(false);
  const [deploymentResult, setDeploymentResult] = useState<DeploymentProgressDto | null>(null);

  const { createDeploymentAsync, isCreating, error } = useCreateDeployment();

  const deploymentStatus = formData?.deploymentStatus as DeploymentStatusDto | undefined;
  const githubUsername = deploymentStatus?.github?.username || '';
  const repositoryName = (formData?.repositoryName as string) || '';

  const handleStartDeployment = useCallback(async () => {
    if (!formData) return;

    try {
      // Build logo payload
      let logo: string | null = null;
      let logoFileName: string | null = null;

      if (formData.primaryLogo instanceof File) {
        // User uploaded image: convert blob to base64
        logo = await fileToBase64(formData.primaryLogo);
        logoFileName = formData.primaryLogo.name;
      } else if (typeof formData.primaryLogo === 'string' && formData.primaryLogo) {
        // Preset SVG logo stored as data URI (data:image/svg+xml;base64,...)
        const dataUri = formData.primaryLogo;
        const commaIdx = dataUri.indexOf(',');
        if (commaIdx !== -1) {
          // Extract raw base64 content, strip the data URI prefix
          logo = dataUri.substring(commaIdx + 1);
        } else {
          logo = dataUri;
        }
        // Derive file extension from the data URI mime type
        const mimeMatch = dataUri.match(/^data:image\/([\w+.-]+)/);
        const mime = mimeMatch ? mimeMatch[1] : 'svg';
        const ext = mime.startsWith('svg') ? 'svg' : mime;
        logoFileName = `logo.${ext}`;
      }

      // Extract theme colors
      const { themeConfig } = formData;
      const primaryColor = themeConfig?.primary || '#94B62F';
      const primaryForeground = themeConfig?.primaryForeground || '#FFFFFF';
      const bullish = themeConfig?.bullish || '#00C853';
      const bearish = themeConfig?.bearish || '#FF1744';

      const dto: DeployDto = {
        projectTemplateId: CONFIG.deployment.defaultTemplateId,
        name: (formData.dexDisplayName as string) || formData.projectName || '',
        description: (formData.slogan as string) || null,
        logo,
        logoFileName,
        chainStream: {
          clientId: (formData.chainStreamClientId as string) || '',
          clientSecret: (formData.chainStreamClientSecret as string) || '',
        },
        privy: {
          appId: (formData.privyAppId as string) || '',
          appSecret: (formData.privyAppSecret as string) || '',
        },
        theme: {
          primary: primaryColor,
          primaryForeground,
          bullish,
          bearish,
        },
      };

      setIsDeploying(true);
      const result = await createDeploymentAsync(dto);
      setDeploymentResult(result);
    } catch (err) {
      // Error is handled by the mutation's error state
      setIsDeploying(false);
      console.error('Failed to create deployment:', err);
    }
  }, [formData, createDeploymentAsync]);

  // Calculate progress
  const currentStep = deploymentResult?.currentStep || 0;
  const totalSteps = deploymentResult?.totalSteps || 3;
  const progressPercent = totalSteps > 0 ? Math.round((currentStep / totalSteps) * 100) : 0;
  const stepName = deploymentResult?.stepName || '';

  return (
    <Stack spacing={{ xs: 2, md: 4 }}>
      <Stack spacing={0.5}>
        <Typography 
          variant="h5"
          sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' } }}
        >
          Deploy Your DEX
        </Typography>
        <Typography 
          variant="body1" 
          color="text.secondary"
          sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
        >
          Everything is ready! Click the button below to start the deployment process.
        </Typography>
      </Stack>
      <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.900', p: { xs: 2, md: 4 } }}>
        {!isDeploying ?
          <Stack spacing={{ xs: 1.5, md: 2 }}>
            <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.800', p: { xs: 2, md: 4 } }}>
              <Typography 
                variant="h6"
                sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
              >
                Deployment Summary
              </Typography>
              <Stack spacing={1} sx={{ mt: { xs: 1.5, md: 2 } }}>
                <Box sx={{ 
                  bgcolor: 'grey.900', 
                  px: { xs: 1.5, md: 2.5 }, 
                  py: { xs: 1, md: 1.5 }, 
                  borderRadius: '10px', 
                  width: '100%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: { xs: 0.5, sm: 0 },
                }}>
                  <Typography 
                    variant="body1" 
                    color="text.secondary"
                    sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                  >
                    DEX Config
                  </Typography>
                  <Button variant='text' color="primary" size="small">Done</Button>
                </Box>
                <Box sx={{ 
                  bgcolor: 'grey.900', 
                  px: { xs: 1.5, md: 2.5 }, 
                  py: { xs: 1, md: 1.5 }, 
                  borderRadius: '10px', 
                  width: '100%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: { xs: 0.5, sm: 0 },
                }}>
                  <Typography 
                    variant="body1" 
                    color="text.secondary"
                    sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                  >
                    Repository
                  </Typography>
                  <Typography 
                    variant="body1" 
                    color="text.main"
                    sx={{ 
                      fontSize: { xs: '0.875rem', md: '1rem' },
                      wordBreak: 'break-all',
                    }}
                  >
                    {githubUsername && repositoryName ? `${githubUsername}/${repositoryName}` : '-'}
                  </Typography>
                </Box>
                <Box sx={{ 
                  bgcolor: 'grey.900', 
                  px: { xs: 1.5, md: 2.5 }, 
                  py: { xs: 1, md: 1.5 }, 
                  borderRadius: '10px', 
                  width: '100%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: { xs: 0.5, sm: 0 },
                }}>
                  <Typography 
                    variant="body1" 
                    color="text.secondary"
                    sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                  >
                    Platform
                  </Typography>
                  <Typography 
                    variant="body1" 
                    color="text.main"
                    sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                  >
                    Vercel
                  </Typography>
                </Box>
              </Stack>

              {error && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {(error as any)?.message || 'Failed to create deployment. Please try again.'}
                </Alert>
              )}

              <Button
                variant="contained"
                color="primary"
                fullWidth
                disabled={isCreating}
                sx={{ 
                  mt: { xs: 2, md: 3 },
                  fontSize: { xs: '0.875rem', md: '1rem' },
                  py: { xs: 1, md: 1.5 },
                }}
                size="medium"
                onClick={handleStartDeployment}
              >
                {isCreating ? (
                  <CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />
                ) : (
                  <Iconify icon="lucide:rocket" sx={{ mr: 1, width: { xs: 18, md: 20 }, height: { xs: 18, md: 20 } }} />
                )}
                {isCreating ? 'Creating...' : 'Start Deployment'}
              </Button>
            </Box>

            <Box sx={{ width: '100%', borderRadius: '10px', border: `1px solid`, borderColor: 'divider', p: { xs: 2, md: 4 } }}>
              <Typography 
                variant="h6"
                sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
              >
                What will happen
              </Typography>
              <Stack spacing={0.5} sx={{ mt: { xs: 1.5, md: 2 } }}>
                <Typography 
                  variant="body1" 
                  color="text.secondary" 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1,
                    fontSize: { xs: '0.875rem', md: '1rem' },
                  }}
                >
                  · Fork template repository to your GitHub
                </Typography>
                <Typography 
                  variant="body1" 
                  color="text.secondary" 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1,
                    fontSize: { xs: '0.875rem', md: '1rem' },
                  }}
                >
                  · Commit logo, theme, and configuration files
                </Typography>
                <Typography 
                  variant="body1" 
                  color="text.secondary" 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1,
                    fontSize: { xs: '0.875rem', md: '1rem' },
                  }}
                >
                  · Create Vercel project and set environment variables
                </Typography>
                <Typography 
                  variant="body1" 
                  color="text.secondary" 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1,
                    fontSize: { xs: '0.875rem', md: '1rem' },
                  }}
                >
                  · Deploy to Vercel CDN
                </Typography>
                <Typography 
                  variant="body1" 
                  color="text.secondary" 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1,
                    fontSize: { xs: '0.875rem', md: '1rem' },
                  }}
                >
                  · Configure SSL and domain
                </Typography>
              </Stack>
            </Box>

          </Stack>
          : <Stack spacing={{ xs: 2, md: 3 }}>
            <Box sx={{ 
              width: '100%', 
              borderRadius: '10px', 
              bgcolor: 'grey.800', 
              p: { xs: 2, md: 4 }, 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center' 
            }}>
              <Stack spacing={3} sx={{ mb: { xs: 4, md: 7 }, mt: { xs: 4, md: 8 } }} alignItems="center">
                <Iconify icon="bx:rocket" width={100} height={100} color={primary.main} />
                <Stack spacing={0.5} alignItems="center">
                  <Typography 
                    variant="h6"
                    sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
                  >
                    Deploying Your DEX
                  </Typography>
                  <Typography 
                    variant="body1" 
                    color="text.secondary"
                    sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                  >
                    {stepName ? `Step: ${stepName}` : 'Deploying to Vercel...'}
                  </Typography>
                </Stack>
              </Stack>
              <Stack sx={{ width: '100%' }} spacing={1}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography 
                    variant="body1" 
                    color="text.secondary"
                    sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                  >
                    Progress
                  </Typography>
                  <Typography 
                    variant="body1" 
                    color="text.main"
                    sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                  >
                    {progressPercent}%
                  </Typography>
                </Box>
                <LinearProgress variant="determinate" value={progressPercent} />
              </Stack>
            </Box>
            <Box sx={{ width: '100%', borderRadius: '10px', border: `1px solid`, borderColor: 'divider', p: { xs: 1.5, md: 2 } }}>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ flexWrap: 'wrap' }}>
                <Iconify icon="material-symbols:info-outline" width={20} height={20} color={primary.main} />
                <Typography 
                  color="primary.main"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  The entire process takes approximately 5-7 minutes. Please don&apos;t close this page.
                </Typography>
              </Stack>
            </Box>
          </Stack>
        }


      </Box>
    </Stack>
  );
}
