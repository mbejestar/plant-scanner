import React from 'react';
import { X, CloudSun, ShieldAlert, Sparkles, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

interface ScopeClarificationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ScopeClarificationModal: React.FC<ScopeClarificationModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-stone-200 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-xs px-6 py-4 border-b border-stone-200 flex items-center justify-between z-10">
          <div>
            <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              <CloudSun className="w-5 h-5 text-amber-600" />
              AgriGuard SA: Purpose & Boundaries Guide
            </h2>
            <p className="text-xs text-stone-500">Transparent advisory on capabilities, weather limits & scouting timing</p>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-100 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 text-sm text-stone-700">
          {/* Question 1: Weather Conditions Boundary */}
          <div className="p-4 bg-amber-50/70 rounded-xl border border-amber-200/80 space-y-3">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-amber-100 text-amber-800 rounded-lg shrink-0 mt-0.5">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-stone-900 text-base">
                  1. Can AgriGuard SA solve crop failures caused by weather?
                </h3>
                <p className="font-semibold text-amber-900 mt-1">
                  NO — Software has no physical power to create rainfall or stop extreme heat/frost.
                </p>
              </div>
            </div>

            <p className="text-stone-700 leading-relaxed text-xs sm:text-sm">
              We believe in total honesty with South African farmers. When drought scorches the Western Free State or unseasonal frost hits the Eastern Cape mountains, <strong>no digital app can magically produce water or alter atmospheric high pressure</strong>.
            </p>

            <div className="grid sm:grid-cols-2 gap-2 pt-1 text-xs">
              <div className="bg-white/80 p-3 rounded-lg border border-amber-200">
                <span className="font-bold text-amber-950 block mb-1">What AgriGuard SA CAN do:</span>
                <ul className="list-disc list-inside space-y-1 text-stone-600">
                  <li>Distinguish weather scorch from fungal blight</li>
                  <li>Issue early regional drought & heat threat warnings</li>
                  <li>Provide proven physical mitigations (mulching, nocturnal drip cycles, swales, windbreaks)</li>
                  <li>Recommend certified drought-tolerant hybrids</li>
                </ul>
              </div>
              <div className="bg-white/80 p-3 rounded-lg border border-amber-200">
                <span className="font-bold text-stone-900 block mb-1">What requires physical field action:</span>
                <ul className="list-disc list-inside space-y-1 text-stone-600">
                  <li>Laying 6cm organic mulch over garden beds & root zones</li>
                  <li>Rainwater harvesting tanks and greywater-safe beds</li>
                  <li>Erecting 40% shade cloth for tender seedlings</li>
                  <li>Adjusting watering to early morning or evening</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Question 2: When to use the app? */}
          <div className="p-4 bg-emerald-50/70 rounded-xl border border-emerald-200/80 space-y-3">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-emerald-100 text-emerald-800 rounded-lg shrink-0 mt-0.5">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-stone-900 text-base">
                  2. When should growers and gardeners use AgriGuard SA?
                </h3>
                <p className="font-semibold text-emerald-900 mt-1">
                  BOTH: Regular check-ins AND immediate screening at the first slight leaf spot or symptom!
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-3 bg-white/80 p-3 rounded-lg border border-emerald-200">
                <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  A
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 text-xs sm:text-sm">
                    Regular Preventative Checks (2–3 times a week)
                  </h4>
                  <p className="text-stone-600 text-xs mt-0.5">
                    Check the <strong>Threat Radar</strong> and <strong>Weather & Map</strong> regularly to see what pests, heat spikes, or frost fronts are moving through your province so you can mulch, cover seedlings, or stock bio-controls early.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white/80 p-3 rounded-lg border border-emerald-200">
                <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  B
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 text-xs sm:text-sm">
                    Early Intervention (At the very first spot or symptom)
                  </h4>
                  <p className="text-stone-600 text-xs mt-0.5">
                    <strong>Do not wait until a whole garden bed or herd is affected.</strong> Scan the first leaf spot, curled shoot, or animal symptom early so simple, low-cost care can stop the spread.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Peer-to-Peer Community Purpose */}
          <div className="p-4 bg-stone-100/70 rounded-xl border border-stone-200 space-y-2">
            <h4 className="font-bold text-stone-900 text-xs sm:text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-700" />
              Community Knowledge Exchange
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Use the <strong>Community</strong> tab to ask neighboring small farmers and home gardeners how they handled local pests, exchange water-saving garden ideas, and learn practical techniques.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-medium text-xs sm:text-sm rounded-xl transition-colors shadow-xs flex items-center gap-1.5"
          >
            Understood & Ready
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
