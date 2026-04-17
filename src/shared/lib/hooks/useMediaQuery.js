import { useState, useEffect } from 'react';

/**
 * Returns true if the CSS media query matches.
 * @param {string} query - CSS media query string
 * @returns {boolean}
 */
function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQueryList = window.matchMedia(query);
    setMatches(mediaQueryList.matches);

    const handler = (e) => setMatches(e.matches);
    mediaQueryList.addEventListener('change', handler);
    return () => mediaQueryList.removeEventListener('change', handler);
  }, [query]);

  return matches;
}

/** Returns true if viewport width < 768px */
export function useIsMobile() {
  return useMediaQuery('(max-width: 767px)');
}

/** Returns true if viewport width >= 768px and < 1024px */
export function useIsTablet() {
  return useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
}

/** Returns true if viewport width >= 1024px */
export function useIsDesktop() {
  return useMediaQuery('(min-width: 1024px)');
}

export default useMediaQuery;
