import { useState } from 'react';

/**
 * Like useState but persisted to localStorage.
 * @param {string} key - localStorage key
 * @param {*} initialValue - fallback value
 * @returns {[*, Function]} [storedValue, setValue]
 */
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch {
      setStoredValue(value instanceof Function ? value(storedValue) : value);
    }
  };

  return [storedValue, setValue];
}

export default useLocalStorage;
