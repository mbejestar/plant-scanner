import { AccountRole, AppLanguage, NavTab } from '../types';

const english = {
  tabs: { home: 'Home', crop: 'Crop', cropGardenShort: 'Crops', leafScanner: 'Plant Scanner', livestock: 'Livestock', weatherMap: 'Weather & Map', threats: 'Threat Radar', community: 'Community', advisor: 'Agricultural Adviser', auth: 'Account' },
  header: { lowData: 'Low data', standardData: 'Standard', stateVet: 'State Vet', switchAccount: 'Switch account', signOut: 'Sign out', signInAccounts: 'Sign in' },
  footer: { tagline: 'Decision support for South African growers.', accountsLink: 'Accounts', privacyLink: 'Privacy & platform notice', scopeLink: 'Scope & limitations' },
  roles: {
    'Home Gardener': { label: 'Home Gardener', badge: 'Garden & household', shortDesc: 'Crop and garden guidance for homes and small plots.', highlights: ['Leaf screening', 'Weather and frost checks', 'Community tips'], workspaceTitle: 'Home gardener workspace', workspaceSubtitle: 'Screen plants, check local weather and share practical garden knowledge.', primaryCta: 'Scan a plant', secondaryCta: 'View weather' },
    'Livestock Keeper': { label: 'Livestock Keeper', badge: 'Animals & poultry', shortDesc: 'Triage support for livestock, poultry and herd health.', highlights: ['Livestock triage', 'State Vet escalation', 'Biosecurity checks'], workspaceTitle: 'Livestock keeper workspace', workspaceSubtitle: 'Triage symptoms and prepare for fast, informed veterinary escalation.', primaryCta: 'Assess livestock', secondaryCta: 'Check weather' },
    'Smallholder Farmer': { label: 'Smallholder Farmer', badge: 'Mixed production', shortDesc: 'Practical crop, livestock and weather support for small farms.', highlights: ['Crop and animal screening', 'Regional threat alerts', 'Adviser chat'], workspaceTitle: 'Smallholder farm workspace', workspaceSubtitle: 'Plan crop and livestock actions with provincial context.', primaryCta: 'Open farm tools', secondaryCta: 'Assess livestock' },
    'Agricultural Extension Officer': { label: 'Agricultural Extension Officer', badge: 'Community advisory', shortDesc: 'A shared workspace for regional screening and field guidance.', highlights: ['Province-wide alerts', 'Grower support', 'Referral tools'], workspaceTitle: 'Extension officer workspace', workspaceSubtitle: 'Review regional signals and support grower referral decisions.', primaryCta: 'Review alerts', secondaryCta: 'Open community' },
  } as Record<AccountRole, { label: string; badge: string; shortDesc: string; highlights: string[]; workspaceTitle: string; workspaceSubtitle: string; primaryCta: string; secondaryCta?: string }>,
  home: {
    landingTitle: 'Protect your crops, animals and livelihood.',
    landingSubtitle: 'Practical local decision support for South African growers.',
    landingSignInCta: 'Sign in or create account',
    landingBrowseCta: 'Browse crop tools',
    chooseRoleTitle: 'Choose your farming role',
    chooseRoleSubtitle: 'Select the workspace that matches how you farm.',
    enterWorkspace: 'Open',
    hotlineTitle: 'Urgent animal disease? Call the national State Veterinary Hotline.',
    vetDirectoryBtn: 'State Vet Directory',
    scopeLimitsBtn: 'Scope & limitations',
    toolsHeading: 'Available tools',
    cards: {
    cropGardenTitle: 'Screen garden plants', cropGardenDesc: 'Upload a clear image or describe symptoms.', cropGardenCta: 'Open crop scanner',
      cropPlotTitle: 'Screen field crops', cropPlotDesc: 'Record observations and receive decision support.', cropPlotCta: 'Open crop screening',
      livestockTitle: 'Livestock triage', livestockDesc: 'Check symptoms and prepare for veterinary escalation.', livestockCta: 'Open livestock triage',
      weatherGardenTitle: 'Weather for your garden', weatherGardenDesc: 'Check regional conditions and spray windows.', weatherFarmTitle: 'Farm weather & satellite map', weatherFarmDesc: 'View local conditions, evaporation and irrigation guidance.', weatherCta: 'Open weather map',
      threatsTitle: 'Regional threat radar', threatsDesc: 'Review weather, pest and disease alerts for your province.', threatsCta: 'View threat alerts',
      communityTitle: 'Grower community', communityDesc: 'Share field experiences and practical tips.', communityCta: 'Open community',
      advisorTitle: 'AgriGuard adviser', advisorDesc: 'Ask a question with local farming context.', advisorCta: 'Start a conversation',
    },
  },
  auth: {
    modalTitle: 'Choose an account', modalSubtitle: 'Sign in to a role-specific workspace', close: 'Close', activeAccountLabel: 'Active account', activeBadge: 'Active', continueToWorkspace: 'Continue to workspace', title: 'Account', subtitle: 'Sign in, create an account or verify by mobile.', signInTab: 'Sign in', signUpTab: 'Create account', otpTab: 'Phone / OTP', otpLabel: 'Verification code', emailOrPhone: 'Email or username', password: 'Password', signInBtn: 'Sign in', verifySignIn: 'Verify and sign in', fullName: 'Full name', plotOrFarmName: 'Garden, plot or farm name', accountRoleLabel: 'Account role', primaryFocusLabel: 'Primary focus', provinceLabel: 'Province', mobileOptional: 'Mobile number (optional)', emailLabel: 'Email', createPassword: 'Create password', createAccountBtn: 'Create account', mobileNumber: 'Mobile number', resendCode: 'Resend code', sendCode: 'Send code', sampleAccountsTitle: 'Role accounts', sampleAccountsSubtitle: 'Accounts for exploring role-specific workspaces.',
  },
  crop: {
    mlScannerMode: 'Crop scanner', cameraGuideMode: 'Camera guidance', openNewTab: 'Open extended scanner', scannerTitle: 'Crop symptom screening', scannerDesc: 'Use a clear photo and observations for decision support.', needTreatmentLink: 'Need urgent treatment guidance?', uploadLabel: 'Plant photo', tapUpload: 'Tap to upload', uploadHint: 'Maximum practical resolution 1200px', cropPlantLabel: 'Crop or plant', partLabel: 'Affected plant part', symptomsLabel: 'Symptoms and observations', symptomsPlaceholder: 'Describe leaf colour, lesions, spread, timing and weather...', analyzing: 'Analyzing...', runScreening: 'Run screening', actionsHeading: 'Immediate action steps', climateHeading: 'Climate and monitoring notice', copied: 'Copied', copySummary: 'Copy summary',
  },
  livestock: {
    bannerTitle: 'Livestock triage', bannerDesc: 'Prioritise urgent symptoms and prepare for veterinary escalation.', quickExamples: 'Quick symptom examples', uploadLabel: 'Animal photo', speciesLabel: 'Species or breed', tempLabel: 'Temperature (°C)', durationLabel: 'Duration (days)', herdLabel: 'Affected herd size', quickSymptomsLabel: 'Quick symptoms', notesLabel: 'Notes', notesPlaceholder: 'Describe appetite, movement, discharges or herd pattern...', assessing: 'Assessing...', evaluateBtn: 'Evaluate symptoms', callStateVet: 'Call State Vet:', viewAllVets: 'View State Vet directory',
  },
  community: {
    networkTag: 'Grower network', bannerTitle: 'Community field knowledge', bannerDesc: 'Share observations and practical lessons from South African farms and gardens.', cancelBtn: 'Cancel', shareBtn: 'Share an experience', publishBtn: 'Publish', allPosts: 'All posts', searchPlaceholder: 'Search posts, crops or locations...', helpful: 'Helpful', comments: 'Comments', replyPlaceholder: 'Write a comment...', reply: 'Reply',
  },
  advisor: {
    welcomeMessage: 'Hello. I can help organise crop or livestock observations and suggest safe next questions. This is decision support, not a diagnosis.', badge: 'AgriGuard adviser', title: 'Ask the farming adviser', subtitle: 'Share symptoms, location and what changed recently.', languageLabel: 'Response language:', faqLabel: 'Suggested questions', inputPlaceholder: 'Ask about crops, animals or weather', send: 'Send',
  },
  threats: {
    bannerTitle: 'Regional threat radar', bannerDesc: 'Monitor weather, pest and disease information for your province.', weatherLimitsBtn: 'Understand limitations', allAlerts: 'All', weatherFilter: 'Weather', pestFilter: 'Pests', diseaseFilter: 'Disease', activeFilter: 'Active province:', verifiedAuthority: 'Reported by', actionGuidance: 'Farmer action guidance', prepSteps: 'Preparation steps',
  },
  weather: {
    bannerTitle: 'Weather and farm map', bannerDesc: 'Review local conditions and choose safer field actions.', detecting: 'Detecting location...', detectLocation: 'Use my location', selectHub: 'Agricultural hub', airTemp: 'Air temperature', humidity: 'Humidity', windSpeed: 'Wind speed', evaporation: 'Evapotranspiration', directivesTitle: 'Field directives', sprayTitle: 'Spray window', irrigationTitle: 'Irrigation guidance', pathogenTitle: 'Disease and pathogen risk', hourlyTitle: 'Hourly forecast', mapTitle: 'Agricultural map',
  },
};

