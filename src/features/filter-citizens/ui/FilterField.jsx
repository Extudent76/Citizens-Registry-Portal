import {
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormGroup,
  FormControlLabel,
  RadioGroup,
  Radio,
  Slider,
  Autocomplete,
  Box,
  Typography,
  Stack,
} from '@mui/material';

function FilterField({ type, label, value, onChange, options = [], min = 0, max = 100, step = 1 }) {
  switch (type) {
    case 'text':
      return (
        <TextField
          label={label}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          size="small"
          fullWidth
          variant="outlined"
        />
      );

    case 'dateRange':
      return (
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block' }}>
            {label}
          </Typography>
          <Stack direction="row" spacing={1}>
            <TextField
              label="От"
              type="date"
              value={value?.from ?? ''}
              onChange={(e) => onChange({ ...value, from: e.target.value || null })}
              size="small"
              slotProps={{ inputLabel: { shrink: true } }}
              fullWidth
            />
            <TextField
              label="До"
              type="date"
              value={value?.to ?? ''}
              onChange={(e) => onChange({ ...value, to: e.target.value || null })}
              size="small"
              slotProps={{ inputLabel: { shrink: true } }}
              fullWidth
            />
          </Stack>
        </Box>
      );

    case 'select':
      return (
        <FormControl size="small" fullWidth>
          <InputLabel shrink id={`select-label-${label}`}>{label}</InputLabel>
          <Select
            labelId={`select-label-${label}`}
            value={value ?? ''}
            label={label}
            notched
            displayEmpty
            onChange={(e) => onChange(e.target.value)}
            sx={{ minHeight: 40 }}
          >
            <MenuItem value=""><em style={{ color: '#aaa', fontStyle: 'normal' }}>Все</em></MenuItem>
            {options.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
            ))}
          </Select>
        </FormControl>
      );

    case 'multiselect':
      return (
        <FormControl size="small" fullWidth>
          <InputLabel shrink id={`multiselect-label-${label}`}>{label}</InputLabel>
          <Select
            multiple
            labelId={`multiselect-label-${label}`}
            value={value ?? []}
            label={label}
            notched
            displayEmpty
            onChange={(e) => onChange(e.target.value)}
            renderValue={(selected) =>
              selected.length === 0
                ? <em style={{ color: '#aaa', fontStyle: 'normal' }}>Все</em>
                : selected.map((v) => options.find((o) => o.value === v)?.label ?? v).join(', ')
            }
            sx={{ minHeight: 40 }}
          >
            {options.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>
                <Checkbox checked={(value ?? []).includes(opt.value)} size="small" />
                {opt.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      );

    case 'rangeSlider':
      return (
        <Box sx={{ px: 1 }}>
          <Typography variant="caption" color="text.secondary">
            {label}: {value?.min ?? min} — {value?.max ?? max}
          </Typography>
          <Slider
            value={[value?.min ?? min, value?.max ?? max]}
            min={min}
            max={max}
            step={step}
            onChange={(_, newValue) => onChange({ min: newValue[0], max: newValue[1] })}
            valueLabelDisplay="auto"
            size="small"
          />
        </Box>
      );

    case 'checkboxGroup':
      return (
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block' }}>
            {label}
          </Typography>
          <FormGroup>
            {options.map((opt) => (
              <FormControlLabel
                key={opt.value}
                control={
                  <Checkbox
                    size="small"
                    checked={(value ?? []).includes(opt.value)}
                    onChange={(e) => {
                      const current = value ?? [];
                      if (e.target.checked) {
                        onChange([...current, opt.value]);
                      } else {
                        onChange(current.filter((v) => v !== opt.value));
                      }
                    }}
                  />
                }
                label={<Typography variant="body2">{opt.label}</Typography>}
              />
            ))}
          </FormGroup>
        </Box>
      );

    case 'radioGroup':
      return (
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block' }}>
            {label}
          </Typography>
          <RadioGroup
            value={Array.isArray(value) ? (value[0] ?? '') : (value ?? '')}
            onChange={(e) => onChange([e.target.value])}
          >
            <FormControlLabel
              value=""
              control={<Radio size="small" />}
              label={<Typography variant="body2">Все</Typography>}
            />
            {options.map((opt) => (
              <FormControlLabel
                key={opt.value}
                value={opt.value}
                control={<Radio size="small" />}
                label={<Typography variant="body2">{opt.label}</Typography>}
              />
            ))}
          </RadioGroup>
        </Box>
      );

    case 'autocomplete':
      return (
        <Autocomplete
          options={options}
          getOptionLabel={(opt) => (typeof opt === 'string' ? opt : opt.label)}
          value={
            Array.isArray(value)
              ? options.filter((o) => value.includes(o.value))
              : options.find((o) => o.value === value) ?? null
          }
          onChange={(_, newValue) => {
            if (Array.isArray(newValue)) {
              onChange(newValue.map((v) => (typeof v === 'string' ? v : v.value)));
            } else {
              onChange(newValue ? (typeof newValue === 'string' ? newValue : newValue.value) : null);
            }
          }}
          multiple={Array.isArray(value)}
          size="small"
          renderInput={(params) => <TextField {...params} label={label} />}
          isOptionEqualToValue={(opt, val) =>
            (typeof opt === 'string' ? opt : opt.value) ===
            (typeof val === 'string' ? val : val.value)
          }
          slotProps={{
            paper: { sx: { minWidth: 280 } },
            listbox: { sx: { maxHeight: 240 } },
          }}
          noOptionsText="Нет вариантов"
        />
      );

    default:
      return null;
  }
}

export default FilterField;
