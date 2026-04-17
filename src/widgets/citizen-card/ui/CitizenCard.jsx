import React, { useState, useCallback, useEffect} from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Box,
  Typography,
  CircularProgress,
  Alert,
  Chip,
  Tabs,
  Tab,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import PersonIcon from '@mui/icons-material/Person';
import TableChartIcon from '@mui/icons-material/TableChart';

import PersonalInfoSection from './PersonalInfoSection';
import ContactAddressSection from './ContactAddressSection';
import EducationSection from './EducationSection';
import EmploymentSection from './EmploymentSection';
import FamilySection from './FamilySection';
import RelatedTablesSection from './RelatedTablesSection';
import useAutoSave from '../model/useAutoSave';
import { validateEmail, validatePhone } from '@shared/lib/utils/validationUtils';

function CitizenCard({ open, onClose, citizen, loading = false, error = null }) {
  const [formData, setFormData] = useState(null);
  const [errors, setErrors] = useState({});
  const [tab, setTab] = useState(0);

  useEffect(() => {
    if (citizen) {
      setFormData({ ...citizen });
      setErrors({});
    }
  }, [citizen]);

  const handleRestore = useCallback((draft) => {
    setFormData(draft);
  }, []);
  useAutoSave(citizen?.id, formData, handleRestore);

  const validateField = useCallback((path, value) => {
    const key = Array.isArray(path) ? path.join('.') : path;
    let msg = null;
    if (key === 'email' && value && !validateEmail(value)) msg = 'Некорректный email';
    if ((key === 'phoneNumber' || key === 'alternativePhone') && value && !validatePhone(value)) msg = 'Некорректный телефон';
    if (key === 'age' && value !== '' && (Number(value) < 0 || Number(value) > 150)) msg = 'Возраст должен быть от 0 до 150';
    if (key === 'familySize' && value !== '' && Number(value) < 1) msg = 'Размер семьи не может быть меньше 1';
    setErrors((prev) => {
      if (!msg) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: msg };
    });
  }, []);

  const handleChange = useCallback((path, value) => {
    const keys = Array.isArray(path) ? path : [path];
    setFormData((prev) => {
      if (!prev) return prev;
      const next = { ...prev };
      let node = next;
      for (let i = 0; i < keys.length - 1; i++) {
        node[keys[i]] = { ...node[keys[i]] };
        node = node[keys[i]];
      }
      node[keys[keys.length - 1]] = value;
      return next;
    });
    validateField(path, value);
  }, [validateField]);

  const handleSaveRow = useCallback((tableKey, rowIdx, updatedRow) => {
    setFormData((prev) => {
      if (!prev) return prev;
      const rows = [...(prev[tableKey] ?? [])];
      rows[rowIdx] = updatedRow;
      return { ...prev, [tableKey]: rows };
    });
  }, []);

  const handleClose = useCallback(() => {
    onClose?.();
  }, [onClose]);

  const citizenName = citizen
    ? [citizen.lastName, citizen.firstName, citizen.middleName].filter(Boolean).join(' ')
    : '';

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="xl"
      fullWidth
      scroll="paper"
      aria-labelledby="citizen-card-title"
      transitionDuration={{ enter: 150, exit: 80 }}
      PaperProps={{ sx: { height: '90vh', maxHeight: '90vh' } }}
    >
      <DialogTitle
        id="citizen-card-title"
        sx={{ display: 'flex', alignItems: 'center', gap: 1, pr: 6, borderBottom: '1px solid', borderColor: 'divider' }}
      >
        <PersonIcon color="primary" />
        <Box sx={{ flex: 1 }}>
          <Typography variant="h6" component="span" sx={{ color: '#000' }}>{citizenName || 'Карточка гражданина'}</Typography>
          {citizen?.registrationNumber && (
            <Chip label={citizen.registrationNumber} size="small" sx={{ ml: 1 }} variant="outlined" />
          )}
        </Box>
        <IconButton
          aria-label="Закрыть карточку"
          onClick={handleClose}
          sx={{ position: 'absolute', right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} aria-label="Разделы карточки">
          <Tab icon={<PersonIcon />} iconPosition="start" label="Данные" id="tab-0" aria-controls="tabpanel-0" />
          <Tab icon={<TableChartIcon />} iconPosition="start" label="Связанные таблицы" id="tab-1" aria-controls="tabpanel-1" />
        </Tabs>
      </Box>

      <DialogContent sx={{ p: 2, overflowY: 'auto' }}>
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 8 }}>
            <CircularProgress aria-label="Загрузка данных гражданина" />
          </Box>
        )}

        {!loading && error && (
          <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
        )}

        {!loading && !error && formData && (
          <>
            <Box role="tabpanel" id="tabpanel-0" aria-labelledby="tab-0" hidden={tab !== 0}>
              {tab === 0 && (
                <>
                  <PersonalInfoSection citizen={formData} errors={errors} onChange={handleChange} />
                  <ContactAddressSection citizen={formData} errors={errors} onChange={handleChange} />
                  <EducationSection citizen={formData} errors={errors} onChange={handleChange} />
                  <EmploymentSection citizen={formData} errors={errors} onChange={handleChange} />
                  <FamilySection citizen={formData} errors={errors} onChange={handleChange} />
                  <MetadataSection citizen={formData} />
                </>
              )}
            </Box>

            <Box role="tabpanel" id="tabpanel-1" aria-labelledby="tab-1" hidden={tab !== 1}>
              {tab === 1 && (
                <RelatedTablesSection citizen={formData} onSaveRow={handleSaveRow} />
              )}
            </Box>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

import SectionWrapper from './SectionWrapper';
import InfoIcon from '@mui/icons-material/Info';
import { Grid } from '@mui/material';
import { formatDate } from '@shared/lib/utils/formatUtils';

function MetadataSection({ citizen }) {
  return (
    <SectionWrapper title="Системная информация" icon={<InfoIcon color="primary" />} defaultExpanded={false}>
      <Grid container spacing={2}>
        {[
          ['ID записи', citizen?.id],
          ['Дата создания', formatDate(citizen?.createdAt)],
          ['Дата обновления', formatDate(citizen?.updatedAt)],
          ['Полное имя', citizen?.fullName],
        ].map(([label, value]) => (
          <Grid item xs={12} sm={6} md={3} key={label}>
            <Typography variant="caption" color="text.secondary" display="block">{label}</Typography>
            <Typography variant="body2">{value || '—'}</Typography>
          </Grid>
        ))}
      </Grid>
    </SectionWrapper>
  );
}

export default CitizenCard;
