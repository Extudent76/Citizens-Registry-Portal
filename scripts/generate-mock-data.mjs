import { writeFileSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

const { generateCitizensFlat } = await import('../src/shared/lib/mockDataGenerator.js');

const COUNT = 10_000;
const OUTPUT = resolve(ROOT, 'public', 'mock-data.json');

console.log(`Generating ${COUNT.toLocaleString()} flat citizen records (no related tables)...`);
const start = Date.now();

const citizens = generateCitizensFlat(COUNT);

const elapsed = ((Date.now() - start) / 1000).toFixed(1);
console.log(`Generated ${citizens.length.toLocaleString()} records in ${elapsed}s`);
console.log(`Writing to ${OUTPUT}...`);

mkdirSync(resolve(ROOT, 'public'), { recursive: true });
writeFileSync(OUTPUT, JSON.stringify(citizens), 'utf-8');

const sizeKB = Math.round(Buffer.byteLength(JSON.stringify(citizens)) / 1024);
console.log(`Done. File size: ~${sizeKB.toLocaleString()} KB (~${Math.round(sizeKB / 1024)} MB)`);
