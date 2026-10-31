import React, { useState, useRef } from 'react';
import type { JobMatrixState } from '../hooks/useJobMatrixState';
import type { Translations } from '../constants/translations';
import { SearchCard } from './SearchCard';
import { MatrixGrid } from './MatrixGrid';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { 
  ExternalLink, 
  Layers, 
  Sparkles, 
  Terminal, 
  Monitor,
  Grid,
  FileSpreadsheet,
  Copy
} from 'lucide-react';

interface MainPanelProps {
  state: JobMatrixState;
  t: Translations;
}

export const MainPanel: React.FC<MainPanelProps> = ({ state, t }) => {
  const {
    combinations,
    activeCombinations,
    filters,
    toggleExclusion,
    generateBashScript,
    generateWindowsScript,
    downloadScript,
    cycleCardStatus,
    setCardStatus,
    statusCounts,
  } = state;

  const [showMatrix, setShowMatrix] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | 'unvisited' | 'viewed' | 'applied'>('all');
  const cancelOpeningRef = useRef(false);

  const displayedCombinations = combinations.filter(c => {
    if (statusFilter === 'all') return true;
    return c.status === statusFilter;
  });

  const handleOpenAll = async () => {
    const urlsToOpen = activeCombinations.map(c => c.url);
    if (urlsToOpen.length === 0) return;
    
    const confirmMessage = t.openAllConfirm.replace('{count}', urlsToOpen.length.toString());
    if (!window.confirm(confirmMessage)) return;

    cancelOpeningRef.current = false;
    
    // Trigger toast showing progress
    const toastId = toast.loading(
      t.openingProgress
        .replace('{current}', '0')
        .replace('{total}', urlsToOpen.length.toString()),
      {
        action: {
          label: t.cancelOpening,
          onClick: () => {
            cancelOpeningRef.current = true;
            toast.dismiss(toastId);
            toast.warning('Opening canceled');
          }
        }
      }
    );

    for (let i = 0; i < urlsToOpen.length; i++) {
      if (cancelOpeningRef.current) {
        break;
      }
      
      toast.loading(
        t.openingProgress
          .replace('{current}', (i + 1).toString())
          .replace('{total}', urlsToOpen.length.toString()),
        { id: toastId }
      );
      
      window.open(urlsToOpen[i], '_blank');
      const openedComb = activeCombinations[i];
      if (openedComb && openedComb.status === 'unvisited') {
        setCardStatus(openedComb.id, 'viewed');
      }
      
      if (i < urlsToOpen.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 800));
      }
    }
    
    if (!cancelOpeningRef.current) {
      toast.dismiss(toastId);
      toast.success('Successfully opened all tabs!');
    }
  };

  const handleDownloadBash = () => {
    const script = generateBashScript();
    downloadScript('jobmatrix_linkedin_search.sh', script);
  };

  const handleDownloadWindows = () => {
    const script = generateWindowsScript();
    downloadScript('jobmatrix_linkedin_search.bat', script);
  };

  const handleExportCsv = () => {
    const count = state.exportCsv();
    if (count > 0) {
      toast.success(t.exportCsvSuccess.replace('{count}', count.toString()));
    }
  };

  const handleCopyUrls = async () => {
    const count = await state.copyAllActiveUrls('plain');
    if (count > 0) {
      toast.success(t.copyAllUrlsSuccess.replace('{count}', count.toString()));
    }
  };

  // Stagger variants for the cards list
  const gridVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04
      }
    }
  } as const;

  const cardItemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 120, damping: 14 }
    }
  } as const;

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Search Overview Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-card border border-border p-5 sm:p-6 rounded-2xl flex flex-col xl:flex-row items-start xl:items-center justify-between gap-5 shadow-xs transition-all duration-300"
      >
        <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
          <div className="w-11 h-11 sm:w-12 sm:h-12 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0 border border-primary/20">
            <Layers className="w-5 h-5 sm:w-6 sm:h-6 text-primary animate-pulse" />
          </div>
          <div>
            <h2 className="text-base font-bold text-foreground flex items-center gap-1.5 leading-none">
              {t.showingCombinations.replace('{count}', combinations.length.toString())}
            </h2>
            <span className="text-xs text-muted-foreground mt-1.5 block font-medium">
              {t.activeForExport
                .replace('{active}', activeCombinations.length.toString())
                .replace('{excluded}', (combinations.length - activeCombinations.length).toString())}
            </span>

            {/* Interactive Status Metrics Tracker & Filter Pills */}
            {combinations.length > 0 && (
              <div className="flex items-center gap-1.5 mt-3 flex-wrap">
                <span className="text-[11px] font-semibold text-muted-foreground me-1 hidden sm:inline">
                  {t.filterStatusHeading}
                </span>

                {/* All filter pill */}
                <button
                  type="button"
                  onClick={() => setStatusFilter('all')}
                  className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                    statusFilter === 'all'
                      ? 'bg-primary/15 text-primary border-primary/40 shadow-xs ring-1 ring-primary/30'
                      : 'bg-muted/70 text-muted-foreground border-border hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <span>{t.statusFilterAll.replace('{count}', combinations.length.toString())}</span>
                </button>

                {/* Applied pill */}
                <button
                  type="button"
                  onClick={() => setStatusFilter(statusFilter === 'applied' ? 'all' : 'applied')}
                  className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                    statusFilter === 'applied'
                      ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border-emerald-500/50 shadow-xs ring-1 ring-emerald-500/40'
                      : 'bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/15'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>{t.appliedCount.replace('{count}', statusCounts.applied.toString())}</span>
                </button>

                {/* Viewed pill */}
                <button
                  type="button"
                  onClick={() => setStatusFilter(statusFilter === 'viewed' ? 'all' : 'viewed')}
                  className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                    statusFilter === 'viewed'
                      ? 'bg-sky-500/20 text-sky-700 dark:text-sky-400 border-sky-500/50 shadow-xs ring-1 ring-sky-500/40'
                      : 'bg-sky-500/5 text-sky-600 dark:text-sky-400 border-sky-500/20 hover:bg-sky-500/15'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                  <span>{t.viewedCount.replace('{count}', statusCounts.viewed.toString())}</span>
                </button>

                {/* New pill */}
                <button
                  type="button"
                  onClick={() => setStatusFilter(statusFilter === 'unvisited' ? 'all' : 'unvisited')}
                  className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                    statusFilter === 'unvisited'
                      ? 'bg-muted-foreground/20 text-foreground border-muted-foreground/40 shadow-xs ring-1 ring-muted-foreground/30'
                      : 'bg-muted/70 text-muted-foreground border-border hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60" />
                  <span>{t.newCount.replace('{count}', statusCounts.unvisited.toString())}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons Toolbar */}
        <div className="flex flex-wrap items-center gap-2 w-full xl:w-auto justify-start xl:justify-end">
          {/* Matrix Toggle Button */}
          {combinations.length > 0 && (
            <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-flex shrink-0">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowMatrix(!showMatrix)}
                className={`inline-flex items-center gap-1.5 border font-semibold text-xs py-2 px-3.5 rounded-xl cursor-pointer transition-all shrink-0 h-9 ${
                  showMatrix
                    ? 'bg-primary/10 border-primary/40 text-primary'
                    : 'bg-muted border-border hover:bg-accent text-foreground'
                }`}
              >
                <Grid className="w-3.5 h-3.5 text-primary" />
                <span>{showMatrix ? t.matrixHide : t.matrixShow}</span>
              </Button>
            </motion.span>
          )}

          {/* Direct open Primary Action */}
          <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex shrink-0">
            <Button
              variant="default"
              size="sm"
              onClick={handleOpenAll}
              disabled={activeCombinations.length === 0}
              className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs py-2 px-4 rounded-xl cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm shadow-primary/20 shrink-0 h-9"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{t.openAllDirect}</span>
              {activeCombinations.length > 0 && (
                <span className="ms-0.5 bg-primary-foreground/20 text-primary-foreground text-[10px] px-1.5 py-0.2 rounded-full font-mono">
                  {activeCombinations.length}
                </span>
              )}
            </Button>
          </motion.span>

          {/* Export & Automation Toolbar Group */}
          <div className="inline-flex items-center gap-1 bg-muted/60 p-1 rounded-xl border border-border shrink-0">
            {/* Export CSV */}
            <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-flex">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleExportCsv}
                disabled={activeCombinations.length === 0}
                title={t.exportCsv}
                aria-label={t.exportCsv}
                className="inline-flex items-center gap-1.5 text-foreground hover:bg-card hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold text-xs px-2.5 h-7 rounded-lg cursor-pointer disabled:opacity-40 transition-all"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500" />
                <span className="hidden sm:inline">{t.exportCsv}</span>
              </Button>
            </motion.span>

            {/* Copy URLs */}
            <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-flex">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopyUrls}
                disabled={activeCombinations.length === 0}
                title={t.copyAllUrls}
                aria-label={t.copyAllUrls}
                className="inline-flex items-center gap-1.5 text-foreground hover:bg-card hover:text-violet-600 dark:hover:text-violet-400 font-semibold text-xs px-2.5 h-7 rounded-lg cursor-pointer disabled:opacity-40 transition-all"
              >
                <Copy className="w-3.5 h-3.5 text-violet-500" />
                <span className="hidden sm:inline">{t.copyAllUrls}</span>
              </Button>
            </motion.span>

            {/* Bash Script */}
            <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-flex">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDownloadBash}
                disabled={activeCombinations.length === 0}
                title={t.downloadBash}
                aria-label={t.downloadBash}
                className="inline-flex items-center gap-1 text-foreground hover:bg-card hover:text-sky-600 dark:hover:text-sky-400 font-semibold text-xs px-2 h-7 rounded-lg cursor-pointer disabled:opacity-40 transition-all"
              >
                <Terminal className="w-3.5 h-3.5 text-sky-500" />
                <span className="hidden md:inline">.sh</span>
              </Button>
            </motion.span>

            {/* Windows Script */}
            <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-flex">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDownloadWindows}
                disabled={activeCombinations.length === 0}
                title={t.downloadBat}
                aria-label={t.downloadBat}
                className="inline-flex items-center gap-1 text-foreground hover:bg-card hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold text-xs px-2 h-7 rounded-lg cursor-pointer disabled:opacity-40 transition-all"
              >
                <Monitor className="w-3.5 h-3.5 text-emerald-500" />
                <span className="hidden md:inline">.bat</span>
              </Button>
            </motion.span>
          </div>
        </div>
      </motion.div>

      {/* Interactive Matrix visualizer grid / Cards Grid / Empty State */}
      {combinations.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full py-16 bg-card border border-border rounded-2xl flex flex-col items-center justify-center gap-4 text-center px-6 shadow-xs"
        >
          <div className="w-16 h-16 bg-muted border border-border rounded-2xl flex items-center justify-center text-muted-foreground/75 mb-1">
            <Layers className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-foreground mb-1">{t.noCombinationsTitle}</h3>
            <p className="text-xs text-muted-foreground max-w-sm leading-normal">
              {t.noCombinationsPrompt}
            </p>
          </div>
        </motion.div>
      ) : showMatrix ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <MatrixGrid state={state} t={t} />
        </motion.div>
      ) : displayedCombinations.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full py-12 bg-card border border-border rounded-2xl flex flex-col items-center justify-center gap-3 text-center px-6 shadow-xs"
        >
          <p className="text-xs text-muted-foreground">
            {t.noStatusMatches.replace(
              '{status}',
              statusFilter === 'applied'
                ? t.statusApplied
                : statusFilter === 'viewed'
                ? t.statusViewed
                : t.statusNew
            )}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setStatusFilter('all')}
            className="text-xs font-semibold h-8 cursor-pointer"
          >
            {t.showAllCards}
          </Button>
        </motion.div>
      ) : (
        <motion.div
          variants={gridVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {displayedCombinations.map((comb) => (
              <motion.div
                key={comb.id}
                variants={cardItemVariants}
                exit={{ scale: 0.9, opacity: 0 }}
                layout
                className="w-full"
              >
                <SearchCard
                  combination={comb}
                  filters={filters}
                  t={t}
                  onToggleExclusion={toggleExclusion}
                  onCycleStatus={cycleCardStatus}
                  onMarkViewed={(id) => setCardStatus(id, 'viewed')}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Info Warning Tip */}
      {combinations.length > 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex items-start gap-2.5 bg-accent/40 border border-border p-3.5 rounded-xl text-xs text-muted-foreground leading-normal"
        >
          <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <span>{t.scriptWarning}</span>
        </motion.div>
      )}
    </div>
  );
};
