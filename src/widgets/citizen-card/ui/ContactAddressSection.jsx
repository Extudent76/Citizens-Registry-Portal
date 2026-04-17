import React from 'react';
import { Grid } from '@mui/material';
import ContactPhoneIcon from '@mui/icons-material/ContactPhone';
import HomeIcon from '@mui/icons-material/Home';
import { FormField } from '@shared/ui';
import SectionWrapper from './SectionWrapper';

function ContactAddressSection({ citizen, errors = {}, onChange }) {
  const addr = citizen?.currentAddress ?? {};

  return (
    <>
      <SectionWrapper title="Контактная информация" icon={<ContactPhoneIcon color="primary" />} defaultExpanded>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <FormField
              type="email"
              label="Email"
              value={citizen?.email ?? ''}
              onChange={(e) => onChange('email', e.target.value)}
              error={!!errors.email}
              helperText={errors.email}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormField
              type="phone"
              label="Телефон"
              value={citizen?.phoneNumber ?? ''}
              onChange={(e) => onChange('phoneNumber', e.target.value)}
              error={!!errors.phoneNumber}
              helperText={errors.phoneNumber}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormField
              type="phone"
              label="Дополнительный телефон"
              value={citizen?.alternativePhone ?? ''}
              onChange={(e) => onChange('alternativePhone', e.target.value)}
              error={!!errors.alternativePhone}
              helperText={errors.alternativePhone}
            />
          </Grid>
        </Grid>
      </SectionWrapper>

      <SectionWrapper title="Текущий адрес" icon={<HomeIcon color="primary" />} defaultExpanded>
        <Grid container spacing={2}>
          {[
            ['street', 'Улица'],
            ['building', 'Дом'],
            ['apartment', 'Квартира'],
            ['city', 'Город'],
            ['district', 'Район'],
            ['region', 'Регион'],
            ['postalCode', 'Почтовый индекс'],
            ['country', 'Страна'],
          ].map(([key, label]) => (
            <Grid item xs={12} sm={6} md={4} key={key}>
              <FormField
                type="text"
                label={label}
                value={addr[key] ?? ''}
                onChange={(e) => onChange(['currentAddress', key], e.target.value)}
                error={!!errors[`currentAddress.${key}`]}
                helperText={errors[`currentAddress.${key}`]}
              />
            </Grid>
          ))}
        </Grid>
      </SectionWrapper>
    </>
  );
}

export default ContactAddressSection;
