import { useEffect } from 'react';
import { useData } from '@app/providers/DataProvider';

function useCitizensData() {
  const { citizens, loading, error, loadData } = useData();

  useEffect(() => {
    if (!citizens && !loading && !error) {
      loadData();
    }
  }, [citizens, loading, error, loadData]);

  return {
    citizens: citizens ?? [],
    loading,
    error,
    reload: loadData,
  };
}

export default useCitizensData;
