export type Language = 'en' | 'fr' | 'ar';

export interface Translations {
  appTitle: string;
  appSubtitle: string;
  keywordsTitle: string;
  keywordsPlaceholder: string;
  addButton: string;
  locationsTitle: string;
  presetSelectorLabel: string;
  presetSelectorPlaceholder: string;
  customLocationHeader: string;
  locationNamePlaceholder: string;
  geoIdPlaceholder: string;
  addCustomLocationButton: string;
  findGeoIdLink: string;
  filtersTitle: string;
  workTypeLabel: string;
  remote: string;
  hybrid: string;
  onSite: string;
  datePostedLabel: string;
  anytime: string;
  past24h: string;
  pastWeek: string;
  pastMonth: string;
  easyApplyLabel: string;
  visaModeLabel: string;
  visaModeSub: string;
  clearAll: string;
  showingCombinations: string;
  openAllDirect: string;
  downloadBash: string;
  downloadBat: string;
  scriptWarning: string;
  excludeFromScript: string;
  openSearch: string;
  locationLabel: string;
  activeFiltersLabel: string;
  noCombinationsPrompt: string;
  customLocationError: string;
  keywordError: string;
  none: string;
  toggleTheme: string;
  
  // Advanced Features translations
  negativeKeywordsTitle: string;
  negativeKeywordsPlaceholder: string;
  advancedFiltersTitle: string;
  experienceLevelLabel: string;
  jobTypeLabel: string;
  
  // Experience levels
  expInternship: string;
  expEntry: string;
  expAssociate: string;
  expMidSenior: string;
  expDirector: string;
  expExecutive: string;
  
  // Job types
  jtFullTime: string;
  jtPartTime: string;
  jtContract: string;
  jtInternship: string;
  jtTemporary: string;
  jtVolunteer: string;

  // Backup & Restore
  exportConfig: string;
  importConfig: string;
  importSuccess: string;
  importError: string;

  // Matrix Visualizer
  matrixTitle: string;
  matrixSubtitle: string;
  matrixShow: string;
  matrixHide: string;
  matrixToggleAll: string;

  // New translations for hardcoded texts and titleOnly feature
  inputsAndFiltersTitle: string;
  activeForExport: string;
  openAllConfirm: string;
  noCombinationsTitle: string;
  geoIdHelpStep1: string;
  geoIdHelpStep2: string;
  geoIdHelpStep3: string;
  sponsorshipKeyed: string;
  titleOnlyLabel: string;
  titleOnlySub: string;
  titleOnlyBadge: string;
  
  // Advanced features / Job Hunter additions
  editTitleBadge: string;
  selectAll: string;
  clearSelection: string;
  selectedCount: string;
  openSelected: string;
  keywordCategoriesTitle: string;
  addCategoryPlaceholder: string;
  addCategoryButton: string;
  keywordsStep2Title: string;
  selectCategoryPlaceholder: string;
  filterByCountryLabel: string;
  filterByKeywordTypeLabel: string;
  authorizedToWorkLabel: string;
  authorizedBadge: string;
  cancelOpening: string;
  openingProgress: string;
  
  // Persona Presets
  personaTitle: string;
  personaSubtitle: string;
  applyPersonaSuccess: string;
  applyPersonaButton: string;
  activePersonaBadge: string;
  
  // Share Matrix
  shareMatrix: string;
  shareSuccess: string;
  sharedMatrixLoaded: string;

  // Export & Clipboard
  exportCsv: string;
  copyAllUrls: string;
  exportCsvSuccess: string;
  copyAllUrlsSuccess: string;

    // Status Tracking & Filtering
    statusLabel: string;
    statusNew: string;
    statusViewed: string;
    statusApplied: string;
    appliedCount: string;
    viewedCount: string;
    newCount: string;
    statusTooltip: string;
    statusFilterAll: string;
    filterStatusHeading: string;
    noStatusMatches: string;
    showAllCards: string;

    // Responsive Mobile & Extra UX
    mobileTabFilters: string;
    mobileTabResults: string;
    copySingleUrl: string;
    urlCopied: string;
    resetFilters: string;
    quickAddLocations: string;

  // Landing Page translations
  landingHeroBadge: string;
  landingHeroTitle: string;
  landingHeroTitleHighlight: string;
  landingHeroSubtitle: string;
  landingCtaLaunch: string;
  landingCtaGithub: string;
  landingFeaturesTitle: string;
  landingFeaturesSubtitle: string;
  landingFeature1Title: string;
  landingFeature1Desc: string;
  landingFeature2Title: string;
  landingFeature2Desc: string;
  landingFeature3Title: string;
  landingFeature3Desc: string;
  landingFeature4Title: string;
  landingFeature4Desc: string;
  landingHowItWorksTitle: string;
  landingStep1Title: string;
  landingStep1Desc: string;
  landingStep2Title: string;
  landingStep2Desc: string;
  landingStep3Title: string;
  landingStep3Desc: string;
  landingBottomCtaTitle: string;
  landingBottomCtaSubtitle: string;
  landingNavBack: string;
  landingNavApp: string;
  
  // Guide translations
  guideTitle: string;
  guideSubtitle: string;
  guideTabOverview: string;
  guideTabKeywords: string;
  guideTabFilters: string;
  guideTabExport: string;
  guideClose: string;

  guideIntroTitle: string;
  guideIntroDesc: string;
  guideHowItWorksTitle: string;
  guideStep1: string;
  guideStep2: string;
  guideStep3: string;
  guideStep4: string;

  guideKeywordStrategyTitle: string;
  guideKeywordStrategyDesc: string;
  guideGeoIdTitle: string;
  guideGeoIdDesc: string;
  guideGeoIdSteps: string;

  guideVisaTitle: string;
  guideVisaDesc: string;
  guideTitleOnlyTitle: string;
  guideTitleOnlyDesc: string;
  guideAdvancedFiltersTitle: string;
  guideAdvancedFiltersDesc: string;

