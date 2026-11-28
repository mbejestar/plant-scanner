import React, { useState, useRef } from 'react';
import { 
  ShieldAlert, 
  AlertTriangle, 
  Camera, 
  PhoneCall, 
  CheckCircle2, 
  Thermometer, 
  RefreshCw, 
  Activity, 
  Info,
  Lock,
  Layers,
  HeartPulse,
  ChevronRight
} from 'lucide-react';
import { SouthAfricanProvince, LivestockTriageResult, AppLanguage } from '../types';
import { COMMON_LIVESTOCK, DEMO_SAMPLE_CASES, STATE_VET_CONTACTS } from '../data/saAgriData';
import { TRANSLATIONS } from '../i18n/translations';

interface LivestockTriageProps {
  province: SouthAfricanProvince;
  language: AppLanguage;
  lowDataMode: boolean;
  onOpenVetDirectory: () => void;
}

export const LivestockTriage: React.FC<LivestockTriageProps> = ({
  province,
  language,
  lowDataMode,
  onOpenVetDirectory,
}) => {
  const t = TRANSLATIONS[language];
  const [species, setSpecies] = useState('Bonsmara / Nguni / Brahman Cattle');
  const [symptoms, setSymptoms] = useState('');
  const [temperature, setTemperature] = useState('');
  const [durationDays, setDurationDays] = useState('2');
  const [herdSize, setHerdSize] = useState('25');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<LivestockTriageResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const quickSymptoms = [
    'Foamy/stringy mouth salivation',
    'Blisters or ulcers on tongue/hooves',
    'Reluctance to stand or severe lameness',
    'Body temperature > 40.0°C (High Fever)',
    'Sudden unexplained mortality',
    'Nervous twitching / high-stepping gait',
    'Blue-purple discoloration on skin/ears',
    'Facial swelling / eye discharge',
    'Loss of appetite & stopped rumination',
  ];

  const handleToggleSymptom = (symptomText: string) => {
    if (symptoms.includes(symptomText)) {
      setSymptoms(symptoms.replace(symptomText, '').replace(/,\s*,/g, ',').trim());
    } else {
      setSymptoms(symptoms ? `${symptoms}, ${symptomText}` : symptomText);
    }
  };

  const handleSelectSample = (sampleId: string) => {
    const sample = DEMO_SAMPLE_CASES.find((s) => s.id === sampleId);
    if (!sample) return;
    setSpecies(sample.cropOrAnimal);
    setSymptoms(sample.plantPartOrSymptoms);
    setImagePreview(null);
    setImageBase64(null);
  };

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxDim = lowDataMode ? 720 : 1200;
        let width = img.width;
        let height = img.height;

        if (width > height && width > maxDim) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else if (height > maxDim) {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/jpeg', lowDataMode ? 0.65 : 0.85);
          setImagePreview(compressed);
          setImageBase64(compressed);
        }
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleTriage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!species && !symptoms && !imageBase64) return;

    setIsLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/triage-livestock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          species,
          symptoms,
          temperature,
          durationDays,
          herdSize,
          province,
          language,
          imageBase64: imageBase64 || undefined,
          mimeType: 'image/jpeg',
        }),
      });

      if (!response.ok) {
        throw new Error('Triage request failed');
      }

      const data: LivestockTriageResult = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const livestockSamples = DEMO_SAMPLE_CASES.filter((s) => s.type === 'livestock');
  const matchedStateVet = STATE_VET_CONTACTS.find((v) => v.province === province) || STATE_VET_CONTACTS[0];

  return (
    <div className="space-y-6">
      {/* Intro Banner */}
      <div className="bg-stone-900 text-white p-5 rounded-2xl border border-stone-800">
        <div className="max-w-2xl">
          <h2 className="text-xl sm:text-2xl font-bold">
            {t.livestock.bannerTitle}
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 mt-1.5 leading-relaxed">
            {t.livestock.bannerDesc}
          </p>
        </div>
      </div>

      {/* Quick SA Field Samples */}
      <div className="bg-white p-4 rounded-xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <span className="text-xs font-bold text-stone-800">
          {t.livestock.quickExamples}
        </span>
        <div className="flex flex-wrap gap-2">
          {livestockSamples.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => handleSelectSample(sample.id)}
              className="px-3 py-1.5 rounded-lg border border-stone-200 hover:border-emerald-700 hover:bg-emerald-50/50 text-xs font-medium text-stone-800 transition-colors cursor-pointer"
            >
              {sample.title}
            </button>
          ))}
        </div>
      </div>

      {/* Livestock Intake Form */}
      <form onSubmit={handleTriage} className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Photo Upload Area */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-stone-800 uppercase tracking-wide">
              {t.livestock.uploadLabel}
            </label>

            <div
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[190px] ${
                imagePreview
                  ? 'border-emerald-600 bg-emerald-50/20'
                  : 'border-stone-300 hover:border-emerald-700 bg-stone-50'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleImageUpload(e.target.files[0]);
                  }
                }}
              />

              {imagePreview ? (
                <div className="space-y-2 w-full">
                  <div className="relative inline-block max-h-40 rounded-lg overflow-hidden border border-stone-200">
                    <img
                      src={imagePreview}
                      alt="Livestock visual inspection"
                      className="max-h-40 object-contain mx-auto"
                    />
                  </div>
                  <div className="text-xs text-stone-600 font-medium">
                    Photo attached. Tap to change.
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                    <Camera className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-stone-800 block">
                      Take Photo or Tap to Upload
                    </span>
                    <span className="text-[11px] text-stone-500 block mt-0.5">
                      Clear shot of affected area (oral cavity, feet, skin, eyes)
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Species & Vital Signs */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-stone-800 mb-1">
                {t.livestock.speciesLabel}
              </label>
              <select
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
              >
                {COMMON_LIVESTOCK.map((a) => (
                  <option key={a.name} value={a.name}>
                    {a.name} ({a.type})
                  </option>
                ))}
                <option value="Equine / Working Horses & Donkeys">Working Donkeys / Horses</option>
                <option value="Other Livestock">Other Species</option>
              </select>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">
                  {t.livestock.tempLabel}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.1"
                    placeholder="e.g. 39.5"
                    value={temperature}
                    onChange={(e) => setTemperature(e.target.value)}
                    className="w-full px-2.5 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                  <Thermometer className="w-3.5 h-3.5 text-stone-400 absolute right-2.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">
                  {t.livestock.durationLabel}
                </label>
                <input
                  type="number"
                  min="1"
                  value={durationDays}
                  onChange={(e) => setDurationDays(e.target.value)}
                  className="w-full px-2.5 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">
                  {t.livestock.herdLabel}
                </label>
                <input
                  type="number"
                  min="1"
                  value={herdSize}
                  onChange={(e) => setHerdSize(e.target.value)}
                  className="w-full px-2.5 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
            </div>

            <div className="p-2.5 bg-stone-50 rounded-xl border border-stone-200 text-[11px] text-stone-600 space-y-0.5">
              <span className="font-semibold text-stone-800 block">Normal Rectal Temperatures:</span>
              <p>Cattle: 38.5°C – 39.5°C · Sheep/Goats: 38.5°C – 40.0°C · Pigs: 38.5°C – 39.5°C</p>
            </div>
          </div>
        </div>

        {/* Symptoms checklist buttons */}
        <div>
          <label className="block text-xs font-bold text-stone-800 uppercase tracking-wide mb-2">
            {t.livestock.quickSymptomsLabel}
          </label>
          <div className="flex flex-wrap gap-1.5">
            {quickSymptoms.map((sym) => {
              const isSelected = symptoms.includes(sym);
              return (
                <button
                  key={sym}
                  type="button"
                  onClick={() => handleToggleSymptom(sym)}
                  className={`px-2.5 py-1 text-xs rounded-lg border transition-all ${
                    isSelected
                      ? 'bg-amber-100 text-amber-900 border-amber-300 font-semibold'
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {sym}
                </button>
              );
            })}
          </div>
        </div>

        {/* Additional details textarea */}
        <div>
          <label className="block text-xs font-bold text-stone-800 mb-1">
            {t.livestock.notesLabel}
          </label>
          <textarea
            rows={2}
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder={t.livestock.notesPlaceholder}
            className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700 resize-none"
          />
        </div>

        {/* Action Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-stone-100">
          <div className="text-xs text-stone-500">
            {t.auth.provinceLabel}: <strong>{province}</strong>
          </div>

          <button
            type="submit"
            disabled={isLoading || (!species && !symptoms && !imageBase64)}
            className="w-full sm:w-auto px-6 py-2.5 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-xs flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>{t.livestock.assessing}</span>
              </>
            ) : (
              <>
                <Activity className="w-4 h-4" />
                <span>{t.livestock.evaluateBtn}</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Triage Results Display */}
      {result && (
        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
          {/* Urgency Status Banner */}
          <div className={`p-5 text-white flex flex-wrap items-center justify-between gap-3 ${
            result.isControlledNotifiableDisease 
              ? 'bg-red-950 border-b border-red-800' 
              : 'bg-emerald-950 border-b border-emerald-800'
          }`}>
            <div>
              <div className="flex items-center gap-2 text-xs mb-1">
                {result.isControlledNotifiableDisease ? (
                  <span className="font-bold text-red-300 text-xs">
                    Controlled / Notifiable Suspect
                  </span>
                ) : (
                  <span className="font-bold text-emerald-300 text-xs">
                    Supportive Clinical Triage
                  </span>
                )}
                <span>·</span>
                <span className="text-stone-300">Act 35 of 1984 Mandate</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold">
                {result.possibleCondition}
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 italic">{result.scientificName}</p>
            </div>

            <div className="text-right">
              <span className="text-xs text-stone-300 block">Triage Level</span>
              <span className={`text-base font-bold ${
                result.isControlledNotifiableDisease ? 'text-red-300' : 'text-emerald-300'
              }`}>
                {result.urgencyBadge}
              </span>
            </div>
          </div>

          <div className="p-5 space-y-6">
            {/* Official Legal Disclaimer on Confirmation */}
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1">
              <div className="flex items-center gap-2 font-bold text-amber-900">
                <AlertTriangle className="w-4 h-4 text-amber-700" />
                Official South African Regulatory Notice
              </div>
              <p className="leading-relaxed text-stone-700">
                {result.officialDisclaimer}
              </p>
            </div>

            {/* Mandatory Biosecurity & Isolation Protocol */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wide flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-red-600" />
                  Immediate Kraal & Herd Biosecurity Checklist
                </h4>
                {result.isControlledNotifiableDisease && (
                  <span className="text-[11px] font-bold text-red-700">HALT ALL ANIMAL MOVEMENTS</span>
                )}
              </div>

              <div className="space-y-2">
                {result.biosecurityChecklist.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs flex items-start gap-2.5"
                  >
                    <span className="w-5 h-5 rounded-full bg-stone-200 text-stone-800 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-stone-800 leading-relaxed font-medium">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* State Vet Referral Action Card */}
            <div className="p-4 bg-red-50/80 rounded-xl border border-red-200 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-red-900 block">
                    Designated State Authority
                  </span>
                  <h4 className="font-bold text-stone-900 text-sm">
                    {result.stateVeterinaryReferral.office || matchedStateVet.directorate}
                  </h4>
                  <p className="text-xs text-stone-600 mt-0.5">
                    {result.stateVeterinaryReferral.actionRequired}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={`tel:${result.stateVeterinaryReferral.telephone.replace(/\D/g, '') || '0800029999'}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-red-700 hover:bg-red-800 text-white font-bold text-xs rounded-lg transition-colors shadow-xs"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  {t.livestock.callStateVet} {result.stateVeterinaryReferral.telephone}
                </a>

                <button
                  type="button"
                  onClick={onOpenVetDirectory}
                  className="px-3 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 font-semibold text-xs rounded-lg transition-colors"
                >
                  {t.livestock.viewAllVets}
                </button>
              </div>
            </div>

            {/* Continuous Vital Signs Monitoring */}
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-600 flex items-start gap-2">
              <Info className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-stone-800">Observation Protocol:</strong>{' '}
                {result.monitoringAdvice}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
