import 'dotenv/config';
import express from 'express';
import { createServer } from 'http';
import { randomUUID, scryptSync, timingSafeEqual } from 'crypto';
import path from 'path';
import fs from 'fs';

const app = express();
const httpServer = createServer(app);
const port = Number(process.env.PORT || 3000);

app.use(express.json({ limit: '12mb' }));

interface DemoUser {
  id: string;
  fullName: string;
  username?: string;
  email?: string;
  phoneNumber?: string;
  farmName: string;
  province: string;
  accountRole: 'Home Gardener' | 'Livestock Keeper' | 'Smallholder Farmer' | 'Agricultural Extension Officer';
  farmingType: string;
  passwordHash: string;
}

const hashPassword = (password: string) => scryptSync(password, 'agriguard-sa', 32).toString('hex');
const verifyPassword = (password: string, hash: string) => {
  const actual = scryptSync(password, 'agriguard-sa', 32);
  const expected = Buffer.from(hash, 'hex');
  return actual.length === expected.length && timingSafeEqual(actual, expected);
};

const users = new Map<string, DemoUser>();
const sessions = new Map<string, string>();
const otpCodes = new Map<string, { code: string; expiresAt: number }>();

const demoPresets = [
  { id: 'gardener', fullName: 'Lindiwe Ndlovu', username: 'lindiwe.ndlovu', email: 'lindiwe@example.org', farmName: 'Backyard Veg Garden', province: 'Limpopo', accountRole: 'Home Gardener' as const, farmingType: 'Home Garden & Vegetables' },
  { id: 'livestock', fullName: 'Nomsa Khumalo', username: 'nomsa.khumo', email: 'nomsa@example.org', farmName: 'Khumalo Poultry & Goats', province: 'KwaZulu-Natal', accountRole: 'Livestock Keeper' as const, farmingType: 'Livestock & Poultry' },
  { id: 'smallholder', fullName: 'Sipho Mokoena', username: 'sipho.mokoena', email: 'sipho@example.org', farmName: 'Mokoena Family Farm', province: 'Free State', accountRole: 'Smallholder Farmer' as const, farmingType: 'Mixed Farming & Garden' },
  { id: 'extension', fullName: 'Thandiwe Jacobs', username: 'thandi.extension', email: 'extension@example.org', farmName: 'Regional Extension Office', province: 'Western Cape', accountRole: 'Agricultural Extension Officer' as const, farmingType: 'Extension Advisory' },
];

for (const preset of demoPresets) {
  users.set(preset.email, { ...preset, passwordHash: hashPassword('AgriGuard123!') });
  users.set(preset.username, { ...preset, passwordHash: hashPassword('AgriGuard123!') });
}

const publicUser = (user: DemoUser) => ({
  id: user.id,
  fullName: user.fullName,
  username: user.username,
  email: user.email,
  phoneNumber: user.phoneNumber,
  farmName: user.farmName,
  province: user.province,
  accountRole: user.accountRole,
  farmingType: user.farmingType,
});

app.get('/api/auth/sample-accounts', (_req, res) => {
  res.json(demoPresets);
});

app.post('/api/auth/login', (req, res) => {
  const identifier = String(req.body?.identifier || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  const user = users.get(identifier);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Invalid identifier or password.' });
  }
  const token = randomUUID();
  sessions.set(token, user.id);
  res.json({ user: publicUser(user), token });
});

app.post('/api/auth/register', (req, res) => {
  const fullName = String(req.body?.fullName || '').trim();
  const email = String(req.body?.email || '').trim().toLowerCase();
  const username = String(req.body?.username || '').trim().toLowerCase() || undefined;
  const password = String(req.body?.password || '');
  if (!fullName || !email || password.length < 8) {
    return res.status(400).json({ error: 'Provide a name, email and a password of at least 8 characters.' });
  }
  if (users.has(email) || (username && users.has(username))) {
    return res.status(409).json({ error: 'An account already exists for these details.' });
  }
  const user: DemoUser = {
    id: randomUUID(), fullName, email, username,
    phoneNumber: String(req.body?.phoneNumber || '').trim() || undefined,
    farmName: String(req.body?.farmName || '').trim() || 'South African Grower',
    province: String(req.body?.province || 'Limpopo'),
    accountRole: req.body?.accountRole || 'Home Gardener',
    farmingType: String(req.body?.farmingType || 'Mixed Farming & Garden'),
    passwordHash: hashPassword(password),
  };
  users.set(email, user);
  if (username) users.set(username, user);
  const token = randomUUID();
  sessions.set(token, user.id);
  res.status(201).json({ user: publicUser(user), token });
});

app.post('/api/auth/send-otp', (req, res) => {
  const phoneNumber = String(req.body?.phoneNumber || '').trim();
  if (!phoneNumber) return res.status(400).json({ error: 'Mobile number is required.' });
  const code = String(Math.floor(100000 + Math.random() * 900000));
  otpCodes.set(phoneNumber, { code, expiresAt: Date.now() + 10 * 60 * 1000 });
  res.json({ message: process.env.NODE_ENV === 'production' ? 'A verification code has been sent.' : `Demo OTP: ${code}` });
});

