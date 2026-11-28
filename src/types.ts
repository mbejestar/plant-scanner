export type SouthAfricanProvince =
  | 'All South Africa'
  | 'Eastern Cape'
  | 'Free State'
  | 'Gauteng'
  | 'KwaZulu-Natal'
  | 'Limpopo'
  | 'Mpumalanga'
  | 'Northern Cape'
  | 'North West'
  | 'Western Cape';

export type AppLanguage = 'English' | 'isiZulu' | 'isiXhosa' | 'Afrikaans' | 'Sesotho';

export type AccountRole =
  | 'Home Gardener'
  | 'Livestock Keeper'
  | 'Smallholder Farmer'
  | 'Agricultural Extension Officer';

export type FarmingType =
  | 'Home Garden & Vegetables'
  | 'Smallholder Crops'
  | 'Livestock & Poultry'
  | 'Mixed Farming & Garden'
  | 'Extension Advisory';

export type NavTab = 'home' | 'crop' | 'livestock' | 'weather-map' | 'threats' | 'community' | 'advisor' | 'auth';

export interface UserProfile {
  id: string;
  fullName: string;
  username?: string;
  email?: string;
  phoneNumber?: string;
  farmName?: string;
  province: SouthAfricanProvince;
  accountRole: AccountRole;
  farmingType: FarmingType;
}

export interface SampleAccountPreset {
  id: string;
  fullName: string;
  description?: string;
  username?: string;
  email?: string;
  farmName: string;
  province: SouthAfricanProvince;
  accountRole: AccountRole;
  farmingType: FarmingType;
}

export interface CommunityComment {
  id: string;
  author: string;
  text: string;
  timestamp: string;
}

export interface CommunityPost {
  id: string;
  author: string;
  location: string;
  category: string;
  cropOrAnimal: string;
  content: string;
  tips: string[];
  likes: number;
  timestamp: string;
  verifiedTag?: string;
  comments: CommunityComment[];
}

export interface CropScreeningResult {
  category: string;
  conditionName: string;
  scientificName: string;
  confidence: number;
  urgencyLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
  immediateActionSteps: string[];
  weatherClarificationNotice: string;
  referralGuidance: {
    institution: string;
    role: string;
    emergencyContact: string;
  };
}

export interface LivestockTriageResult {
  possibleCondition: string;
  scientificName: string;
  urgencyBadge: string;
  isControlledNotifiableDisease: boolean;
  officialDisclaimer: string;
  biosecurityChecklist: string[];
  stateVeterinaryReferral: {
    office: string;
    actionRequired: string;
    telephone: string;
  };
  monitoringAdvice: string;
}

export interface ThreatAlert {
  id: string;
  province: SouthAfricanProvince;
  category: 'Weather' | 'Pest' | 'Disease' | 'Animal Health';
  severity: 'low' | 'moderate' | 'high' | 'critical';
  date: string;
  title: string;
  summary: string;
  verifiedBy: string;
  farmerActionNotice: string;
  recommendedActions: string[];
}

export interface HourlyForecast {
  time: string;
  temperature: number;
  temp: number;
  condition: string;
  windSpeed: number;
  rainProb: number;
}

export interface WeatherReport {
  locationName: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  dewPoint: number;
  windSpeedKmH: number;
  windDirection: string;
  evapotranspirationMmDay: number;
  uvIndex: number;
  sprayCondition: 'OPTIMAL' | 'CAUTION' | 'AVOID';
  sprayAdvice: string;
  irrigationAdvice: string;
  pathogenRiskAdvice: string;
  hourlyForecast: HourlyForecast[];
}
