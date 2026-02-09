'use client';

import { useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import Step from '@mui/material/Step';
import Stepper from '@mui/material/Stepper';
import StepLabel from '@mui/material/StepLabel';
import Typography from '@mui/material/Typography';
import StepContent from '@mui/material/StepContent';

import { textGradient } from 'src/theme/styles';

import { StepContentItem } from 'src/components/step-content';

import { DeployDex } from './step-deploy/deploy-dex';
import { ConnectGithub } from './step-github/connect-github';
import { ConfigurePrivy } from './step-privy/configure-privy';
import { VercelConnection } from './step-vercel/vercel-connection';
import { ConfigureChainStream } from './step-chainstream/configure-chainstream';

import type { StepComponentProps } from '../../types';

// ----------------------------------------------------------------------

const steps = [
  {
    label: 'GitHub Authorization',
    description: 'Connect your GitHub account',
    component: ConnectGithub,
  },
  {
    label: 'Vercel Connection',
    description: 'Connect to Vercel for automated deployment',
    component: VercelConnection,
  },
  {
    label: 'Configure ChainStream',
    description: 'Real-time market data and trading infrastructure',
    component: ConfigureChainStream,
  },
  {
    label: 'Configure Privy Identity',
    description: 'Secure Web3 login and embedded wallets for your DEX',
    component: ConfigurePrivy,
  },
  {
    label: 'Deploy DEX',
    description: 'Launch your DEX to production',
    component: DeployDex,
  },
];

// ----------------------------------------------------------------------

export function DeployStep({ formData, onFormDataChange, onBack }: StepComponentProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [stepValidation, setStepValidation] = useState<boolean[]>([false]);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    if (activeStep === 0) {
      // First sub-step: go back to previous outer step
      onBack?.();
    } else {
      setActiveStep((prevActiveStep) => prevActiveStep - 1);
    }
  };

  const handleFormDataChange = useCallback(
    (data: Parameters<NonNullable<StepComponentProps['onFormDataChange']>>[0]) => {
      onFormDataChange?.(data);
    },
    [onFormDataChange]
  );

  const handleValidationChange = useCallback(
    (stepIndex: number, isValid: boolean) => {
      setStepValidation((prev) => {
        const newValidation = [...prev];
        if (newValidation[stepIndex] !== isValid) {
          newValidation[stepIndex] = isValid;
          return newValidation;
        }
        return prev;
      });
    },
    []
  );

  return (
    <Box>
      <Box
        component="span"
        sx={{
          ...textGradient(`to right, #FFFFFF 0%, #CAFC60 100%`),
          fontSize: { xs: '1.5rem', md: '2rem' },
          fontWeight: 'bold',
        }}
      >
        Deploy
      </Box>
      <Typography sx={{ mt: 2, fontSize: { xs: '1rem', md: '1.2rem' } }}>
        Push your configuration on-chain and finalize your DEX environment.
      </Typography>
      <Stepper activeStep={activeStep} sx={{ mt: 4 }} orientation="vertical">
        {steps.map((step, index) => (
          <Step key={step.label}>
            <StepLabel>
              <Typography variant="h5">{step.label}</Typography>
              <Typography variant='body1' color='text.secondary'>{step.description}</Typography>
            </StepLabel>
            <StepContent>
              <StepContentItem
                isFirst={false}
                isLast={index === steps.length - 1}
                onNext={handleNext}
                onBack={handleBack}
                canContinue={stepValidation[index]}
              >
                {(() => {
                  const StepComponent = step.component;
                  return (
                    <StepComponent
                      formData={formData}
                      onFormDataChange={handleFormDataChange}
                      onValidationChange={(isValid) => handleValidationChange(index, isValid)}
                    />
                  );
                })()}
              </StepContentItem>
            </StepContent>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
}