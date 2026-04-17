import { generateCitizensFlat } from '../src/shared/lib/mockDataGenerator.js';
const one = generateCitizensFlat(1);
const size = JSON.stringify(one[0]).length;
console.log('Flat record size:', size, 'bytes');
console.log('100k estimate:', Math.round(size * 100000 / 1024 / 1024), 'MB');
