'use client';

import { useRef, useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Step from '@mui/material/Step';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Stepper from '@mui/material/Stepper';
import StepLabel from '@mui/material/StepLabel';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import StepContent from '@mui/material/StepContent';
import useMediaQuery from '@mui/material/useMediaQuery';
import CircularProgress from '@mui/material/CircularProgress';

import { useDeployment } from 'src/hooks/use-deployment';
import { useOAuthState } from 'src/hooks/use-oauth-state';
import { useDeploymentStatus } from 'src/hooks/use-deployment-status';

import { DashboardContent } from 'src/layouts/dashboard';

import { StepContentItem } from 'src/components/step-content';

// import { Payment } from './components/payment';
import { Branding } from './components/branding';
import { DeployStep } from './components/deploy';
import { DeploymentDetail } from './components/deployment-detail';
// import { FeeReferral } from './components/fee-referral';
import { ProjectName, TypeSelection, ComponentsSelection } from './components';

import type { FormData } from './types';

// ----------------------------------------------------------------------

const steps = [
  {
    label: 'Project Name',
    component: ProjectName,
  },
  {
    label: 'Type Selection',
    component: TypeSelection,
  },
  {
    label: 'Components Selection',
    component: ComponentsSelection,
  },
  {
    label: 'Branding',
    component: Branding,
  },
  // {
  //   label: 'Fee & Referral Setting',
  //   component: FeeReferral,
  // },
  // {
  //   label: 'Payment',
  //   component: Payment,
  // },
  {
    label: 'Deploy',
    component: DeployStep,
  }
];

export function BlankView({ title }: { title: string }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const stepperScrollRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const oauthStateGenerated = useRef(false);

  // Deployment query
  const { deployment, loading: deploymentLoading, refetch: refetchDeployment } = useDeployment();

  // Deployment status (OAuth connection status)
  const { status: deploymentStatus, refetch: refetchDeploymentStatus } = useDeploymentStatus();

  // OAuth state for GitHub and Vercel
  const githubOAuth = useOAuthState('github');
  const vercelOAuth = useOAuthState('vercel');

  // Generate OAuth states sequentially to avoid session race condition.
  // express-session reads/writes the whole session per request, so parallel
  // POST /auth/oauth/state calls would overwrite each other's state.
  useEffect(() => {
    if (!deploymentLoading && !deployment && !oauthStateGenerated.current) {
      oauthStateGenerated.current = true;
      githubOAuth
        .generateAsync()
        .then((state) => {
          setFormData((prev) => ({ ...prev, githubOAuthState: state }));
          return vercelOAuth.generateAsync();
        })
        .then((state) => {
          setFormData((prev) => ({ ...prev, vercelOAuthState: state }));
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deploymentLoading, deployment]);

  // Sync deployment status into formData so child components can read it
  useEffect(() => {
    if (deploymentStatus) {
      setFormData((prev) => ({
        ...prev,
        deploymentStatus,
        refetchDeploymentStatus,
      }));
    }
  }, [deploymentStatus, refetchDeploymentStatus]);
  
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    projectName: '',
    typeSelection: 'dex',
    componentsSelection: '1',
    branding: '1',
    networks: ['ethereum'],
    slogan: '',
    dexDisplayName: '',
    primaryLogo: null,
  });
  const [stepValidation, setStepValidation] = useState<boolean[]>(
    new Array(steps.length).fill(false).map((_, index) => index >= 1)
  );

  const handleNext = () => {
    setActiveStep((prevActiveStep) => {
      const nextStep = prevActiveStep + 1;
      
      if (isMobile) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        setTimeout(() => {
          const activeStepElement = stepRefs.current[nextStep];
          const scrollContainer = stepperScrollRef.current;
          
          if (activeStepElement && scrollContainer) {
            const { left: containerLeft, width: containerWidth } = scrollContainer.getBoundingClientRect();
            const { left: stepLeft, width: stepWidth } = activeStepElement.getBoundingClientRect();
            const { scrollLeft } = scrollContainer;
            
            const stepCenter = stepLeft - containerLeft + stepWidth / 2;
            const containerCenter = containerWidth / 2;
            const targetScrollLeft = scrollLeft + stepCenter - containerCenter;
            
            scrollContainer.scrollTo({
              left: targetScrollLeft,
              behavior: 'smooth',
            });
          }
        }, 100);
      }
      
      return nextStep;
    });
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
    setFormData({
      projectName: '',
      typeSelection: 'dex',
      componentsSelection: '1',
      branding: '1',
      networks: ['ethereum'],
      slogan: '',
      dexDisplayName: '',
      primaryLogo: null,
    });
    setStepValidation(
      new Array(steps.length).fill(false).map((_, index) => index >= 1)
    );
  };

  const handleFormDataChange = useCallback((data: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  }, []);

  const handleValidationChange = useCallback((stepIndex: number, isValid: boolean) => {
    setStepValidation((prev) => {
      const newValidation = [...prev];
      while (newValidation.length <= stepIndex) {
        newValidation.push(true);
      }
      if (newValidation[stepIndex] !== isValid) {
        newValidation[stepIndex] = isValid;
        return newValidation;
      }
      return prev;
    });
  }, []);

  useEffect(() => {
    if (isMobile && stepperScrollRef.current) {
      const activeStepElement = stepRefs.current[activeStep];
      const scrollContainer = stepperScrollRef.current;
      
      if (activeStepElement && scrollContainer) {
        const { left: containerLeft, width: containerWidth } = scrollContainer.getBoundingClientRect();
        const { left: stepLeft, width: stepWidth } = activeStepElement.getBoundingClientRect();
        const { scrollLeft } = scrollContainer;
        
        const stepCenter = stepLeft - containerLeft + stepWidth / 2;
        const containerCenter = containerWidth / 2;
        const targetScrollLeft = scrollLeft + stepCenter - containerCenter;
        
        scrollContainer.scrollTo({
          left: targetScrollLeft,
          behavior: 'smooth',
        });
      }
    }
  }, [activeStep, isMobile]);

  // Loading state while checking deployment
  if (deploymentLoading) {
    return (
      <DashboardContent maxWidth="xl">
        <Box display="flex" justifyContent="center" alignItems="center" sx={{ minHeight: 400 }}>
          <CircularProgress />
        </Box>
      </DashboardContent>
    );
  }

  // If user already has a deployment, show deployment details
  if (deployment) {
    return (
      <DashboardContent>
        <DeploymentDetail deployment={deployment} onRefresh={() => refetchDeployment()} />
      </DashboardContent>
    );
  }

  // No deployment found, show the creation form
  return (
    <DashboardContent maxWidth="xl">
      {isMobile ? (
        <Box>
          <Box
            ref={stepperScrollRef}
            sx={{
              mb: 3,
              overflowX: 'auto',
              overflowY: 'hidden',
              width: '100%',
              scrollBehavior: 'smooth',
              '&::-webkit-scrollbar': {
                height: '4px',
              },
              '&::-webkit-scrollbar-track': {
                backgroundColor: 'transparent',
              },
              '&::-webkit-scrollbar-thumb': {
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                borderRadius: '2px',
              },
            }}
          >
            <Stepper 
              activeStep={activeStep} 
              orientation="horizontal"
              sx={{
                minWidth: 'max-content',
                width: 'max-content',
                pb: 1,
                '& .MuiStep-root': {
                  minWidth: '80px',
                  padding: '0 8px',
                },
                '& .MuiStepLabel-root': {
                  flexDirection: 'column',
                  alignItems: 'center',
                },
                '& .MuiStepLabel-label': {
                  fontSize: '0.7rem',
                  lineHeight: 1.2,
                  textAlign: 'center',
                  mt: 0.5,
                  whiteSpace: 'nowrap',
                },
                '& .MuiStepConnector-root': {
                  top: '12px',
                  left: 'calc(-50% + 20px)',
                  right: 'calc(50% + 20px)',
                },
              }}
            >
              {steps.map((step, index) => (
                <Step 
                  key={step.label}
                  ref={(el) => {
                    stepRefs.current[index] = el;
                  }}
                >
                  <StepLabel
                    StepIconProps={{
                      sx: {
                        width: 24,
                        height: 24,
                        fontSize: '0.75rem',
                      },
                    }}
                  >
                    <Typography 
                      variant="caption"
                      sx={{ 
                        fontSize: '0.65rem',
                        whiteSpace: 'nowrap',
                        display: 'block',
                        textAlign: 'center',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {step.label}
                    </Typography>
                  </StepLabel>
                </Step>
              ))}
            </Stepper>
          </Box>
          <Box>
            <StepContentItem
              isFirst={activeStep === 0 || activeStep === steps.length - 1}
              isLast={activeStep === steps.length - 1}
              onNext={handleNext}
              onBack={handleBack}
              canContinue={stepValidation[activeStep] ?? true}
            >
              {(() => {
                const StepComponent = steps[activeStep].component;
                return (
                  <StepComponent
                    formData={formData}
                    onFormDataChange={handleFormDataChange}
                    onValidationChange={(isValid) => handleValidationChange(activeStep, isValid)}
                    onBack={handleBack}
                  />
                );
              })()}
            </StepContentItem>
          </Box>
        </Box>
      ) : (
        <Stepper 
          activeStep={activeStep} 
          orientation="vertical"
        >
        {steps.map((step, index) => (
          <Step key={step.label}>
            <StepLabel>
                <Typography 
                  variant="h5"
                  sx={{ 
                    fontSize: { xs: '0.875rem', sm: '1rem', md: '1.25rem' },
                    wordBreak: 'break-word',
                  }}
                >
                  {step.label}
                </Typography>
            </StepLabel>
            <StepContent>
              <StepContentItem
                isFirst={index === 0 || index === steps.length - 1}
                isLast={index === steps.length - 1}
                onNext={handleNext}
                onBack={handleBack}
                  canContinue={stepValidation[index] ?? true}
              >
                {(() => {
                  const StepComponent = step.component;
                  return (
                    <StepComponent
                      formData={formData}
                      onFormDataChange={handleFormDataChange}
                      onValidationChange={(isValid) => handleValidationChange(index, isValid)}
                      onBack={handleBack}
                    />
                  );
                })()}
              </StepContentItem>
            </StepContent>
          </Step>
        ))}
      </Stepper>
      )}
      {activeStep === steps.length && (
        <Paper 
          square 
          elevation={0} 
          sx={{ 
            p: { xs: 2, md: 3 },
            mt: { xs: 2, md: 3 },
          }}
        >
          <Typography sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Button 
            onClick={handleReset}
            variant="contained"
            color="primary"
            sx={{ 
              mt: { xs: 2, md: 1 }, 
              mr: 1,
              width: { xs: '100%', sm: 'auto' },
            }}
            fullWidth={isMobile}
          >
            Reset
          </Button>
        </Paper>
      )}
    </DashboardContent>
  );
}
