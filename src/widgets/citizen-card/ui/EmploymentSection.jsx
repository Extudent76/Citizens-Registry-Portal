import React from 'react';
import { Grid } from '@mui/material';
import WorkIcon from '@mui/icons-material/Work';
import { FormField } from '@shared/ui';
import SectionWrapper from './SectionWrapper';

const EMPLOYMENT_OPTIONS = [
  { value: 'employed', label: 'Работает' },
  { value: 'unemployed', label: 'Безработный' },
  { value: 'self_employed', label: 'Самозанятый' },
  { value: 'retired', label: 'Пенсионер' },
  { value: 'student', label: 'Студент' },
  { value: 'disabled', label: 'Нетрудоспособный' },
];

function EmploymentSection({ citizen, errors = {}, onChange }) {
  return (
    <SectionWrapper title="Занятость" icon={<WorkIcon color="primary" />} defaultExpanded={false}>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <FormField
            type="select"
            label="Статус занятости"
            value={citizen?.employmentStatus ?? ''}
            onChange={(e) => onChange('employmentStatus', e.target.value)}
            options={EMPLOYMENT_OPTIONS}
            error={!!errors.employmentStatus}
            helperText={errors.employmentStatus}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormField
            type="text"
            label="Должность / профессия"
            value={citizen?.occupation ?? ''}
            onChange={(e) => onChange('occupation', e.target.value)}
            error={!!errors.occupation}
            helperText={errors.occupation}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormField
            type="text"
            label="Работодатель"
            value={citizen?.employer ?? ''}
            onChange={(e) => onChange('employer', e.target.value)}
            error={!!errors.employer}
            helperText={errors.employer}
          />
        </Grid>
      </Grid>
    </SectionWrapper>
  );
}

export default EmploymentSection;