  guideDirectOpenTitle: string;
  guideDirectOpenDesc: string;
  guideScriptsTitle: string;
  guideScriptsDesc: string;
  guideExclusionsTitle: string;
  guideExclusionsDesc: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    appTitle: 'JobMatrix',
    appSubtitle: 'Bulk LinkedIn Job Search URL Generator',
    keywordsTitle: 'Keywords',
    keywordsPlaceholder: 'e.g., React Developer',
    addButton: 'Add',
    locationsTitle: 'Locations',
    presetSelectorLabel: 'Choose Preset Country',
    presetSelectorPlaceholder: 'Select preset...',
    customLocationHeader: 'Or Add Custom Location',
    locationNamePlaceholder: 'e.g., Morocco',
    geoIdPlaceholder: 'LinkedIn GeoID (e.g., 105072130)',
    addCustomLocationButton: 'Add Location',
    findGeoIdLink: 'How to find LinkedIn GeoID?',
    filtersTitle: 'Filters',
    workTypeLabel: 'Work Type',
    remote: 'Remote Only',
    hybrid: 'Hybrid',
    onSite: 'On-site',
    datePostedLabel: 'Date Posted',
    anytime: 'Any time',
    past24h: 'Past 24 Hours',
    pastWeek: 'Past Week',
    pastMonth: 'Past Month',
    easyApplyLabel: 'Easy Apply Only',
    visaModeLabel: 'Visa Sponsorship Mode',
    visaModeSub: "Appends 'visa sponsorship' to keywords",
    clearAll: 'Clear All',
    showingCombinations: 'Generated {count} combination(s)',
    openAllDirect: 'Open All (Direct)',
    downloadBash: 'Download Bash (.sh)',
    downloadBat: 'Download Windows (.bat)',
    scriptWarning: '💡 Note: Browsers block bulk pop-ups. Downloading scripts is recommended to open tabs locally.',
    excludeFromScript: 'Exclude from scripts',
    openSearch: 'Open Search',
    locationLabel: 'Location',
    activeFiltersLabel: 'Active Filters',
    noCombinationsPrompt: 'Please add at least one keyword and one location in the sidebar to generate combinations.',
    customLocationError: 'Please enter both location name and LinkedIn GeoID.',
    keywordError: 'Keyword cannot be empty.',
    none: 'None',
    toggleTheme: 'Toggle Light/Dark Theme',
    
    negativeKeywordsTitle: 'Negative Keywords',
    negativeKeywordsPlaceholder: 'e.g., Senior, Intern',
    advancedFiltersTitle: 'Advanced Filters',
    experienceLevelLabel: 'Experience Level',
    jobTypeLabel: 'Job Type',
    
    expInternship: 'Internship',
    expEntry: 'Entry Level',
    expAssociate: 'Associate',
    expMidSenior: 'Mid-Senior Level',
    expDirector: 'Director',
    expExecutive: 'Executive',
    
    jtFullTime: 'Full-time',
    jtPartTime: 'Part-time',
    jtContract: 'Contract',
    jtInternship: 'Internship',
    jtTemporary: 'Temporary',
    jtVolunteer: 'Volunteer',

    exportConfig: 'Backup JSON',
    importConfig: 'Restore JSON',
    importSuccess: 'Configuration restored successfully!',
    importError: 'Failed to restore configuration. Invalid file.',

    matrixTitle: 'Interactive Job Matrix Grid',
    matrixSubtitle: 'Click cells to toggle exclusions. Click headers to toggle columns or rows in bulk.',
    matrixShow: 'Show Matrix Grid',
    matrixHide: 'Hide Matrix Grid',
    matrixToggleAll: 'Toggle All',
    inputsAndFiltersTitle: 'Inputs & Filters',
    activeForExport: '{active} active for export • {excluded} excluded',
    openAllConfirm: 'Are you sure you want to open {count} tabs? Your browser might block them unless you allow pop-ups.',
    noCombinationsTitle: 'No combinations generated yet',
    geoIdHelpStep1: 'Search for jobs in your target location on LinkedIn.',
    geoIdHelpStep2: 'Examine the URL for the geoId=XXXXXX parameter.',
    geoIdHelpStep3: 'Copy and paste that numeric GeoID here.',
    sponsorshipKeyed: 'Sponsorship Keyed',
    titleOnlyLabel: 'Title Search Only',
    titleOnlySub: 'Matches exact job title',
    titleOnlyBadge: 'Title Only',
    editTitleBadge: '✏️ Click title or subtitle to edit · changes auto-save',
    selectAll: 'Select All',
    clearSelection: 'Clear',
    selectedCount: 'Selected: {count} / {total}',
    openSelected: 'Open Selected ↗',
    keywordCategoriesTitle: 'Step 1 — Keyword Categories (Types)',
    addCategoryPlaceholder: 'New category, e.g. Backend',
    addCategoryButton: '+ Add Type',
    keywordsStep2Title: 'Step 2 — All Keywords',
    selectCategoryPlaceholder: 'Select type...',
    filterByCountryLabel: 'Filter by Country',
    filterByKeywordTypeLabel: 'Filter by Keyword Type',
    authorizedToWorkLabel: 'Authorized to work / Home Country',
    authorizedBadge: 'Authorized',
    cancelOpening: 'Cancel Opening',
    openingProgress: 'Opening {current} of {total} searches...',
    
    // Persona Presets
    personaTitle: '1-Click Role Presets',
    personaSubtitle: 'Instantly load keywords, locations & smart filters for in-demand tech roles',
    applyPersonaSuccess: 'Loaded preset for {name}!',
    applyPersonaButton: 'Apply Preset',
    activePersonaBadge: 'Active Preset',

    // Share Matrix
    shareMatrix: 'Share Matrix',
    shareSuccess: 'Shareable matrix link copied to clipboard!',
    sharedMatrixLoaded: 'Shared search matrix configuration loaded!',

    // Export & Clipboard
    exportCsv: 'Export CSV',
    copyAllUrls: 'Copy URLs',
    exportCsvSuccess: 'Downloaded CSV with {count} job searches!',
    copyAllUrlsSuccess: 'Copied {count} search URLs to clipboard!',

