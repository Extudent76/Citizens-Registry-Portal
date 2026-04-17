import { useState, useEffect } from 'react';

/**
 * Returns a debounced value that updates after delay ms.
 * @param {*} value
 * @param {number} delay - ms, default 300
 */
function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
