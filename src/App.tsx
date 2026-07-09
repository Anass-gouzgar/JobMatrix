import { useState } from 'react';
import { useJobMatrixState } from './hooks/useJobMatrixState';
import { translations } from './constants/translations';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { MainPanel } from './components/MainPanel';
import { GuideModal } from './components/GuideModal';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'sonner';

function App() {
  const state = useJobMatrixState();
  const { language, theme } = state;

  const t = translations[language] || translations.en;
  const isRtl = language === 'ar';
  const [isGuideOpen, setIsGuideOpen] = useState(false);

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
        className="min-h-screen bg-background text-foreground py-6 px-4 md:px-8 transition-colors duration-300 flex flex-col gap-6"
      >
        {/* Header containing Language & Dark/Light Mode switchers */}
        <div className="max-w-7xl w-full mx-auto">
          <Header state={state} t={t} onOpenGuide={() => setIsGuideOpen(true)} />
        </div>

        {/* Workspace Body Grid */}
        <div className="max-w-7xl w-full mx-auto flex flex-col lg:flex-row gap-6 items-start">
          <div className="w-full lg:w-80 shrink-0">
            <Sidebar state={state} t={t} />
          </div>

          <div className="flex-1 w-full">
            <MainPanel state={state} t={t} />
          </div>
        </div>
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
