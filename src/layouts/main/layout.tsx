'use client';

import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';

import Link from 'next/link';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';

import { usePathname } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { V8_URLS, ArrowRightIcon, ExternalLinkIcon } from 'src/sections/home/_v8/primitives';

import { Main } from './main';
import { NavMobile } from './nav/mobile';
import { Footer, HomeFooter } from './footer';
import { HeaderBase } from '../core/header-base';
import { LayoutSection } from '../core/layout-section';
import { navData as mainNavData } from '../config-nav-main';

import type { NavMainProps } from './nav/types';

// ----------------------------------------------------------------------

export type MainLayoutProps = {
  sx?: SxProps<Theme>;
  children: React.ReactNode;
  data?: {
    nav?: NavMainProps['data'];
  };
};

export function MainLayout({ sx, data, children }: MainLayoutProps) {
  const theme = useTheme();

  const pathname = usePathname();

  const mobileNavOpen = useBoolean();

  const homePage = pathname === '/';

  const layoutQuery: Breakpoint = 'md';

  const navData = data?.nav ?? mainNavData;

  return (
    <>
      <NavMobile data={navData} open={mobileNavOpen.value} onClose={mobileNavOpen.onFalse} />

      <LayoutSection
        /** **************************************
         * Header
         *************************************** */
        headerSection={
          <HeaderBase
            layoutQuery={layoutQuery}
            onOpenNav={mobileNavOpen.onTrue}
            slotsDisplay={{
              account: false,
              helpLink: false,
              contacts: false,
              searchbar: false,
              workspaces: false,
              localization: false,
              notifications: false,
              menuButton: false, // V8 header has no center nav items, so no hamburger on mobile
            }}
            slots={{
              topArea: (
                <Alert severity="info" sx={{ display: 'none', borderRadius: 0 }}>
                  This is an info Alert.
                </Alert>
              ),
              // centerArea intentionally omitted — old Platform/Dashboard center
              // nav replaced by the right-area CTA group below.
              rightArea: (
                <Box
                  sx={{
                    display: 'none',
                    [theme.breakpoints.up(layoutQuery)]: {
                      display: 'flex',
                      gap: 1.25,
                      alignItems: 'center',
                    },
                  }}
                >
                  <Button
                    component={Link}
                    href={V8_URLS.dashboard}
                    variant="contained"
                    color="primary"
                    size="small"
                    endIcon={<ArrowRightIcon size={12} />}
                    sx={{
                      borderRadius: 9999,
                      px: 2.25,
                      height: 36,
                      fontWeight: 700,
                      fontSize: 13,
                      whiteSpace: 'nowrap',
                      boxShadow: '0 0 20px rgba(202,253,92,.22)',
                      '&:hover': { boxShadow: '0 0 28px rgba(202,253,92,.4)' },
                    }}
                  >
                    Start Building Free
                  </Button>
                  <Button
                    component="a"
                    href={V8_URLS.dex}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outlined"
                    size="small"
                    endIcon={<ExternalLinkIcon />}
                    sx={{
                      borderRadius: 9999,
                      px: 2.25,
                      height: 36,
                      fontWeight: 700,
                      fontSize: 13,
                      whiteSpace: 'nowrap',
                      color: 'common.white',
                      borderColor: 'rgba(145,158,171,.28)',
                      '&:hover': {
                        borderColor: 'primary.main',
                        color: 'primary.main',
                        background: 'transparent',
                      },
                    }}
                  >
                    Launch App
                  </Button>
                </Box>
              ),
            }}
          />
        }
        /** **************************************
         * Footer
         *************************************** */
        footerSection={<Footer layoutQuery={layoutQuery} />}
        /** **************************************
         * Style
         *************************************** */
        sx={sx}
      >
        <Main>{children}</Main>
      </LayoutSection>
    </>
  );
}