export const ROLE_CONFIG: Record<AccountRole, { allowedTabs: NavTab[]; primaryTab: NavTab; secondaryTab: NavTab; heroThemeClass: string }> = {
  'Home Gardener': { allowedTabs: ['home', 'crop', 'weather-map', 'threats', 'community', 'advisor', 'auth'], primaryTab: 'crop', secondaryTab: 'weather-map', heroThemeClass: 'bg-emerald-950' },
  'Livestock Keeper': { allowedTabs: ['home', 'livestock', 'weather-map', 'threats', 'community', 'advisor', 'auth'], primaryTab: 'livestock', secondaryTab: 'weather-map', heroThemeClass: 'bg-amber-950' },
  'Smallholder Farmer': { allowedTabs: ['home', 'crop', 'livestock', 'weather-map', 'threats', 'community', 'advisor', 'auth'], primaryTab: 'crop', secondaryTab: 'livestock', heroThemeClass: 'bg-stone-900' },
  'Agricultural Extension Officer': { allowedTabs: ['home', 'crop', 'livestock', 'weather-map', 'threats', 'community', 'advisor', 'auth'], primaryTab: 'threats', secondaryTab: 'community', heroThemeClass: 'bg-slate-900' },
};

export const TRANSLATIONS: Record<AppLanguage, typeof english> = {
  English: english,
  isiZulu: english,
  isiXhosa: english,
  Afrikaans: english,
  Sesotho: english,
};
