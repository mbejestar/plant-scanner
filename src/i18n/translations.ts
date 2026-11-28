import { AccountRole, AppLanguage, NavTab } from '../types';

const english = {
  tabs: { home: 'Home', crop: 'Crop', cropGardenShort: 'Crops', leafScanner: 'Leaf Scanner', livestock: 'Livestock', weatherMap: 'Weather & Map', threats: 'Threat Radar', community: 'Community', advisor: 'AI Advisor', auth: 'Account' },
  header: { lowData: 'Low data', standardData: 'Standard', stateVet: 'State Vet', switchAccount: 'Switch account', signOut: 'Sign out', signInAccounts: 'Sign in' },
  footer: { tagline: 'Decision support for South African growers.', accountsLink: 'Accounts', privacyLink: 'Privacy & platform notice', scopeLink: 'Scope & limitations' },
  roles: {
    'Home Gardener': { label: 'Home Gardener', badge: 'Garden & household', shortDesc: 'Crop and garden guidance for homes and small plots.', highlights: ['Leaf screening', 'Weather and frost checks', 'Community tips'] },
    'Livestock Keeper': { label: 'Livestock Keeper', badge: 'Animals & poultry', shortDesc: 'Triage support for livestock, poultry and herd health.', highlights: ['Livestock triage', 'State Vet escalation', 'Biosecurity checks'] },
    'Smallholder Farmer': { label: 'Smallholder Farmer', badge: 'Mixed production', shortDesc: 'Practical crop, livestock and weather support for small farms.', highlights: ['Crop and animal screening', 'Regional threat alerts', 'Adviser chat'] },
    'Agricultural Extension Officer': { label: 'Agricultural Extension Officer', badge: 'Community advisory', shortDesc: 'A shared workspace for regional screening and field guidance.', highlights: ['Province-wide alerts', 'Grower support', 'Referral tools'] },
  } as Record<AccountRole, { label: string; badge: string; shortDesc: string; highlights: string[] }>,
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
    modalTitle: 'Choose an account', modalSubtitle: 'Sign in to a role-specific workspace', close: 'Close', activeAccountLabel: 'Active account', continueToWorkspace: 'Continue to workspace', title: 'Account', subtitle: 'Sign in, create an account or verify by mobile.', signInTab: 'Sign in', signUpTab: 'Create account', otpTab: 'Phone / OTP', emailOrPhone: 'Email or username', password: 'Password', signInBtn: 'Sign in', fullName: 'Full name', plotOrFarmName: 'Garden, plot or farm name', accountRoleLabel: 'Account role', primaryFocusLabel: 'Primary focus', provinceLabel: 'Province', mobileOptional: 'Mobile number (optional)', emailLabel: 'Email', createPassword: 'Create password', createAccountBtn: 'Create account', mobileNumber: 'Mobile number', resendCode: 'Resend code', sendCode: 'Send code',
  },
  crop: {
    mlScannerMode: 'Crop scanner', cameraGuideMode: 'Camera guidance', openNewTab: 'Open full ML app', scannerTitle: 'Crop symptom screening', scannerDesc: 'Use a clear photo and observations for decision support.', needTreatmentLink: 'Need urgent treatment guidance?', uploadLabel: 'Plant photo', tapUpload: 'Tap to upload', uploadHint: 'Maximum practical resolution 1200px', cropPlantLabel: 'Crop or plant', partLabel: 'Affected plant part', symptomsLabel: 'Symptoms and observations', symptomsPlaceholder: 'Describe leaf colour, lesions, spread, timing and weather...', analyzing: 'Analyzing...', runScreening: 'Run screening', actionsHeading: 'Immediate action steps', climateHeading: 'Climate and monitoring notice',
  },
  livestock: {
    bannerTitle: 'Livestock triage', bannerDesc: 'Prioritise urgent symptoms and prepare for veterinary escalation.', quickExamples: 'Quick symptom examples', uploadLabel: 'Animal photo', speciesLabel: 'Species or breed', tempLabel: 'Temperature (°C)', durationLabel: 'Duration (days)', herdLabel: 'Affected herd size', quickSymptomsLabel: 'Quick symptoms', notesLabel: 'Notes', notesPlaceholder: 'Describe appetite, movement, discharges or herd pattern...', assessing: 'Assessing...', evaluateBtn: 'Evaluate symptoms', callStateVet: 'Call State Vet:',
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
    bannerTitle: 'Weather and farm map', bannerDesc: 'Review local conditions and choose safer field actions.', detecting: 'Detecting location...', detectLocation: 'Use my location', selectHub: 'Agricultural hub', airTemp: 'Air temperature', humidity: 'Humidity', windSpeed: 'Wind speed', evaporation: 'Evapotranspiration', directivesTitle: 'Field directives', sprayTitle: 'Spray window', irrigationTitle: 'Irrigation guidance',
  },
};

export const ROLE_CONFIG: Record<AccountRole, { allowedTabs: NavTab[] }> = {
  'Home Gardener': { allowedTabs: ['home', 'crop', 'weather-map', 'threats', 'community', 'advisor', 'auth'] },
  'Livestock Keeper': { allowedTabs: ['home', 'livestock', 'weather-map', 'threats', 'community', 'advisor', 'auth'] },
  'Smallholder Farmer': { allowedTabs: ['home', 'crop', 'livestock', 'weather-map', 'threats', 'community', 'advisor', 'auth'] },
  'Agricultural Extension Officer': { allowedTabs: ['home', 'crop', 'livestock', 'weather-map', 'threats', 'community', 'advisor', 'auth'] },
};

export const TRANSLATIONS: Record<AppLanguage, typeof english> = {
  English: english,
  isiZulu: english,
  isiXhosa: english,
  Afrikaans: english,
  Sesotho: english,
};
