/**
 * filterLogic.js — логика фильтрации граждан по 15+ параметрам
 *
 * Требования: 5.1, 5.2, 5.3
 */

// ─── Вспомогательные функции ─────────────────────────────────────────────────

/**
 * Проверяет, что значение фильтра «активно» (не пустое).
 */
export function isActiveFilter(value) {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim() !== '';
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === 'object') {
    const { from, to, min, max } = value;
    return from != null || to != null || min != null || max != null;
  }
  return true;
}

/**
 * Сравнивает дату с диапазоном { from, to }.
 */
function inDateRange(dateValue, range) {
  if (!range || (!range.from && !range.to)) return true;
  const date = dateValue instanceof Date ? dateValue : new Date(dateValue);
  if (isNaN(date.getTime())) return false;
  if (range.from && date < new Date(range.from)) return false;
  if (range.to && date > new Date(range.to)) return false;
  return true;
}

/**
 * Сравнивает число с диапазоном { min, max }.
 */
function inNumericRange(numValue, range) {
  if (!range || (range.min == null && range.max == null)) return true;
  const num = Number(numValue);
  if (isNaN(num)) return false;
  if (range.min != null && num < range.min) return false;
  if (range.max != null && num > range.max) return false;
  return true;
}

/**
 * Проверяет вхождение строки (case-insensitive).
 */
function includesText(fieldValue, query) {
  if (!query) return true;
  return String(fieldValue ?? '').toLowerCase().includes(query.toLowerCase());
}

// ─── Основная функция фильтрации ─────────────────────────────────────────────

/**
 * Фильтрует массив граждан по набору фильтров (AND-логика).
 *
 * Поддерживаемые фильтры:
 *  1.  name               — текстовый поиск по fullName
 *  2.  birthDateRange     — { from, to } по birthDate
 *  3.  gender             — массив значений ['male','female','other']
 *  4.  address            — текстовый поиск по полям адреса
 *  5.  citizenshipStatus  — массив значений
 *  6.  employmentStatus   — массив значений
 *  7.  educationLevel     — массив значений
 *  8.  registrationDateRange — { from, to } по registrationDate
 *  9.  ageRange           — { min, max }
 *  10. maritalStatus      — массив значений
 *  11. familySizeRange    — { min, max }
 *  12. region             — строка или массив
 *  13. city               — строка или массив
 *  14. district           — строка или массив
 *  15. postalCode         — текстовый поиск
 *
 * @param {Array<Object>} citizens
 * @param {Object} filters
 * @returns {Array<Object>}
 */
export function filterCitizens(citizens, filters) {
  if (!citizens || citizens.length === 0) return [];
  if (!filters || Object.keys(filters).length === 0) return citizens;

  // Убираем неактивные фильтры для быстрого выхода
  const activeFilters = Object.entries(filters).filter(([, v]) => isActiveFilter(v));
  if (activeFilters.length === 0) return citizens;

  const start = performance.now();

  const result = citizens.filter((citizen) => {
    // 1. name — поиск по fullName
    if (isActiveFilter(filters.name)) {
      if (!includesText(citizen.fullName, filters.name)) return false;
    }

    // 2. birthDateRange
    if (isActiveFilter(filters.birthDateRange)) {
      if (!inDateRange(citizen.birthDate, filters.birthDateRange)) return false;
    }

    // 3. gender
    if (isActiveFilter(filters.gender)) {
      if (!filters.gender.includes(citizen.gender)) return false;
    }

    // 4. address — поиск по всем полям адреса
    if (isActiveFilter(filters.address)) {
      const a = citizen.currentAddress ?? {};
      const addressStr = [a.street, a.building, a.apartment, a.city, a.district, a.region, a.postalCode, a.country]
        .filter(Boolean)
        .join(' ');
      if (!includesText(addressStr, filters.address)) return false;
    }

    // 5. citizenshipStatus
    if (isActiveFilter(filters.citizenshipStatus)) {
      if (!filters.citizenshipStatus.includes(citizen.citizenshipStatus)) return false;
    }

    // 6. employmentStatus
    if (isActiveFilter(filters.employmentStatus)) {
      if (!filters.employmentStatus.includes(citizen.employmentStatus)) return false;
    }

    // 7. educationLevel
    if (isActiveFilter(filters.educationLevel)) {
      if (!filters.educationLevel.includes(citizen.educationLevel)) return false;
    }

    // 8. registrationDateRange
    if (isActiveFilter(filters.registrationDateRange)) {
      if (!inDateRange(citizen.registrationDate, filters.registrationDateRange)) return false;
    }

    // 9. ageRange
    if (isActiveFilter(filters.ageRange)) {
      const age = citizen.age ?? (citizen.birthDate ? calcAge(citizen.birthDate) : null);
      if (!inNumericRange(age, filters.ageRange)) return false;
    }

    // 10. maritalStatus
    if (isActiveFilter(filters.maritalStatus)) {
      const values = Array.isArray(filters.maritalStatus)
        ? filters.maritalStatus
        : [filters.maritalStatus];
      if (!values.includes(citizen.maritalStatus)) return false;
    }

    // 11. familySizeRange
    if (isActiveFilter(filters.familySizeRange)) {
      if (!inNumericRange(citizen.familySize, filters.familySizeRange)) return false;
    }

    // 12. region
    if (isActiveFilter(filters.region)) {
      const regions = Array.isArray(filters.region) ? filters.region : [filters.region];
      if (!regions.includes(citizen.currentAddress?.region)) return false;
    }

    // 13. city
    if (isActiveFilter(filters.city)) {
      const cities = Array.isArray(filters.city) ? filters.city : [filters.city];
      if (!cities.includes(citizen.currentAddress?.city)) return false;
    }

    // 14. district
    if (isActiveFilter(filters.district)) {
      const districts = Array.isArray(filters.district) ? filters.district : [filters.district];
      if (!districts.includes(citizen.currentAddress?.district)) return false;
    }

    // 15. postalCode
    if (isActiveFilter(filters.postalCode)) {
      if (!includesText(citizen.currentAddress?.postalCode, filters.postalCode)) return false;
    }

    return true;
  });

  if (process.env.NODE_ENV !== 'production') {
    const duration = performance.now() - start;
    console.debug(
      `[filterCitizens] ${citizens.length} → ${result.length} records in ${duration.toFixed(1)}ms`
    );
  }

  return result;
}

