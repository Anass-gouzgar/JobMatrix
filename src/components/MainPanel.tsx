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
  Grid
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
  } = state;

  const [showMatrix, setShowMatrix] = useState(false);
  const cancelOpeningRef = useRef(false);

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
        className="bg-card border border-border p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm transition-all duration-300"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0 border border-primary/20">
            <Layers className="w-6 h-6 text-primary animate-pulse" />
          </div>
          <div>
            <h2 className="text-base font-bold text-foreground flex items-center gap-1.5 leading-none">
              {t.showingCombinations.replace('{count}', combinations.length.toString())}
            </h2>
            <span className="text-xs text-muted-foreground mt-2 block font-medium">
              {t.activeForExport
                .replace('{active}', activeCombinations.length.toString())
                .replace('{excluded}', (combinations.length - activeCombinations.length).toString())}
            </span>
          </div>
        </div>



        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Matrix Toggle Button */}
          {combinations.length > 0 && (
            <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex shrink-0">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowMatrix(!showMatrix)}
                className="inline-flex items-center gap-1.5 bg-muted border border-border hover:bg-accent text-foreground font-semibold text-xs py-2.5 px-4 rounded-xl cursor-pointer transition-all shrink-0 h-9"
              >
                <Grid className="w-3.5 h-3.5 text-primary" />
                {showMatrix ? t.matrixHide : t.matrixShow}
              </Button>
            </motion.span>
          )}

          {/* Direct open */}
          <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex shrink-0">
            <Button
              variant="default"
              size="sm"
              onClick={handleOpenAll}
              disabled={activeCombinations.length === 0}
              className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs py-2.5 px-4 rounded-xl cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-sm shadow-primary/10 shrink-0 h-9"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              {t.openAllDirect}
            </Button>
          </motion.span>

          {/* Download Bash */}
          <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownloadBash}
              disabled={activeCombinations.length === 0}
              className="inline-flex items-center gap-1.5 bg-muted border border-border hover:bg-accent text-foreground font-semibold text-xs py-2.5 px-4 rounded-xl cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed transition-all shrink-0 h-9"
            >
              <Terminal className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              {t.downloadBash}
            </Button>
          </motion.span>

          {/* Download Windows */}
          <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownloadWindows}
              disabled={activeCombinations.length === 0}
              className="inline-flex items-center gap-1.5 bg-muted border border-border hover:bg-accent text-foreground font-semibold text-xs py-2.5 px-4 rounded-xl cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed transition-all shrink-0 h-9"
            >
              <Monitor className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              {t.downloadBat}
            </Button>
          </motion.span>
        </div>
      </motion.div>

      {/* Interactive Matrix visualizer grid / Cards Grid / Empty State */}
      {combinations.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full py-16 bg-card border border-border rounded-2xl flex flex-col items-center justify-center gap-4 text-center px-6 shadow-sm"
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
      ) : (
        <motion.div
          variants={gridVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {combinations.map((comb) => (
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
