import useSorting from '@features/sort-citizens/model/useSorting';

function useTableSort(data = [], initialSort = { field: null, direction: 'asc' }) {
  return useSorting(data, initialSort);
}

export default useTableSort;
