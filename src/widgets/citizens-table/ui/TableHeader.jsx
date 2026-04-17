import { HighlightText } from '@features/search-citizens';
import { formatCellValue, formatDate } from './TableRow';

export function buildColumns(highlightQuery = '') {
  return [
    {
      key: 'fullName',
      label: 'Полное имя',
      width: 200,
      sortable: true,
      render: (c) => (
        <HighlightText text={c.fullName || ''} query={highlightQuery} />
      ),
    },
    {
      key: 'birthDate',
      label: 'Дата рождения',
      width: 130,
      sortable: true,
      render: (c) => formatDate(c.birthDate),
    },
    {
      key: 'age',
      label: 'Возраст',
      width: 80,
      sortable: true,
      render: (c) => (c.age != null ? c.age : '—'),
    },
    {
      key: 'gender',
      label: 'Пол',
      width: 100,
      sortable: true,
      render: (c) => formatCellValue(c, 'gender'),
    },
    {
      key: 'currentAddress',
      label: 'Адрес',
      width: 220,
      sortable: true,
      render: (c) => formatCellValue(c, 'currentAddress'),
    },
    {
      key: 'phoneNumber',
      label: 'Телефон',
      width: 150,
      sortable: false,
      render: (c) => c.phoneNumber || '—',
    },
    {
      key: 'email',
      label: 'Email',
      width: 200,
      sortable: false,
      render: (c) => (
        <HighlightText text={c.email || ''} query={highlightQuery} />
      ),
    },
    {
      key: 'registrationDate',
      label: 'Дата регистрации',
      width: 140,
      sortable: true,
      render: (c) => formatDate(c.registrationDate),
    },
    {
      key: 'citizenshipStatus',
      label: 'Гражданство',
      width: 150,
      sortable: true,
      render: (c) => c.citizenshipStatus || '—',
    },
    {
      key: 'employmentStatus',
      label: 'Занятость',
      width: 150,
      sortable: true,
      render: (c) => c.employmentStatus || '—',
    },
    {
      key: 'educationLevel',
      label: 'Образование',
      width: 150,
      sortable: true,
      render: (c) => c.educationLevel || '—',
    },
  ];
}
