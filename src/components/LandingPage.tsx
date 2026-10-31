import React from 'react';
import type { Translations } from '../constants/translations';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  SlidersHorizontal, 
  FileSpreadsheet, 
  Zap, 
  Layers
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
  </svg>
);

interface LandingPageProps {
  t: Translations;
  isRtl: boolean;
  onLaunchApp: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ t, isRtl, onLaunchApp }) => {
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const features = [
    {
      icon: <Layers className="w-5 h-5 text-primary" />,
      title: t.landingFeature1Title,
      desc: t.landingFeature1Desc,
      tag: 'N × M Matrix',
    },
    {
      icon: <SlidersHorizontal className="w-5 h-5 text-indigo-500" />,
      title: t.landingFeature2Title,
      desc: t.landingFeature2Desc,
      tag: 'Boolean & GeoID',
    },
    {
      icon: <FileSpreadsheet className="w-5 h-5 text-emerald-500" />,
      title: t.landingFeature3Title,
      desc: t.landingFeature3Desc,
      tag: 'Notion & Excel Ready',
    },
    {
      icon: <Zap className="w-5 h-5 text-amber-500" />,
      title: t.landingFeature4Title,
      desc: t.landingFeature4Desc,
      tag: 'Instant Setup',
    },
  ];

  const steps = [
    {
      num: '01',
      title: t.landingStep1Title,
      desc: t.landingStep1Desc,
    },
    {
      num: '02',
      title: t.landingStep2Title,
      desc: t.landingStep2Desc,
    },
    {
      num: '03',
      title: t.landingStep3Title,
      desc: t.landingStep3Desc,
    },
  ];

  const [teaserStatuses, setTeaserStatuses] = React.useState<Record<string, 'new' | 'viewed' | 'applied'>>({
    card1: 'applied',
    card2: 'viewed',
    card3: 'new',
  });

  const cycleTeaser = (key: string) => {
    setTeaserStatuses(prev => {
      const current = prev[key];
      const next = current === 'new' ? 'viewed' : current === 'viewed' ? 'applied' : 'new';
      return { ...prev, [key]: next };
    });
  };

  const getStatusBadge = (status: 'new' | 'viewed' | 'applied') => {
    switch (status) {
      case 'applied':
        return (
          <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-full flex items-center gap-1 cursor-pointer">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            {t.statusApplied}
          </span>
        );
      case 'viewed':
        return (
          <span className="text-[10px] font-bold text-sky-600 dark:text-sky-400 bg-sky-500/15 border border-sky-500/30 px-2 py-0.5 rounded-full flex items-center gap-1 cursor-pointer">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
            {t.statusViewed}
          </span>
        );
      default:
        return (
          <span className="text-[10px] font-semibold text-muted-foreground bg-muted border border-border px-2 py-0.5 rounded-full flex items-center gap-1 cursor-pointer">
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60" />
            {t.statusNew}
          </span>
        );
    }
  };

  return (
    <div className="w-full flex flex-col gap-14 sm:gap-20 md:gap-24 py-4 md:py-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-4 sm:pt-6 pb-10 sm:pb-16 text-center flex flex-col items-center">
        {/* Decorative Background Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] md:w-[700px] h-[300px] md:h-[400px] bg-primary/15 blur-[100px] sm:blur-[120px] rounded-full pointer-events-none -z-10" />

        {/* Hero Badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-semibold mb-5 sm:mb-6 shadow-xs"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>{t.landingHeroBadge}</span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground max-w-4xl leading-[1.2] sm:leading-[1.15]"
        >
          {t.landingHeroTitle}{' '}
          <span className="bg-gradient-to-r from-primary via-sky-500 to-indigo-500 bg-clip-text text-transparent underline decoration-primary/30 decoration-wavy">
            {t.landingHeroTitleHighlight}
          </span>
        </motion.h1>

        {/* Hero Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xs sm:text-base md:text-lg text-muted-foreground max-w-2xl mt-4 sm:mt-5 leading-relaxed font-normal px-2"
        >
          {t.landingHeroSubtitle}
        </motion.p>

        {/* Hero CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-3.5 mt-7 sm:mt-8 w-full px-2"
        >
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
            <Button
              size="lg"
              onClick={onLaunchApp}
              className="h-11 sm:h-12 w-full sm:w-auto px-7 rounded-xl font-bold text-sm bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>{t.landingCtaLaunch}</span>
              <ArrowIcon className="w-4 h-4" />
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
            <Button
              variant="outline"
              size="lg"
              asChild
              className="h-11 sm:h-12 w-full sm:w-auto px-6 rounded-xl font-semibold text-sm bg-card/60 backdrop-blur-md border border-border hover:bg-accent hover:border-primary/40 cursor-pointer flex items-center justify-center gap-2"
            >
              <a
                href="https://github.com/Anass-gouzgar/JobMatrix"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon className="w-4 h-4" />
                <span>{t.landingCtaGithub}</span>
              </a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Quick Highlights / Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 max-w-3xl w-full mt-8 sm:mt-10 px-2"
        >
          <div className="p-3 rounded-xl bg-card/70 backdrop-blur-sm border border-border/80 flex flex-col items-center justify-center text-center">
            <span className="text-lg sm:text-2xl font-black text-primary font-mono">10x</span>
            <span className="text-[11px] text-muted-foreground mt-0.5 font-medium">Faster Searches</span>
          </div>
          <div className="p-3 rounded-xl bg-card/70 backdrop-blur-sm border border-border/80 flex flex-col items-center justify-center text-center">
            <span className="text-lg sm:text-2xl font-black text-indigo-500 font-mono">50+</span>
            <span className="text-[11px] text-muted-foreground mt-0.5 font-medium">Global Locations</span>
          </div>
          <div className="p-3 rounded-xl bg-card/70 backdrop-blur-sm border border-border/80 flex flex-col items-center justify-center text-center">
            <span className="text-lg sm:text-2xl font-black text-emerald-500 font-mono">1-Click</span>
            <span className="text-[11px] text-muted-foreground mt-0.5 font-medium">CSV & Notion Ready</span>
          </div>
          <div className="p-3 rounded-xl bg-card/70 backdrop-blur-sm border border-border/80 flex flex-col items-center justify-center text-center">
            <span className="text-lg sm:text-2xl font-black text-amber-500 font-mono">100%</span>
            <span className="text-[11px] text-muted-foreground mt-0.5 font-medium">Private & Client-Side</span>
          </div>
        </motion.div>

        {/* Interactive Live Teaser Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full max-w-4xl mt-10 sm:mt-12 p-3 sm:p-5 rounded-2xl bg-card/85 backdrop-blur-xl border border-border/80 shadow-2xl shadow-primary/5 text-start overflow-hidden"
        >
          <div className="flex items-center justify-between border-b border-border/60 pb-3 mb-4 px-2">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="text-xs text-muted-foreground font-mono ms-2 hidden sm:inline">
                jobmatrix.app/live-preview
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Engine Ready
              </span>
            </div>
          </div>

          {/* Mini Interactive Preview Snippet (Clickable cards & status pills) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Card 1 */}
            <div 
              onClick={() => cycleTeaser('card1')}
              className="p-3.5 rounded-xl bg-background border border-border hover:border-primary/50 flex flex-col justify-between cursor-pointer transition-all hover:shadow-xs group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">React Developer</span>
                <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-mono">103644278</span>
              </div>
              <p className="text-[11px] text-muted-foreground">United States • Remote</p>
              <div className="flex items-center justify-between mt-3 pt-2 border-t border-border/50">
                {getStatusBadge(teaserStatuses.card1)}
                <span 
                  onClick={(e) => {
                    e.stopPropagation();
                    onLaunchApp();
                  }}
                  className="text-[11px] text-primary font-semibold flex items-center gap-1 hover:underline"
                >
                  Launch App <ArrowIcon className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Card 2 */}
            <div 
              onClick={() => cycleTeaser('card2')}
              className="p-3.5 rounded-xl bg-background border border-border hover:border-primary/50 flex flex-col justify-between cursor-pointer transition-all hover:shadow-xs group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">Frontend Engineer</span>
                <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-mono">101165590</span>
              </div>
              <p className="text-[11px] text-muted-foreground">United Kingdom • Remote</p>
              <div className="flex items-center justify-between mt-3 pt-2 border-t border-border/50">
                {getStatusBadge(teaserStatuses.card2)}
                <span 
                  onClick={(e) => {
                    e.stopPropagation();
                    onLaunchApp();
                  }}
                  className="text-[11px] text-primary font-semibold flex items-center gap-1 hover:underline"
                >
                  Launch App <ArrowIcon className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Card 3 */}
            <div 
              onClick={() => cycleTeaser('card3')}
              className="p-3.5 rounded-xl bg-background border border-border hover:border-primary/50 flex flex-col justify-between cursor-pointer transition-all hover:shadow-xs group"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">Full Stack Engineer</span>
                <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-mono">101282230</span>
              </div>
              <p className="text-[11px] text-muted-foreground">Germany • Hybrid</p>
              <div className="flex items-center justify-between mt-3 pt-2 border-t border-border/50">
                {getStatusBadge(teaserStatuses.card3)}
                <span 
                  onClick={(e) => {
                    e.stopPropagation();
                    onLaunchApp();
                  }}
                  className="text-[11px] text-primary font-semibold flex items-center gap-1 hover:underline"
                >
                  Launch App <ArrowIcon className="w-3 h-3" />
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Value Props & Features Grid */}
      <section className="w-full max-w-6xl mx-auto px-2">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            {t.landingFeaturesTitle}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto mt-2 font-normal">
            {t.landingFeaturesSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="p-5 rounded-2xl bg-card border border-border hover:border-primary/40 shadow-xs hover:shadow-md transition-all flex flex-col justify-between min-h-[190px]"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                    {f.icon}
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground bg-muted px-2 py-0.5 rounded-md">
                    {f.tag}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-foreground mb-1.5">
                  {f.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works Steps */}
      <section className="w-full max-w-5xl mx-auto px-2">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            {t.landingHowItWorksTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-card/60 border border-border/80 flex flex-col relative overflow-hidden"
            >
              <span className="text-3xl font-black text-primary/20 mb-2 font-mono">
                {s.num}
              </span>
              <h3 className="text-sm font-bold text-foreground mb-1.5">
                {s.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="w-full max-w-5xl mx-auto px-2">
        <div className="relative overflow-hidden p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-card via-card to-primary/10 border border-border text-center flex flex-col items-center shadow-lg shadow-black/5">
          <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center mb-4">
            <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight max-w-lg">
            {t.landingBottomCtaTitle}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mt-2 mb-6">
            {t.landingBottomCtaSubtitle}
          </p>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              size="lg"
              onClick={onLaunchApp}
              className="h-12 px-8 rounded-xl font-bold text-sm bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 cursor-pointer flex items-center gap-2"
            >
              <span>{t.landingCtaLaunch}</span>
              <ArrowIcon className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full max-w-5xl mx-auto px-4 pt-6 border-t border-border/60 flex items-center justify-center gap-3 text-xs text-muted-foreground text-center">
        <div className="flex items-center gap-2">
          <img src="/favicon.svg" alt="JobMatrix" className="w-5 h-5 object-contain" />
          <span className="font-semibold text-foreground">JobMatrix</span>
          <span>— Open-Source LinkedIn Search Power Tool</span>
        </div>
      </footer>
    </div>
  );
};
