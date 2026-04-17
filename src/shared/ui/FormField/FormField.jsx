import {
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Radio,
  RadioGroup,
  Slider,
  Switch,
} from '@mui/material';
import Select from '../Select/Select';
import DatePicker from '../DatePicker/DatePicker';
import Input from '../Input/Input';

const FormField = ({
  type = 'text',
  label,
  value,
  onChange,
  options = [],
  error = false,
  helperText,
  required = false,
  disabled = false,
  min,
  max,
  rows,
}) => {
  switch (type) {
    case 'select':
      return (
        <Select
          label={label}
          value={value}
          onChange={onChange}
          options={options}
          error={error}
          helperText={helperText}
          required={required}
          disabled={disabled}
        />
      );

    case 'multiselect':
      return (
        <Select
          label={label}
          value={value}
          onChange={onChange}
          options={options}
          multiple
          error={error}
          helperText={helperText}
          required={required}
          disabled={disabled}
        />
      );

    case 'date':
      return (
        <DatePicker
          label={label}
          value={value}
          onChange={onChange}
          error={error}
          helperText={helperText}
          required={required}
          disabled={disabled}
        />
      );

    case 'textarea':
      return (
        <Input
          label={label}
          value={value}
          onChange={onChange}
          error={error}
          helperText={helperText}
          required={required}
          disabled={disabled}
          multiline
          rows={rows ?? 4}
        />
      );

    case 'checkbox':
      return (
        <FormControl error={error} disabled={disabled}>
          <FormControlLabel
            control={
              <Checkbox
                checked={!!value}
                onChange={onChange}
                required={required}
              />
            }
            label={label}
          />
          {helperText && <FormHelperText>{helperText}</FormHelperText>}
        </FormControl>
      );

    case 'radio':
      return (
        <FormControl error={error} disabled={disabled} required={required}>
          <FormLabel>{label}</FormLabel>
          <RadioGroup value={value ?? ''} onChange={onChange}>
            {options.map((opt) => (
              <FormControlLabel
                key={opt.value}
                value={opt.value}
                control={<Radio />}
                label={opt.label}
              />
            ))}
          </RadioGroup>
          {helperText && <FormHelperText>{helperText}</FormHelperText>}
        </FormControl>
      );

    case 'slider':
      return (
        <FormControl fullWidth error={error} disabled={disabled}>
          <FormLabel>{label}</FormLabel>
          <Slider
            value={value ?? min ?? 0}
            onChange={onChange}
            min={min}
            max={max}
            disabled={disabled}
            valueLabelDisplay="auto"
          />
          {helperText && <FormHelperText>{helperText}</FormHelperText>}
        </FormControl>
      );

    case 'switch':
      return (
        <FormControl error={error} disabled={disabled}>
          <FormControlLabel
            control={
              <Switch
                checked={!!value}
                onChange={onChange}
                required={required}
              />
            }
            label={label}
          />
          {helperText && <FormHelperText>{helperText}</FormHelperText>}
        </FormControl>
      );

    default:
      return (
        <Input
          label={label}
          value={value}
          onChange={onChange}
          error={error}
          helperText={helperText}
          type={type === 'phone' ? 'tel' : type}
          required={required}
          disabled={disabled}
        />
      );
  }
};

export default FormField;
