import type { JobCombination, JobFilters } from '../hooks/useJobMatrixState';

/**
 * Escapes a cell for CSV compliance (RFC 4180)
 */
function escapeCsvCell(value: string | number | boolean): string {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Generates and triggers download of a CSV containing all active job combinations.
 */
export function exportCombinationsToCsv(
  combinations: JobCombination[],
  filters: JobFilters,
  filename = 'jobmatrix_searches.csv'
): number {
  const active = combinations.filter((c) => !c.isExcluded);
  if (active.length === 0) return 0;

  // Resolve active work types
  const wt: string[] = [];
  if (filters.workTypes.remote) wt.push('Remote');
  if (filters.workTypes.hybrid) wt.push('Hybrid');
  if (filters.workTypes.onsite) wt.push('On-site');
  const workTypeStr = wt.join(' + ') || 'Any';

  // Date posted label
  const dateStr =
    filters.datePosted === 'past24h'
      ? 'Past 24 Hours'
      : filters.datePosted === 'pastWeek'
      ? 'Past Week'
      : filters.datePosted === 'pastMonth'
      ? 'Past Month'
      : 'Anytime';

  const headers = [
    'Keyword',
    'Location',
    'LinkedIn GeoID',
    'Status',
    'Work Type',
    'Date Posted',
    'Easy Apply',
    'Visa Sponsorship Mode',
    'Title Only Match',
    'LinkedIn Search URL',
    'Generated Date',
  ];

  const now = new Date().toISOString().split('T')[0];

  const rows = active.map((comb) => [
    comb.keyword,
    comb.locationName,
    comb.geoId,
    comb.status ? comb.status.toUpperCase() : 'UNVISITED',
    workTypeStr,
    dateStr,
    filters.easyApply ? 'Yes' : 'No',
    filters.visaMode ? 'Yes' : 'No',
    filters.titleOnly ? 'Yes' : 'No',
    comb.url,
    now,
  ]);

  const csvContent = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) => row.map(escapeCsvCell).join(',')),
  ].join('\r\n');

  // Trigger download with UTF-8 BOM so Excel opens special characters correctly
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  return active.length;
}

/**
 * Copies all active URLs to clipboard in plain or markdown format.
 */
export async function copyUrlsToClipboard(
  combinations: JobCombination[],
  format: 'plain' | 'markdown' = 'plain'
): Promise<number> {
  const active = combinations.filter((c) => !c.isExcluded);
  if (active.length === 0) return 0;

  let textToCopy = '';
  if (format === 'markdown') {
    textToCopy = active
      .map((c) => `- [${c.keyword} (${c.locationName})](${c.url})`)
      .join('\n');
  } else {
    textToCopy = active.map((c) => c.url).join('\n');
  }

  if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(textToCopy);
  }

  return active.length;
}
