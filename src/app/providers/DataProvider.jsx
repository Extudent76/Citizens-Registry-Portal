import { createContext, useContext, useState, useCallback } from 'react';

const DataContext = createContext(null);

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
};

const DataProvider = ({ children }) => {
  const [citizens, setCitizens] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/mock-data.json');
      if (!res.ok) throw new Error(`Не удалось загрузить данные: ${res.status} ${res.statusText}`);
      const data = await res.json();
      setCitizens(data);
    } catch (err) {
      console.error('[DataProvider] Ошибка загрузки данных:', err);
      setError(err.message || 'Ошибка загрузки данных');
    } finally {
      setLoading(false);
    }
  }, []);

  const resetData = useCallback(() => {
    setCitizens(null);
    setError(null);
  }, []);

  return (
    <DataContext.Provider value={{ citizens, loading, error, loadData, resetData }}>
      {children}
    </DataContext.Provider>
  );
};

export default DataProvider;
