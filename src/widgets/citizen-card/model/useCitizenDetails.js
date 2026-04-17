import { useState, useCallback, useRef } from 'react';

function useCitizenDetails() {
  const [citizen, setCitizen] = useState(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const pendingRef = useRef(null);

  const openCard = useCallback((citizenData) => {
    if (!citizenData) return;

    if (pendingRef.current) {
      clearTimeout(pendingRef.current);
      pendingRef.current = null;
    }

    setError(null);
    setLoading(true);

    pendingRef.current = setTimeout(() => {
      try {
        setCitizen(citizenData);
        setOpen(true);
      } catch (err) {
        setError(err.message ?? 'Ошибка загрузки данных гражданина');
      } finally {
        setLoading(false);
        pendingRef.current = null;
      }
    }, 0);
  }, []);

  const closeCard = useCallback(() => {
    if (pendingRef.current) {
      clearTimeout(pendingRef.current);
      pendingRef.current = null;
    }
    setOpen(false);
    setLoading(false);
    setError(null);
    setTimeout(() => setCitizen(null), 150);
  }, []);

  const updateField = useCallback((path, value) => {
    setCitizen((prev) => {
      if (!prev) return prev;
      const keys = Array.isArray(path) ? path : path.split('.');
      const next = { ...prev };
      let node = next;
      for (let i = 0; i < keys.length - 1; i++) {
        node[keys[i]] = { ...node[keys[i]] };
        node = node[keys[i]];
      }
      node[keys[keys.length - 1]] = value;
      return next;
    });
  }, []);

  return {
    citizen,
    open,
    loading,
    error,
    openCard,
    closeCard,
    updateField,
  };
}

export default useCitizenDetails;
