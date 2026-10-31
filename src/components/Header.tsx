import React from 'react';
import type { JobMatrixState } from '../hooks/useJobMatrixState';
import type { Translations } from '../constants/translations';
import { Sun, Moon, HelpCircle, Share2, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

interface HeaderProps {
  state: JobMatrixState;
  t: Translations;
  onOpenGuide?: () => void;
  currentView?: 'landing' | 'app';
  onNavigateView?: (view: 'landing' | 'app') => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  state, 
  t, 
  onOpenGuide,
  currentView = 'app',
  onNavigateView,
}) => {
  const { language, setLanguage, theme, toggleTheme } = state;

  return (
    <motion.header 
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full bg-card/85 backdrop-blur-xl border border-border/80 p-3.5 sm:p-4 md:px-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 shadow-sm transition-all duration-300"
    >
      {/* Branding and Description */}
      <div 
        onClick={() => onNavigateView?.('landing')} 
        className="flex items-center gap-3 w-full md:w-auto cursor-pointer group"
      >
        <img
          src="/favicon.svg"
          alt="JobMatrix Logo"
          className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0 group-hover:rotate-6 transition-transform"
        />
        <div>
          <div className="flex items-center gap-1.5">
            <h1 className="text-base sm:text-lg font-bold tracking-tight text-foreground leading-none group-hover:text-primary transition-colors">
              {t.appTitle}
            </h1>
            <span className="text-[10px] bg-primary/10 text-primary font-bold px-1.5 py-0.5 rounded leading-none">
              PRO
            </span>
          </div>
          <span className="text-[11px] sm:text-xs text-muted-foreground mt-1 block">
            {t.appSubtitle}
          </span>
        </div>
      </div>

      {/* Control Actions */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0 justify-end w-full md:w-auto">

        {/* Back to Home Button when in App view */}
        {currentView === 'app' && onNavigateView && (
          <motion.span whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="inline-flex">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigateView('landing')}
              className="h-8 sm:h-9 px-2.5 sm:px-3 rounded-lg bg-muted hover:bg-accent border border-border text-foreground font-semibold text-xs cursor-pointer flex items-center gap-1.5"
            >
              <Home className="w-3.5 h-3.5 text-primary" />
              <span>{t.landingNavBack}</span>
            </Button>
          </motion.span>
        )}

        {/* Language Selection Bar */}
        <div className="flex items-center gap-0.5 sm:gap-1 bg-muted p-1 rounded-lg border border-border">
          {(['en', 'fr', 'ar'] as const).map((lang) => (
            <motion.span 
              key={lang} 
              whileHover={{ scale: 1.04 }} 
              whileTap={{ scale: 0.96 }} 
              className="inline-flex"
            >
              <Button
                variant={language === lang ? "default" : "ghost"}
                size="sm"
                onClick={() => setLanguage(lang)}
                className={`px-2 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold rounded cursor-pointer transition-all duration-200 h-7 sm:h-8 ${
                  language === lang
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                }`}
              >
                {lang === 'ar' ? 'العربية' : lang === 'fr' ? 'Français' : 'English'}
              </Button>
            </motion.span>
          ))}
        </div>

        {/* App-only buttons: Share & Guide */}
        {currentView === 'app' && (
          <>
            {/* Share Matrix Button */}
            <motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-flex">
              <Button
                variant="outline"
                size="sm"
                onClick={async () => {
                  try {
                    await state.copyShareableUrl();
                    toast.success(t.shareSuccess);
                  } catch {
                    toast.error('Failed to copy share link');
                  }
                }}
                title={t.shareMatrix}
                aria-label={t.shareMatrix}
                className="h-8 sm:h-9 px-2.5 sm:px-3 rounded-lg bg-muted hover:bg-accent border border-border flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer transition-all duration-200"
              >
                <Share2 className="w-3.5 h-3.5 text-primary" />
                <span className="hidden sm:inline">{t.shareMatrix}</span>
              </Button>
            </motion.span>

            {/* Guide / Help Button */}
            {onOpenGuide && (
              <motion.span whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} className="inline-flex">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={onOpenGuide}
                  title={t.guideTitle}
                  aria-label={t.guideTitle}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-muted hover:bg-accent border border-border flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer transition-all duration-200"
                >
                  <HelpCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
                </Button>
              </motion.span>
            )}
          </>
        )}

        {/* Theme Toggle Button */}
        <motion.span whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} className="inline-flex">
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            title={t.toggleTheme}
            aria-label={t.toggleTheme}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-muted hover:bg-accent border border-border flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer transition-all duration-200"
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" />
            ) : (
              <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
            )}
          </Button>
        </motion.span>
      </div>
    </motion.header>
  );
};
