import React from 'react';
import type { JobMatrixState } from '../hooks/useJobMatrixState';
import type { Translations } from '../constants/translations';
import { PERSONA_PRESETS, type PersonaPreset } from '../constants/personas';
import { 
  Code2, 
  Layers, 
  Cpu, 
  Smartphone, 
  Cloud, 
  UserCheck, 
  Briefcase,
  Check
} from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

interface PersonaSelectorProps {
  state: JobMatrixState;
  t: Translations;
}

const getIcon = (iconName: PersonaPreset['iconName']) => {
  switch (iconName) {
    case 'Code':
      return <Code2 className="w-4 h-4 text-emerald-500" />;
    case 'Layers':
      return <Layers className="w-4 h-4 text-blue-500" />;
    case 'Cpu':
      return <Cpu className="w-4 h-4 text-purple-500" />;
    case 'Smartphone':
      return <Smartphone className="w-4 h-4 text-amber-500" />;
    case 'Cloud':
      return <Cloud className="w-4 h-4 text-sky-500" />;
    default:
      return <Briefcase className="w-4 h-4 text-primary" />;
  }
};

export const PersonaSelector: React.FC<PersonaSelectorProps> = ({ state, t }) => {
  const { language, activePersonaId, applyPersona } = state;

  const handleSelect = (persona: PersonaPreset) => {
    applyPersona(persona.id);
    const personaName = persona.name[language] || persona.name.en;
    toast.success(t.applyPersonaSuccess.replace('{name}', personaName), {
      description: persona.description[language] || persona.description.en,
    });
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="bg-card/90 backdrop-blur-md border border-border p-4 sm:p-5 rounded-2xl shadow-sm transition-all duration-300 w-full"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3.5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
            <UserCheck className="w-3.5 h-3.5 text-primary" />
          </div>
          <div>
            <h2 className="text-xs sm:text-sm font-bold text-foreground tracking-tight flex items-center gap-2">
              {t.personaTitle}
              <span className="text-[10px] font-semibold uppercase tracking-wider bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                1-Click
              </span>
            </h2>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              {t.personaSubtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Persona Presets Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
        {PERSONA_PRESETS.map((persona) => {
          const isActive = activePersonaId === persona.id;
          const personaName = persona.name[language] || persona.name.en;
          const personaDesc = persona.description[language] || persona.description.en;

          return (
            <motion.button
              key={persona.id}
              onClick={() => handleSelect(persona)}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              className={`group text-start p-2.5 sm:p-3.5 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[96px] sm:min-h-[102px] relative overflow-hidden ${
                isActive
                  ? 'bg-primary/10 border-primary shadow-xs ring-2 ring-primary/40'
                  : 'bg-background hover:bg-accent/40 border-border hover:border-primary/40 shadow-xs'
              }`}
            >
              {/* Header inside card: icon + tag */}
              <div className="flex items-center justify-between w-full mb-1.5 sm:mb-2">
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-card border border-border flex items-center justify-center group-hover:scale-105 transition-transform shadow-xs">
                  {getIcon(persona.iconName)}
                </div>
                {isActive ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-primary bg-primary/15 px-2 py-0.5 rounded-full border border-primary/20">
                    <Check className="w-2.5 h-2.5" />
                    {t.activePersonaBadge}
                  </span>
                ) : (
                  <span className="text-[10px] font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-md border border-border/50 group-hover:text-foreground">
                    {persona.tag}
                  </span>
                )}
              </div>

              {/* Title & Description */}
              <div>
                <h3 className={`text-xs font-bold leading-snug transition-colors line-clamp-1 ${
                  isActive ? 'text-primary' : 'text-foreground group-hover:text-primary'
                }`}>
                  {personaName}
                </h3>
                <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5 font-normal">
                  {personaDesc}
                </p>
              </div>

              {/* Active glow accent */}
              {isActive && (
                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-primary/40 via-primary to-primary/40" />
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.section>
  );
};
