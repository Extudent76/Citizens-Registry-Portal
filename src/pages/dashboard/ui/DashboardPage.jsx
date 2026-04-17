import { Container, Box, Typography, Skeleton, Alert, Button, Grid } from '@mui/material';
import { DashboardStatsWidget } from '@/widgets/dashboard-stats';
import { useEffect } from 'react';
import useDashboardData from '../model/useDashboardData';
import RefreshIcon from '@mui/icons-material/Refresh';

const DashboardPage = () => {
  const { statistics, loading, error, retry } = useDashboardData();

  useEffect(() => {
    if (!loading && !error && statistics.totalCitizens === 0) {
      retry();
    }
  }, []);

  if (loading) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Skeleton variant="text" width={300} height={48} sx={{ mb: 1 }} />
          <Skeleton variant="text" width={400} height={24} />
        </Box>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[1, 2, 3, 4].map((i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <Skeleton variant="rectangular" height={120} sx={{ borderRadius: 2 }} />
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mb: 3 }}>
          <Skeleton variant="text" width={250} height={40} sx={{ mb: 2 }} />
        </Box>
        
        <Grid container spacing={3}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Grid item xs={12} md={6} key={i}>
              <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2 }} />
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={3} sx={{ mt: 2 }}>
          {[1, 2, 3, 4].map((i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <Skeleton variant="rectangular" height={120} sx={{ borderRadius: 2 }} />
            </Grid>
          ))}
        </Grid>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            Аналитика
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Статистика и визуализация данных реестра граждан
          </Typography>
        </Box>

        <Alert 
          severity="error" 
          sx={{ mb: 2 }}
          action={
            <Button 
              color="inherit" 
              size="small" 
              onClick={retry}
              startIcon={<RefreshIcon />}
            >
              Повторить
            </Button>
          }
        >
          <Typography variant="body1" fontWeight="bold" gutterBottom>
            Ошибка загрузки данных
          </Typography>
          <Typography variant="body2">
            {error}
          </Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            Пожалуйста, попробуйте обновить страницу или повторите попытку позже.
          </Typography>
        </Alert>

        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Button 
            variant="contained" 
            size="large" 
            onClick={retry}
            startIcon={<RefreshIcon />}
          >
            Повторить загрузку
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom fontWeight="bold" color="black">
          Аналитика
        </Typography>
      </Box>
      
      <DashboardStatsWidget statistics={statistics} />
    </Container>
  );
};

export default DashboardPage;
