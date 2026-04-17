const RUSSIAN_MONTHS = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
];

export function formatDate(date, format = 'short') {
  if (!date) return '';
  const d = date instanceof Date ? date : new Date(date);
  if (isNaN(d.getTime())) return '';

  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();

  if (format === 'short') return `${day}.${month}.${year}`;
  if (format === 'long') return `${day} ${RUSSIAN_MONTHS[d.getMonth()]} ${year}`;
  if (format === 'iso') return `${year}-${month}-${day}`;

  return `${day}.${month}.${year}`;
}

