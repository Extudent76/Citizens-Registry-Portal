export const SEARCH_FIELDS = ['fullName', 'email', 'phoneNumber', 'currentAddress', 'id'];

export function tokenize(text) {
  if (!text) return [];
  return String(text)
    .toLowerCase()
    .split(/[\s,.\-_/\\@]+/)
    .filter((t) => t.length >= 2);
}

function extractFieldValue(citizen, field) {
  if (field === 'currentAddress') {
    const a = citizen.currentAddress;
    if (!a) return '';
    return [a.street, a.building, a.apartment, a.city, a.district, a.region, a.postalCode, a.country]
      .filter(Boolean)
      .join(' ');
  }
  return citizen[field] != null ? String(citizen[field]) : '';
}

export class SearchIndex {
  constructor(citizens = []) {
    this._index = new Map();
    this._byId = new Map();
    this._build(citizens);
  }

  _build(citizens) {
    const start = performance.now();

    for (const citizen of citizens) {
      this._byId.set(citizen.id, citizen);

      for (const field of SEARCH_FIELDS) {
        const value = extractFieldValue(citizen, field);
        const tokens = tokenize(value);

        for (const token of tokens) {
          if (!this._index.has(token)) {
            this._index.set(token, new Set());
          }
          this._index.get(token).add(citizen.id);
        }
      }
    }

    if (process.env.NODE_ENV !== 'production') {
      const duration = performance.now() - start;
      console.debug(
        `[SearchIndex] built index for ${citizens.length} citizens in ${duration.toFixed(1)}ms` +
          ` (${this._index.size} unique tokens)`
      );
    }
  }

  search(query, citizens) {
    if (!query || query.trim() === '') return citizens;

    const start = performance.now();
    const queryTokens = tokenize(query);

    if (queryTokens.length === 0) return citizens;

    const matchingSets = queryTokens.map((qToken) => {
      const ids = new Set();
      for (const [indexToken, citizenIds] of this._index.entries()) {
        if (indexToken.startsWith(qToken)) {
          for (const id of citizenIds) ids.add(id);
        }
      }
      return ids;
    });

    const resultIds = matchingSets.reduce((acc, set) => {
      if (acc === null) return set;
      const intersection = new Set();
      for (const id of acc) {
        if (set.has(id)) intersection.add(id);
      }
      return intersection;
    }, null) ?? new Set();

    const results = citizens.filter((c) => resultIds.has(c.id));

    if (process.env.NODE_ENV !== 'production') {
      const duration = performance.now() - start;
      console.debug(
        `[SearchIndex] search("${query}") → ${results.length} results in ${duration.toFixed(1)}ms`
      );
    }

    return results;
  }

  getSearchFields() {
    return [...SEARCH_FIELDS];
  }
  
  get size() {
    return this._index.size;
  }
}

export default SearchIndex;
