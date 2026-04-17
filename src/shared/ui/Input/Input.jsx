import { TextField } from '@mui/material';

/**
 * Input - обёртка над MUI TextField для единообразного использования
 * 
 * @param {Object} props
 * @param {string} props.label - Метка поля
 * @param {string|number} props.value - Значение поля
 * @param {Function} props.onChange - Обработчик изменения
 * @param {boolean} [props.error] - Флаг ошибки
 * @param {string} [props.helperText] - Вспомогательный текст или текст ошибки
 * @param {string} [props.type='text'] - Тип input (text, number, email, tel, password и т.д.)
 * @param {boolean} [props.required=false] - Обязательное поле
 * @param {boolean} [props.disabled=false] - Отключенное поле
 * @param {boolean} [props.multiline=false] - Многострочное поле
 * @param {number} [props.rows] - Количество строк для multiline
 * @param {string} [props.placeholder] - Placeholder
 * @param {boolean} [props.fullWidth=true] - Занимает всю ширину
 */
const Input = ({
  label,
  value,
  onChange,
  error = false,
  helperText,
  type = 'text',
  required = false,
  disabled = false,
  multiline = false,
  rows,
  placeholder,
  fullWidth = true,
  ...rest
}) => {
  return (
    <TextField
      label={label}
      value={value ?? ''}
      onChange={onChange}
      error={error}
      helperText={helperText}
      type={type}
      required={required}
      disabled={disabled}
      multiline={multiline}
      rows={rows}
      placeholder={placeholder}
      fullWidth={fullWidth}
      variant="outlined"
      size="small"
      {...rest}
    />
  );
};

export default Input;
