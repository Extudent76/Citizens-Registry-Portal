import { Alert, Button, Box } from '@mui/material';

const ErrorMessage = ({ message, onRetry, severity = 'error' }) => (
  <Box p={2}>
    <Alert
      severity={severity}
      action={
        onRetry ? (
          <Button
            color="inherit"
            size="small"
            onClick={onRetry}
          >
            Retry
          </Button>
        ) : null
      }
    >
      {message}
    </Alert>
  </Box>
);

export default ErrorMessage;
