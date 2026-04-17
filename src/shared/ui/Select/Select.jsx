import {
  FormControl,
  InputLabel,
  Select as MuiSelect,
  MenuItem,
  FormHelperText,
} from '@mui/material';

const Select = ({
  label,
  value,
  onChange,
  options = [],
  multiple = false,
  error = false,
  helperText,
  required = false,
  disabled = false,
}) => {
  const labelId = `select-label-${label?.replace(/\s+/g, '-').toLowerCase()}`;

  return (
    <FormControl fullWidth error={error} required={required} disabled={disabled}>
      <InputLabel shrink id={labelId}>{label}</InputLabel>
      <MuiSelect
        labelId={labelId}
        value={multiple ? (Array.isArray(value) ? value : []) : (value ?? '')}
        onChange={onChange}
        multiple={multiple}
        label={label}
        notched
        displayEmpty
        sx={{ minHeight: 40 }}
        renderValue={(selected) => {
          if (multiple) {
            if (!Array.isArray(selected) || selected.length === 0) {
              return <em style={{ color: '#aaa', fontStyle: 'normal' }}>Не выбрано</em>;
            }
            return selected.map((v) => options.find((o) => o.value === v)?.label ?? v).join(', ');
          }
          if (!selected || selected === '') {
            return <em style={{ color: '#aaa', fontStyle: 'normal' }}>Не выбрано</em>;
          }
          return options.find((o) => o.value === selected)?.label ?? selected;
        }}
      >
        {!multiple && (
          <MenuItem value="">
            <em style={{ color: '#aaa', fontStyle: 'normal' }}>Не выбрано</em>
          </MenuItem>
        )}
        {options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </MuiSelect>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
};

export default Select;
