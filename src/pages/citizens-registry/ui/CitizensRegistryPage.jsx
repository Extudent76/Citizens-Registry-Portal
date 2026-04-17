import { useState, useCallback } from 'react';
import { Box } from '@mui/material';
import { CitizensTable } from '@widgets/citizens-table';
import { CitizenCard } from '@widgets/citizen-card';
import { LoadingSpinner } from '@shared/ui';
import { ErrorMessage } from '@shared/ui';
import useCitizensData from '../model/useCitizensData';


function CitizensRegistryPage() {
  const { citizens, loading, error, reload } = useCitizensData();
  const [selectedCitizen, setSelectedCitizen] = useState(null);

  const handleRowClick = useCallback((citizen) => {
    setSelectedCitizen(citizen);
  }, []);

  const handleCloseCard = useCallback(() => {
    setSelectedCitizen(null);
  }, []);

  if (loading && citizens.length === 0) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: 400 }}>
        <LoadingSpinner size="large" message="Загрузка реестра граждан..." />
      </Box>
    );
  }

  if (error && citizens.length === 0) {
    return (
      <Box sx={{ p: 3 }}>
        <ErrorMessage message={error} onRetry={reload} />
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 2 }}>
      <CitizensTable
        citizens={citizens}
        onRowClick={handleRowClick}
        loading={loading}
        error={error}
        onRetry={reload}
      />

      <CitizenCard
        open={Boolean(selectedCitizen)}
        onClose={handleCloseCard}
        citizen={selectedCitizen}
      />
    </Box>
  );
}

export default CitizensRegistryPage;
