import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import { useTheme } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { _socials } from 'src/_mock';

import { Logo } from 'src/components/logo';
import { SocialIcon } from 'src/components/iconify';

// ----------------------------------------------------------------------

const LINKS = [
  {
    headline: 'Product',
    children: [
      { name: 'Platform', href: '#' },
      { name: 'Features', href: '#' },
      { name: 'Pricing', href: '#' },
      { name: 'Use Cases', href: '#' },
    ],
  },
  {
    headline: 'Resources',
    children: [
      { name: 'Documentation', href: '#' },
      { name: 'API Reference', href: '#' },
      { name: 'FAQ', href: '#' },
      { name: 'Blog', href: '#' },
    ],
  },
  {
    headline: 'Company', children: [
      { name: 'About', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Contact', href: '#' },
      { name: 'Partners', href: '#' },
    ]
  },
  {
    headline: 'Legal', children: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
    ]
  },
];

// ----------------------------------------------------------------------

export type FooterProps = {
  layoutQuery: Breakpoint;
  sx?: SxProps<Theme>;
};

export function Footer({ layoutQuery, sx }: FooterProps) {
  const theme = useTheme();

  return (
    <Box component="footer" sx={{ position: 'relative', bgcolor: 'background.default', ...sx }}>
      <Divider />

      <Container
        sx={{
          pb: { xs: 3, md: 5 },
          pt: { xs: 5, md: 10 },
          textAlign: 'center',
          [theme.breakpoints.up(layoutQuery)]: { textAlign: 'unset' },
        }}
      >
        <Logo />

        <Grid
          container
          sx={{
            mt: { xs: 2, md: 3 },
            justifyContent: 'center',
            [theme.breakpoints.up(layoutQuery)]: { justifyContent: 'space-between' },
          }}
        >
          <Grid {...{ xs: 12, [layoutQuery]: 3 }}>
            <Typography
              variant="body2"
              sx={{
                mx: 'auto',
                maxWidth: 280,
                fontSize: { xs: '0.875rem', md: '0.875rem' },
                [theme.breakpoints.up(layoutQuery)]: { mx: 'unset' },
              }}
            >
              Launch your own DEX — no code, no limits.
            </Typography>

            <Stack
              direction="row"
              sx={{
                mt: 3,
                mb: 5,
                justifyContent: 'center',
                [theme.breakpoints.up(layoutQuery)]: { mb: 0, justifyContent: 'flex-start' },
              }}
            >
              {_socials.map((social) => (
                <IconButton
                  key={social.name}
                  component="a"
                  href={social.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  <SocialIcon icon={social.name} />
                </IconButton>
              ))}
            </Stack>
          </Grid>

          <Grid {...{ xs: 12, [layoutQuery]: 6 }}>
            <Grid
              container
              spacing={{ xs: 3, [layoutQuery]: 5 }}
              sx={{
                justifyContent: { xs: 'center', [layoutQuery]: 'flex-start' },
              }}
            >
              {LINKS.map((list) => (
                <Grid
                  key={list.headline}
                  xs={6}
                  sx={{
                    flexBasis: { xs: '50%', [layoutQuery]: 'auto' },
                    maxWidth: { xs: '50%', [layoutQuery]: 'none' },
                    flexGrow: { xs: 0, [layoutQuery]: 1 },
                  }}
                >
                  <Stack
                    spacing={2}
                    sx={{
                    width: 1,
                      alignItems: { xs: 'center', [layoutQuery]: 'flex-start' },
                  }}
                >
                    <Typography 
                      component="div" 
                      variant="overline"
                      sx={{
                        fontSize: { xs: '0.7rem', sm: '0.75rem' },
                      }}
                    >
                    {list.headline}
                  </Typography>

                  {list.children.map((link) => (
                    <Link
                      key={link.name}
                      component={RouterLink}
                      href={link.href}
                      color="inherit"
                      variant="body2"
                        sx={{
                          fontSize: { xs: '0.875rem', sm: '0.875rem' },
                        }}
                    >
                      {link.name}
                    </Link>
                  ))}
                </Stack>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>

        <Typography 
          variant="body2" 
          sx={{ 
            mt: { xs: 5, md: 10 },
            fontSize: { xs: '0.875rem', md: '0.875rem' },
          }}
        >
          © 2026 Liberfi. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}

// ----------------------------------------------------------------------

export type HomeFooterProps = {
  sx?: SxProps<Theme>;
};

export function HomeFooter({ sx }: HomeFooterProps) {
  return (
    <Box
      component="footer"
      sx={{
        py: 5,
        textAlign: 'center',
        position: 'relative',
        bgcolor: 'background.default',
        ...sx,
      }}
    >
      <Container>
        <Logo />
        <Box sx={{ mt: 1, typography: 'caption' }}>
          © 2026 Liberfi. All rights reserved.
        </Box>
      </Container>
    </Box>
  );
}
