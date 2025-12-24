'use client';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';


// ----------------------------------------------------------------------

function ConfigurePrivyStepOne({ handleStep }: { handleStep: (step: number) => void }) {
  return (
    <Stack spacing={{ xs: 2, md: 4 }}>
      <Stack spacing={0.5}>
        <Typography
          variant="h5"
          sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' } }}
        >
          Configure your Privy Identity Engine
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
        >
          Privy provides secure Web3 login experiences and seamless embedded wallets for your DEX.
        </Typography>
      </Stack>
      <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.900', p: { xs: 2, md: 4 } }}>
        <Stack spacing={{ xs: 1.5, md: 2 }}>
          <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.800', p: { xs: 2, md: 4 } }}>
            <Typography
              variant="h6"
              sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
            >
              Operation Steps
            </Typography>

            <Stack spacing={2} sx={{ mt: { xs: 1.5, md: 2 } }}>
              <Box sx={{
                bgcolor: 'grey.900',
                px: { xs: 1, md: 2.5 },
                py: { xs: 1, md: 2.5 },
                borderRadius: '10px',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
              }}>
                <Typography
                  variant="body1"
                  color="text.main"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  01 / Register a Privy Account
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  Go to the <Link href="https://dashboard.privy.io/" target="_blank" underline='always'>Privy Dashboard</Link> to create your developer account. This is where you manage all Privy usage for your DEX.
                </Typography>
              </Box>
              <Box sx={{
                bgcolor: 'grey.900',
                px: { xs: 1, md: 2.5 },
                py: { xs: 1, md: 2.5 },
                borderRadius: '10px',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
              }}>
                <Typography
                  variant="body1"
                  color="text.main"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  02 / Create a New Project
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  In the Dashboard, click “Create Project”, set your DEX name, and obtain your exclusive App ID and Secret Key.
                </Typography>
              </Box>
              <Box sx={{
                bgcolor: 'grey.900',
                px: { xs: 1, md: 2.5 },
                py: { xs: 1, md: 2.5 },
                borderRadius: '10px',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
              }}>
                <Typography
                  variant="body1"
                  color="text.main"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  03 / Sync Credentials
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
                >
                  Return to the Liberfi dashboard and enter the obtained keys into the configuration form. We will automatically deploy the frontend login module for you.
                </Typography>
              </Box>
            </Stack>

            <Stack spacing={2} direction="row" mt={3}>
              <Button
                variant="outlined"
                color="primary"
                fullWidth
                size="large"
              // onClick={() => setIsConnected(true)}
              >
                Link Your Privy Project
              </Button>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                size="large"
                onClick={() => handleStep(2)}
              >
                Create Privy Project
              </Button>
            </Stack>
          </Box>

          <Box sx={{ width: '100%', borderRadius: '10px', border: `1px solid`, borderColor: 'divider', p: { xs: 1.5, md: 2 } }}>
            <Typography
              variant="h6"
              sx={{ fontSize: { xs: '1rem', md: '1.25rem' } }}
            >
              What is an Embedded Wallet?
            </Typography>
            <Link
              href="https://vercel.com/signup"
              target="_blank"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                mt: 1,
                fontSize: { xs: '0.875rem', md: '1rem' },
              }}
            >
              Read the Technical Documentation <Iconify icon="mdi:open-in-new" />
            </Link>
          </Box>
        </Stack>
      </Box>
    </Stack>

  );
}

