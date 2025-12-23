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
    <Stack spacing={3} {...other}>
      <Box sx={{ display: 'flex', justifyContent: center ? 'center' : 'flex-start' }}>
        {caption && (
          <SectionSubtitle title={caption} />
        )}
      </Box>
      <Typography
        component={m.h2}
        variant="h2"
        variants={slotProps?.title?.variants ?? varFade({ distance: 24 }).inUp}
        sx={slotProps?.title?.sx}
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
          sx={{ color: 'text.secondary', ...slotProps?.description?.sx }}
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
    <Stack spacing={0.5} direction="row" alignItems="center" sx={{ borderRadius: 4, backgroundColor: 'rgba(202,253,92,0.08)', padding: '8px 12px', width: 'fit-content' }}>
      <StartIcon />
      <Typography
        component={m.p}
        variant="body2"
        variants={variants ?? varFade({ distance: 24 }).inUp}
        sx={{ color: 'primary.main', ...sx }}
      >
        {title}
      </Typography>
    </Stack>
  );
} 