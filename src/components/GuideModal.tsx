import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, BookOpen, Layers, Filter, Terminal, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Translations } from '../constants/translations';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: Translations;
  isRtl: boolean;
}

type TabType = 'overview' | 'keywords' | 'filters' | 'export';

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose, t, isRtl }) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  if (!isOpen) return null;

  const tabs = [
    { id: 'overview' as TabType, label: t.guideTabOverview, icon: BookOpen },
    { id: 'keywords' as TabType, label: t.guideTabKeywords, icon: Layers },
    { id: 'filters' as TabType, label: t.guideTabFilters, icon: Filter },
    { id: 'export' as TabType, label: t.guideTabExport, icon: Terminal },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="relative w-full max-w-2xl bg-card border border-border rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[85vh] text-foreground"
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-border flex items-start justify-between gap-3 sm:gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
              <BookOpen className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-primary" />
              {t.guideTitle}
            </h2>
            <p className="text-xs text-muted-foreground mt-1 sm:mt-1.5">
              {t.guideSubtitle}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="rounded-full hover:bg-muted cursor-pointer shrink-0 w-8 h-8 flex items-center justify-center"
            aria-label={t.guideClose}
          >
            <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
          </Button>
        </div>

        {/* Tab Selection */}
        <div className="px-4 sm:px-6 py-2 bg-muted/30 border-b border-border flex overflow-x-auto gap-1 scrollbar-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <Button
                key={tab.id}
                variant={isActive ? "default" : "ghost"}
                onClick={() => setActiveTab(tab.id)}
                className={`py-1.5 px-2.5 sm:px-3 text-xs font-semibold rounded-lg shrink-0 flex items-center gap-1.5 cursor-pointer h-8 transition-all ${
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </Button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 sm:space-y-6">
          {activeTab === 'overview' && (
            <motion.div
              initial={{ opacity: 0, x: isRtl ? 10 : -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-6 text-sm"
            >
              {/* Introduction */}
              <div className="space-y-2">
                <h3 className="font-bold text-foreground text-base flex items-center gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-primary" />
                  {t.guideIntroTitle}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-justify">
                  {t.guideIntroDesc}
                </p>
              </div>

              {/* How it works */}
              <div className="space-y-3 bg-muted/40 border border-border p-4 rounded-xl">
                <h4 className="font-bold text-foreground text-sm">
                  {t.guideHowItWorksTitle}
                </h4>
                <ul className="space-y-2.5 text-xs text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">1</span>
                    <span className="leading-normal">{t.guideStep1}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">2</span>
                    <span className="leading-normal">{t.guideStep2}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">3</span>
                    <span className="leading-normal">{t.guideStep3}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">4</span>
                    <span className="leading-normal">{t.guideStep4}</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          )}

          {activeTab === 'keywords' && (
            <motion.div
              initial={{ opacity: 0, x: isRtl ? 10 : -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-6 text-sm"
            >
              {/* Keyword strategy */}
              <div className="space-y-2">
                <h3 className="font-bold text-foreground text-base flex items-center gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-primary" />
                  {t.guideKeywordStrategyTitle}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-justify">
                  {t.guideKeywordStrategyDesc}
                </p>
              </div>

              {/* GeoId Strategy */}
              <div className="space-y-3 bg-muted/40 border border-border p-4 rounded-xl">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  {t.guideGeoIdTitle}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed text-justify">
                  {t.guideGeoIdDesc}
                </p>
                <div className="border-t border-border/60 pt-3 space-y-2">
                  <span className="text-[10px] font-bold text-foreground uppercase tracking-wider">{t.findGeoIdLink}</span>
                  <div className="text-xs text-muted-foreground space-y-1 pb-1">
                    {t.guideGeoIdSteps.split('\n').map((step, idx) => (
                      <div key={idx} className="leading-relaxed">{step}</div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'filters' && (
            <motion.div
              initial={{ opacity: 0, x: isRtl ? 10 : -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-6 text-sm"
            >
              {/* Visa Sponsorship */}
              <div className="space-y-2">
                <h3 className="font-bold text-amber-600 dark:text-amber-400 text-base flex items-center gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5" />
                  {t.guideVisaTitle}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-justify">
                  {t.guideVisaDesc}
                </p>
              </div>

              {/* Title search only */}
              <div className="space-y-2">
                <h3 className="font-bold text-primary text-base flex items-center gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5" />
                  {t.guideTitleOnlyTitle}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-justify">
                  {t.guideTitleOnlyDesc}
                </p>
              </div>

              {/* Advanced filters */}
              <div className="space-y-3 bg-muted/40 border border-border p-4 rounded-xl">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  {t.guideAdvancedFiltersTitle}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed text-justify">
                  {t.guideAdvancedFiltersDesc}
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'export' && (
            <motion.div
              initial={{ opacity: 0, x: isRtl ? 10 : -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-6 text-sm"
            >
              {/* Direct Tab Opening */}
              <div className="space-y-2">
                <h3 className="font-bold text-foreground text-base flex items-center gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-primary" />
                  {t.guideDirectOpenTitle}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-justify">
                  {t.guideDirectOpenDesc}
                </p>
              </div>

              {/* Script downloading */}
              <div className="space-y-2">
                <h3 className="font-bold text-foreground text-base flex items-center gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-primary" />
                  {t.guideScriptsTitle}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-justify">
                  {t.guideScriptsDesc}
                </p>
              </div>

              {/* Exclusions */}
              <div className="space-y-3 bg-muted/40 border border-border p-4 rounded-xl text-xs">
                <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-destructive" />
                  {t.guideExclusionsTitle}
                </h4>
                <p className="text-muted-foreground leading-relaxed text-justify">
                  {t.guideExclusionsDesc}
                </p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border flex justify-end bg-muted/20">
          <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Button
              onClick={onClose}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs py-2 px-5 rounded-xl cursor-pointer"
            >
              {t.guideClose}
            </Button>
          </motion.span>
        </div>
      </motion.div>
    </div>
  );
};