// ─── Вспомогательная функция расчёта возраста ────────────────────────────────

function calcAge(birthDate) {
  const today = new Date();
  const birth = birthDate instanceof Date ? birthDate : new Date(birthDate);
  if (isNaN(birth.getTime())) return null;
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

// ─── CitizenIndex — индексирование для оптимизации ───────────────────────────

/**
 * CitizenIndex строит хэш-индексы по ключевым полям для ускорения фильтрации.
 * Используется при работе с большими наборами данных (100 000+ записей).
 *
 * Требования: 5.2, 5.3
 */
export class CitizenIndex {
  /**
   * @param {Array<Object>} citizens
   */
  constructor(citizens = []) {
    const start = performance.now();

    this.byGender = this._createIndex(citizens, 'gender');
    this.byRegion = this._createIndex(citizens, (c) => c.currentAddress?.region);
    this.byCity = this._createIndex(citizens, (c) => c.currentAddress?.city);
    this.byDistrict = this._createIndex(citizens, (c) => c.currentAddress?.district);
    this.byEmploymentStatus = this._createIndex(citizens, 'employmentStatus');
    this.byEducationLevel = this._createIndex(citizens, 'educationLevel');
    this.byCitizenshipStatus = this._createIndex(citizens, 'citizenshipStatus');
    this.byMaritalStatus = this._createIndex(citizens, 'maritalStatus');

    if (process.env.NODE_ENV !== 'production') {
      const duration = performance.now() - start;
      console.debug(`[CitizenIndex] built indices for ${citizens.length} citizens in ${duration.toFixed(1)}ms`);
    }
  }

  /**
   * Создаёт индекс Map<value, Set<citizen>>.
   * @param {Array<Object>} citizens
   * @param {string|Function} keyExtractor — поле или функция извлечения ключа
   * @returns {Map<string, Set<Object>>}
   */
  _createIndex(citizens, keyExtractor) {
    const index = new Map();
    const extract = typeof keyExtractor === 'function'
      ? keyExtractor
      : (c) => c[keyExtractor];

    for (const citizen of citizens) {
      const key = extract(citizen);
      if (key == null) continue;
      if (!index.has(key)) index.set(key, new Set());
      index.get(key).add(citizen);
    }
    return index;
  }

  /**
   * Возвращает граждан по значению индексированного поля.
   * @param {Map} index
   * @param {string|string[]} values
   * @returns {Set<Object>}
   */
  _lookup(index, values) {
    const keys = Array.isArray(values) ? values : [values];
    const result = new Set();
    for (const key of keys) {
      const set = index.get(key);
      if (set) for (const c of set) result.add(c);
    }
    return result;
  }

  /**
   * Фильтрует граждан с использованием индексов (быстрый путь для indexed-полей).
   * Для неиндексированных фильтров применяет filterCitizens.
   *
   * @param {Array<Object>} citizens — исходный массив (для сохранения порядка)
   * @param {Object} filters
   * @returns {Array<Object>}
   */
  filter(citizens, filters) {
    if (!filters || Object.keys(filters).length === 0) return citizens;

    const start = performance.now();

    // Разделяем фильтры на индексированные и остальные
    const indexedFilters = {};
    const remainingFilters = {};

    for (const [key, value] of Object.entries(filters)) {
      if (!isActiveFilter(value)) continue;
      if (['gender', 'region', 'city', 'district', 'employmentStatus', 'educationLevel', 'citizenshipStatus', 'maritalStatus'].includes(key)) {
        indexedFilters[key] = value;
      } else {
        remainingFilters[key] = value;
      }
    }

    let candidateSet = null; // null = все граждане

    // Применяем индексированные фильтры (пересечение множеств)
    const indexMap = {
      gender: this.byGender,
      region: this.byRegion,
      city: this.byCity,
      district: this.byDistrict,
      employmentStatus: this.byEmploymentStatus,
      educationLevel: this.byEducationLevel,
      citizenshipStatus: this.byCitizenshipStatus,
      maritalStatus: this.byMaritalStatus,
    };

    for (const [key, value] of Object.entries(indexedFilters)) {
      const index = indexMap[key];
      if (!index) continue;
      const values = Array.isArray(value) ? value : [value];
      const matched = this._lookup(index, values);

      if (candidateSet === null) {
        candidateSet = matched;
      } else {
        // Пересечение
        for (const c of candidateSet) {
          if (!matched.has(c)) candidateSet.delete(c);
        }
      }
    }

    // Преобразуем в массив, сохраняя исходный порядок
    let candidates;
    if (candidateSet === null) {
      candidates = citizens;
    } else {
      candidates = citizens.filter((c) => candidateSet.has(c));
    }

    // Применяем оставшиеся фильтры через filterCitizens
    const result = Object.keys(remainingFilters).length > 0
      ? filterCitizens(candidates, remainingFilters)
      : candidates;

    if (process.env.NODE_ENV !== 'production') {
      const duration = performance.now() - start;
      console.debug(`[CitizenIndex.filter] ${citizens.length} → ${result.length} in ${duration.toFixed(1)}ms`);
    }

    return result;
  }
}

// ─── Константы фильтров ───────────────────────────────────────────────────────

export const FILTER_DEFAULTS = {
  name: '',
  birthDateRange: { from: null, to: null },
  gender: [],
  address: '',
  citizenshipStatus: [],
  employmentStatus: [],
  educationLevel: [],
  registrationDateRange: { from: null, to: null },
  ageRange: { min: null, max: null },
  maritalStatus: [],
  familySizeRange: { min: null, max: null },
  region: [],
  city: [],
  district: [],
  postalCode: '',
};

export const FILTER_OPTIONS = {
  gender: [
    { value: 'male', label: 'Мужской' },
    { value: 'female', label: 'Женский' },
    { value: 'other', label: 'Другой' },
  ],
  citizenshipStatus: [
    { value: 'Гражданин', label: 'Гражданин' },
    { value: 'Постоянный резидент', label: 'Постоянный резидент' },
    { value: 'Временный резидент', label: 'Временный резидент' },
    { value: 'Беженец', label: 'Беженец' },
  ],
  employmentStatus: [
    { value: 'Работает', label: 'Работает' },
    { value: 'Безработный', label: 'Безработный' },
    { value: 'Самозанятый', label: 'Самозанятый' },
    { value: 'Пенсионер', label: 'Пенсионер' },
    { value: 'Студент', label: 'Студент' },
    { value: 'Нетрудоспособный', label: 'Нетрудоспособный' },
  ],
  educationLevel: [
    { value: 'Нет образования', label: 'Нет образования' },
    { value: 'Начальное', label: 'Начальное' },
    { value: 'Среднее', label: 'Среднее' },
    { value: 'Профессиональное', label: 'Профессиональное' },
    { value: 'Бакалавр', label: 'Бакалавр' },
    { value: 'Магистр', label: 'Магистр' },
    { value: 'Докторантура', label: 'Докторантура' },
  ],
  maritalStatus: [
    { value: 'Холост/Не замужем', label: 'Холост/Не замужем' },
    { value: 'Женат/Замужем', label: 'Женат/Замужем' },
    { value: 'Разведён/Разведена', label: 'Разведён/Разведена' },
    { value: 'Вдовец/Вдова', label: 'Вдовец/Вдова' },
    { value: 'В разлуке', label: 'В разлуке' },
  ],
};

export default filterCitizens;
