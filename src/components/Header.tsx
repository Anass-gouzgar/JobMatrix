import React from 'react';
import type { JobMatrixState } from '../hooks/useJobMatrixState';
import type { Translations } from '../constants/translations';
import { Sun, Moon, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

interface HeaderProps {
  state: JobMatrixState;
  t: Translations;
  onOpenGuide?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ state, t, onOpenGuide }) => {
  const { language, setLanguage, theme, toggleTheme } = state;

  return (
    <motion.header 
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full bg-card/75 backdrop-blur-md border border-border p-4 md:px-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm transition-all duration-300"
    >
      {/* Branding and Description */}
      <div className="flex items-center gap-3 w-full md:w-auto">
        <img
          src="/favicon.svg"
          alt="JobMatrix Logo"
          className="w-9 h-9 object-contain shrink-0"
        />
        <div>
          <div className="flex items-center gap-1.5">
            <h1 className="text-lg font-bold tracking-tight text-foreground leading-none">
              {t.appTitle}
            </h1>
            <span className="text-[10px] bg-primary/10 text-primary font-bold px-1.5 py-0.5 rounded leading-none">
              PRO
            </span>
          </div>
          <span className="text-xs text-muted-foreground mt-1 block">
            {t.appSubtitle}
          </span>
        </div>
      </div>

      {/* Control Actions (Lang + Theme) */}
      <div className="flex flex-wrap items-center gap-3 shrink-0 justify-end w-full md:w-auto">

        {/* Language Selection Bar */}
        <div className="flex items-center gap-1 bg-muted p-1 rounded-lg border border-border">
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
                className={`px-3 py-1.5 text-xs font-semibold rounded cursor-pointer transition-all duration-200 ${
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

        {/* Guide / Help Button */}
        {onOpenGuide && (
          <motion.span whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} className="inline-flex">
            <Button
              variant="outline"
              size="icon"
              onClick={onOpenGuide}
              title={t.guideTitle}
              aria-label={t.guideTitle}
              className="w-9 h-9 rounded-lg bg-muted hover:bg-accent border border-border flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer transition-all duration-200"
            >
              <HelpCircle className="w-4 h-4 text-primary" />
            </Button>
          </motion.span>
        )}

        {/* Theme Toggle Button */}
        <motion.span whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} className="inline-flex">
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            title={t.toggleTheme}
            aria-label={t.toggleTheme}
            className="w-9 h-9 rounded-lg bg-muted hover:bg-accent border border-border flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer transition-all duration-200"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-500" />
            ) : (
              <Moon className="w-4 h-4 text-primary" />
            )}
          </Button>
        </motion.span>
      </div>
    </motion.header>
  );
};
