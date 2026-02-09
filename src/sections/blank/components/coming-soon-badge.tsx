import Box from '@mui/material/Box';

// ----------------------------------------------------------------------

type ComingSoonBadgeProps = {
  sx?: object;
};

export function ComingSoonBadge({ sx }: ComingSoonBadgeProps) {
  return (
    <Box
      sx={{
        position: 'absolute',
        top: { xs: 8, sm: 12 },
        right: { xs: 8, sm: 12 },
        zIndex: 10,
        px: 1.5,
        py: 0.5,
        borderRadius: 1,
        bgcolor: 'warning.main',
        color: 'warning.contrastText',
        fontSize: '0.75rem',
        fontWeight: 'bold',
        lineHeight: 1.5,
        whiteSpace: 'nowrap',
        ...sx,
      }}
    >
      Coming Soon
    </Box>
  );
}
