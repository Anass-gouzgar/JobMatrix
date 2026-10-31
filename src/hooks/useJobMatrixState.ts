import { useMemo, useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { PRESET_COUNTRIES } from '../constants/presets';
import type { CountryPreset } from '../constants/presets';
import { PERSONA_PRESETS, getCountriesForPersona } from '../constants/personas';
import type { Language } from '../constants/translations';
import { buildShareableUrl, parseShareableUrl, clearShareUrlParams } from '../lib/urlSharing';
import { exportCombinationsToCsv, copyUrlsToClipboard } from '../lib/exportUtils';

export interface JobFilters {
  workTypes: {
    remote: boolean;
    hybrid: boolean;
    onsite: boolean;
  };
  datePosted: 'any' | 'past24h' | 'pastWeek' | 'pastMonth';
  easyApply: boolean;
  visaMode: boolean;
  titleOnly: boolean;
  negativeKeywords: string[];
  experienceLevels: Record<string, boolean>; // e.g. '1': true (internship), '2': false...
  jobTypes: Record<string, boolean>; // e.g. 'F': true (full time), 'P': false...
}

export type CardStatus = 'unvisited' | 'viewed' | 'applied';

export interface JobCombination {
  id: string;
  keyword: string;
  locationName: string;
  geoId: string;
  url: string;
  isExcluded: boolean;
  status: CardStatus;
}

const DEFAULT_KEYWORDS = ['React Developer', 'Frontend Engineer'];
const DEFAULT_COUNTRIES = [
  PRESET_COUNTRIES.find(c => c.id === 'ma') || PRESET_COUNTRIES[3], // Morocco
  PRESET_COUNTRIES.find(c => c.id === 'us') || PRESET_COUNTRIES[0], // US
];

const DEFAULT_FILTERS: JobFilters = {
  workTypes: {
    remote: true,
    hybrid: false,
    onsite: false,
  },
  datePosted: 'pastWeek',
  easyApply: false,
  visaMode: false,
  titleOnly: false,
  negativeKeywords: [],
  experienceLevels: {
    '1': false,
    '2': false,
    '3': false,
    '4': false,
    '5': false,
    '6': false,
  },
  jobTypes: {
    'F': false,
    'P': false,
    'C': false,
    'I': false,
    'T': false,
    'V': false,
  }
};

export function generateLinkedInUrl(keyword: string, geoId: string, filters: JobFilters): string {
  const baseUrl = 'https://www.linkedin.com/jobs/search/';
  const params = new URLSearchParams();

  // Keyword handling
  let finalKeyword = keyword;
  if (filters.titleOnly) {
    finalKeyword = `title:("${keyword}")`;
    if (filters.visaMode) {
      finalKeyword = `${finalKeyword} "visa sponsorship"`;
    }
  } else {
    if (filters.visaMode) {
      finalKeyword = `${keyword} visa sponsorship`;
    }
  }

  // Boolean Negatives logic: "Keyword" NOT (Neg1 OR Neg2)
  if (filters.negativeKeywords && filters.negativeKeywords.length > 0) {
    const negPart = filters.negativeKeywords.map((k) => `"${k.trim()}"`).join(' OR ');
    if (filters.titleOnly) {
      finalKeyword = `${finalKeyword} NOT (${negPart})`;
    } else {
      finalKeyword = `"${finalKeyword}" NOT (${negPart})`;
    }
  }

  params.append('keywords', finalKeyword);
  params.append('geoId', geoId);

  // Work Type Filters (f_WT: 1 = Onsite, 2 = Remote, 3 = Hybrid)
  const wtParams: string[] = [];
  if (filters.workTypes.onsite) wtParams.push('1');
  if (filters.workTypes.remote) wtParams.push('2');
  if (filters.workTypes.hybrid) wtParams.push('3');
  if (wtParams.length > 0) {
    params.append('f_WT', wtParams.join(','));
  }

  // Easy Apply (f_AL)
  if (filters.easyApply) {
    params.append('f_AL', 'true');
  }

  // Date Posted (f_TPR)
  if (filters.datePosted === 'past24h') {
    params.append('f_TPR', 'r86400');
  } else if (filters.datePosted === 'pastWeek') {
    params.append('f_TPR', 'r604800');
  } else if (filters.datePosted === 'pastMonth') {
    params.append('f_TPR', 'r2592000');
  }

  // Experience Level f_E (1: Internship, 2: Entry, 3: Associate, 4: Mid-Senior, 5: Director, 6: Exec)
  const expParams: string[] = [];
  Object.keys(filters.experienceLevels).forEach((lvl) => {
    if (filters.experienceLevels[lvl]) {
      expParams.push(lvl);
    }
  });
  if (expParams.length > 0) {
    params.append('f_E', expParams.join(','));
  }

  // Job Type f_JT (F: Full-time, P: Part-time, C: Contract, I: Internship, T: Temporary, V: Volunteer)
  const jtParams: string[] = [];
  Object.keys(filters.jobTypes).forEach((jt) => {
    if (filters.jobTypes[jt]) {
      jtParams.push(jt);
    }
  });
  if (jtParams.length > 0) {
    params.append('f_JT', jtParams.join(','));
  }

  return `${baseUrl}?${params.toString()}`;
}

export function useJobMatrixState() {
  const [language, setLanguage] = useLocalStorage<Language>('jobmatrix_lang', 'en');
  const [theme, setTheme] = useLocalStorage<'dark' | 'light'>('jobmatrix_theme', 'dark');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const [rawKeywords, setRawKeywords] = useLocalStorage<string[]>('jobmatrix_keywords', DEFAULT_KEYWORDS);
  const [rawCountries, setRawCountries] = useLocalStorage<CountryPreset[]>('jobmatrix_countries', DEFAULT_COUNTRIES);
  const [rawFilters, setRawFilters] = useLocalStorage<JobFilters>('jobmatrix_filters', DEFAULT_FILTERS);
  const [rawExcludedCombinations, setRawExcludedCombinations] = useLocalStorage<Record<string, boolean>>(
    'jobmatrix_excluded',
    {}
  );
  const [activePersonaId, setActivePersonaId] = useLocalStorage<string | null>('jobmatrix_active_persona', null);
  const [cardStatuses, setCardStatuses] = useLocalStorage<Record<string, CardStatus>>(
    'jobmatrix_card_statuses',
    {}
  );

  const setCardStatus = (id: string, status: CardStatus) => {
    setCardStatuses((prev) => ({
      ...prev,
      [id]: status,
    }));
  };

  const cycleCardStatus = (id: string) => {
    setCardStatuses((prev) => {
      const current = prev[id] || 'unvisited';
      const next: CardStatus =
        current === 'unvisited' ? 'viewed' : current === 'viewed' ? 'applied' : 'unvisited';
      return {
        ...prev,
        [id]: next,
      };
    });
  };

  // Restore state from shareable URL on first mount if query params exist
  useEffect(() => {
    const shared = parseShareableUrl();
    if (shared) {
      if (shared.keywords && shared.keywords.length > 0) {
        setRawKeywords(shared.keywords);
      }
      if (shared.countries && shared.countries.length > 0) {
        setRawCountries(shared.countries);
      }
      if (shared.filters) {
        setRawFilters((prev) => ({
          ...DEFAULT_FILTERS,
          ...prev,
          ...shared.filters,
        }));
      }
      if (shared.activePersonaId !== undefined) {
        setActivePersonaId(shared.activePersonaId);
      }
      setRawExcludedCombinations({});
      clearShareUrlParams();
    }
  }, [setRawKeywords, setRawCountries, setRawFilters, setActivePersonaId, setRawExcludedCombinations]);


  // Backward compatibility migration if keywords list contains objects from custom categories
  const keywords = useMemo<string[]>(() => {
    if (!Array.isArray(rawKeywords)) return [];
    return rawKeywords.map((item: any) => {
      if (item && typeof item === 'object' && typeof item.text === 'string') {
        return item.text;
      }
      return String(item);
    });
  }, [rawKeywords]);

  const countries = useMemo(() => Array.isArray(rawCountries) ? rawCountries : [], [rawCountries]);
  const excludedCombinations = useMemo(() => 
    (rawExcludedCombinations && typeof rawExcludedCombinations === 'object') ? rawExcludedCombinations : {},
    [rawExcludedCombinations]
  );

  // Merge loaded filters with DEFAULT_FILTERS to ensure all keys exist and prevent crashes
  const filters = useMemo<JobFilters>(() => {
    const safeRaw = (rawFilters && typeof rawFilters === 'object' ? rawFilters : {}) as Partial<JobFilters>;
    return {
      ...DEFAULT_FILTERS,
      ...safeRaw,
      workTypes: {
        ...DEFAULT_FILTERS.workTypes,
        ...(safeRaw.workTypes || {}),
      },
      experienceLevels: {
        ...DEFAULT_FILTERS.experienceLevels,
        ...(safeRaw.experienceLevels || {}),
      },
      jobTypes: {
        ...DEFAULT_FILTERS.jobTypes,
        ...(safeRaw.jobTypes || {}),
      },
      negativeKeywords: Array.isArray(safeRaw.negativeKeywords) ? safeRaw.negativeKeywords : [],
    };
  }, [rawFilters]);

  const setKeywords = (val: string[] | ((prev: string[]) => string[])) => {
    setRawKeywords(val);
  };
  const setCountries = (val: CountryPreset[] | ((prev: CountryPreset[]) => CountryPreset[])) => {
    setRawCountries(val);
  };
  const setFilters = (val: JobFilters | ((prev: JobFilters) => JobFilters)) => {
    setRawFilters(val);
  };
  const setExcludedCombinations = (val: Record<string, boolean> | ((prev: Record<string, boolean>) => Record<string, boolean>)) => {
    setRawExcludedCombinations(val);
  };

  // Combine keywords and countries dynamically
  const combinations = useMemo<JobCombination[]>(() => {
    const list: JobCombination[] = [];
    keywords.forEach((keyword) => {
      countries.forEach((country) => {
        const id = `${keyword.toLowerCase()}_${country.geoId}`;
        const url = generateLinkedInUrl(keyword, country.geoId, filters);
        list.push({
          id,
          keyword,
          locationName: country.name,
          geoId: country.geoId,
          url,
          isExcluded: !!excludedCombinations[id],
          status: cardStatuses[id] || 'unvisited',
        });
      });
    });
    return list;
  }, [keywords, countries, filters, excludedCombinations, cardStatuses]);

  // Derived combinations that are included for bulk execution
  const activeCombinations = useMemo(() => {
    return combinations.filter((c) => !c.isExcluded);
  }, [combinations]);

  const statusCounts = useMemo(() => {
    let applied = 0;
    let viewed = 0;
    let unvisited = 0;

    activeCombinations.forEach((c) => {
      if (c.status === 'applied') applied++;
      else if (c.status === 'viewed') viewed++;
      else unvisited++;
    });

    return { applied, viewed, unvisited };
  }, [activeCombinations]);

  // Actions for keywords
  const addKeyword = (keyword: string) => {
    const trimmed = keyword.trim();
    if (trimmed && !keywords.includes(trimmed)) {
      setKeywords([...keywords, trimmed]);
    }
  };

  const removeKeyword = (keyword: string) => {
    setKeywords(keywords.filter((k) => k !== keyword));
    const prefix = keyword.toLowerCase() + '_';
    const newExclusions = { ...excludedCombinations };
    let changed = false;
    Object.keys(newExclusions).forEach((key) => {
      if (key.startsWith(prefix)) {
        delete newExclusions[key];
        changed = true;
      }
    });
    if (changed) {
      setExcludedCombinations(newExclusions);
    }
  };

  // Actions for negative keywords
  const addNegativeKeyword = (keyword: string) => {
    const trimmed = keyword.trim();
    if (trimmed && !filters.negativeKeywords.includes(trimmed)) {
      setFilters({
        ...filters,
        negativeKeywords: [...filters.negativeKeywords, trimmed],
      });
    }
  };

  const removeNegativeKeyword = (keyword: string) => {
    setFilters({
      ...filters,
      negativeKeywords: filters.negativeKeywords.filter((k) => k !== keyword),
    });
  };

  // Actions for countries
  const addCountry = (country: CountryPreset) => {
    if (!countries.some((c) => c.geoId === country.geoId)) {
      setCountries([...countries, country]);
    }
  };

  const removeCountry = (geoId: string) => {
    setCountries(countries.filter((c) => c.geoId !== geoId));
    const suffix = '_' + geoId;
    const newExclusions = { ...excludedCombinations };
    let changed = false;
    Object.keys(newExclusions).forEach((key) => {
      if (key.endsWith(suffix)) {
        delete newExclusions[key];
        changed = true;
      }
    });
    if (changed) {
      setExcludedCombinations(newExclusions);
    }
  };

  // Toggle exclusion of a single combination card
  const toggleExclusion = (id: string) => {
    setExcludedCombinations({
      ...excludedCombinations,
      [id]: !excludedCombinations[id],
    });
  };

  // Bulk exclusion toggle
  const setBulkExclusion = (ids: string[], exclude: boolean) => {
    const nextExclusions = { ...excludedCombinations };
    ids.forEach((id) => {
      if (exclude) {
        nextExclusions[id] = true;
      } else {
        delete nextExclusions[id];
      }
    });
    setExcludedCombinations(nextExclusions);
  };

  // Toggle work types
  const toggleWorkType = (type: 'remote' | 'hybrid' | 'onsite') => {
    setFilters({
      ...filters,
      workTypes: {
        ...filters.workTypes,
        [type]: !filters.workTypes[type],
      },
    });
  };

  // Set date posted
  const setDatePosted = (date: JobFilters['datePosted']) => {
    setFilters({
      ...filters,
      datePosted: date,
    });
  };

  // Toggle easy apply
  const toggleEasyApply = () => {
    setFilters({
      ...filters,
      easyApply: !filters.easyApply,
    });
  };

  // Toggle visa mode
  const toggleVisaMode = () => {
    setFilters({
      ...filters,
      visaMode: !filters.visaMode,
    });
  };

  // Toggle title only search
  const toggleTitleOnly = () => {
    setFilters({
      ...filters,
      titleOnly: !filters.titleOnly,
    });
  };

  // Toggle experience level
  const toggleExperienceLevel = (levelKey: string) => {
    setFilters({
      ...filters,
      experienceLevels: {
        ...filters.experienceLevels,
        [levelKey]: !filters.experienceLevels[levelKey],
      },
    });
  };

  // Toggle job type
  const toggleJobType = (jtKey: string) => {
    setFilters({
      ...filters,
      jobTypes: {
        ...filters.jobTypes,
        [jtKey]: !filters.jobTypes[jtKey],
      },
    });
  };

  // Apply a curated 1-click persona preset
  const applyPersona = (personaId: string) => {
    const preset = PERSONA_PRESETS.find((p) => p.id === personaId);
    if (!preset) return;

    setKeywords(preset.keywords);
    const targetCountries = getCountriesForPersona(preset.countryIds);
    setCountries(targetCountries);
    setExcludedCombinations({});

    setFilters({
      ...DEFAULT_FILTERS,
      ...preset.filters,
      workTypes: {
        ...DEFAULT_FILTERS.workTypes,
        ...(preset.filters.workTypes || {}),
      },
    });

    setActivePersonaId(personaId);
  };

  // Clear all keywords, countries, and exclusions
  const clearAllData = () => {
    setKeywords([]);
    setCountries([]);
    setExcludedCombinations({});
    setCardStatuses({});
    setActivePersonaId(null);
    setFilters({
      ...DEFAULT_FILTERS,
      negativeKeywords: [],
    });
  };

  // Generate and copy shareable matrix URL
  const getShareableUrl = () => {
    return buildShareableUrl({
      keywords,
      countries,
      filters,
      activePersonaId,
    });
  };

  const copyShareableUrl = async (): Promise<string> => {
    const shareUrl = getShareableUrl();
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(shareUrl);
    }
    return shareUrl;
  };

  // Script Generators
  const generateBashScript = (): string => {
    const urls = activeCombinations.map((c) => c.url);
    const content = [
      '#!/bin/bash',
      '# JobMatrix LinkedIn Search Opener',
      `# Generated at: ${new Date().toLocaleString()}`,
      `# Total searches to open: ${urls.length}`,
      '',
      'echo "JobMatrix: Preparing to open ' + urls.length + ' LinkedIn Job Searches..."',
      'echo "Starting browser tabs..."',
      '',
      '# Function to open URL in default browser',
      'open_url() {',
      '  if command -v xdg-open >/dev/null; then',
      '    xdg-open "$1"',
      '  elif command -v open >/dev/null; then',
      '    open "$1"',
      '  elif command -v explorer.exe >/dev/null; then',
      '    explorer.exe "$1"',
      '  else',
      '    echo "Unable to find browser command. Please open manually: $1"',
      '  fi',
      '  # Small pause to prevent browser overload',
      '  sleep 0.5',
      '}',
      '',
      ...urls.map((url) => `open_url "${url}"`),
      '',
      'echo "Finished opening all searches. Good luck with your job hunt!"',
    ].join('\n');

    return content;
  };

  const generateWindowsScript = (): string => {
    const urls = activeCombinations.map((c) => c.url);
    const content = [
      '@echo off',
      'title JobMatrix LinkedIn Search Opener',
      'echo ===================================================',
      'echo JobMatrix: Preparing to open ' + urls.length + ' LinkedIn Job Searches...',
      'echo ===================================================',
      'pause',
      '',
      ...urls.flatMap((url) => [
        `echo Opening: ${url.substring(0, 80)}...`,
        `start "" "${url}"`,
        'timeout /t 1 /nobreak >nul',
      ]),
      '',
      'echo ===================================================',
      'echo Finished opening all searches. Good luck!',
      'echo ===================================================',
      'pause',
    ].join('\n');

    return content;
  };

  const downloadScript = (filename: string, text: string) => {
    const element = document.createElement('a');
    const file = new Blob([text], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const exportCsv = (filename?: string): number => {
    return exportCombinationsToCsv(activeCombinations, filters, filename);
  };

  const copyAllActiveUrls = async (format: 'plain' | 'markdown' = 'plain'): Promise<number> => {
    return await copyUrlsToClipboard(activeCombinations, format);
  };



  return {
    language,
    setLanguage,
    theme,
    setTheme,
    toggleTheme,
    keywords,
    addKeyword,
    removeKeyword,
    addNegativeKeyword,
    removeNegativeKeyword,
    countries,
    addCountry,
    removeCountry,
    filters,
    setFilters,
    combinations,
    activeCombinations,
    toggleExclusion,
    setBulkExclusion,
    toggleWorkType,
    setDatePosted,
    toggleEasyApply,
    toggleVisaMode,
    toggleTitleOnly,
    toggleExperienceLevel,
    toggleJobType,
    clearAllData,
    activePersonaId,
    applyPersona,
    getShareableUrl,
    copyShareableUrl,
    generateBashScript,
    generateWindowsScript,
    downloadScript,
    exportCsv,
    copyAllActiveUrls,
    cardStatuses,
    setCardStatus,
    cycleCardStatus,
    statusCounts,
  };
}
export type JobMatrixState = ReturnType<typeof useJobMatrixState>;
