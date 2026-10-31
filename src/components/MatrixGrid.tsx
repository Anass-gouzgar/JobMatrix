import React from 'react';
import type { JobMatrixState } from '../hooks/useJobMatrixState';
import type { Translations } from '../constants/translations';
import { Check, Grid, Square, CheckSquare, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

interface MatrixGridProps {
  state: JobMatrixState;
  t: Translations;
}

export const MatrixGrid: React.FC<MatrixGridProps> = ({ state, t }) => {
  const {
    keywords,
    countries,
    combinations,
    activeCombinations,
    toggleExclusion,
    setBulkExclusion,
  } = state;

  if (keywords.length === 0 || countries.length === 0) {
    return null;
  }

  // Row bulk toggle
  const handleRowToggle = (keywordText: string) => {
    const rowIds = countries.map((c) => `${keywordText.toLowerCase()}_${c.geoId}`);
    const activeInRow = rowIds.filter((id) => !state.combinations.find(c => c.id === id)?.isExcluded);
    
    if (activeInRow.length > 0) {
      // Exclude all in row
      setBulkExclusion(rowIds, true);
    } else {
      // Include all in row
      setBulkExclusion(rowIds, false);
    }
  };

  // Column bulk toggle
  const handleColToggle = (geoId: string) => {
    const colIds = keywords.map((k) => `${k.toLowerCase()}_${geoId}`);
    const activeInCol = colIds.filter((id) => !state.combinations.find(c => c.id === id)?.isExcluded);
    
    if (activeInCol.length > 0) {
      // Exclude all in col
      setBulkExclusion(colIds, true);
    } else {
      // Include all in col
      setBulkExclusion(colIds, false);
    }
  };

  // Toggle All combinations
  const handleToggleAll = () => {
    const allIds = combinations.map((c) => c.id);
    if (activeCombinations.length > 0) {
      // Exclude all
      setBulkExclusion(allIds, true);
    } else {
      // Include all
      setBulkExclusion(allIds, false);
    }
  };

  const isRtl = state.language === 'ar';
  const stickyColClass = isRtl ? 'sticky right-0' : 'sticky left-0';

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="bg-card border border-border p-4 sm:p-5 rounded-2xl flex flex-col gap-3.5 shadow-xs transition-all duration-300 w-full overflow-hidden"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Grid className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-bold text-foreground">
              {t.matrixTitle}
            </h3>
          </div>
          <p className="text-xs text-muted-foreground">
            {t.matrixSubtitle}
          </p>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-medium">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            {t.statusApplied}
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-sky-500" />
            {t.statusViewed}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto w-full border border-border rounded-xl scrollbar-thin">
        <table className="min-w-full divide-y divide-border text-xs border-collapse">
          <thead className="bg-muted font-semibold text-muted-foreground">
            <tr>
              {/* Top-left: Toggle All (Sticky) */}
              <th className={`px-4 py-3 text-start border-e border-border min-w-[140px] ${stickyColClass} bg-muted z-20 shadow-xs`}>
                <motion.span whileTap={{ scale: 0.96 }} className="inline-flex w-full">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleToggleAll}
                    className="flex items-center gap-1.5 hover:text-primary transition-colors font-bold cursor-pointer text-start w-full justify-start h-auto p-1"
                  >
                    {activeCombinations.length > 0 ? (
                      <CheckSquare className="w-3.5 h-3.5 text-primary" />
                    ) : (
                      <Square className="w-3.5 h-3.5" />
                    )}
                    <span>{t.matrixToggleAll}</span>
                  </Button>
                </motion.span>
              </th>

              {/* Columns headers (Countries) */}
              {countries.map((country) => (
                <th key={country.geoId} className="px-3 py-3 text-center min-w-[110px]">
                  <motion.span whileHover={{ scale: 1.05 }} className="inline-flex">
                    <Button
                      variant="link"
                      size="sm"
                      onClick={() => handleColToggle(country.geoId)}
                      className="hover:text-primary cursor-pointer font-semibold inline-flex items-center justify-center gap-1 hover:underline h-auto p-1 text-xs text-muted-foreground hover:text-foreground"
                    >
                      <span>{country.flag}</span>
                      <span className="truncate max-w-[80px]">{country.name}</span>
                    </Button>
                  </motion.span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-border bg-card">
            {/* Rows (Keywords) */}
            {keywords.map((keyword) => (
              <tr key={keyword} className="hover:bg-accent/40 transition-colors group">
                {/* Row Header (Sticky) */}
                <td className={`px-4 py-3 font-semibold text-foreground border-e border-border text-start ${stickyColClass} bg-card group-hover:bg-accent/40 z-10 transition-colors shadow-xs`}>
                  <motion.span whileHover={{ scale: 1.02 }} className="inline-flex w-full">
                    <Button
                      variant="link"
                      size="sm"
                      onClick={() => handleRowToggle(keyword)}
                      className="hover:text-primary cursor-pointer text-start hover:underline font-semibold block w-full truncate max-w-[140px] h-auto p-1 justify-start text-xs text-foreground"
                    >
                      {keyword}
                    </Button>
                  </motion.span>
                </td>

                {/* Matrix cells */}
                {countries.map((country) => {
                  const combId = `${keyword.toLowerCase()}_${country.geoId}`;
                  const combination = combinations.find((c) => c.id === combId);
                  const isExcluded = combination?.isExcluded ?? true;
                  const combStatus = combination?.status;

                  return (
                    <td key={country.geoId} className="px-3 py-2.5 text-center relative">
                      <div className="flex items-center justify-center gap-1.5">
                        <motion.span whileTap={{ scale: 0.8 }} className="inline-flex">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => toggleExclusion(combId)}
                            title={isExcluded ? t.selectAll : t.excludeFromScript}
                            className={`w-5 h-5 rounded border flex items-center justify-center transition-all cursor-pointer p-0 min-w-0 ${
                              !isExcluded
                                ? 'bg-primary border-primary hover:bg-primary/95 text-primary-foreground shadow-xs'
                                : 'bg-background border-border hover:border-primary/50 text-transparent hover:text-muted-foreground'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5 shrink-0 stroke-[3]" />
                          </Button>
                        </motion.span>

                        {/* Status visual dot in cell */}
                        {combination && !isExcluded && combStatus && combStatus !== 'unvisited' && (
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                              combStatus === 'applied' ? 'bg-emerald-500' : 'bg-sky-500'
                            }`}
                            title={combStatus === 'applied' ? t.statusApplied : t.statusViewed}
                          />
                        )}

                        {combination && (
                          <motion.span whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }} className="inline-flex">
                            <Button
                              variant="ghost"
                              size="icon"
                              asChild
                              title={t.openSearch}
                              className={`w-5 h-5 p-0 rounded hover:bg-accent flex items-center justify-center cursor-pointer transition-colors ${
                                isExcluded 
                                   ? 'text-muted-foreground/30 hover:text-muted-foreground' 
                                  : 'text-primary hover:text-primary/80'
                              }`}
                            >
                              <a
                                href={combination.url}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </Button>
                          </motion.span>
                        )}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};
