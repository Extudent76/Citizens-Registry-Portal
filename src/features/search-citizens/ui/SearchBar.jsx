import { useCallback } from 'react';
import { InputAdornment, IconButton, TextField, CircularProgress } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';

function SearchBar({
  value,
  onChange,
  onClear,
  isSearching = false,
  placeholder = 'Поиск по имени, email, телефону, адресу, ID…',
  disabled = false,
}) {
  const handleChange = useCallback(
    (e) => onChange(e.target.value),
    [onChange]
  );

  return (
    <TextField
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      disabled={disabled}
      size="small"
      fullWidth
      slotProps={{
        input: {
          'aria-label': 'Поиск граждан',
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon color="action" fontSize="small" />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              {isSearching ? (
                <CircularProgress size={16} />
              ) : value ? (
                <IconButton
                  size="small"
                  onClick={onClear}
                  aria-label="Очистить поиск"
                  edge="end"
                >
                  <ClearIcon fontSize="small" />
                </IconButton>
              ) : null}
            </InputAdornment>
          ),
        },
      }}
      sx={{ bgcolor: 'background.paper', borderRadius: 1 }}
    />
  );
}

export default SearchBar;
