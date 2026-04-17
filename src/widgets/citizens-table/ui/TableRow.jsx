import React from 'react';
import { format } from 'date-fns';

const GENDER_LABELS = { male: 'Муж', female: 'Жен' };

export function formatDate(value) {
  if (!value) return '—';
  try {
    return format(new Date(value), 'dd.MM.yyyy');
  } catch {
    return String(value);
  }
}

export function formatCellValue(citizen, colKey) {
  switch (colKey) {
    case 'fullName':
      return citizen.fullName || '—';
    case 'birthDate':
      return formatDate(citizen.birthDate);
    case 'age':
      return citizen.age != null ? String(citizen.age) : '—';
    case 'gender':
      return GENDER_LABELS[citizen.gender] || citizen.gender || '—';
    case 'currentAddress': {
      const addr = citizen.currentAddress;
      if (!addr) return '—';
      const parts = [addr.city, addr.street].filter(Boolean);
      return parts.join(', ') || '—';
    }
    case 'phoneNumber':
      return citizen.phoneNumber || '—';
    case 'email':
      return citizen.email || '—';
    case 'registrationDate':
      return formatDate(citizen.registrationDate);
    case 'citizenshipStatus':
      return citizen.citizenshipStatus || '—';
    case 'employmentStatus':
      return citizen.employmentStatus || '—';
    case 'educationLevel':
      return citizen.educationLevel || '—';
    default:
      return citizen[colKey] != null ? String(citizen[colKey]) : '—';
  }
}

export const COLUMN_KEYS = [
  'fullName',
  'birthDate',
  'age',
  'gender',
  'currentAddress',
  'phoneNumber',
  'email',
  'registrationDate',
  'citizenshipStatus',
  'employmentStatus',
  'educationLevel',
];
