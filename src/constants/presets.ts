export interface CountryPreset {
  id: string;
  name: string;
  geoId: string;
  flag: string;
}

export const PRESET_COUNTRIES: CountryPreset[] = [
  { id: 'us', name: 'United States', geoId: '103644278', flag: '🇺🇸' },
  { id: 'ca', name: 'Canada', geoId: '101174742', flag: '🇨🇦' },
  { id: 'gb', name: 'United Kingdom', geoId: '101165590', flag: '🇬🇧' },
  { id: 'ma', name: 'Morocco', geoId: '105072130', flag: '🇲🇦' },
  { id: 'fr', name: 'France', geoId: '104597375', flag: '🇫🇷' },
  { id: 'de', name: 'Germany', geoId: '101282230', flag: '🇩🇪' },
  { id: 'nl', name: 'Netherlands', geoId: '102890719', flag: '🇳🇱' },
  { id: 'ae', name: 'United Arab Emirates', geoId: '104305776', flag: '🇦🇪' },
  { id: 'sa', name: 'Saudi Arabia', geoId: '104846029', flag: '🇸🇦' },
  { id: 'in', name: 'India', geoId: '102713980', flag: '🇮🇳' },
  { id: 'au', name: 'Australia', geoId: '101452733', flag: '🇦🇺' },
  { id: 'es', name: 'Spain', geoId: '105646813', flag: '🇪🇸' },
];
