import { useState, useCallback, useMemo } from 'react';
import { sortData } from '@shared/lib/utils';

export const SORTABLE_COLUMNS = {
  fullName: 'fullName',
  birthDate: 'birthDate',
  age: 'age',
  gender: 'gender',
  currentAddress: 'currentCity',
  phoneNumber: 'phoneNumber',
  email: 'email',
  registrationDate: 'registrationDate',
  citizenshipStatus: 'citizenshipStatus',
  employmentStatus: 'employmentStatus',
  educationLevel: 'educationLevel',
  familySize: 'familySize',
};

function useSorting(data = [], initialSort = { field: null, direction: 'asc' }) {
  const [sortConfig, setSortConfig] = useState(initialSort);

  const handleSort = useCallback((field) => {
    if (!SORTABLE_COLUMNS[field] && !Object.values(SORTABLE_COLUMNS).includes(field)) return;

    setSortConfig((prev) => {
      if (prev.field === field) {
        return { field, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { field, direction: 'asc' };
    });
  }, []);

  const clearSort = useCallback(() => {
    setSortConfig({ field: null, direction: 'asc' });
  }, []);

  const sortedData = useMemo(() => {
    if (!sortConfig.field) return data;

    const start = performance.now();
    const result = sortData(data, sortConfig.field, sortConfig.direction);
    const duration = performance.now() - start;

    if (process.env.NODE_ENV !== 'production') {
      console.debug(`[useSorting] sorted ${data.length} records by "${sortConfig.field}" (${sortConfig.direction}) in ${duration.toFixed(1)}ms`);
    }

    return result;
  }, [data, sortConfig]);

  return { sortConfig, sortedData, handleSort, clearSort };
}

export default useSorting;
