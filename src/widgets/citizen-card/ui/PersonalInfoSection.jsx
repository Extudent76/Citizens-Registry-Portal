import React from 'react';
import { Grid } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import { FormField } from '@shared/ui';
import SectionWrapper from './SectionWrapper';

const GENDER_OPTIONS = [
  { value: 'male', label: 'Мужской' },
  { value: 'female', label: 'Женский' },
];

const CITIZENSHIP_OPTIONS = [
  { value: 'citizen', label: 'Гражданин' },
  { value: 'permanent_resident', label: 'Постоянный резидент' },
  { value: 'temporary_resident', label: 'Временный резидент' },
  { value: 'refugee', label: 'Беженец' },
];

const STATUS_OPTIONS = [
  { value: 'active', label: 'Активный' },
  { value: 'inactive', label: 'Неактивный' },
  { value: 'archived', label: 'Архивный' },
  { value: 'deceased', label: 'Умер' },
];

function PersonalInfoSection({ citizen, errors = {}, onChange }) {
  const field = (name, label, type = 'text', extra = {}) => (
    <Grid item xs={12} sm={6} md={4}>
      <FormField
        type={type}
        label={label}
        value={citizen?.[name] ?? ''}
        onChange={(e) => onChange(name, e.target?.value ?? e)}
        error={!!errors[name]}
        helperText={errors[name]}
        {...extra}
      />
    </Grid>
  );

  return (
    <SectionWrapper title="Личная информация" icon={<PersonIcon color="primary" />} defaultExpanded>
      <Grid container spacing={2}>
        {field('lastName', 'Фамилия', 'text', { required: true })}
        {field('firstName', 'Имя', 'text', { required: true })}
        {field('middleName', 'Отчество')}
        {field('birthDate', 'Дата рождения', 'date')}
        <Grid item xs={12} sm={6} md={4}>
          <FormField
            type="number"
            label="Возраст"
            value={citizen?.age ?? ''}
            onChange={(e) => onChange('age', e.target.value)}
            error={!!errors.age}
            helperText={errors.age}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <FormField
            type="select"
            label="Пол"
            value={citizen?.gender ?? ''}
            onChange={(e) => onChange('gender', e.target.value)}
            options={GENDER_OPTIONS}
            error={!!errors.gender}
            helperText={errors.gender}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <FormField
            type="select"
            label="Статус гражданства"
            value={citizen?.citizenshipStatus ?? 'Назначьте статус'}
            onChange={(e) => onChange('citizenshipStatus', e.target.value)}
            options={CITIZENSHIP_OPTIONS}
            error={!!errors.citizenshipStatus}
            helperText={errors.citizenshipStatus}
          />
        </Grid>
        {field('registrationNumber', 'Номер регистрации')}
        {field('passportNumber', 'Номер паспорта')}
        {field('registrationDate', 'Дата регистрации', 'date')}
        <Grid item xs={12} sm={6} md={4}>
          <FormField
            type="select"
            label="Статус записи"
            value={citizen?.status ?? ''}
            onChange={(e) => onChange('status', e.target.value)}
            options={STATUS_OPTIONS}
            error={!!errors.status}
            helperText={errors.status}
          />
        </Grid>
      </Grid>
    </SectionWrapper>
  );
}

export default PersonalInfoSection;
