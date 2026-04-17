import React from 'react';
import { Grid } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import { FormField } from '@shared/ui';
import SectionWrapper from './SectionWrapper';

const EDUCATION_OPTIONS = [
  { value: 'none', label: 'Нет образования' },
  { value: 'primary', label: 'Начальное' },
  { value: 'secondary', label: 'Среднее' },
  { value: 'vocational', label: 'Среднее профессиональное' },
  { value: 'bachelor', label: 'Высшее (бакалавриат)' },
  { value: 'master', label: 'Высшее (магистратура)' },
  { value: 'doctorate', label: 'Учёная степень' },
];

function EducationSection({ citizen, errors = {}, onChange }) {
  return (
    <SectionWrapper title="Образование" icon={<SchoolIcon color="primary" />} defaultExpanded={false}>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <FormField
            type="select"
            label="Уровень образования"
            value={citizen?.educationLevel ?? ''}
            onChange={(e) => onChange('educationLevel', e.target.value)}
            options={EDUCATION_OPTIONS}
            error={!!errors.educationLevel}
            helperText={errors.educationLevel}
          />
        </Grid>
      </Grid>
    </SectionWrapper>
  );
}

export default EducationSection;
