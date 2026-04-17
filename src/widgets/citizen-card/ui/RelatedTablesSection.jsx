import React from 'react';
import { Typography, Box } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import SchoolIcon from '@mui/icons-material/School';
import WorkIcon from '@mui/icons-material/Work';
import HomeIcon from '@mui/icons-material/Home';
import ContactPhoneIcon from '@mui/icons-material/ContactPhone';
import ArticleIcon from '@mui/icons-material/Article';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import GavelIcon from '@mui/icons-material/Gavel';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import HouseIcon from '@mui/icons-material/House';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import FlightIcon from '@mui/icons-material/Flight';
import CardTravelIcon from '@mui/icons-material/CardTravel';
import SecurityIcon from '@mui/icons-material/Security';
import ReceiptIcon from '@mui/icons-material/Receipt';
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism';
import ReportIcon from '@mui/icons-material/Report';
import BalanceIcon from '@mui/icons-material/Balance';
import HowToVoteIcon from '@mui/icons-material/HowToVote';
import ChatIcon from '@mui/icons-material/Chat';
import RelatedTable from './RelatedTable';

const TABLE_CONFIG = [
  { key: 'familyMembers',      title: 'Члены семьи',              icon: <PeopleIcon fontSize="small" color="action" /> },
  { key: 'educationHistory',   title: 'История образования',       icon: <SchoolIcon fontSize="small" color="action" /> },
  { key: 'employmentHistory',  title: 'История занятости',         icon: <WorkIcon fontSize="small" color="action" /> },
  { key: 'addressHistory',     title: 'История адресов',           icon: <HomeIcon fontSize="small" color="action" /> },
  { key: 'contactHistory',     title: 'История обращений',         icon: <ContactPhoneIcon fontSize="small" color="action" /> },
  { key: 'documents',          title: 'Документы',                 icon: <ArticleIcon fontSize="small" color="action" /> },
  { key: 'medicalRecords',     title: 'Медицинские записи',        icon: <LocalHospitalIcon fontSize="small" color="action" /> },
  { key: 'legalRecords',       title: 'Юридические записи',        icon: <GavelIcon fontSize="small" color="action" /> },
  { key: 'financialRecords',   title: 'Финансовые записи',         icon: <AccountBalanceIcon fontSize="small" color="action" /> },
  { key: 'propertyRecords',    title: 'Имущество',                 icon: <HouseIcon fontSize="small" color="action" /> },
  { key: 'vehicleRecords',     title: 'Транспортные средства',     icon: <DirectionsCarIcon fontSize="small" color="action" /> },
  { key: 'travelHistory',      title: 'История поездок',           icon: <FlightIcon fontSize="small" color="action" /> },
  { key: 'visaRecords',        title: 'Визы',                      icon: <CardTravelIcon fontSize="small" color="action" /> },
  { key: 'insurancePolicies',  title: 'Страховые полисы',          icon: <SecurityIcon fontSize="small" color="action" /> },
  { key: 'taxRecords',         title: 'Налоговые записи',          icon: <ReceiptIcon fontSize="small" color="action" /> },
  { key: 'socialBenefits',     title: 'Социальные льготы',         icon: <VolunteerActivismIcon fontSize="small" color="action" /> },
  { key: 'criminalRecords',    title: 'Уголовные записи',          icon: <ReportIcon fontSize="small" color="action" /> },
  { key: 'courtRecords',       title: 'Судебные дела',             icon: <BalanceIcon fontSize="small" color="action" /> },
  { key: 'votingHistory',      title: 'История голосований',       icon: <HowToVoteIcon fontSize="small" color="action" /> },
  { key: 'communicationLog',   title: 'Журнал коммуникаций',       icon: <ChatIcon fontSize="small" color="action" /> },
];

function RelatedTablesSection({ citizen, onSaveRow }) {
  if (!citizen) return null;

  return (
    <Box>
      <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1, mt: 1 }}>
        Связанные таблицы
      </Typography>
      {TABLE_CONFIG.map(({ key, title, icon }) => (
        <RelatedTable
          key={key}
          title={title}
          icon={icon}
          rows={citizen[key] ?? []}
          onSave={(rowIdx, updated) => onSaveRow?.(key, rowIdx, updated)}
        />
      ))}
    </Box>
  );
}

export default RelatedTablesSection;