app.post('/api/auth/verify-otp', (req, res) => {
  const phoneNumber = String(req.body?.phoneNumber || '').trim();
  const code = String(req.body?.code || '').trim();
  const otp = otpCodes.get(phoneNumber);
  if (!otp || otp.expiresAt < Date.now() || otp.code !== code) {
    return res.status(401).json({ error: 'Invalid or expired verification code.' });
  }
  const user: DemoUser = {
    id: randomUUID(), fullName: `Grower ${phoneNumber.slice(-4)}`,
    phoneNumber, farmName: 'Mobile Grower', province: String(req.body?.province || 'Limpopo'),
    accountRole: req.body?.accountRole || 'Smallholder Farmer', farmingType: 'Mixed Farming & Garden',
    passwordHash: hashPassword(randomUUID()),
  };
  users.set(phoneNumber, user);
  otpCodes.delete(phoneNumber);
  const token = randomUUID();
  sessions.set(token, user.id);
  res.json({ user: publicUser(user), token });
});

app.post('/api/auth/logout', (req, res) => {
  const auth = req.headers.authorization || '';
  const token = auth.replace(/^Bearer\s+/i, '');
  sessions.delete(token);
  res.json({ ok: true });
});

let posts: any[] = [
  { id: 'post-1', author: 'Sipho Mokoena', location: 'Free State', category: 'Pest Scouting', cropOrAnimal: 'White maize', content: 'After heavy rain, I check at least ten plants per zone for fresh whorl damage before deciding whether to escalate.', tips: ['Scout early morning', 'Record damage by GPS or field block'], likes: 12, timestamp: 'Today', verifiedTag: 'Grower tip', comments: [] },
  { id: 'post-2', author: 'Nomsa Khumalo', location: 'KwaZulu-Natal', category: 'Livestock Care', cropOrAnimal: 'Backyard chickens', content: 'We isolate birds with unusual discharge and improve ventilation without delaying a State Vet call for reportable signs.', tips: ['Use separate equipment', 'Keep a simple illness log'], likes: 9, timestamp: 'Yesterday', comments: [] },
];

app.get('/api/community-feed', (_req, res) => res.json(posts));
app.post('/api/community-feed', (req, res) => {
  const post = { id: randomUUID(), author: String(req.body?.author || 'Local Grower'), location: String(req.body?.location || 'South Africa'), category: String(req.body?.category || 'Crop Management'), cropOrAnimal: String(req.body?.cropOrAnimal || 'Garden & Small Plot'), content: String(req.body?.content || '').trim(), tips: Array.isArray(req.body?.tips) ? req.body.tips : [], likes: 0, timestamp: 'Just now', comments: [] };
  if (!post.content) return res.status(400).json({ error: 'Post content is required.' });
  posts = [post, ...posts];
  res.status(201).json(post);
});
app.post('/api/community-feed/:postId/like', (req, res) => {
  const post = posts.find((item) => item.id === req.params.postId);
  if (!post) return res.status(404).json({ error: 'Post not found.' });
  post.likes += 1;
  res.json({ likes: post.likes });
});
app.post('/api/community-feed/:postId/comment', (req, res) => {
  const post = posts.find((item) => item.id === req.params.postId);
  if (!post) return res.status(404).json({ error: 'Post not found.' });
  const comment = { id: randomUUID(), author: String(req.body?.author || 'Local Grower'), text: String(req.body?.text || '').trim(), timestamp: 'Just now' };
  if (!comment.text) return res.status(400).json({ error: 'Comment text is required.' });
  post.comments.push(comment);
  res.status(201).json(comment);
});

app.get('/api/threat-alerts', (req, res) => {
  const province = String(req.query.province || 'All South Africa');
  const alerts = [
    { id: 'heat-1', province, category: 'Weather', severity: 'high', date: 'Live status check', title: 'Heat and evaporation planning', summary: 'Hot conditions can increase evaporation and heat stress. Confirm local forecasts before field action.', verifiedBy: 'Local weather check', farmerActionNotice: 'Delay high-risk spraying and provide heat and shade where appropriate.', recommendedActions: ['Check livestock water', 'Move irrigation to cooler periods', 'Review forecast warnings'] },
    { id: 'pest-1', province, category: 'Pest', severity: 'moderate', date: 'Seasonal advisory', title: 'Scout for seasonal crop pests', summary: 'Seasonal pest pressure varies by crop and province. Use scouting records rather than blanket treatment.', verifiedBy: 'Agricultural extension guidance', farmerActionNotice: 'Inspect representative plants and preserve evidence where a control decision is uncertain.', recommendedActions: ['Scout affected zones', 'Document symptoms', 'Contact an extension officer'] },
  ];
  res.json(alerts);
});

