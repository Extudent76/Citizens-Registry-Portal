import { useState, useCallback } from 'react';
import {
  Box,
  Paper,
  Typography,
  IconButton,
  Collapse,
  Badge,
  Divider,
  Grid,
  Button,
  Tooltip,
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import FilterField from './FilterField';
import { FILTER_OPTIONS } from '../model/filterLogic';

const FILTER_ROWS = [
  [
    { key: 'name',        label: 'Имя',             type: 'text' },
    { key: 'address',     label: 'Адрес',            type: 'text' },
    { key: 'postalCode',  label: 'Почтовый индекс',  type: 'text' },
  ],
  [
    { key: 'birthDateRange',        label: 'Дата рождения',     type: 'dateRange' },
    { key: 'registrationDateRange', label: 'Дата регистрации',  type: 'dateRange' },
    { key: 'ageRange',              label: 'Возраст',           type: 'rangeSlider', min: 0, max: 120, step: 1 },
  ],
  [
    { key: 'gender',           label: 'Пол',                 type: 'multiselect', options: FILTER_OPTIONS.gender },
    { key: 'citizenshipStatus',label: 'Статус гражданства',  type: 'multiselect', options: FILTER_OPTIONS.citizenshipStatus },
    { key: 'familySizeRange',  label: 'Размер семьи',        type: 'rangeSlider', min: 1, max: 20, step: 1 },
  ],
  [
    { key: 'maritalStatus',    label: 'Семейное положение',  type: 'radioGroup',    options: FILTER_OPTIONS.maritalStatus },
    { key: 'employmentStatus', label: 'Статус занятости',    type: 'checkboxGroup', options: FILTER_OPTIONS.employmentStatus },
    { key: 'educationLevel',   label: 'Уровень образования', type: 'checkboxGroup', options: FILTER_OPTIONS.educationLevel },
  ],
  [
    { key: 'region',   label: 'Регион', type: 'autocomplete', options: [], dynamic: true },
    { key: 'city',     label: 'Город',  type: 'autocomplete', options: [], dynamic: true },
    { key: 'district', label: 'Район',  type: 'autocomplete', options: [], dynamic: true },
  ],
];

function FilterPanel({
  filters,
  onSetFilter,
  onClearAll,
  activeFiltersCount = 0,
  filteredCount,
  totalCount,
  regionOptions = [],
  cityOptions = [],
  districtOptions = [],
  defaultExpanded = false,
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const toggleExpanded = useCallback(() => setExpanded((prev) => !prev), []);

  const resolveOptions = (field) => {
    if (!field.dynamic) return field.options ?? [];
    if (field.key === 'region')   return regionOptions;
    if (field.key === 'city')     return cityOptions;
    if (field.key === 'district') return districtOptions;
    return [];
  };

  return (
    <Paper variant="outlined" sx={{ borderRadius: 2, overflow: 'hidden' }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          px: 2,
          py: 1.5,
          cursor: 'pointer',
          userSelect: 'none',
          '&:hover': { bgcolor: 'action.hover' },
        }}
        onClick={toggleExpanded}
        role="button"
        aria-expanded={expanded}
        aria-label="Панель фильтров"
      >
        <Badge badgeContent={activeFiltersCount} color="primary" sx={{ mr: 1.5 }}>
          <FilterListIcon color={activeFiltersCount > 0 ? 'primary' : 'action'} />
        </Badge>

        <Typography variant="subtitle1" fontWeight={500} sx={{ flexGrow: 1 }}>
          Фильтры
          {filteredCount != null && totalCount != null && (
            <Typography component="span" variant="body2" color="text.secondary" sx={{ ml: 1 }}>
              ({filteredCount} из {totalCount})
            </Typography>
          )}
        </Typography>

        {activeFiltersCount > 0 && (
          <Tooltip title="Сбросить все фильтры">
            <IconButton
              size="small"
              onClick={(e) => { e.stopPropagation(); onClearAll(); }}
              aria-label="Сбросить все фильтры"
              sx={{ mr: 0.5 }}
            >
              <ClearAllIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}

        <IconButton size="small" aria-label={expanded ? 'Свернуть' : 'Развернуть'}>
          {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
        </IconButton>
      </Box>

      <Collapse in={expanded} timeout={200}>
        <Divider />
        <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
          {FILTER_ROWS.map((row, rowIdx) => (
            <Grid container spacing={2} key={rowIdx}>
              {row.map((field) => (
                <Grid item key={field.key} justifyContent="space-evenly" xs={12} sm={4} md={4}>
                  <FilterField
                    type={field.type}
                    label={field.label}
                    value={filters[field.key]}
                    onChange={(val) => onSetFilter(field.key, val)}
                    options={resolveOptions(field)}
                    min={field.min}
                    max={field.max}
                    step={field.step}
                  />
                </Grid>
              ))}
            </Grid>
          ))}

          {activeFiltersCount > 0 && (
            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                size="small"
                startIcon={<ClearAllIcon />}
                onClick={onClearAll}
                color="inherit"
              >
                Сбросить все фильтры
              </Button>
            </Box>
          )}
        </Box>
      </Collapse>
    </Paper>
  );
}

export default FilterPanel;
