import type { MotionProps } from 'framer-motion';
import type { StackProps } from '@mui/material/Stack';
import type { Theme, SxProps } from '@mui/material/styles';

import { m } from 'framer-motion';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { varAlpha, textGradient, hexToRgbChannel } from 'src/theme/styles';

import { varFade } from 'src/components/animate';
import StartIcon from 'src/assets/icons/start-icon';

// ----------------------------------------------------------------------

type TextProps = {
  sx?: SxProps<Theme>;
  title: React.ReactNode;
  variants?: MotionProps['variants'];
};

type Props = StackProps & {
  center?: boolean;
  txtGradient?: string;
  title: React.ReactNode;
  caption?: React.ReactNode;
  description?: React.ReactNode;
  slotProps?: {
    title?: Omit<TextProps, 'title'>;
    caption?: Omit<TextProps, 'title'>;
    description?: Omit<TextProps, 'title'>;
  };
};

export function SectionTitle({
  title,
  caption,
  slotProps,
  txtGradient,
  description,
  center = false,
  ...other
}: Props) {
  const theme = useTheme();

  return (
    <Stack spacing={{ xs: 2, md: 3 }} {...other}>
      <Box sx={{ display: 'flex', justifyContent: center ? 'center' : 'flex-start' }}>
        {caption && (
          <SectionSubtitle title={caption} />
        )}
      </Box>
      <Typography
        component={m.h2}
        variant="h2"
        variants={slotProps?.title?.variants ?? varFade({ distance: 24 }).inUp}
        sx={{
          fontSize: { xs: '1.75rem', sm: '2.125rem', md: '3.75rem' },
          lineHeight: { xs: 1.3, md: 1.2 },
          ...slotProps?.title?.sx,
        }}
      >
        {`${title} `}
        <Box
          component="span"
          sx={{
            display: 'inline-block',
            ...textGradient(`to right, #FFFFFF 0%, #CAFC60 100%`),
          }}
        >
          {txtGradient}
        </Box>
      </Typography>

      {description && (
        <Typography
          component={m.p}
          variants={slotProps?.description?.variants ?? varFade({ distance: 24 }).inUp}
          sx={{
            color: 'text.secondary',
            fontSize: { xs: '0.875rem', md: '1rem' },
            lineHeight: { xs: 1.6, md: 1.75 },
            ...slotProps?.description?.sx,
          }}
        >
          {description}
        </Typography>
      )}
    </Stack>
  );
}

// ----------------------------------------------------------------------

export function SectionCaption({ title, variants, sx }: TextProps) {
  return (
    <Stack
      component={m.span}
      variants={variants ?? varFade({ distance: 24 }).inUp}
      sx={{ typography: 'overline', color: 'text.disabled', ...sx }}
    >
      {title}
    </Stack>
  );
}

export function SectionSubtitle({ title, variants, sx }: TextProps) {
  return (
    <Stack 
      spacing={0.5} 
      direction="row" 
      alignItems="center" 
      sx={{ 
        borderRadius: 4, 
        backgroundColor: 'rgba(202,253,92,0.15)', 
        padding: { xs: '6px 10px', md: '8px 12px' }, 
        width: 'fit-content' 
      }}
    >
      <StartIcon />
      <Typography
        component={m.p}
        variant="body2"
        variants={variants ?? varFade({ distance: 24 }).inUp}
        sx={{ 
          color: 'primary.main',
          fontSize: { xs: '0.75rem', md: '0.875rem' },
          ...sx 
        }}
      >
        {title}
      </Typography>
    </Stack>
  );
} 