import React, { useMemo, memo } from 'react';
import { Box, Typography } from '@mui/material';
import { VirtualizedTable, ErrorMessage, LoadingSpinner } from '@shared/ui';
import { useSearch, SearchBar } from '@features/search-citizens';
import { useFilters, FilterPanel, FilterChips } from '@features/filter-citizens';
import useTableSort from '../model/useTableSort';
import { buildColumns } from './TableHeader';

function CitizensTable({ citizens = [], onRowClick, loading = false, error = null, onRetry }) {

  const {
    searchQuery,
    setSearchQuery,
    searchResults,
    isSearching,
    clearSearch,
    highlightQuery,
  } = useSearch(citizens);

  const {
    filters,
    setFilter,
    clearFilter,
    clearAllFilters,
    activeFiltersCount,
    activeFilterKeys,
    filteredCitizens,
  } = useFilters(searchResults);

  const { sortConfig, sortedData, handleSort } = useTableSort(filteredCitizens);

  const columns = useMemo(() => buildColumns(highlightQuery), [highlightQuery]);

  const regionOptions = useMemo(() => {
    const set = new Set();
    citizens.forEach((c) => c.currentAddress?.region && set.add(c.currentAddress.region));
    return Array.from(set).sort().map((v) => ({ value: v, label: v }));
  }, [citizens]);

  const cityOptions = useMemo(() => {
    const set = new Set();
    citizens.forEach((c) => c.currentAddress?.city && set.add(c.currentAddress.city));
    return Array.from(set).sort().map((v) => ({ value: v, label: v }));
  }, [citizens]);

  const districtOptions = useMemo(() => {
    const set = new Set();
    citizens.forEach((c) => c.currentAddress?.district && set.add(c.currentAddress.district));
    return Array.from(set).sort().map((v) => ({ value: v, label: v }));
  }, [citizens]);

  if (loading) {
    return <LoadingSpinner size="medium" message="Загрузка граждан..." />;
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, height: '100%' }}>
      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        onClear={clearSearch}
        isSearching={isSearching}
      />

      <FilterPanel
        filters={filters}
        onSetFilter={setFilter}
        onClearFilter={clearFilter}
        onClearAll={clearAllFilters}
        activeFiltersCount={activeFiltersCount}
        filteredCount={filteredCitizens.length}
        totalCount={citizens.length}
        regionOptions={regionOptions}
        cityOptions={cityOptions}
        districtOptions={districtOptions}
      />

      {activeFiltersCount > 0 && (
        <FilterChips
          activeFilterKeys={activeFilterKeys}
          filters={filters}
          onClearFilter={clearFilter}
          onClearAll={clearAllFilters}
          filteredCount={filteredCitizens.length}
          totalCount={citizens.length}
        />
      )}

      <Typography variant="body2" color="text.secondary">
        Показано {sortedData.length} из {citizens.length} записей
      </Typography>

      {error && <ErrorMessage message={error} onRetry={onRetry} severity="error" />}

      {!error && (
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <VirtualizedTable
            data={sortedData}
            columns={columns}
            rowHeight={60}
            onRowClick={onRowClick}
            height={600}
            sortConfig={sortConfig}
            onSort={handleSort}
            emptyMessage="Граждане не найдены"
          />
        </Box>
      )}
    </Box>
  );
}

export default memo(CitizensTable);
