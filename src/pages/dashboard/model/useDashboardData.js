import { useMemo } from 'react';
import { useData } from '@app/providers/DataProvider';

const useDashboardData = () => {
  const { citizens, loading, error, loadData } = useData();

  const statistics = useMemo(() => {
    if (!citizens || citizens.length === 0) {
      return {
        totalCitizens: 0,
        ageDistribution: [],
        genderRatio: { male: 0, female: 0 },
        regionalDistribution: [],
        educationLevels: [],
        employmentStatus: [],
        averageFamilySize: 0
      };
    }

    const startTime = performance.now();

    const totalCitizens = citizens.length;

    const ageCounts = {};
    const ageGroups = ['0-17', '18-25', '26-35', '36-45', '46-55', '56-65', '66+'];
    ageGroups.forEach(group => ageCounts[group] = 0);

    citizens.forEach(citizen => {
      const age = citizen.age;
      if (age < 18) ageCounts['0-17']++;
      else if (age <= 25) ageCounts['18-25']++;
      else if (age <= 35) ageCounts['26-35']++;
      else if (age <= 45) ageCounts['36-45']++;
      else if (age <= 55) ageCounts['46-55']++;
      else if (age <= 65) ageCounts['56-65']++;
      else ageCounts['66+']++;
    });

    const ageDistribution = ageGroups.map(ageGroup => ({
      ageGroup,
      count: ageCounts[ageGroup]
    }));

    const genderCounts = { male: 0, female: 0 };
    citizens.forEach(citizen => {
      const gender = citizen.gender;
      if (gender === 'male') genderCounts.male++;
      else if (gender === 'female') genderCounts.female++;
    });

    const genderRatio = genderCounts;

    const regionCounts = {};
    citizens.forEach(citizen => {
      const region = citizen.currentAddress?.region || 'Неизвестно';
      regionCounts[region] = (regionCounts[region] || 0) + 1;
    });

    const regionalDistribution = Object.entries(regionCounts)
      .map(([region, count]) => ({ region, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    const educationCounts = {};
    citizens.forEach(citizen => {
      const level = citizen.educationLevel || 'Неизвестно';
      educationCounts[level] = (educationCounts[level] || 0) + 1;
    });

    const educationLevels = Object.entries(educationCounts)
      .map(([level, count]) => ({ level, count }))
      .sort((a, b) => b.count - a.count);

    const employmentCounts = {};
    citizens.forEach(citizen => {
      const status = citizen.employmentStatus || 'Неизвестно';
      employmentCounts[status] = (employmentCounts[status] || 0) + 1;
    });

    const employmentStatus = Object.entries(employmentCounts)
      .map(([status, count]) => ({ status, count }))
      .sort((a, b) => b.count - a.count);

    const totalFamilySize = citizens.reduce((sum, citizen) => {
      return sum + (citizen.familySize || 0);
    }, 0);
    const averageFamilySize = totalCitizens > 0 ? totalFamilySize / totalCitizens : 0;

    const duration = performance.now() - startTime;
    console.log(`✓ Dashboard statistics calculated in ${duration.toFixed(2)}ms`);

    return {
      totalCitizens,
      ageDistribution,
      genderRatio,
      regionalDistribution,
      educationLevels,
      employmentStatus,
      averageFamilySize
    };
  }, [citizens]);

  return {
    statistics,
    loading,
    error,
    retry: loadData
  };
};

export default useDashboardData;