function ConfigurePrivyStepTwo({ handleStep }: { handleStep: (step: number) => void }) {
  return (
    <Stack spacing={{ xs: 2, md: 4 }}>
      <Stack spacing={0.5}>
        <Typography
          variant="h5"
          sx={{ fontSize: { xs: '1.1rem', md: '1.5rem' } }}
        >
          Privy Project Configuration
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
        >
          Bind your Privy project credentials to enable user authentication and embedded wallet functionality for your custom DEX.
        </Typography>
      </Stack>
      <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.900', p: { xs: 2, md: 4 } }}>
        <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.800', p: { xs: 2, md: 4 } }}>
          <Stack spacing={3}>
            <Stack spacing={1}>
              <Typography
                variant="h6"
                color="grey.400"
                sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
              >
                PRIVY_APP_ID
              </Typography>
              <TextField
                fullWidth
                placeholder="clxxxxxxxxxxxxxxxxxxx"
              // value={appId}
              // onChange={(e) => setAppId(e.target.value)}
              />
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontSize: { xs: '0.75rem', md: '0.875rem' } }}
              >
                Get it from Privy Dashboard &gt; Settings.
              </Typography>
            </Stack>

            <Stack spacing={1}>
              <Typography
                variant="h6"
                color="grey.400"
                sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
              >
                PRIVY_APP_SECRET
              </Typography>
              <TextField
                fullWidth
                placeholder="••••••••••••••••••••••••"
              // value={appId}
              // onChange={(e) => setAppId(e.target.value)}
              />
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontSize: { xs: '0.75rem', md: '0.875rem' } }}
              >
                Used for backend API authorization. Keep it strictly confidential.
              </Typography>
            </Stack>

            <Stack spacing={1}>
              <Typography
                variant="h6"
                color="grey.400"
                sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
              >
                VERIFICATION_KEY  (Optional)
              </Typography>
              <TextField
                fullWidth
                placeholder="-- BEGIN PUBLIC KEY --"
              // value={appId}
              // onChange={(e) => setAppId(e.target.value)}
              />
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontSize: { xs: '0.75rem', md: '0.875rem' } }}
              >
                Configure this option to enable advanced webhook verification.
              </Typography>
            </Stack>
          </Stack>

          <Stack spacing={2} direction="row" mt={3}>
            <Button
              variant="outlined"
              color="primary"
              fullWidth
              size="large"
            // onClick={() => setIsConnected(true)}
            >
              Link Your Privy Project
            </Button>
            <Button
              variant="contained"
              color="primary"
              fullWidth
              size="large"
              onClick={() => handleStep(3)}
            >
              Create Privy Project
            </Button>
          </Stack>
        </Box>
      </Box>
    </Stack>
  );
}


function ConfigurePrivyStepThree() {
  return (
    <Stack spacing={{ xs: 2, md: 4 }}>
      <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.900', p: { xs: 2, md: 4 } }}>
        <Box sx={{ width: '100%', borderRadius: '10px', bgcolor: 'grey.800', p: { xs: 2, md: 4 } }}>
          <Stack spacing={1} >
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
                App_ID
              </Typography>
              <Typography
                variant="body1"
                color="text.main"
                sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}
              >
                clxxxxxxxxxxxxxx92d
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
                Key_Status
              </Typography>
              <Typography
                variant="body1"
                color="primary"
                sx={{
                  fontSize: { xs: '0.75rem', md: '1rem' },
                  wordBreak: 'break-all',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <Iconify icon="mdi:check" color="primary" /> <span style={{ marginLeft: 1 }}>Verified</span>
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
                Provider
              </Typography>
              <Typography
                variant="body1"
                color="text.main"
                sx={{
                  fontSize: { xs: '0.875rem', md: '1rem' },
                  wordBreak: 'break-all',
                }}
              >
                Privy.io (EVM_Chain)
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
                Auth_Methods
              </Typography>
              <Typography
                variant="body1"
                color="text.main"
                sx={{
                  fontSize: { xs: '0.875rem', md: '1rem' },
                  wordBreak: 'break-all',
                }}
              >
                Email, Google, Twitter
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Box>
    </Stack>
  )
}

export function ConfigurePrivy() {
  const [currentStep, setCurrentStep] = useState(1);

  const handleStep = (step: number) => {
    setCurrentStep(step);
  }

  return (
    <>
      {currentStep === 1 && <ConfigurePrivyStepOne handleStep={handleStep} />}
      {currentStep === 2 && <ConfigurePrivyStepTwo handleStep={handleStep} />}
      {currentStep === 3 && <ConfigurePrivyStepThree />}
    </>
  );
}