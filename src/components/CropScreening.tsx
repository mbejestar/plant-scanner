import React, { useState, useRef } from 'react';
import {
  Camera,
  Sprout,
  CheckCircle2,
  Share2,
  RefreshCw,
  CloudSun,
  Check,
  ExternalLink,
  Cpu,
  PhoneCall,
} from 'lucide-react';
import { SouthAfricanProvince, CropScreeningResult, AppLanguage } from '../types';
import { COMMON_CROPS } from '../data/saAgriData';
import { TRANSLATIONS } from '../i18n/translations';

interface CropScreeningProps {
  province: SouthAfricanProvince;
  language: AppLanguage;
  lowDataMode: boolean;
}

const STREAMLIT_ML_APP_URL = 'https://agriguardml-auhxxucfaahyr9fqbdd7sj.streamlit.app/';
const STREAMLIT_ML_EMBED_URL = `${STREAMLIT_ML_APP_URL}?embed=true`;

export const CropScreening: React.FC<CropScreeningProps> = ({
  province,
  language,
  lowDataMode,
}) => {
  const t = TRANSLATIONS[language];
  const [cameraMode, setCameraMode] = useState<'ml-scanner' | 'ai-advisor'>('ml-scanner');

  // Camera & Symptom Screening state
  const [cropType, setCropType] = useState('White Maize (Mahlako / Mmidi)');
  const [plantPart, setPlantPart] = useState('Leaves & Whorl');
  const [symptoms, setSymptoms] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<CropScreeningResult | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});
  const [copySuccess, setCopySuccess] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleAnalyze = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!cropType && !symptoms && !imageBase64) return;

    setIsLoading(true);
    setResult(null);
    setCompletedSteps({});

    try {
      const response = await fetch('/api/screen-crop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cropType,
          plantPart,
          symptoms,
          province,
          language,
          imageBase64: imageBase64 || undefined,
          mimeType: 'image/jpeg',
        }),
      });

      if (!response.ok) {
        throw new Error('Screening failed');
      }

      const data: CropScreeningResult = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleStep = (idx: number) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const shareSummary = () => {
    if (!result) return;
    const text = `AgriGuard SA Crop Diagnosis (${province}):
Crop: ${cropType}
Diagnosis: ${result.conditionName} (${result.scientificName})
Confidence: ${result.confidence}% · Urgency: ${result.urgencyLevel}
Referral: ${result.referralGuidance.institution} (${result.referralGuidance.emergencyContact})`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 3000);
    }
  };

  return (
    <div className="space-y-5">
      {/* Camera Mode Switcher */}
      <div className="bg-white p-3 rounded-2xl border border-stone-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 p-1 bg-stone-100 rounded-xl">
          <button
            type="button"
            onClick={() => setCameraMode('ml-scanner')}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
              cameraMode === 'ml-scanner'
                ? 'bg-emerald-900 text-white shadow-xs'
                : 'text-stone-700 hover:text-stone-900'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>{t.crop.mlScannerMode}</span>
          </button>

          <button
            type="button"
            onClick={() => setCameraMode('ai-advisor')}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
              cameraMode === 'ai-advisor'
                ? 'bg-emerald-900 text-white shadow-xs'
                : 'text-stone-700 hover:text-stone-900'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>{t.crop.cameraGuideMode}</span>
          </button>
        </div>

        {cameraMode === 'ml-scanner' ? (
          <a
            href={STREAMLIT_ML_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 text-xs font-semibold text-stone-700 hover:text-emerald-900 bg-stone-50 hover:bg-stone-100 border border-stone-200 rounded-xl flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <span>{t.crop.openNewTab}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <span className="text-xs text-stone-500 px-1">
            {t.auth.provinceLabel}: <strong className="text-stone-800">{province}</strong>
          </span>
        )}
      </div>

      {/* Mode 1: Embedded Live Streamlit ML Leaf Disease Scanner */}
      {cameraMode === 'ml-scanner' && (
        <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
          <div className="px-5 py-3.5 border-b border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-stone-50">
            <div>
              <h2 className="text-sm sm:text-base font-bold text-stone-900">
                {t.crop.scannerTitle}
              </h2>
              <p className="text-xs text-stone-600">
                {t.crop.scannerDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCameraMode('ai-advisor')}
              className="text-xs font-semibold text-emerald-800 hover:text-emerald-950 underline underline-offset-2 self-start sm:self-center cursor-pointer"
            >
              {t.crop.needTreatmentLink}
            </button>
          </div>

          <iframe
            src={STREAMLIT_ML_EMBED_URL}
            title="AgriGuard Plant Disease Scanner"
            allow="camera; microphone; clipboard-read; clipboard-write"
            className="w-full h-[680px] sm:h-[720px] border-0 bg-white"
          />
        </div>
      )}

      {/* Mode 2: Native Camera Photo Upload & Agronomic Treatment Screening */}
      {cameraMode === 'ai-advisor' && (
        <>
          <form
            onSubmit={handleAnalyze}
            className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Camera / Photo Upload Area */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-stone-800">
                  {t.crop.uploadLabel}
                </label>

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[200px] ${
                    imagePreview
                      ? 'border-emerald-700 bg-emerald-50/20'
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
                      <div className="relative inline-block max-h-44 rounded-lg overflow-hidden border border-stone-200">
                        <img
                          src={imagePreview}
                          alt="Crop symptom preview"
                          className="max-h-44 object-contain mx-auto"
                        />
                      </div>
                      <div className="text-xs text-stone-600 font-medium">
                        Photo attached. Tap to retake or change.
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="w-12 h-12 rounded-full bg-stone-100 text-emerald-800 flex items-center justify-center mx-auto">
                        <Camera className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-stone-800 block">
                          {t.crop.tapUpload}
                        </span>
                        <span className="text-[11px] text-stone-500 block mt-0.5">
                          {t.crop.uploadHint}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {lowDataMode && (
                  <p className="text-[11px] text-stone-500">
                    Low-data mode active: compresses images locally before upload.
                  </p>
                )}
              </div>

              {/* Crop, Plant Part, Symptoms */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-stone-800 mb-1">
                    {t.crop.cropPlantLabel}
                  </label>
                  <select
                    value={cropType}
                    onChange={(e) => setCropType(e.target.value)}
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  >
                    {COMMON_CROPS.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name} ({c.category})
                      </option>
                    ))}
                    <option value="Tomato">Tomato</option>
                    <option value="Potato">Potato</option>
                    <option value="Apple">Apple</option>
                    <option value="Grape">Grape</option>
                    <option value="Bell Pepper">Bell Pepper</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-800 mb-1">
                    {t.crop.partLabel}
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {['Leaves & Whorl', 'Stem & Stalk', 'Fruit / Cob', 'Root Zone', 'Entire Canopy'].map((part) => (
                      <button
                        key={part}
                        type="button"
                        onClick={() => setPlantPart(part)}
                        className={`px-2 py-2 text-xs font-medium rounded-lg border transition-all text-center ${
                          plantPart === part
                            ? 'bg-emerald-900 text-white border-emerald-900'
                            : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                        }`}
                      >
                        {part}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-800 mb-1">
                    {t.crop.symptomsLabel}
                  </label>
                  <textarea
                    rows={3}
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder={t.crop.symptomsPlaceholder}
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700 resize-none"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end border-t border-stone-100">
              <button
                type="submit"
                disabled={isLoading || (!cropType && !symptoms && !imageBase64)}
                className="w-full sm:w-auto px-6 py-2.5 bg-emerald-900 hover:bg-emerald-950 disabled:opacity-50 text-white text-xs sm:text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>{t.crop.analyzing}</span>
                  </>
                ) : (
                  <>
                    <Sprout className="w-4 h-4" />
                    <span>{t.crop.runScreening}</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {result && (
            <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
              {/* Result Header */}
              <div className="p-5 border-b border-stone-200 bg-stone-50 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs text-stone-500 mb-1">
                    <span className="font-semibold text-emerald-900">{result.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>Urgency: {result.urgencyLevel}</span>
                  </div>
                  <h3 className="text-xl font-bold text-stone-900">{result.conditionName}</h3>
                  <p className="text-xs sm:text-sm italic text-stone-600">{result.scientificName}</p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-stone-200 text-center min-w-[100px]">
                  <span className="text-[11px] font-medium text-stone-500 block">Confidence</span>
                  <span className="text-2xl font-bold text-emerald-900 tabular-nums">
                    {result.confidence}%
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-5">
                {/* Action Steps */}
                <div>
                  <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-800" />
                    {t.crop.actionsHeading}
                  </h4>
                  <div className="space-y-2">
                    {result.immediateActionSteps.map((step, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => toggleStep(idx)}
                        className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3 ${
                          completedSteps[idx]
                            ? 'bg-emerald-50/70 border-emerald-300 text-stone-500 line-through'
                            : 'bg-white border-stone-200 hover:border-emerald-700 text-stone-800'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center shrink-0 border ${
                            completedSteps[idx]
                              ? 'bg-emerald-800 border-emerald-800 text-white'
                              : 'border-stone-400 bg-white'
                          }`}
                        >
                          {completedSteps[idx] && <Check className="w-3 h-3" />}
                        </div>
                        <span className="text-xs leading-relaxed">{step}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Weather Advisory */}
                <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-700 space-y-1">
                  <div className="font-bold text-stone-900 flex items-center gap-1.5">
                    <CloudSun className="w-3.5 h-3.5 text-amber-700" />
                    {t.crop.climateHeading}
                  </div>
                  <p className="leading-relaxed">{result.weatherClarificationNotice}</p>
                </div>

                {/* Referral Card */}
                <div className="p-4 bg-stone-100 rounded-xl border border-stone-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <p className="font-bold text-stone-900">{result.referralGuidance.institution}</p>
                    <p className="text-stone-600 text-[11px] mt-0.5">{result.referralGuidance.role}</p>
                  </div>

                  <a
                    href={`tel:${result.referralGuidance.emergencyContact.replace(/\D/g, '') || '0800029999'}`}
                    className="px-3.5 py-2 bg-emerald-900 text-white font-semibold rounded-lg hover:bg-emerald-950 transition-colors flex items-center gap-1.5 shrink-0"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>{result.referralGuidance.emergencyContact}</span>
                  </a>
                </div>

                {/* Share Action */}
                <div className="flex justify-end pt-2 border-t border-stone-100 text-xs">
                  <button
                    type="button"
                    onClick={shareSummary}
                    className="px-4 py-2 font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{copySuccess ? t.crop.copied : t.crop.copySummary}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
