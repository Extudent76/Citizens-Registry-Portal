import { useMemo, useCallback, useRef } from 'react';

const DEFAULT_ROW_HEIGHT = 60;
const DEFAULT_OVERSCAN = 10;

const useVirtualization = (citizens = [], options = {}) => {
  const { rowHeight = DEFAULT_ROW_HEIGHT } = options;

  const listRef = useRef(null);

  const itemData = useMemo(() => citizens, [citizens]);

  const itemCount = citizens.length;

  const itemKey = useCallback((index, data) => data[index]?.id ?? index, []);

  const getItemSize = useCallback(() => rowHeight, [rowHeight]);

  const scrollToIndex = useCallback(
    (index) => {
      if (listRef.current) {
        listRef.current.scrollToItem(index);
      }
    },
    []
  );

  return {
    itemCount,
    itemData,
    itemKey,
    getItemSize,
    overscanCount: DEFAULT_OVERSCAN,
    listRef,
    scrollToIndex,
  };
};

export default useVirtualization;