    // Status Tracking & Filtering
    statusLabel: 'Status',
    statusNew: 'New',
    statusViewed: 'Viewed',
    statusApplied: 'Applied',
    appliedCount: '{count} Applied',
    viewedCount: '{count} Viewed',
    newCount: '{count} New',
    statusTooltip: 'Click to cycle status: New → Viewed → Applied',
    statusFilterAll: 'All ({count})',
    filterStatusHeading: 'Filter by Status:',
    noStatusMatches: 'No searches found matching "{status}"',
    showAllCards: 'Show all searches',

    // Responsive Mobile & Extra UX
    mobileTabFilters: 'Filters & Inputs',
    mobileTabResults: 'Search Matrix ({count})',
    copySingleUrl: 'Copy Link',
    urlCopied: 'Search URL copied to clipboard!',
    resetFilters: 'Reset',
    quickAddLocations: 'Quick Add:',

    // Landing Page
    landingHeroBadge: 'LinkedIn Job Search Automation at Scale',
    landingHeroTitle: 'Generate 50+ Targeted LinkedIn Searches in',
    landingHeroTitleHighlight: '10 Seconds',
    landingHeroSubtitle: 'Stop wasting hours manually searching one country and one job title at a time. JobMatrix generates cartesian search combinations, tunes Boolean queries, and exports straight to your spreadsheet.',
    landingCtaLaunch: 'Launch JobMatrix App',
    landingCtaGithub: 'View on GitHub',
    landingFeaturesTitle: 'Engineered for High-Velocity Job Seekers',
    landingFeaturesSubtitle: 'Everything you need to turn chaotic job searching into a streamlined, high-yield pipeline.',
    landingFeature1Title: 'Cartesian Matrix Generator',
    landingFeature1Desc: 'Multiply N target keywords by M international locations instantly with LinkedIn-accurate GeoIDs.',
    landingFeature2Title: 'Precision Boolean & Filters',
    landingFeature2Desc: 'Enforce Title-Only matching, exclude keywords with NOT logic, and isolate visa sponsorship postings.',
    landingFeature3Title: 'Application Tracking & CSV',
    landingFeature3Desc: 'Tag searches as New, Viewed, or Applied. Export formatted CSV ready for Google Sheets, Notion, or Excel.',
    landingFeature4Title: '1-Click Persona Presets',
    landingFeature4Desc: 'Jumpstart with ready-made bundles for Frontend, Full-Stack, AI, Mobile, or DevOps roles in 1 click.',
    landingHowItWorksTitle: 'How It Works',
    landingStep1Title: 'Select Your Roles & Countries',
    landingStep1Desc: 'Choose preset tech personas or input your custom keywords and target global country GeoIDs.',
    landingStep2Title: 'Refine Precise Filters',
    landingStep2Desc: 'Toggle remote/hybrid, date posted, easy apply, visa sponsorship, and experience levels.',
    landingStep3Title: 'Execute & Track',
    landingStep3Desc: 'Open tabs sequentially, download automated terminal scripts, or export to your Notion tracker.',
    landingBottomCtaTitle: 'Ready to Accelerate Your Job Search?',
    landingBottomCtaSubtitle: 'Open the interactive matrix generator now — no login or installation required.',
    landingNavBack: 'Home',
    landingNavApp: 'Open App',
    
    // Guide translations
    guideTitle: 'User Guide & Tips',
    guideSubtitle: 'Master JobMatrix to accelerate your job application process.',
    guideTabOverview: '🚀 Overview',
    guideTabKeywords: '🔑 Keywords & Locations',
    guideTabFilters: '🎛️ Filters & Settings',
    guideTabExport: '💻 Run & Export',
    guideClose: 'Close Guide',

    guideIntroTitle: 'What is JobMatrix?',
    guideIntroDesc: 'JobMatrix is a power tool designed to generate bulk LinkedIn job search URLs. By combining multiple job titles and country locations, it builds a search matrix to cover all possible avenues in seconds.',
    guideHowItWorksTitle: 'How It Works',
    guideStep1: 'Add your target job titles (e.g., React Developer, Frontend Engineer).',
    guideStep2: 'Select preset countries or add custom LinkedIn GeoIDs.',
    guideStep3: 'Configure basic and advanced filters (remote, experience level, visa sponsorship).',
    guideStep4: 'Open generated search links directly or download automation scripts to run locally.',

    guideKeywordStrategyTitle: 'Keyword & Location Strategy',
    guideKeywordStrategyDesc: 'Add multiple search terms to cast a wide net. Use Negative Keywords to exclude unwanted job listings (e.g., add "Senior" or "Lead" to negatives if searching for entry-level roles).',
    guideGeoIdTitle: 'Custom Locations & GeoIDs',
    guideGeoIdDesc: 'To search in custom regions not available in presets, you must provide their LinkedIn GeoID.',
    guideGeoIdSteps: '1. Search for jobs in your target location on LinkedIn.\n2. Inspect the browser URL for the "geoId=XXXXXXXX" parameter.\n3. Copy that numeric value and paste it into the custom location form.',

    guideVisaTitle: 'Visa Sponsorship Mode',
    guideVisaDesc: 'Appends "visa sponsorship" to your keywords. When combined with "Title Search Only", it constructs structured queries like title:("Keyword") "visa sponsorship".',
    guideTitleOnlyTitle: 'Title Search Only',
    guideTitleOnlyDesc: 'Forces LinkedIn to match job listings where your keyword is in the exact job title. Highly recommended for accurate results.',
    guideAdvancedFiltersTitle: 'Advanced Filters Accordion',
    guideAdvancedFiltersDesc: 'Toggle checkboxes for experience levels (Internship, Entry level, etc.) and contract types (Full-time, Contract, etc.) to further refine your queries.',

