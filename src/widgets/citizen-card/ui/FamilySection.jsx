import React from 'react';
import { Grid } from '@mui/material';
import FamilyRestroomIcon from '@mui/icons-material/FamilyRestroom';
import { FormField } from '@shared/ui';
import SectionWrapper from './SectionWrapper';

const MARITAL_OPTIONS = [
  { value: 'single', label: 'Холост / не замужем' },
  { value: 'married', label: 'Женат / замужем' },
  { value: 'divorced', label: 'Разведён(а)' },
  { value: 'widowed', label: 'Вдовец / вдова' },
  { value: 'separated', label: 'В разлуке' },
];

function FamilySection({ citizen, errors = {}, onChange }) {
  return (
    <SectionWrapper title="Семья" icon={<FamilyRestroomIcon color="primary" />} defaultExpanded={false}>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <FormField
            type="select"
            label="Семейное положение"
            value={citizen?.maritalStatus ?? ''}
            onChange={(e) => onChange('maritalStatus', e.target.value)}
            options={MARITAL_OPTIONS}
            error={!!errors.maritalStatus}
            helperText={errors.maritalStatus}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormField
            type="number"
            label="Размер семьи"
            value={citizen?.familySize ?? ''}
            onChange={(e) => onChange('familySize', Number(e.target.value))}
            error={!!errors.familySize}
            helperText={errors.familySize}
          />
        </Grid>
      </Grid>
    </SectionWrapper>
  );
}

export default FamilySection;
