import { SouthAfricanProvince } from '../types';

export const SA_PROVINCES: SouthAfricanProvince[] = [
  'All South Africa',
  'Eastern Cape',
  'Free State',
  'Gauteng',
  'KwaZulu-Natal',
  'Limpopo',
  'Mpumalanga',
  'Northern Cape',
  'North West',
  'Western Cape',
];

export const COMMON_CROPS = [
  'White Maize (Mahlako / Mmidi)',
  'Yellow Maize',
  'Tomatoes',
  'Spinach',
  'Cabbage',
  'Potatoes',
  'Sunflower',
  'Citrus',
  'Sugarcane',
  'Wheat',
];

export const COMMON_LIVESTOCK = [
  'Bonsmara / Nguni / Brahman Cattle',
  'Dairy Cattle',
  'Sheep',
  'Goats',
  'Backyard Chickens',
  'Commercial Poultry',
  'Pigs',
];

export interface DemoSampleCase {
  id: string;
  type: 'crop' | 'livestock';
  title: string;
  cropOrAnimal: string;
  plantPartOrSymptoms: string;
}

export const DEMO_SAMPLE_CASES: DemoSampleCase[] = [
  { id: 'crop-maize', type: 'crop', title: 'Maize whorl damage', cropOrAnimal: 'White Maize', plantPartOrSymptoms: 'Leaves and whorl, irregular holes and frass' },
  { id: 'crop-tomato', type: 'crop', title: 'Tomato leaf spotting', cropOrAnimal: 'Tomatoes', plantPartOrSymptoms: 'Yellow halos and brown leaf spots' },
  { id: 'livestock-mouth', type: 'livestock', title: 'Possible oral lesions', cropOrAnimal: 'Cattle', plantPartOrSymptoms: 'Foamy mouth salivation, blisters or ulcers on tongue/hooves' },
  { id: 'livestock-fever', type: 'livestock', title: 'Sudden fever', cropOrAnimal: 'Sheep', plantPartOrSymptoms: 'High fever, loss of appetite and reluctance to move' },
];

export const STATE_VET_CONTACTS = [
  { province: 'Eastern Cape', directorate: 'Eastern Cape State Veterinary Services', address: 'Provincial agriculture office; verify the nearest district office before travel', phone: '0800 029 999' },
  { province: 'Free State', directorate: 'Free State State Veterinary Services', address: 'Provincial agriculture office; verify the nearest district office before travel', phone: '0800 029 999' },
  { province: 'Gauteng', directorate: 'Gauteng State Veterinary Services', address: 'Provincial agriculture office; verify the nearest district office before travel', phone: '0800 029 999' },
  { province: 'KwaZulu-Natal', directorate: 'KwaZulu-Natal State Veterinary Services', address: 'Provincial agriculture office; verify the nearest district office before travel', phone: '0800 029 999' },
  { province: 'Limpopo', directorate: 'Limpopo State Veterinary Services', address: 'Provincial agriculture office; verify the nearest district office before travel', phone: '0800 029 999' },
  { province: 'Mpumalanga', directorate: 'Mpumalanga State Veterinary Services', address: 'Provincial agriculture office; verify the nearest district office before travel', phone: '0800 029 999' },
  { province: 'Northern Cape', directorate: 'Northern Cape State Veterinary Services', address: 'Provincial agriculture office; verify the nearest district office before travel', phone: '0800 029 999' },
  { province: 'North West', directorate: 'North West State Veterinary Services', address: 'Provincial agriculture office; verify the nearest district office before travel', phone: '0800 029 999' },
  { province: 'Western Cape', directorate: 'Western Cape State Veterinary Services', address: 'Provincial agriculture office; verify the nearest district office before travel', phone: '0800 029 999' },
];
