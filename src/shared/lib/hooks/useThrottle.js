import { useState, useRef, useEffect } from 'react';

/**
 * Returns a throttled value that updates at most once per limit ms.
 * @param {*} value
 * @param {number} limit - ms, default 300
 */
function useThrottle(value, limit = 300) {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastUpdated = useRef(null);

  useEffect(() => {
    const now = Date.now();
    if (lastUpdated.current === null || now - lastUpdated.current >= limit) {
      lastUpdated.current = now;
      setThrottledValue(value);
    } else {
      const remaining = limit - (now - lastUpdated.current);
      const timer = setTimeout(() => {
        lastUpdated.current = Date.now();
        setThrottledValue(value);
      }, remaining);
      return () => clearTimeout(timer);
    }
  }, [value, limit]);

  return throttledValue;
}

export default useThrottle;
