import type { BoxProps } from '@mui/material/Box';

import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

type HomeChipProps = BoxProps & {
  text: string;
};

const StyledChip = styled(Box)(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  height: 40,
  padding: '0 16px',
  borderRadius: '20px',
  backgroundColor: 'rgba(202, 253, 92, 0.04)',
  backdropFilter: 'blur(10px)',
  border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(202, 253, 92, 0.1)' : 'rgba(202, 253, 92, 0.08)'}`,
}));

const IconWrapper = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  gap: 4,
  flexShrink: 0,
}));

// ----------------------------------------------------------------------

export function HomeChip({ text, sx, ...other }: HomeChipProps) {
  const renderIcons = (
    <IconWrapper>
      {/* Connection icons from SVG */}
      <Box
        component="svg"
        viewBox="13 8 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        sx={{
          width: 24,
          height: 24,
          flexShrink: 0,
          display: 'block',
        }}
      >
        <path
          d="M22 14.5C22 14.3274 21.8601 14.1875 21.6875 14.1875C20.652 14.1875 19.8125 13.348 19.8125 12.3125C19.8125 12.1399 19.6726 12 19.5 12C19.3274 12 19.1875 12.1399 19.1875 12.3125C19.1875 13.348 18.348 14.1875 17.3125 14.1875C17.1399 14.1875 17 14.3274 17 14.5C17 14.6726 17.1399 14.8125 17.3125 14.8125C18.348 14.8125 19.1875 15.652 19.1875 16.6875C19.1875 16.8601 19.3274 17 19.5 17C19.6726 17 19.8125 16.8601 19.8125 16.6875C19.8125 15.652 20.652 14.8125 21.6875 14.8125C21.8601 14.8125 22 14.6726 22 14.5Z"
          fill="#CAFD5C"
        />
        <path
          d="M29.5 14C29.5 13.7239 29.2761 13.5 29 13.5C28.7239 13.5 28.5 13.7239 28.5 14C28.5 16.4849 26.4852 18.5 24 18.5C23.7239 18.5 23.5 18.7239 23.5 19C23.5 19.2761 23.7239 19.5 24 19.5C26.4853 19.5 28.5 21.5142 28.5 24C28.5 24.2761 28.7239 24.5 29 24.5C29.2761 24.5 29.5 24.2761 29.5 24C29.5 21.5141 31.5141 19.5 34 19.5C34.2761 19.5 34.5 19.2761 34.5 19C34.5 18.7239 34.2761 18.5 34 18.5C31.5142 18.5 29.5 16.4849 29.5 14Z"
          fill="#CAFD5C"
        />
        <path
          d="M20.5 20.5C20.5 20.2239 20.2761 20 20 20C19.7239 20 19.5 20.2239 19.5 20.5C19.5 22.1569 18.1569 23.5 16.5 23.5C16.2239 23.5 16 23.7239 16 24C16 24.2761 16.2239 24.5 16.5 24.5C18.1569 24.5 19.5 25.8431 19.5 27.5C19.5 27.7761 19.7239 28 20 28C20.2761 28 20.5 27.7761 20.5 27.5C20.5 25.8431 21.8431 24.5 23.5 24.5C23.7761 24.5 24 24.2761 24 24C24 23.7239 23.7761 23.5 23.5 23.5C21.8431 23.5 20.5 22.1569 20.5 20.5Z"
          fill="#CAFD5C"
        />
      </Box>
    </IconWrapper>
  );

  return (
    <StyledChip sx={sx} {...other}>
      {renderIcons}
      <Typography
        variant="body2"
        sx={{
          color: '#CAFD5C',
          fontWeight: 500,
          fontSize: '14px',
          lineHeight: '20px',
        }}
      >
        {text}
      </Typography>
    </StyledChip>
  );
}
