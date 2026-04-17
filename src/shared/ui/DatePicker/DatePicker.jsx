import { TextField } from '@mui/material';

const DatePicker = ({
  label,
  value,
  onChange,
  error = false,
  helperText,
  required = false,
  disabled = false,
  minDate,
  maxDate,
}) => (
  <TextField
    label={label}
    type="date"
    value={value ?? ''}
    onChange={onChange}
    error={error}
    helperText={helperText}
    required={required}
    disabled={disabled}
    slotProps={{
      inputLabel: { shrink: true },
      htmlInput: { min: minDate, max: maxDate },
    }}
    fullWidth
  />
);

export default DatePicker;
