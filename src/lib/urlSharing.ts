import { PRESET_COUNTRIES, type CountryPreset } from '../constants/presets';
import type { JobFilters } from '../hooks/useJobMatrixState';

export interface ShareableMatrixState {
  keywords: string[];
  countries: CountryPreset[];
  filters: JobFilters;
  activePersonaId?: string | null;
}

export function buildShareableUrl(state: ShareableMatrixState): string {
  const url = new URL(window.location.href);
  const params = new URLSearchParams();

  // Keywords
  if (state.keywords.length > 0) {
    params.set('kw', state.keywords.join('||'));
  }

  // Countries: use id if preset, or custom:Name:GeoId
  if (state.countries.length > 0) {
    const encodedCountries = state.countries.map((c) => {
      const preset = PRESET_COUNTRIES.find((p) => p.geoId === c.geoId && p.id === c.id);
      if (preset) return preset.id;
      return `custom:${encodeURIComponent(c.name)}:${c.geoId}`;
    });
    params.set('c', encodedCountries.join('||'));
  }

  // Work Types
  const wt: string[] = [];
  if (state.filters.workTypes.remote) wt.push('remote');
  if (state.filters.workTypes.hybrid) wt.push('hybrid');
  if (state.filters.workTypes.onsite) wt.push('onsite');
  if (wt.length > 0) {
    params.set('wt', wt.join(','));
  }

  // Date Posted
  if (state.filters.datePosted && state.filters.datePosted !== 'pastWeek') {
    params.set('dp', state.filters.datePosted);
  }

  // Flags
  if (state.filters.easyApply) params.set('ea', '1');
  if (state.filters.visaMode) params.set('vm', '1');
  if (state.filters.titleOnly) params.set('to', '1');

  // Negative Keywords
  if (state.filters.negativeKeywords && state.filters.negativeKeywords.length > 0) {
    params.set('neg', state.filters.negativeKeywords.join('||'));
  }

  // Active Persona
  if (state.activePersonaId) {
    params.set('persona', state.activePersonaId);
  }

  url.search = params.toString();
  return url.toString();
}

export function parseShareableUrl(): Partial<ShareableMatrixState> | null {
  if (typeof window === 'undefined') return null;

  const params = new URLSearchParams(window.location.search);
  const hasShareParams = params.has('kw') || params.has('c') || params.has('persona');

  if (!hasShareParams) return null;

  const result: Partial<ShareableMatrixState> = {};

  // Keywords
  if (params.has('kw')) {
    const raw = params.get('kw') || '';
    result.keywords = raw.split('||').map((k) => k.trim()).filter(Boolean);
  }

  // Countries
  if (params.has('c')) {
    const raw = params.get('c') || '';
    const items = raw.split('||').map((s) => s.trim()).filter(Boolean);
    const resolvedCountries: CountryPreset[] = [];

    items.forEach((item) => {
      if (item.startsWith('custom:')) {
        const parts = item.split(':');
        if (parts.length >= 3) {
          resolvedCountries.push({
            id: `custom_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            name: decodeURIComponent(parts[1]),
            geoId: parts[2],
            flag: '📍',
          });
        }
      } else {
        const preset = PRESET_COUNTRIES.find((p) => p.id === item.toLowerCase());
        if (preset) resolvedCountries.push(preset);
      }
    });

    if (resolvedCountries.length > 0) {
      result.countries = resolvedCountries;
    }
  }

  // Filters
  const filters: Partial<JobFilters> = {};

  if (params.has('wt')) {
    const wt = params.get('wt') || '';
    filters.workTypes = {
      remote: wt.includes('remote'),
      hybrid: wt.includes('hybrid'),
      onsite: wt.includes('onsite'),
    };
  }

  if (params.has('dp')) {
    const dp = params.get('dp') as any;
    if (['any', 'past24h', 'pastWeek', 'pastMonth'].includes(dp)) {
      filters.datePosted = dp;
    }
  }

  if (params.has('ea')) filters.easyApply = params.get('ea') === '1';
  if (params.has('vm')) filters.visaMode = params.get('vm') === '1';
  if (params.has('to')) filters.titleOnly = params.get('to') === '1';

  if (params.has('neg')) {
    const raw = params.get('neg') || '';
    filters.negativeKeywords = raw.split('||').map((n) => n.trim()).filter(Boolean);
  }

  if (Object.keys(filters).length > 0) {
    result.filters = filters as JobFilters;
  }

  if (params.has('persona')) {
    result.activePersonaId = params.get('persona');
  }

  return result;
}

export function clearShareUrlParams(): void {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  url.search = '';
  window.history.replaceState({}, '', url.toString());
}