app.get('/api/weather', (req, res) => {
  const province = String(req.query.province || 'Limpopo');
  const lat = Number(req.query.lat || -23.9045);
  const lng = Number(req.query.lng || 29.4688);
  res.json({
    locationName: `${province} agricultural location`, temperature: 27.4, feelsLike: 29.1,
    humidity: 54, dewPoint: 16.8, windSpeedKmH: 14, windDirection: 'NE',
    evapotranspirationMmDay: 4.8, uvIndex: 7, sprayCondition: 'CAUTION',
    sprayAdvice: 'Confirm wind, rainfall and label requirements before any crop treatment.',
    irrigationAdvice: 'Schedule by soil moisture and crop stage rather than temperature alone.',
    pathogenRiskAdvice: 'Scout leaves after humid periods and isolate uncertain disease signs.',
    hourlyForecast: [
      { time: 'Now', temperature: 27.4, temp: 27.4, condition: 'Sunny intervals', windSpeed: 14, rainProb: 10 },
      { time: '+3 hr', temperature: 29.1, temp: 29.1, condition: 'Warm', windSpeed: 16, rainProb: 15 },
      { time: '+6 hr', temperature: 25.8, temp: 25.8, condition: 'Clouding', windSpeed: 12, rainProb: 30 },
      { time: '+9 hr', temperature: 21.4, temp: 21.4, condition: 'Clear', windSpeed: 8, rainProb: 5 },
    ],
  });
});

const geminiReply = async (prompt: string) => {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(key)}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }] }),
  });
  if (!response.ok) return null;
  const data: any = await response.json();
  return data?.candidates?.[0]?.content?.parts?.map((part: any) => part.text).join('\n') || null;
};

app.post('/api/ask-advisor', async (req, res) => {
  const message = String(req.body?.message || '').trim();
  if (!message) return res.status(400).json({ error: 'A question is required.' });
  const reply = await geminiReply(`You are AgriGuard SA agricultural decision support. Reply in ${req.body?.language || 'English'} for ${req.body?.province || 'South Africa'}. Do not diagnose definitively. Include urgent escalation for notifiable animal disease. Question: ${message}`);
  res.json({ reply: reply || 'AgriGuard is in offline advisory mode. Record the crop or animal, symptoms, timing and location, then seek local extension or veterinary advice. For urgent animal disease signs, call 0800 029 999.' });
});

app.post('/api/screen-crop', async (req, res) => {
  const prompt = `Assess crop screening observations for South Africa. Return cautious decision support, not a definitive diagnosis. Crop: ${req.body?.cropType}. Part: ${req.body?.plantPart}. Symptoms: ${req.body?.symptoms}. Province: ${req.body?.province}. Language: ${req.body?.language}.`;
  const reply = await geminiReply(prompt);
  res.json({
    category: 'Screening support', conditionName: reply ? 'Needs field confirmation' : 'Symptom pattern review', scientificName: 'AI-assisted assessment; no laboratory confirmation', confidence: reply ? 55 : 40,
    urgencyLevel: 'Moderate', immediateActionSteps: ['Photograph the problem and new growth', 'Separate affected plants if disease transmission is possible', 'Check extension guidance before chemical control'],
    weatherClarificationNotice: 'Weather and crop stress can resemble disease. Confirm rainfall, temperature and irrigation history.',
    referralGuidance: { institution: 'Nearest agricultural extension office or crop protection specialist', role: 'Confirm diagnosis and suitable registered treatment', emergencyContact: '0800 029 999' },
  });
});

app.post('/api/triage-livestock', async (req, res) => {
  const emergency = /blister|ulcer|salivation|drool|mortality|notifiable/i.test(String(req.body?.symptoms || ''));
  res.json({
    possibleCondition: emergency ? 'Urgent notifiable-disease differential cannot be excluded' : 'Clinical signs require veterinary review', scientificName: 'Triage result; not a diagnosis', urgencyBadge: emergency ? 'CRITICAL - PHONE STATE VET' : 'Prompt veterinary review', isControlledNotifiableDisease: emergency,
    officialDisclaimer: 'AgriGuard does not diagnose animal disease. Avoid movement and use biosecurity measures until officials advise.',
    biosecurityChecklist: ['Stop animal movement', 'Separate affected animals', 'Disinfect hands and shared equipment', 'Record animal, herd and symptom history'],
    stateVeterinaryReferral: { office: 'Provincial State Veterinary Services', actionRequired: 'Phone immediately for urgent signs or suspected notifiable disease.', telephone: '0800 029 999' },
    monitoringAdvice: 'Check temperature, appetite and spread every few hours while awaiting professional guidance.',
  });
});

if (process.env.NODE_ENV === 'production') {
  const distPath = path.resolve(process.cwd(), 'dist');
  if (fs.existsSync(distPath)) app.use(express.static(distPath));
  app.get('*', (_req, res) => {
    const indexPath = path.join(distPath, 'index.html');
    if (fs.existsSync(indexPath)) res.sendFile(indexPath);
    else res.status(404).send('Build the app with npm run build.');
  });
} else {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({ server: { middlewareMode: true }, appType: 'spa' });
  app.use(vite.middlewares);
}

httpServer.listen(port, '0.0.0.0', () => {
  console.log(`AgriGuard SA listening at http://localhost:${port}`);
});
