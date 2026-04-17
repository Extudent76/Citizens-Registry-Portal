import { useEffect, useRef, useCallback } from 'react';

const STORAGE_KEY_PREFIX = 'citizen_card_draft_';

function useAutoSave(citizenId, formData, onRestore, delay = 500) {
  const timerRef = useRef(null);
  const storageKey = citizenId ? `${STORAGE_KEY_PREFIX}${citizenId}` : null;

  useEffect(() => {
    if (!storageKey) return;
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const draft = JSON.parse(raw);
        onRestore?.(draft);
      }
    } catch {
    }
  }, [storageKey]);

  useEffect(() => {
    if (!storageKey || !formData) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(formData));
      } catch {
      }
    }, delay);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [storageKey, formData, delay]);

  const clearDraft = useCallback(() => {
    if (!storageKey) return;
    try {
      localStorage.removeItem(storageKey);
    } catch {
    }
  }, [storageKey]);

  return { clearDraft };
}

export default useAutoSave;
