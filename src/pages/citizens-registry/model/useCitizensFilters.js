import { useFilters } from '@features/filter-citizens';
import { useSearch } from '@features/search-citizens';
import { useSorting } from '@features/sort-citizens';

function useCitizensFilters(citizens = []) {
  const {
    filters,
    setFilter,
    clearFilter,
    clearAllFilters,
    activeFiltersCount,
    filteredCitizens,
  } = useFilters(citizens);

  const {
    searchQuery,
    setSearchQuery,
    searchResults,
    isSearching,
    clearSearch,
    highlightQuery,
  } = useSearch(filteredCitizens);

  const { sortConfig, sortedData: processedCitizens, handleSort } = useSorting(searchResults);

  return {
    processedCitizens,
    filters,
    setFilter,
    clearFilter,
    clearAllFilters,
    activeFiltersCount,
    searchQuery,
    setSearchQuery,
    clearSearch,
    isSearching,
    highlightQuery,
    sortConfig,
    handleSort,
  };
}

export default useCitizensFilters;
