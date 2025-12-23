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

import { DashboardContent } from 'src/layouts/dashboard';

import { StepContentItem } from 'src/components/step-content';

import { Payment } from './components/payment';
import { Branding } from './components/branding';
import { DeployStep } from './components/deploy';
import { FeeReferral } from './components/fee-referral';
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
  {
    label: 'Fee & Referral Setting',
    component: FeeReferral,
  },
  {
    label: 'Payment',
    component: Payment,
  },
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
  
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    projectName: '',
    componentsSelection: '1',
    branding: '1',
    networks: ['ethereum'],
    slogan: '',
    dexDisplayName: '',
    primaryLogo: null,
  });
  const [stepValidation, setStepValidation] = useState<boolean[]>(
    new Array(steps.length).fill(false).map((_, index) => index >= 2)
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
      componentsSelection: '1',
      branding: '1',
      networks: ['ethereum'],
      slogan: '',
      dexDisplayName: '',
      primaryLogo: null,
    });
    setStepValidation(
      new Array(steps.length).fill(false).map((_, index) => index >= 2)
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
              isFirst={activeStep === 0}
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
                  isFirst={index === 0}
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
