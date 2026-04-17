import { Chip, Stack, Typography, Button } from '@mui/material';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { FILTER_OPTIONS } from '../model/filterLogic';

function getFilterLabel(key, value) {
  const labelMap = {
    name: `Имя: "${value}"`,
    address: `Адрес: "${value}"`,
    postalCode: `Индекс: "${value}"`,
    region: `Регион: ${Array.isArray(value) ? value.join(', ') : value}`,
    city: `Город: ${Array.isArray(value) ? value.join(', ') : value}`,
    district: `Район: ${Array.isArray(value) ? value.join(', ') : value}`,
  };

  if (labelMap[key]) return labelMap[key];

  const optionsKey = {
    gender: FILTER_OPTIONS.gender,
    citizenshipStatus: FILTER_OPTIONS.citizenshipStatus,
    employmentStatus: FILTER_OPTIONS.employmentStatus,
    educationLevel: FILTER_OPTIONS.educationLevel,
    maritalStatus: FILTER_OPTIONS.maritalStatus,
  }[key];

  const keyLabels = {
    gender: 'Пол',
    citizenshipStatus: 'Гражданство',
    employmentStatus: 'Занятость',
    educationLevel: 'Образование',
    maritalStatus: 'Семейное положение',
  };

  if (optionsKey && Array.isArray(value)) {
    const labels = value.map((v) => optionsKey.find((o) => o.value === v)?.label ?? v);
    return `${keyLabels[key]}: ${labels.join(', ')}`;
  }

  if (key === 'birthDateRange') {
    const parts = [];
    if (value.from) parts.push(`от ${value.from}`);
    if (value.to) parts.push(`до ${value.to}`);
    return `Дата рождения: ${parts.join(' ')}`;
  }
  if (key === 'registrationDateRange') {
    const parts = [];
    if (value.from) parts.push(`от ${value.from}`);
    if (value.to) parts.push(`до ${value.to}`);
    return `Дата регистрации: ${parts.join(' ')}`;
  }

  if (key === 'ageRange') {
    const parts = [];
    if (value.min != null) parts.push(`от ${value.min}`);
    if (value.max != null) parts.push(`до ${value.max}`);
    return `Возраст: ${parts.join(' ')}`;
  }
  if (key === 'familySizeRange') {
    const parts = [];
    if (value.min != null) parts.push(`от ${value.min}`);
    if (value.max != null) parts.push(`до ${value.max}`);
    return `Размер семьи: ${parts.join(' ')}`;
  }

  return `${key}: ${JSON.stringify(value)}`;
}

function FilterChips({
  activeFilterKeys = [],
  filters = {},
  onClearFilter,
  onClearAll,
  filteredCount,
  totalCount,
}) {
  if (activeFilterKeys.length === 0) return null;

  return (
    <Stack direction="row" flexWrap="wrap" gap={1} alignItems="center" sx={{ py: 1 }}>
      <Typography variant="body2" color="text.secondary" sx={{ mr: 0.5 }}>
        Найдено: <strong>{filteredCount}</strong> из {totalCount}
      </Typography>

      {activeFilterKeys.map((key) => (
        <Chip
          key={key}
          label={getFilterLabel(key, filters[key])}
          onDelete={() => onClearFilter(key)}
          size="small"
          color="primary"
          variant="outlined"
        />
      ))}

      <Button
        size="small"
        startIcon={<ClearAllIcon />}
        onClick={onClearAll}
        color="inherit"
        sx={{ ml: 'auto', flexShrink: 0 }}
      >
        Сбросить все
      </Button>
    </Stack>
  );
}

export default FilterChips;
