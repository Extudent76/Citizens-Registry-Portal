import { Typography, Box } from '@mui/material';
import SearchOffIcon from '@mui/icons-material/SearchOff';

function SearchResults({ query, totalResults, totalCitizens, isSearching = false }) {
  if (!query) return null;

  if (isSearching) {
    return (
      <Typography variant="caption" color="text.secondary">
        Поиск…
      </Typography>
    );
  }

  if (totalResults === 0) {
    return (
      <Box display="flex" alignItems="center" gap={0.5} color="text.secondary">
        <SearchOffIcon fontSize="small" />
        <Typography variant="caption">
          По запросу «{query}» ничего не найдено
        </Typography>
      </Box>
    );
  }

  return (
    <Typography variant="caption" color="text.secondary">
      Найдено: <strong>{totalResults.toLocaleString('ru-RU')}</strong> из{' '}
      {totalCitizens.toLocaleString('ru-RU')}
    </Typography>
  );
}

export default SearchResults;
