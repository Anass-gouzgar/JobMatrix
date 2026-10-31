import { useState, useEffect } from 'react';
import { useJobMatrixState } from './hooks/useJobMatrixState';
import { translations } from './constants/translations';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { PersonaSelector } from './components/PersonaSelector';
import { Sidebar } from './components/Sidebar';
import { MainPanel } from './components/MainPanel';
import { GuideModal } from './components/GuideModal';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'sonner';
import { SlidersHorizontal, Layers } from 'lucide-react';

function App() {
  const state = useJobMatrixState();
  const { language, theme } = state;

  const t = translations[language] || translations.en;
  const isRtl = language === 'ar';
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'landing' | 'app'>('landing');
  const [mobileTab, setMobileTab] = useState<'filters' | 'results'>('results');

  // If visitor arrives with query parameters (shared matrix or direct link), immediately show the app!
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const search = window.location.search;
      if (
        search.includes('kw=') ||
        search.includes('c=') ||
        search.includes('persona=') ||
        search.includes('app=true')
      ) {
        setCurrentView('app');
      }
    }
  }, []);

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <Toaster 
        theme={theme === 'dark' ? 'dark' : 'light'} 
        dir={isRtl ? 'rtl' : 'ltr'} 
        richColors 
        closeButton
        position={isRtl ? 'top-left' : 'top-right'}
      />
      <motion.div
        dir={isRtl ? 'rtl' : 'ltr'}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="min-h-screen bg-background text-foreground py-4 sm:py-6 px-3 sm:px-6 md:px-8 transition-colors duration-300 flex flex-col gap-5 sm:gap-6"
      >
        {/* Header containing Branding, Navigation, Language & Dark/Light Mode switchers */}
        <div className="max-w-7xl w-full mx-auto">
          <Header 
            state={state} 
            t={t} 
            onOpenGuide={() => setIsGuideOpen(true)}
            currentView={currentView}
            onNavigateView={setCurrentView}
          />
        </div>

        <AnimatePresence mode="wait">
          {currentView === 'landing' ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl w-full mx-auto"
            >
              <LandingPage 
                t={t} 
                isRtl={isRtl} 
                onLaunchApp={() => setCurrentView('app')} 
              />
            </motion.div>
          ) : (
            <motion.div
              key="app"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl w-full mx-auto flex flex-col gap-5 sm:gap-6"
            >
              {/* 1-Click Role Persona Presets */}
              <PersonaSelector state={state} t={t} />

              {/* Mobile / Tablet Segmented Tab Bar (Hidden on desktop lg+) */}
              <div className="flex lg:hidden items-center p-1 bg-muted/80 rounded-xl border border-border w-full">
                <button
                  type="button"
                  onClick={() => setMobileTab('filters')}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    mobileTab === 'filters'
                      ? 'bg-card text-foreground shadow-xs border border-border'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
                  <span>{t.mobileTabFilters}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMobileTab('results')}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    mobileTab === 'results'
                      ? 'bg-card text-foreground shadow-xs border border-border'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5 text-primary" />
                  <span>{t.mobileTabResults.replace('{count}', state.combinations.length.toString())}</span>
                </button>
              </div>

              {/* Workspace Body Grid */}
              <div className="flex flex-col lg:flex-row gap-6 items-start">
                <div className={`w-full lg:w-80 shrink-0 ${mobileTab === 'filters' ? 'block' : 'hidden lg:block'}`}>
                  <Sidebar state={state} t={t} />
                </div>

                <div className={`flex-1 w-full ${mobileTab === 'results' ? 'block' : 'hidden lg:block'}`}>
                  <MainPanel state={state} t={t} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {isGuideOpen && (
          <GuideModal
            isOpen={isGuideOpen}
            onClose={() => setIsGuideOpen(false)}
            t={t}
            isRtl={isRtl}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
