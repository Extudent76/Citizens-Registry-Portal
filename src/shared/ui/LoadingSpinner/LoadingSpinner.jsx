import { Box, CircularProgress, Typography } from '@mui/material';

const sizeMap = {
  small: 24,
  medium: 40,
  large: 56,
};

const LoadingSpinner = ({ size = 'medium', message, overlay = false }) => {
  const px = sizeMap[size] ?? sizeMap.medium;

  const content = (
    <Box display="flex" flexDirection="column" alignItems="center" gap={1}>
      <CircularProgress size={px} />
      {message && (
        <Typography variant="body2" color="text.secondary">
          {message}
        </Typography>
      )}
    </Box>
  );

  if (overlay) {
    return (
      <Box
        position="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        display="flex"
        alignItems="center"
        justifyContent="center"
        bgcolor="rgba(255,255,255,0.7)"
        zIndex={10}
      >
        {content}
      </Box>
    );
  }

  return (
    <Box display="flex" alignItems="center" justifyContent="center" p={2}>
      {content}
    </Box>
  );
};

export default LoadingSpinner;