    guideDirectOpenTitle: 'Direct Tab Opening',
    guideDirectOpenDesc: 'Opens all active search combinations sequentially in your browser. Browsers block bulk pop-ups by default, so you must grant pop-up permissions for this site.',
    guideScriptsTitle: 'Automation Scripts (.bat & .sh)',
    guideScriptsDesc: 'For a smoother experience, download scripts. Run the Bash (.sh) script on macOS/Linux terminal, or double-click the Batch (.bat) file on Windows. Scripts include automatic delays to safely open tabs.',
    guideExclusionsTitle: 'Excluding Combinations',
    guideExclusionsDesc: 'Toggle the Matrix Grid view or click individual card options to temporarily exclude specific keyword-location pairs from your bulk action and script generation.',
  },
  fr: {
    appTitle: 'JobMatrix',
    appSubtitle: 'Générateur en masse d’URL de recherche d’emploi LinkedIn',
    keywordsTitle: 'Mots-clés',
    keywordsPlaceholder: 'ex., Développeur React',
    addButton: 'Ajouter',
    locationsTitle: 'Emplacements',
    presetSelectorLabel: 'Sélectionner un pays',
    presetSelectorPlaceholder: 'Sélectionner...',
    customLocationHeader: 'Lieu personnalisé',
    locationNamePlaceholder: 'ex., Maroc',
    geoIdPlaceholder: 'LinkedIn GeoID (ex., 105072130)',
    addCustomLocationButton: 'Ajouter',
    findGeoIdLink: 'Comment trouver le GeoID LinkedIn ?',
    filtersTitle: 'Filtres',
    workTypeLabel: 'Type de travail',
    remote: 'Télétravail',
    hybrid: 'Hybride',
    onSite: 'Sur site',
    datePostedLabel: 'Date de publication',
    anytime: 'N’importe quand',
    past24h: 'Dernières 24 heures',
    pastWeek: 'Semaine dernière',
    pastMonth: 'Mois dernier',
    easyApplyLabel: 'Candidature simplifiée',
    visaModeLabel: 'Sponsor de visa',
    visaModeSub: "Ajoute 'visa sponsorship' aux mots-clés",
    clearAll: 'Tout effacer',
    showingCombinations: '{count} combinaison(s) générée(s)',
    openAllDirect: 'Tout ouvrir (Direct)',
    downloadBash: 'Télécharger Bash (.sh)',
    downloadBat: 'Télécharger Windows (.bat)',
    scriptWarning: '💡 Note : Les navigateurs bloquent les pop-ups en masse. Le téléchargement de scripts est recommandé pour ouvrir les onglets localement.',
    excludeFromScript: 'Exclure des scripts',
    openSearch: 'Ouvrir la recherche',
    locationLabel: 'Emplacement',
    activeFiltersLabel: 'Filtres actifs',
    noCombinationsPrompt: 'Veuillez ajouter au moins un mot-clé et un emplacement dans la barre latérale pour générer des combinaisons.',
    customLocationError: 'Veuillez saisir le nom de l’emplacement et le GeoID LinkedIn.',
    keywordError: 'Le mot-clé ne peut pas être vide.',
    none: 'Aucun',
    toggleTheme: 'Basculer le thème Clair/Sombre',

    negativeKeywordsTitle: 'Mots-clés négatifs',
    negativeKeywordsPlaceholder: 'ex., Senior, Stagiaire',
    advancedFiltersTitle: 'Filtres Avancés',
    experienceLevelLabel: 'Niveau d’expérience',
    jobTypeLabel: 'Type de contrat',
    
    expInternship: 'Stage',
    expEntry: 'Premier emploi',
    expAssociate: 'Confirmé / Intermédiaire',
    expMidSenior: 'Cadre moyen / Senior',
    expDirector: 'Directeur',
    expExecutive: 'Exécutif / Dirigeant',
    
    jtFullTime: 'Temps plein',
    jtPartTime: 'Temps partiel',
    jtContract: 'Contrat / Freelance',
    jtInternship: 'Stage',
    jtTemporary: 'Temporaire',
    jtVolunteer: 'Bénévole',

    exportConfig: 'Exporter JSON',
    importConfig: 'Importer JSON',
    importSuccess: 'Configuration restaurée avec succès !',
    importError: 'Échec de la restauration. Fichier invalide.',

    matrixTitle: 'Grille interactive des emplois',
    matrixSubtitle: 'Cliquez sur les cellules pour exclure/inclure. Cliquez sur les en-têtes pour modifier en masse.',
    matrixShow: 'Afficher la grille',
    matrixHide: 'Masquer la grille',
    matrixToggleAll: 'Tout inverser',
    inputsAndFiltersTitle: 'Entrées & Filtres',
    activeForExport: "{active} actif(s) pour l'export • {excluded} exclu(s)",
    openAllConfirm: "Êtes-vous sûr de vouloir ouvrir {count} onglets ? Votre navigateur peut les bloquer à moins que vous n'autorisiez les fenêtres contextuelles.",
    noCombinationsTitle: "Aucune combinaison générée pour l'instant",
    geoIdHelpStep1: 'Recherchez des emplois dans votre région cible sur LinkedIn.',
    geoIdHelpStep2: "Examinez l'URL pour trouver le paramètre geoId=XXXXXX.",
    geoIdHelpStep3: 'Copiez et collez ce GeoID numérique ici.',
    sponsorshipKeyed: 'Sponsor ciblé',
    titleOnlyLabel: 'Titre uniquement',
    titleOnlySub: "Recherche dans l'intitulé exact",
    titleOnlyBadge: 'Titre uniq.',
    editTitleBadge: '✏️ Cliquez sur le titre ou sous-titre pour modifier · sauvegarde auto',
    selectAll: 'Tout sélectionner',
    clearSelection: 'Effacer',
    selectedCount: 'Sélectionné : {count} / {total}',
    openSelected: 'Ouvrir la sélection ↗',
    keywordCategoriesTitle: 'Étape 1 — Catégories de mots-clés (Types)',
    addCategoryPlaceholder: 'Nouvelle catégorie, ex: Backend',
    addCategoryButton: '+ Ajouter Type',
    keywordsStep2Title: 'Étape 2 — Tous les mots-clés',
    selectCategoryPlaceholder: 'Sélectionner le type...',
    filterByCountryLabel: 'Filtrer par pays',
    filterByKeywordTypeLabel: 'Filtrer par type de mot-clé',
    authorizedToWorkLabel: "Autorisé à travailler / Pays d'origine",
    authorizedBadge: 'Autorisé',
    cancelOpening: "Annuler l'ouverture",
    openingProgress: 'Ouverture de {current} sur {total} recherches...',
    
    // Persona Presets
    personaTitle: 'Profils Métiers en 1 Clic',
    personaSubtitle: 'Chargez instantanément mots-clés, pays et filtres pour les profils tech recherchés',
    applyPersonaSuccess: 'Profil {name} chargé !',
    applyPersonaButton: 'Appliquer',
    activePersonaBadge: 'Profil Actif',

    // Share Matrix
    shareMatrix: 'Partager la matrice',
    shareSuccess: 'Lien de la matrice copié dans le presse-papiers !',
    sharedMatrixLoaded: 'Configuration de matrice partagée chargée !',

    // Export & Clipboard
    exportCsv: 'Exporter CSV',
    copyAllUrls: 'Copier URLs',
    exportCsvSuccess: 'Fichier CSV téléchargé avec {count} recherches !',
    copyAllUrlsSuccess: '{count} liens copiés dans le presse-papiers !',

    // Status Tracking & Filtering
    statusLabel: 'Statut',
    statusNew: 'Nouveau',
    statusViewed: 'Vu',
    statusApplied: 'Postulé',
    appliedCount: '{count} Postulés',
    viewedCount: '{count} Vus',
    newCount: '{count} Nouveaux',
    statusTooltip: 'Cliquer pour changer : Nouveau → Vu → Postulé',
    statusFilterAll: 'Tous ({count})',
    filterStatusHeading: 'Filtrer par statut :',
    noStatusMatches: 'Aucune recherche pour "{status}"',
    showAllCards: 'Afficher tout',

    // Responsive Mobile & Extra UX
    mobileTabFilters: 'Filtres & Critères',
    mobileTabResults: 'Matrice ({count})',
    copySingleUrl: 'Copier lien',
    urlCopied: 'Lien copié dans le presse-papiers !',
    resetFilters: 'Réinitialiser',
    quickAddLocations: 'Ajout rapide :',

    // Landing Page
    landingHeroBadge: 'Automatisation de recherche LinkedIn à grande échelle',
    landingHeroTitle: 'Générez 50+ recherches d’emploi LinkedIn ciblées en',
    landingHeroTitleHighlight: '10 Secondes',
    landingHeroSubtitle: 'Ne perdez plus des heures à chercher manuellement un pays et un titre de poste à la fois. JobMatrix crée des combinaisons cartésiennes, optimise les requêtes booléennes et exporte directement vers vos tableurs.',
    landingCtaLaunch: 'Lancer l’application JobMatrix',
    landingCtaGithub: 'Voir sur GitHub',
    landingFeaturesTitle: 'Conçu pour les chercheurs d’emploi exigeants',
    landingFeaturesSubtitle: 'Tout ce dont vous avez besoin pour transformer votre recherche d’emploi en un processus fluide et structuré.',
    landingFeature1Title: 'Générateur de Matrice Cartésienne',
    landingFeature1Desc: 'Multipliez N mots-clés par M pays cibles instantanément avec les GeoIDs exacts de LinkedIn.',
    landingFeature2Title: 'Précision Booléenne & Filtres',
    landingFeature2Desc: 'Ciblez uniquement l’intitulé du poste, excluez les termes indésirables et filtrez le parrainage de visa.',
    landingFeature3Title: 'Suivi des candidatures & Export CSV',
    landingFeature3Desc: 'Marquez vos recherches comme Nouveau, Vu ou Postulé. Exportez un fichier CSV prêt pour Notion et Excel.',
    landingFeature4Title: 'Profils Métiers en 1 Clic',
    landingFeature4Desc: 'Démarrez instantanément avec des configurations prêtes pour Frontend, Full-Stack, IA, Mobile ou DevOps.',
    landingHowItWorksTitle: 'Comment ça marche',
    landingStep1Title: 'Choisissez rôles et pays',
    landingStep1Desc: 'Sélectionnez un profil préconfiguré ou ajoutez vos propres mots-clés et pays internationaux.',
    landingStep2Title: 'Ajustez vos filtres précis',
    landingStep2Desc: 'Activez télétravail/hybride, date de publication, candidature simplifiée et visa sponsorship.',
    landingStep3Title: 'Lancez et suivez',
    landingStep3Desc: 'Ouvrez les onglets de recherche, téléchargez les scripts d’automatisation ou exportez vers Notion.',
    landingBottomCtaTitle: 'Prêt à accélérer votre recherche d’emploi ?',
    landingBottomCtaSubtitle: 'Accédez au générateur de matrice interactif maintenant — gratuit, sans inscription.',
    landingNavBack: 'Accueil',
    landingNavApp: 'Ouvrir l’App',
    
    // Guide translations
    guideTitle: "Guide de l'utilisateur",
    guideSubtitle: 'Maîtrisez JobMatrix pour accélérer votre recherche d’emploi.',
    guideTabOverview: '🚀 Aperçu',
    guideTabKeywords: '🔑 Mots-clés',
    guideTabFilters: '🎛️ Filtres',
    guideTabExport: '💻 Lancement & Export',
    guideClose: 'Fermer le guide',

    guideIntroTitle: "Qu'est-ce que JobMatrix ?",
    guideIntroDesc: "JobMatrix est un outil puissant conçu pour générer des URL de recherche d'emploi LinkedIn en masse. En combinant plusieurs titres de poste et pays, il construit une matrice pour couvrir toutes les opportunités en quelques secondes.",
    guideHowItWorksTitle: 'Comment ça marche',
    guideStep1: 'Ajoutez les intitulés de postes souhaités (ex. Développeur React).',
    guideStep2: 'Sélectionnez les pays cibles ou ajoutez des GeoID personnalisés.',
    guideStep3: 'Configurez les filtres basiques et avancés (télétravail, parrainage de visa, expérience).',
    guideStep4: 'Ouvrez les liens générés directement ou téléchargez les scripts d\'automatisation.',

    guideKeywordStrategyTitle: 'Stratégie de mots-clés',
    guideKeywordStrategyDesc: 'Ajoutez plusieurs termes pour élargir votre recherche. Utilisez les Mots-clés négatifs pour exclure les offres contenant des termes indésirables (ex. excluez "Senior" si vous visez un poste junior).',
    guideGeoIdTitle: 'Lieux personnalisés & GeoID',
    guideGeoIdDesc: 'Pour chercher dans une région non listée, vous devez renseigner son GeoID LinkedIn.',
    guideGeoIdSteps: '1. Recherchez des emplois dans la région cible sur LinkedIn.\n2. Repérez le paramètre "geoId=XXXXXXXX" dans l\'URL du navigateur.\n3. Copiez cette valeur numérique et collez-la dans le formulaire dédié.',

    guideVisaTitle: 'Mode Sponsor de Visa',
    guideVisaDesc: 'Ajoute "visa sponsorship" à vos mots-clés. Combiné avec "Titre uniquement", il crée des requêtes structurées comme: title:("Mot-clé") "visa sponsorship".',
    guideTitleOnlyTitle: 'Recherche par titre uniquement',
    guideTitleOnlyDesc: 'Force LinkedIn à ne faire correspondre que les offres où le mot-clé figure exactement dans l\'intitulé du poste. Idéal pour un ciblage précis.',
    guideAdvancedFiltersTitle: 'Filtres Avancés',
    guideAdvancedFiltersDesc: 'Cochez les niveaux d\'expérience (Premier emploi, etc.) et les types de contrat (Temps plein, Freelance, etc.) dans l\'accordéon des filtres pour affiner vos requêtes.',

    guideDirectOpenTitle: 'Ouverture directe',
    guideDirectOpenDesc: 'Ouvre tous les onglets actifs séquentiellement. Les navigateurs bloquant les fenêtres contextuelles multiples, vous devez autoriser les pop-ups pour ce site.',
    guideScriptsTitle: 'Scripts d\'automatisation',
    guideScriptsDesc: 'Téléchargez les scripts pour une meilleure expérience. Exécutez le script Bash (.sh) sous macOS/Linux ou double-cliquez sur le Batch (.bat) sous Windows. Un délai sécurisé est inclus.',
    guideExclusionsTitle: 'Exclusion de combinaisons',
    guideExclusionsDesc: 'Utilisez la vue grille de la matrice ou cliquez sur les cartes pour exclure temporairement des paires mots-clés/pays des actions de groupe et des scripts.',
  },
  ar: {
    appTitle: 'جوب ماتريكس',
    appSubtitle: 'مولد روابط البحث الجماعي عن الوظائف في LinkedIn',
    keywordsTitle: 'الكلمات المفتاحية',
    keywordsPlaceholder: 'مثال: مطور React',
    addButton: 'إضافة',
    locationsTitle: 'المواقع',
    presetSelectorLabel: 'اختر بلدًا محددًا مسبقًا',
    presetSelectorPlaceholder: 'اختر بلدًا...',
    customLocationHeader: 'أو أضف موقعًا مخصصًا',
    locationNamePlaceholder: 'مثال: المغرب',
    geoIdPlaceholder: 'معرف LinkedIn GeoID (مثال: 105072130)',
    addCustomLocationButton: 'إضافة موقع',
    findGeoIdLink: 'كيف تجد معرف LinkedIn GeoID؟',
    filtersTitle: 'الفلاتر',
    workTypeLabel: 'نوع العمل',
    remote: 'عن بعد فقط',
    hybrid: 'هجين',
    onSite: 'في الموقع',
    datePostedLabel: 'تاريخ النشر',
    anytime: 'أي وقت',
    past24h: 'آخر 24 ساعة',
    pastWeek: 'الأسبوع الماضي',
    pastMonth: 'الشهر الماضي',
    easyApplyLabel: 'تقدم سهل فقط',
    visaModeLabel: 'وضع رعاية التأشيرة',
    visaModeSub: "يضيف 'visa sponsorship' إلى الكلمة المفتاحية",
    clearAll: 'مسح الكل',
    showingCombinations: 'تم توليد {count} من تركيبات البحث',
    openAllDirect: 'فتح الكل (مباشر)',
    downloadBash: 'تحميل Bash (.sh)',
    downloadBat: 'تحميل Windows (.bat)',
    scriptWarning: '💡 ملاحظة: تحظر المتصفحات النوافذ المنبثقة الجماعية. يوصى بتنزيل البرامج النصية لفتح علامات التبويب محليًا.',
    excludeFromScript: 'استبعاد من البرامج النصية',
    openSearch: 'فتح البحث',
    locationLabel: 'الموقع',
    activeFiltersLabel: 'الفلاتر النشطة',
    noCombinationsPrompt: 'يرجى إضافة كلمة مفتاحية واحدة وموقع واحد على الأقل في الشريط الجانبي لتوليد التركيبات.',
    customLocationError: 'يرجى إدخال اسم الموقع ومعرف LinkedIn GeoID.',
    keywordError: 'لا يمكن أن تكون الكلمة المفتاحية فارغة.',
    none: 'بلا',
    toggleTheme: 'تبديل المظهر الداكن/الفاتح',

    negativeKeywordsTitle: 'الكلمات المفتاحية المستبعدة',
    negativeKeywordsPlaceholder: 'مثال: Senior، Intern',
    advancedFiltersTitle: 'الفلاتر المتقدمة',
    experienceLevelLabel: 'مستوى الخبرة',
    jobTypeLabel: 'نوع التوظيف',
    
    expInternship: 'تدريب عملي',
    expEntry: 'مستوى المبتدئين',
    expAssociate: 'مستوى متوسط',
    expMidSenior: 'مستوى متوسط - أول / سينيور',
    expDirector: 'مدير',
    expExecutive: 'رئيس تنفيذي',
    
    jtFullTime: 'دوام كامل',
    jtPartTime: 'دوام جزئي',
    jtContract: 'تعاقد / مستقل',
    jtInternship: 'تدريب',
    jtTemporary: 'مؤقت',
    jtVolunteer: 'عمل تطوعي',

    exportConfig: 'تصدير الإعدادات',
    importConfig: 'استيراد الإعدادات',
    importSuccess: 'تم استعادة الإعدادات بنجاح!',
    importError: 'فشل استيراد الإعدادات. ملف غير صالح.',

    matrixTitle: 'شبكة مصفوفة الوظائف التفاعلية',
    matrixSubtitle: 'انقر فوق الخلايا لاستبعاد أو تضمين التركيبات. انقر فوق العناوين للتبديل الجماعي.',
    matrixShow: 'عرض شبكة المصفوفة',
    matrixHide: 'إخفاء شبكة المصفوفة',
    matrixToggleAll: 'عكس الكل',
    inputsAndFiltersTitle: 'المدخلات والفلاتر',
    activeForExport: '{active} نشط للتصدير • {excluded} مستبعد',
    openAllConfirm: 'هل تريد فتح {count} من علامات التبويب؟ قد يقوم متصفحك بحظر النوافذ المنبثقة.',
    noCombinationsTitle: 'لا توجد توليفات بحث بعد',
    geoIdHelpStep1: 'ابحث عن وظائف في موقعك المستهدف على LinkedIn.',
    geoIdHelpStep2: 'افحص رابط URL بحثًا عن معلمة geoId=XXXXXX.',
    geoIdHelpStep3: 'انسخ معرف GeoID الرقمي هذا والصقه هنا.',
    sponsorshipKeyed: 'رعاية محددة',
    titleOnlyLabel: 'البحث في العنوان فقط',
    titleOnlySub: 'يطابق مسمى الوظيفة تمامًا',
    titleOnlyBadge: 'العنوان فقط',
    editTitleBadge: '✏️ انقر فوق العنوان أو العنوان الفرعي للتعديل · حفظ تلقائي',
    selectAll: 'تحديد الكل',
    clearSelection: 'مسح',
    selectedCount: 'المحدد: {count} / {total}',
    openSelected: 'فتح المحدد ↗',
    keywordCategoriesTitle: 'الخطوة 1 - فئات الكلمات المفتاحية (الأنواع)',
    addCategoryPlaceholder: 'فئة جديدة، مثل Backend',
    addCategoryButton: '+ إضافة نوع',
    keywordsStep2Title: 'الخطوة 2 - جميع الكلمات المفتاحية',
    selectCategoryPlaceholder: 'اختر النوع...',
    filterByCountryLabel: 'تصفية حسب البلد',
    filterByKeywordTypeLabel: 'تصفية حسب نوع الكلمة المفتاحية',
    authorizedToWorkLabel: 'مرخص للعمل / البلد الأصلي',
    authorizedBadge: 'مصرح',
    cancelOpening: 'إلغاء الفتح',
    openingProgress: 'جاري فتح {current} من {total} عمليات بحث...',
    
    // Persona Presets
    personaTitle: 'نماذج مهنية جاهزة بنقرة واحدة',
    personaSubtitle: 'قم بتحميل الكلمات المفتاحية والدول والفلاتر المناسبة للمسار التقني فوراً',
    applyPersonaSuccess: 'تم تحميل الملف المهني لـ {name} بنجاح!',
    applyPersonaButton: 'تطبيق النموذج',
    activePersonaBadge: 'النموذج النشط',

    // Share Matrix
    shareMatrix: 'مشاركة المصفوفة',
    shareSuccess: 'تم نسخ رابط المصفوفة إلى الحافظة بنجاح!',
    sharedMatrixLoaded: 'تم تحميل إعدادات المصفوفة المشتركة بنجاح!',

    // Export & Clipboard
    exportCsv: 'تصدير CSV',
    copyAllUrls: 'نسخ الروابط',
    exportCsvSuccess: 'تم تحميل ملف CSV يحتوي على {count} عملية بحث!',
    copyAllUrlsSuccess: 'تم نسخ {count} رابط إلى الحافظة بنجاح!',

    // Status Tracking & Filtering
    statusLabel: 'الحالة',
    statusNew: 'جديد',
    statusViewed: 'تمت المشاهدة',
    statusApplied: 'تم التقديم',
    appliedCount: '{count} تم التقديم',
    viewedCount: '{count} تمت المشاهدة',
    newCount: '{count} جديد',
    statusTooltip: 'انقر للتغيير: جديد ← تمت المشاهدة ← تم التقديم',
    statusFilterAll: 'الكل ({count})',
    filterStatusHeading: 'تصفية حسب الحالة:',
    noStatusMatches: 'لا توجد عمليات بحث بحالة "{status}"',
    showAllCards: 'عرض الكل',

    // Responsive Mobile & Extra UX
    mobileTabFilters: 'الفلاتر والمدخلات',
    mobileTabResults: 'مصفوفة البحث ({count})',
    copySingleUrl: 'نسخ الرابط',
    urlCopied: 'تم نسخ الرابط للحافظة بنجاح!',
    resetFilters: 'إعادة ضبط',
    quickAddLocations: 'إضافة سريعة:',

    // Landing Page
    landingHeroBadge: 'أتمتة البحث عن وظائف LinkedIn على نطاق واسع',
    landingHeroTitle: 'أنشئ أكثر من 50 عملية بحث دقيقة في LinkedIn خلال',
    landingHeroTitleHighlight: '10 ثوانٍ',
    landingHeroSubtitle: 'توقف عن إضاعة الساعات في البحث اليدوي عن وظيفة في كل دولة على حدة. جوب ماتريكس يولد مصفوفة بحث شاملة، ويضبط الاستعلامات المنطقية، ويصدرها فوراً إلى جداول البيانات.',
    landingCtaLaunch: 'تشغيل تطبيق جوب ماتريكس',
    landingCtaGithub: 'عرض على GitHub',
    landingFeaturesTitle: 'مصمم خصيصاً للمحترفين الباحثين عن فرص عمل',
    landingFeaturesSubtitle: 'كل الأدوات التي تحتاجها لتحويل عملية التقديم العشوائية إلى خطة عمل سريعة ومنظمة.',
    landingFeature1Title: 'مولد المصفوفة الديكارتية',
    landingFeature1Desc: 'اضرب الكلمات المفتاحية في الدول المستهدفة فوراً باستخدام معرفات GeoID الدقيقة من LinkedIn.',
    landingFeature2Title: 'دقة استعلامات Boolean والفلاتر',
    landingFeature2Desc: 'طابق المسمى الوظيفي بدقة، واستبعد الكلمات غير المرغوبة، واعثر على فرص رعاية التأشيرة.',
    landingFeature3Title: 'تتبع التقديم والتصدير إلى CSV',
    landingFeature3Desc: 'صنف عمليات البحث (جديد، تمت المشاهدة، تم التقديم) وقم بتصدير ملف CSV جاهز لـ Notion و Excel.',
    landingFeature4Title: 'نماذج مهنية جاهزة بنقرة واحدة',
    landingFeature4Desc: 'ابدأ فوراً باختيار نماذج معدة مسبقاً لمطوري الواجهات، الفول ستاك، الذكاء الاصطناعي، والهواتف.',
    landingHowItWorksTitle: 'كيف تعمل الأداة',
    landingStep1Title: 'حدد الوظائف والدول',
    landingStep1Desc: 'اختر نموذجاً مهنياً جاهزاً أو أدخل كلماتك المفتاحية والدول المستهدفة.',
    landingStep2Title: 'اضبط الفلاتر الذكية',
    landingStep2Desc: 'فعل العمل عن بعد، تاريخ النشر، التقديم السهل، وفرص رعاية التأشيرة.',
    landingStep3Title: 'انطلق وتتبع',
    landingStep3Desc: 'افتح الروابط بالتتابع، أو حمّل ملفات التشغيل التلقائي، أو صدّر البيانات إلى جدول تتبعك.',
    landingBottomCtaTitle: 'هل أنت مستعد لتسريع بحثك عن وظيفة؟',
    landingBottomCtaSubtitle: 'افتح مصفوفة البحث التفاعلية الآن — مجاناً وبدون الحاجة لتسجيل الدخول.',
    landingNavBack: 'الرئيسية',
    landingNavApp: 'فتح التطبيق',
    
    // Guide translations
    guideTitle: 'دليل المستخدم والنصائح',
    guideSubtitle: 'احترف استخدام جوب ماتريكس لتسريع عملية تقديمك على الوظائف.',
    guideTabOverview: '🚀 نظرة عامة',
    guideTabKeywords: '🔑 الكلمات والمواقع',
    guideTabFilters: '🎛️ الفلاتر والإعدادات',
    guideTabExport: '💻 التصدير والتشغيل',
    guideClose: 'إغلاق الدليل',

    guideIntroTitle: 'ما هو جوب ماتريكس؟',
    guideIntroDesc: 'جوب ماتريكس هي أداة قوية مصممة لتوليد روابط بحث جماعية عن الوظائف في LinkedIn. من خلال دمج المسميات الوظيفية والدول، تنشئ الأداة مصفوفة بحث لتغطية كافة الفرص في ثوانٍ معدودة.',
    guideHowItWorksTitle: 'كيف تعمل الأداة',
    guideStep1: 'أضف المسميات الوظيفية المستهدفة (مثال: مطور React، مهندس واجهات).',
    guideStep2: 'اختر الدول المحددة مسبقًا أو أضف معرفات GeoID المخصصة لـ LinkedIn.',
    guideStep3: 'اضبط فلاتر العمل الأساسية والمتقدمة (عن بعد، مستوى الخبرة، رعاية التأشيرة).',
    guideStep4: 'افتح روابط البحث المتولدة مباشرة أو حمل ملفات التشغيل التلقائي لتشغيلها محليًا.',

    guideKeywordStrategyTitle: 'استراتيجية الكلمات المفتاحية والمواقع',
    guideKeywordStrategyDesc: 'أضف كلمات مفتاحية متعددة لتوسيع نطاق البحث. استخدم الكلمات المفتاحية المستبعدة لتصفية الوظائف غير المرغوب فيها (مثل إضافة "Senior" أو "Lead" إذا كنت تبحث عن وظائف للمبتدئين).',
    guideGeoIdTitle: 'المواقع المخصصة ومعرفات GeoID',
    guideGeoIdDesc: 'للبحث في مناطق مخصصة غير متوفرة في القائمة الجاهزة، يجب عليك تقديم معرف GeoID الخاص بالموقع من LinkedIn.',
    guideGeoIdSteps: '1. ابحث عن وظائف في موقعك المستهدف على موقع LinkedIn.\n2. افحص رابط URL في المتصفح وابحث عن المعلمة "geoId=XXXXXXXX".\n3. انسخ القيمة الرقمية والصقها في نموذج إضافة موقع مخصص.',

    guideVisaTitle: 'وضع رعاية التأشيرة',
    guideVisaDesc: 'يضيف عبارة "visa sponsorship" إلى كلماتك المفتاحية. عند تفعيله مع "البحث في العنوان فقط"، فإنه يبني استعلامات منظمة مثل title:("الكلمة") "visa sponsorship".',
    guideTitleOnlyTitle: 'البحث في العنوان فقط',
    guideTitleOnlyDesc: 'يجبر LinkedIn على مطابقة الوظائف التي تحتوي على الكلمة المفتاحية في عنوان الوظيفة تمامًا. نوصي به بشدة للحصول على نتائج دقيقة.',
    guideAdvancedFiltersTitle: 'الفلاتر المتقدمة',
    guideAdvancedFiltersDesc: 'اختر مستويات الخبرة (تدريب، مبتدئ، إلخ) وأنواع عقود التوظيف (دوام كامل، عقد، إلخ) لتصفية وتحديد البحث بشكل أدق.',

    guideDirectOpenTitle: 'الفتح المباشر لعلامات التبويب',
    guideDirectOpenDesc: 'يفتح جميع علامات التبويب النشطة بالتتابع في متصفحك. تحظر المتصفحات النوافذ المنبثقة الجماعية افتراضيًا، لذا يرجى السماح بالنوافذ المنبثقة لهذا الموقع.',
    guideScriptsTitle: 'ملفات التشغيل التلقائي (.bat و .sh)',
    guideScriptsDesc: 'للحصول على تجربة أفضل، حمل برامج التشغيل النصية. شغل ملف Bash (.sh) على macOS/Linux أو انقر نقرًا مزدوجًا على ملف Batch (.bat) في Windows. تحتوي الملفات على فواصل زمنية آمنة.',
    guideExclusionsTitle: 'استبعاد تركيبات البحث',
    guideExclusionsDesc: 'قم بتبديل عرض شبكة المصفوفة التفاعلية أو انقر فوق البطاقات الفردية لاستبعاد توافقات محددة من التصدير والتشغيل الجماعي.',
  },
};
