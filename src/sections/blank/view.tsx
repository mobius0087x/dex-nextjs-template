'use client';

import { useState, useCallback } from 'react';

import Step from '@mui/material/Step';
import StepContent from '@mui/material/StepContent';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { DashboardContent } from 'src/layouts/dashboard';

import { StepContentItem } from 'src/components/step-content';

import { ProjectName, StepCreateAd, TypeSelection, ComponentsSelection } from './components';

import type { FormData } from './types';

// ----------------------------------------------------------------------

const steps = [
  {
    label: 'Progect Name',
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
];

export function BlankView({ title }: { title: string }) {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    projectName: '',
  });
  const [stepValidation, setStepValidation] = useState<boolean[]>([false, false, true]);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
    setFormData({ projectName: '' });
    setStepValidation([false, false, true]);
  };

  const handleFormDataChange = useCallback((data: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  }, []);

  const handleValidationChange = useCallback((stepIndex: number, isValid: boolean) => {
    setStepValidation((prev) => {
      const newValidation = [...prev];
      if (newValidation[stepIndex] !== isValid) {
        newValidation[stepIndex] = isValid;
        return newValidation;
      }
      return prev;
    });
  }, []);

  return (
    <DashboardContent maxWidth="xl">
      <Stepper activeStep={activeStep} orientation="vertical">
        {steps.map((step, index) => (
          <Step key={step.label}>
            <StepLabel>
              <Typography variant="h5">{step.label}</Typography>
            </StepLabel>
            <StepContent>
              <StepContentItem
                isFirst={index === 0}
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
      {activeStep === steps.length && (
        <Paper square elevation={0} sx={{ p: 3 }}>
          <Typography>All steps completed - you&apos;re finished</Typography>
          <Button onClick={handleReset} sx={{ mt: 1, mr: 1 }}>
            Reset
          </Button>
        </Paper>
      )}
    </DashboardContent>
  );
}
