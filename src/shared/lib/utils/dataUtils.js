export function sortData(data, field, direction = 'asc') {
  if (!data || !field) return data || [];

  const sorted = [...data].sort((a, b) => {
    const aVal = a[field];
    const bVal = b[field];

    if (aVal === null || aVal === undefined) return 1;
    if (bVal === null || bVal === undefined) return -1;

    if (aVal instanceof Date || bVal instanceof Date) {
      const aTime = new Date(aVal).getTime();
      const bTime = new Date(bVal).getTime();
      return direction === 'asc' ? aTime - bTime : bTime - aTime;
    }

    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return direction === 'asc' ? aVal - bVal : bVal - aVal;
    }

    const aStr = String(aVal).toLowerCase();
    const bStr = String(bVal).toLowerCase();
    if (aStr < bStr) return direction === 'asc' ? -1 : 1;
    if (aStr > bStr) return direction === 'asc' ? 1 : -1;
    return 0;
  });

  return sorted;
}

