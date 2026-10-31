import React, { useState } from 'react';
import { PRESET_COUNTRIES } from '../constants/presets';
import { toast } from 'sonner';
import type { CountryPreset } from '../constants/presets';
import type { Translations } from '../constants/translations';
import type { JobMatrixState } from '../hooks/useJobMatrixState';
import { 
  Briefcase, 
  MapPin, 
  Filter, 
  Plus, 
  X, 
  HelpCircle, 
  XCircle,
  RotateCcw
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface SidebarProps {
  state: JobMatrixState;
  t: Translations;
}

export const Sidebar: React.FC<SidebarProps> = ({ state, t }) => {
  const {
    language,
    keywords,
    countries,
    filters,
    addKeyword,
    removeKeyword,
    addNegativeKeyword,
    removeNegativeKeyword,
    addCountry,
    removeCountry,
    toggleWorkType,
    setDatePosted,
    toggleEasyApply,
    toggleVisaMode,
    toggleTitleOnly,
    toggleExperienceLevel,
    toggleJobType,
  } = state;

  const [newKeyword, setNewKeyword] = useState('');
  const [newNegativeKeyword, setNewNegativeKeyword] = useState('');
  const [customName, setCustomName] = useState('');
  const [customGeoId, setCustomGeoId] = useState('');
  const [showGeoIdHelp, setShowGeoIdHelp] = useState(false);

  const handleAddKeywordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newKeyword.trim()) {
      addKeyword(newKeyword.trim());
      setNewKeyword('');
    }
  };

  const handleAddNegativeKeywordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newNegativeKeyword.trim()) {
      addNegativeKeyword(newNegativeKeyword.trim());
      setNewNegativeKeyword('');
    }
  };

  const handlePresetSelect = (selectedGeoId: string) => {
    if (!selectedGeoId) return;

    const preset = PRESET_COUNTRIES.find((c) => c.geoId === selectedGeoId);
    if (preset) {
      addCountry(preset);
    }
  };

  const handleAddCustomCountry = (e: React.FormEvent) => {
    e.preventDefault();
    if (customName.trim() && customGeoId.trim()) {
      const custom: CountryPreset = {
        id: `custom_${Date.now()}`,
        name: customName.trim(),
        geoId: customGeoId.trim(),
        flag: '📍',
      };
      addCountry(custom);
      setCustomName('');
      setCustomGeoId('');
    } else {
      toast.error(t.customLocationError);
    }
  };

  const availablePresets = PRESET_COUNTRIES.filter(
    (preset) => !countries.some((c) => c.geoId === preset.geoId)
  );

  const isRtl = language === 'ar';

  // Config mapping for experience levels
  const EXPERIENCE_LEVELS = [
    { key: '1', label: t.expInternship },
    { key: '2', label: t.expEntry },
    { key: '3', label: t.expAssociate },
    { key: '4', label: t.expMidSenior },
    { key: '5', label: t.expDirector },
    { key: '6', label: t.expExecutive },
  ];

  // Config mapping for job types
  const JOB_TYPES = [
    { key: 'F', label: t.jtFullTime },
    { key: 'P', label: t.jtPartTime },
    { key: 'C', label: t.jtContract },
    { key: 'I', label: t.jtInternship },
    { key: 'T', label: t.jtTemporary },
    { key: 'V', label: t.jtVolunteer },
  ];

  return (
    <motion.aside 
      initial={{ x: isRtl ? 40 : -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full flex flex-col gap-6 bg-card border border-border p-6 rounded-2xl transition-all duration-300 shadow-sm"
    >
      {/* Sidebar Section Title + Reset Button */}
      <div className="border-b border-border/80 pb-3 flex items-center justify-between">
        <h2 className="text-xs font-bold text-foreground tracking-wide uppercase">
          {t.inputsAndFiltersTitle}
        </h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            state.clearAllData();
            toast.success(t.resetFilters);
          }}
          title={t.resetFilters}
          className="h-7 px-2 text-[11px] text-muted-foreground hover:text-destructive flex items-center gap-1 cursor-pointer rounded-md transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>{t.resetFilters}</span>
        </Button>
      </div>

      {/* Keywords Section */}
      <div className="flex flex-col gap-3">
        <h3 className="text-xs font-semibold tracking-wider uppercase text-muted-foreground flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-primary" />
          {t.keywordsTitle}
        </h3>
        <form onSubmit={handleAddKeywordSubmit} className="flex gap-2">
          <Input
            type="text"
            value={newKeyword}
            onChange={(e) => setNewKeyword(e.target.value)}
            placeholder={t.keywordsPlaceholder}
            className="flex-1 min-w-0 bg-background border border-border focus:border-ring focus:ring-1 focus:ring-ring rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none transition-all placeholder:text-muted-foreground/60 h-9"
          />
          <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex shrink-0">
            <Button
              type="submit"
              size="sm"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-sm px-4 h-9 rounded-lg cursor-pointer transition-colors shadow-sm flex items-center gap-1 shrink-0"
            >
              <Plus className="w-4 h-4" />
              {t.addButton}
            </Button>
          </motion.span>
        </form>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
          <AnimatePresence>
            {keywords.map((kw) => (
              <motion.span
                key={kw}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.2 }}
                layout
                className={`inline-flex items-center gap-1 bg-muted border border-border hover:bg-accent text-foreground pl-2.5 ${
                  isRtl ? 'pl-1.5 pr-2.5' : 'pr-1.5'
                } py-1 rounded-md text-xs font-medium transition-colors`}
              >
                {kw}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeKeyword(kw)}
                  className="text-muted-foreground hover:text-destructive cursor-pointer w-4 h-4 p-0 rounded hover:bg-background transition-colors flex items-center justify-center"
                >
                  <X className="w-3 h-3" />
                </Button>
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Negative Keywords Section */}
      <div className="flex flex-col gap-3 border-t border-border pt-4">
        <h3 className="text-xs font-semibold tracking-wider uppercase text-muted-foreground flex items-center gap-2">
          <XCircle className="w-4 h-4 text-destructive" />
          {t.negativeKeywordsTitle}
        </h3>
        <form onSubmit={handleAddNegativeKeywordSubmit} className="flex gap-2">
          <Input
            type="text"
            value={newNegativeKeyword}
            onChange={(e) => setNewNegativeKeyword(e.target.value)}
            placeholder={t.negativeKeywordsPlaceholder}
            className="flex-1 min-w-0 bg-background border border-border focus:border-destructive focus:ring-1 focus:ring-destructive rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none transition-all placeholder:text-muted-foreground/60 h-9"
          />
          <motion.span whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-flex shrink-0">
            <Button
              type="submit"
              size="sm"
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground font-medium text-sm px-4 h-9 rounded-lg cursor-pointer transition-colors shadow-sm flex items-center gap-1 shrink-0"
            >
              <Plus className="w-4 h-4" />
              {t.addButton}
            </Button>
          </motion.span>
        </form>

        {/* Negative Tags */}
        <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
          <AnimatePresence>
            {filters.negativeKeywords?.map((kw) => (
              <motion.span
                key={kw}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.2 }}
                layout
                className={`inline-flex items-center gap-1 bg-destructive/10 border border-destructive/20 hover:bg-destructive/15 text-destructive pl-2.5 ${
                  isRtl ? 'pl-1.5 pr-2.5' : 'pr-1.5'
                } py-1 rounded-md text-xs font-medium transition-colors`}
              >
                {kw}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeNegativeKeyword(kw)}
                  className="text-destructive/50 hover:text-destructive cursor-pointer w-4 h-4 p-0 rounded hover:bg-background transition-colors flex items-center justify-center"
                >
                  <X className="w-3 h-3" />
                </Button>
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Locations Section */}
      <div className="flex flex-col gap-3 border-t border-border pt-4">
        <h3 className="text-xs font-semibold tracking-wider uppercase text-muted-foreground flex items-center gap-2">
          <MapPin className="w-4 h-4 text-emerald-500" />
          {t.locationsTitle}
        </h3>

        {/* Quick Add popular location chips */}
        <div className="flex flex-col gap-1.5">
          <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">
            {t.quickAddLocations}
          </span>
          <div className="flex flex-wrap gap-1">
            {PRESET_COUNTRIES.filter(c => 
              ['103644278', '101165590', '101282230', '101174742', '105015875', '104305776'].includes(c.geoId)
            ).map((preset) => {
              const isAlreadyAdded = countries.some(c => c.geoId === preset.geoId);
              return (
                <button
                  key={preset.geoId}
                  type="button"
                  onClick={() => {
                    if (isAlreadyAdded) {
                      removeCountry(preset.geoId);
                    } else {
                      addCountry(preset);
                    }
                  }}
                  className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md border transition-all cursor-pointer ${
                    isAlreadyAdded
                      ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-700 dark:text-emerald-400 font-semibold'
                      : 'bg-background border-border hover:border-emerald-500/40 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <span>{preset.flag}</span>
                  <span>{preset.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Presets Select */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] text-muted-foreground font-medium">{t.presetSelectorLabel}</label>
          <Select onValueChange={handlePresetSelect} value="">
            <SelectTrigger className="w-full bg-background border border-border text-foreground h-9 cursor-pointer justify-between">
              <SelectValue placeholder={t.presetSelectorPlaceholder} />
            </SelectTrigger>
            <SelectContent position="popper" className="bg-popover border border-border">
              {availablePresets.map((preset) => (
                <SelectItem key={preset.geoId} value={preset.geoId} className="cursor-pointer">
                  {preset.flag} {preset.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Custom Location */}
        <div className="border-t border-border pt-3 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-muted-foreground font-medium">{t.customLocationHeader}</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowGeoIdHelp(!showGeoIdHelp)}
              className="text-muted-foreground hover:text-primary transition-colors cursor-pointer w-6 h-6 p-0 flex items-center justify-center"
            >
              <HelpCircle className="w-3.5 h-3.5" />
            </Button>
          </div>

          <AnimatePresence>
            {showGeoIdHelp && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="bg-muted border border-border p-3 rounded-lg text-xs text-muted-foreground leading-normal flex flex-col gap-1.5 transition-all overflow-hidden"
              >
                <span className="font-semibold text-foreground">{t.findGeoIdLink}</span>
                <ol className={`list-decimal ${isRtl ? 'mr-4' : 'ml-4'} space-y-1`}>
                  <li>{t.geoIdHelpStep1}</li>
                  <li>{t.geoIdHelpStep2}</li>
                  <li>{t.geoIdHelpStep3}</li>
                </ol>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleAddCustomCountry} className="flex flex-col gap-2">
            <Input
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder={t.locationNamePlaceholder}
              className="bg-background border border-border focus:border-ring focus:ring-1 focus:ring-ring rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none transition-all placeholder:text-muted-foreground/60 h-9"
            />
            <div className="flex gap-2">
              <Input
                type="text"
                value={customGeoId}
                onChange={(e) => setCustomGeoId(e.target.value)}
                placeholder={t.geoIdPlaceholder}
                className="flex-1 min-w-0 bg-background border border-border focus:border-ring focus:ring-1 focus:ring-ring rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none transition-all placeholder:text-muted-foreground/60 h-9"
              />
              <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-flex shrink-0">
                <Button
                  type="submit"
                  variant="outline"
                  size="sm"
                  className="bg-muted hover:bg-accent border border-border text-foreground font-medium text-xs px-3 h-9 rounded-lg cursor-pointer transition-all flex items-center justify-center shrink-0"
                >
                  {t.addCustomLocationButton}
                </Button>
              </motion.span>
            </div>
          </form>
        </div>

        {/* Added Locations Tags */}
        <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1 mt-1">
          <AnimatePresence>
            {countries.map((country) => (
              <motion.span
                key={country.geoId}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.2 }}
                layout
                className={`inline-flex items-center gap-1.5 bg-muted border border-border hover:bg-accent text-foreground pl-2.5 ${
                  isRtl ? 'pl-1.5 pr-2.5' : 'pr-1.5'
                } py-1 rounded-md text-xs font-medium transition-colors`}
              >
                <span>{country.flag}</span>
                <span className="max-w-[80px] truncate">{country.name}</span>
                <span className="text-[10px] text-muted-foreground/70">({country.geoId})</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeCountry(country.geoId)}
                  className="text-muted-foreground hover:text-destructive cursor-pointer w-4 h-4 p-0 rounded hover:bg-background transition-colors flex items-center justify-center"
                >
                  <X className="w-3 h-3" />
                </Button>
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Basic Filters Section */}
      <div className="flex flex-col gap-4 border-t border-border pt-5">
        <h3 className="text-xs font-semibold tracking-wider uppercase text-muted-foreground flex items-center gap-2">
          <Filter className="w-4 h-4 text-amber-500" />
          {t.filtersTitle}
        </h3>

        {/* Work Type Toggles */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-muted-foreground">{t.workTypeLabel}</span>
          <div className="grid grid-cols-3 gap-1 bg-muted p-1 rounded-lg border border-border">
            {(['remote', 'hybrid', 'onsite'] as const).map((type) => (
              <Button
                key={type}
                type="button"
                variant={filters.workTypes[type] ? "default" : "ghost"}
                onClick={() => toggleWorkType(type)}
                className={`py-1.5 text-xs font-medium rounded cursor-pointer transition-all h-8 ${
                  filters.workTypes[type]
                    ? 'bg-amber-500/15 border border-amber-500/35 text-amber-600 dark:text-amber-400 shadow-sm hover:bg-amber-500/20'
                    : 'border border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {type === 'remote' ? t.remote : type === 'hybrid' ? t.hybrid : t.onSite}
              </Button>
            ))}
          </div>
        </div>

        {/* Date Posted (Radio Group) */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-muted-foreground">{t.datePostedLabel}</span>
          <div className="grid grid-cols-2 gap-1.5">
            {(['any', 'past24h', 'pastWeek', 'pastMonth'] as const).map((dateOpt) => (
              <motion.span key={dateOpt} whileTap={{ scale: 0.97 }} className="inline-flex w-full">
                <Button
                  type="button"
                  variant={filters.datePosted === dateOpt ? "default" : "outline"}
                  onClick={() => setDatePosted(dateOpt)}
                  className={`py-2 px-2 text-[11px] font-medium rounded-lg text-start border cursor-pointer transition-all justify-start h-auto w-full ${
                    filters.datePosted === dateOpt
                      ? 'bg-primary/10 border-primary/45 text-primary font-semibold shadow-sm hover:bg-primary/20'
                      : 'bg-background border border-border text-muted-foreground hover:border-border/80 hover:text-foreground'
                  }`}
                >
                  {dateOpt === 'any'
                    ? t.anytime
                    : dateOpt === 'past24h'
                    ? t.past24h
                    : dateOpt === 'pastWeek'
                    ? t.pastWeek
                    : t.pastMonth}
                </Button>
              </motion.span>
            ))}
          </div>
        </div>

        {/* Switches */}
        <div className="flex flex-col gap-4 border-t border-border pt-4">
          <label className="flex items-center justify-between cursor-pointer group w-full">
            <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
              {t.easyApplyLabel}
            </span>
            <Switch
              checked={filters.easyApply}
              onCheckedChange={toggleEasyApply}
              className="cursor-pointer"
            />
          </label>

          <div className="flex flex-col gap-1">
            <label className="flex items-center justify-between cursor-pointer group w-full">
              <span className="text-xs font-semibold text-primary group-hover:text-primary transition-colors">
                {t.titleOnlyLabel}
              </span>
              <Switch
                checked={filters.titleOnly}
                onCheckedChange={toggleTitleOnly}
                className="cursor-pointer"
              />
            </label>
            <span className="text-[10px] text-muted-foreground leading-normal">{t.titleOnlySub}</span>
          </div>

          <div className="flex flex-col gap-1">
            <label className="flex items-center justify-between cursor-pointer group w-full">
              <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 group-hover:text-amber-700 transition-colors">
                {t.visaModeLabel}
              </span>
              <Switch
                checked={filters.visaMode}
                onCheckedChange={toggleVisaMode}
                className="cursor-pointer"
              />
            </label>
            <span className="text-[10px] text-muted-foreground leading-normal">{t.visaModeSub}</span>
          </div>
        </div>
      </div>

      {/* Advanced Collapsible Accordion (Experience Level & Job Type) */}
      <div className="border-t border-border pt-4">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="advanced" className="border-none">
            <AccordionTrigger className="w-full flex items-center justify-between text-xs font-bold text-muted-foreground hover:text-foreground transition-colors py-1 hover:no-underline [&_svg]:h-4 [&_svg]:w-4 [&_svg]:text-muted-foreground shrink-0">
              <span className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-primary" />
                {t.advancedFiltersTitle}
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-0 mt-3 bg-muted/40 border border-border p-3 rounded-xl transition-all duration-300">
              <div className="flex flex-col gap-4">
                {/* Experience Level Checklist */}
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide">
                    {t.experienceLevelLabel}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    {EXPERIENCE_LEVELS.map((level) => (
                      <label key={level.key} className="flex items-center gap-2 text-xs text-foreground cursor-pointer group">
                        <Checkbox
                          checked={!!filters.experienceLevels[level.key]}
                          onCheckedChange={() => toggleExperienceLevel(level.key)}
                          className="cursor-pointer"
                        />
                        <span className="group-hover:text-primary transition-colors">{level.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Job Type Checklist */}
                <div className="flex flex-col gap-2 border-t border-border pt-3">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide">
                    {t.jobTypeLabel}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    {JOB_TYPES.map((type) => (
                      <label key={type.key} className="flex items-center gap-2 text-xs text-foreground cursor-pointer group">
                        <Checkbox
                          checked={!!filters.jobTypes[type.key]}
                          onCheckedChange={() => toggleJobType(type.key)}
                          className="cursor-pointer"
                        />
                        <span className="group-hover:text-primary transition-colors">{type.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </motion.aside>
  );
};
