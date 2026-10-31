import React, { useState } from 'react';
import type { JobCombination, JobFilters } from '../hooks/useJobMatrixState';
import type { Translations } from '../constants/translations';
import { 
  ExternalLink, 
  CheckSquare, 
  Square, 
  Shield, 
  CheckCircle2, 
  Eye, 
  CircleDashed,
  Copy,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardAction
} from '@/components/ui/card';

interface SearchCardProps {
  combination: JobCombination;
  filters: JobFilters;
  t: Translations;
  onToggleExclusion: (id: string) => void;
  onCycleStatus?: (id: string) => void;
  onMarkViewed?: (id: string) => void;
}

export const SearchCard: React.FC<SearchCardProps> = ({
  combination,
  filters,
  t,
  onToggleExclusion,
  onCycleStatus,
  onMarkViewed,
}) => {
  const { id, keyword, locationName, geoId, url, isExcluded, status } = combination;
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success(t.urlCopied);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy link');
    }
  };

  // Active filter label resolution
  const activeFilters: { label: string; style: string }[] = [];

  // Work types
  if (filters.workTypes.remote) {
    activeFilters.push({ label: t.remote, style: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20' });
  }
  if (filters.workTypes.hybrid) {
    activeFilters.push({ label: t.hybrid, style: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border-indigo-500/20' });
  }
  if (filters.workTypes.onsite) {
    activeFilters.push({ label: t.onSite, style: 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/25' });
  }

  // Date posted
  if (filters.datePosted !== 'any') {
    const label =
      filters.datePosted === 'past24h'
        ? t.past24h
        : filters.datePosted === 'pastWeek'
        ? t.pastWeek
        : t.pastMonth;
    activeFilters.push({ label, style: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20' });
  }

  // Easy Apply
  if (filters.easyApply) {
    activeFilters.push({ label: t.easyApplyLabel, style: 'bg-emerald-500/10 text-emerald-750 dark:text-emerald-400 border-emerald-500/20' });
  }

  // Visa mode
  if (filters.visaMode) {
    activeFilters.push({ label: t.visaModeLabel, style: 'bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20' });
  }

  // Title Only Mode
  if (filters.titleOnly) {
    activeFilters.push({ label: t.titleOnlyBadge, style: 'bg-primary/10 text-primary border-primary/20' });
  }

  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 350, damping: 22 }}
      className="h-full flex flex-col w-full"
    >
      <Card
        className={`relative group border transition-all duration-300 rounded-2xl flex flex-col justify-between min-h-[175px] h-full overflow-hidden ${
          isExcluded
            ? 'border-border/30 opacity-40 bg-card/45'
            : 'bg-card border-border hover:border-primary/50 hover:bg-accent/10 hover:shadow-lg hover:shadow-primary/5 shadow-xs'
        } ${
          !isExcluded && status === 'applied'
            ? 'border-s-[3px] border-s-emerald-500'
            : !isExcluded && status === 'viewed'
            ? 'border-s-[3px] border-s-sky-500'
            : 'border-s-[3px] border-s-transparent'
        }`}
      >
        <CardHeader className="p-4 pb-2 flex flex-row items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-sm font-bold text-foreground group-hover:text-primary transition-colors truncate leading-tight">
              {keyword}
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground font-medium truncate mt-1 flex items-center gap-1.5 flex-wrap">
              <span>{t.locationLabel}: <strong className="text-foreground/90 font-semibold">{locationName}</strong></span>
              <span className="text-[10px] text-muted-foreground font-mono bg-background border border-border px-1.5 py-0.5 rounded leading-none">
                {geoId}
              </span>
            </CardDescription>
          </div>

          <CardAction>
            <motion.span whileTap={{ scale: 0.8 }} className="inline-flex shrink-0">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onToggleExclusion(id)}
                title={t.excludeFromScript}
                aria-label={t.excludeFromScript}
                className="text-muted-foreground hover:text-primary cursor-pointer w-7 h-7 p-0 rounded-lg hover:bg-accent transition-colors shrink-0 flex items-center justify-center"
              >
                {isExcluded ? (
                  <Square className="w-4 h-4 text-muted-foreground/50" />
                ) : (
                  <CheckSquare className="w-4 h-4 text-primary" />
                )}
              </Button>
            </motion.span>
          </CardAction>
        </CardHeader>

        <CardContent className="p-4 pt-1 pb-2">
          <div className="flex flex-wrap gap-1">
            {activeFilters.length > 0 ? (
              activeFilters.map((f, i) => (
                <span
                  key={i}
                  className={`text-[10px] font-medium px-2 py-0.5 rounded-md border ${f.style}`}
                >
                  {f.label}
                </span>
              ))
            ) : (
              <span className="text-[10px] text-muted-foreground/60 italic">{t.none}</span>
            )}
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-2.5 border-t border-border/50 flex justify-between items-center bg-transparent gap-2 flex-wrap sm:flex-nowrap">
          {/* Status Badge + Visa badge */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {onCycleStatus && (
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onCycleStatus(id)}
                title={t.statusTooltip}
                className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full border cursor-pointer transition-all ${
                  status === 'applied'
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/35 hover:bg-emerald-500/25 shadow-xs'
                    : status === 'viewed'
                    ? 'bg-sky-500/15 text-sky-700 dark:text-sky-400 border-sky-500/35 hover:bg-sky-500/25 shadow-xs'
                    : 'bg-muted text-muted-foreground border-border hover:text-foreground hover:bg-accent'
                }`}
              >
                {status === 'applied' ? (
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                ) : status === 'viewed' ? (
                  <Eye className="w-3 h-3 text-sky-600 dark:text-sky-400" />
                ) : (
                  <CircleDashed className="w-3 h-3 text-muted-foreground/70" />
                )}
                <span>
                  {status === 'applied'
                    ? t.statusApplied
                    : status === 'viewed'
                    ? t.statusViewed
                    : t.statusNew}
                </span>
              </motion.button>
            )}

            {filters.visaMode && (
              <span className="flex items-center gap-1 text-[10px] font-semibold text-amber-700 dark:text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded-md border border-amber-500/20">
                <Shield className="w-3 h-3 shrink-0" />
                {t.sponsorshipKeyed}
              </span>
            )}
          </div>

          {/* Action buttons: Copy URL + Open */}
          <div className="flex items-center gap-1.5 shrink-0 ms-auto sm:ms-0">
            <motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-flex">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCopyLink}
                title={t.copySingleUrl}
                aria-label={t.copySingleUrl}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-muted-foreground hover:text-primary hover:bg-accent border border-border/60 transition-colors"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </Button>
            </motion.span>

            <motion.span whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="inline-flex">
              <Button
                variant="outline"
                size="sm"
                asChild
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground bg-background border border-border hover:bg-primary hover:border-primary hover:text-primary-foreground hover:shadow-xs py-1.5 px-2.5 sm:px-3 rounded-lg cursor-pointer transition-all shrink-0 h-7 sm:h-8"
              >
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    if (status === 'unvisited' && onMarkViewed) {
                      onMarkViewed(id);
                    }
                  }}
                >
                  <span>{t.openSearch}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </Button>
            </motion.span>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

