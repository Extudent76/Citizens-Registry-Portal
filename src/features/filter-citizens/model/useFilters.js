import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { filterCitizens, CitizenIndex, FILTER_DEFAULTS, isActiveFilter } from './filterLogic';

function useFilters(citizens = []) {
  const [filters, setFilters] = useState({ ...FILTER_DEFAULTS });

  const indexRef = useRef(null);
  useEffect(() => {
    if (citizens.length > 0) {
      indexRef.current = new CitizenIndex(citizens);
    } else {
      indexRef.current = null;
    }
  }, [citizens]);

  const setFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const clearFilter = useCallback((key) => {
    setFilters((prev) => ({ ...prev, [key]: FILTER_DEFAULTS[key] }));
  }, []);

  const clearAllFilters = useCallback(() => {
    setFilters({ ...FILTER_DEFAULTS });
  }, []);

  const activeFilterKeys = useMemo(() => {
    return Object.keys(filters).filter((key) => {
      const value = filters[key];
      const def = FILTER_DEFAULTS[key];
      if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
        return JSON.stringify(value) !== JSON.stringify(def);
      }
      if (Array.isArray(value)) return value.length > 0;
      return value !== def && value !== '' && value !== null && value !== undefined;
    });
  }, [filters]);

  const activeFiltersCount = activeFilterKeys.length;

  const filteredCitizens = useMemo(() => {
    if (citizens.length === 0) return [];
    if (activeFiltersCount === 0) return citizens;

    const start = performance.now();
    let result;

    if (indexRef.current) {
      result = indexRef.current.filter(citizens, filters);
    } else {
      result = filterCitizens(citizens, filters);
    }

    if (process.env.NODE_ENV !== 'production') {
      const duration = performance.now() - start;
      console.debug(`[useFilters] filtered ${citizens.length} → ${result.length} in ${duration.toFixed(1)}ms`);
    }

    return result;
  }, [citizens, filters, activeFiltersCount]);

  return {
    filters,
    setFilter,
    clearFilter,
    clearAllFilters,
    activeFiltersCount,
    activeFilterKeys,
    filteredCitizens,
  };
}

export default useFilters;
