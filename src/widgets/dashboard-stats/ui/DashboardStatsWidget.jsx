import { Grid, Box, Typography } from '@mui/material';
import { memo, useMemo } from 'react';
import StatCard from './StatCard';
import ChartCard from './ChartCard';
import PeopleIcon from '@mui/icons-material/People';
import SchoolIcon from '@mui/icons-material/School';
import WorkIcon from '@mui/icons-material/Work';
import FamilyRestroomIcon from '@mui/icons-material/FamilyRestroom';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WcIcon from '@mui/icons-material/Wc';
import CakeIcon from '@mui/icons-material/Cake';

const DashboardStatsWidget = memo(({ statistics = {} }) => {

  const {
    totalCitizens = 0,
    ageDistribution = [],
    genderRatio = { male: 0, female: 0 },
    regionalDistribution = [],
    educationLevels = [],
    employmentStatus = [],
    averageFamilySize = 0,
  } = statistics;

  const genderData = useMemo(() => [
    { name: 'Мужчины', value: genderRatio.male || 0 },
    { name: 'Женщины', value: genderRatio.female || 0 }
  ].filter(item => item.value > 0), [genderRatio]);
  
  const totalGender = genderRatio.male + genderRatio.female;

  const highEducationCount = useMemo(() => {
    return educationLevels
      .filter(item => 
        item.level === 'Бакалавр' || 
        item.level === 'Магистр' ||
        item.level === 'Учёная степень'
      )
      .reduce((sum, item) => sum + (item.count || 0), 0);
  }, [educationLevels]);
  
  const employedCount = useMemo(() => {
    return employmentStatus
      .filter(item => item.status === 'Работает')
      .reduce((sum, item) => sum + (item.count || 0), 0);
  }, [employmentStatus]);

  return (
    <Box 
      sx={{ 
        width: '100%',
        minWidth: '320px',
        maxWidth: '3840px',
        mx: 'auto'
      }}
    >
      <Typography 
        variant="h5" 
        gutterBottom 
        sx={{ 
          mb: 3, 
          fontWeight: 'bold',
          fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem' }
        }}
      >
        Статистические метрики
      </Typography>
      
      <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Всего граждан"
            value={totalCitizens.toLocaleString()}
            icon={<PeopleIcon sx={{ fontSize: { xs: 32, sm: 36, md: 40 } }} />}
            color="primary.main"
            subtitle="Зарегистрировано в системе"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Средний размер семьи"
            value={averageFamilySize.toFixed(1)}
            icon={<FamilyRestroomIcon sx={{ fontSize: { xs: 32, sm: 36, md: 40 } }} />}
            color="secondary.main"
            subtitle="Человек на семью"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Высшее образование"
            value={highEducationCount.toLocaleString()}
            icon={<SchoolIcon sx={{ fontSize: { xs: 32, sm: 36, md: 40 } }} />}
            color="success.main"
            subtitle="Включая учёную степень"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Работающие граждане"
            value={employedCount.toLocaleString()}
            icon={<WorkIcon sx={{ fontSize: { xs: 32, sm: 36, md: 40 } }} />}
            color="warning.main"
            subtitle="Статус: Работает"
          />
        </Grid>
      </Grid>

      {/* Диаграммы */}
      <Typography 
        variant="h5" 
        gutterBottom 
        sx={{ 
          mb: 3, 
          mt: 4, 
          fontWeight: 'bold',
          fontSize: { xs: '1.25rem', sm: '1.5rem', md: '1.75rem' }
        }}
      >
        Визуализация данных
      </Typography>
      
      <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }}>
        <Grid item xs={12} md={12} lg={6}>
          <ChartCard
            title="Региональное распределение"
            type="bar"
            data={regionalDistribution}
            dataKey="count"
            xKey="region"
            height={300}
          />
        </Grid>

        <Grid item xs={12} md={6} lg={4}>
          <ChartCard
            title="Соотношение полов"
            type="pie"
            data={genderData}
            dataKey="value"
            nameKey="name"
            height={300}
          />
        </Grid>

        <Grid item xs={12} md={6} lg={4}>
          <ChartCard
            title="Распределение по возрасту"
            type="area"
            data={ageDistribution}
            dataKey="count"
            xKey="ageGroup"
            height={300}
          />
        </Grid>
      </Grid>

      <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }} sx={{ mt: 2 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Соотношение полов"
            value={totalGender.toLocaleString()}
            icon={<WcIcon sx={{ fontSize: { xs: 32, sm: 36, md: 40 } }} />}
            color="info.main"
            subtitle={`М: ${genderRatio.male} / Ж: ${genderRatio.female}`}
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Регионов"
            value={regionalDistribution.length}
            icon={<LocationOnIcon sx={{ fontSize: { xs: 32, sm: 36, md: 40 } }} />}
            color="error.main"
            subtitle="Географическое покрытие"
          />
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Возрастных групп"
            value={ageDistribution.length}
            icon={<CakeIcon sx={{ fontSize: { xs: 32, sm: 36, md: 40 } }} />}
            color="primary.main"
            subtitle="Демографические категории"
          />
        </Grid>
      </Grid>
    </Box>
  );
});

DashboardStatsWidget.displayName = 'DashboardStatsWidget';

export default DashboardStatsWidget;
