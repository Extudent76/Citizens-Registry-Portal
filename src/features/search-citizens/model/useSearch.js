import { useState, useMemo, useCallback, useEffect } from 'react';
import useDebounce from '@shared/lib/hooks/useDebounce';
import SearchIndex from './SearchIndex';

function useSearch(citizens = []) {
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedQuery = useDebounce(searchQuery, 300);

  const searchIndex = useMemo(() => {
    return new SearchIndex(citizens);
  }, [citizens]);

  const searchResults = useMemo(() => {
    const start = performance.now();
    const results = searchIndex.search(debouncedQuery, citizens);
    const duration = performance.now() - start;

    if (process.env.NODE_ENV !== 'production' && debouncedQuery) {
      console.debug(`[useSearch] "${debouncedQuery}" → ${results.length} results in ${duration.toFixed(1)}ms`);
    }

    return results;
  }, [debouncedQuery, searchIndex, citizens]);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  return {
    searchQuery,
    setSearchQuery,
    searchResults,
    isSearching: searchQuery !== debouncedQuery,
    clearSearch,
    highlightQuery: debouncedQuery,
  };
}

export default useSearch;
