import React from 'react';
import { X, ShieldCheck, MapPin, Lock, FileText } from 'lucide-react';

interface TermsConsentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsConsentModal: React.FC<TermsConsentModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-stone-200 max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between border-b border-stone-800">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <h2 className="text-base sm:text-lg font-bold">
                Privacy, Location & Decision-Support Notice
              </h2>
            </div>
            <p className="text-xs text-stone-400 mt-0.5">
              Open access for small farmers and home gardeners — no account required
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy and terms modal"
            className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-stone-700 leading-relaxed">
          {/* Section 1: Account Privacy & POPIA */}
          <div className="p-4 bg-emerald-50/70 rounded-xl border border-emerald-200 space-y-2">
            <div className="flex items-center gap-2 font-bold text-stone-900 text-sm">
              <Lock className="w-4 h-4 text-emerald-800" />
              <span>1. Account Details & POPIA Privacy</span>
            </div>
            <p className="text-stone-700 text-xs">
              You can use AgriGuard SA right away or create an account to switch between Home Gardener, Smallholder Farmer, Livestock Keeper, and Extension Officer roles. Your account password is hashed on the server and is never shared or sold.
            </p>
            <p className="text-stone-600 text-xs">
              In line with South Africa&apos;s Protection of Personal Information Act (POPIA), please avoid posting private phone numbers or street addresses in public Community Feed posts.
            </p>
          </div>

          {/* Section 2: Location Data & Weather Geolocation */}
          <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 space-y-2">
            <div className="flex items-center gap-2 font-bold text-stone-900 text-sm">
              <MapPin className="w-4 h-4 text-emerald-800" />
              <span>2. Optional Location & Map Services</span>
            </div>
            <p className="text-stone-700 text-xs">
              If you tap &ldquo;Use My Location&rdquo; on the Weather & Map screen, your browser shares your approximate coordinates solely to show local spray, watering, and disease-humidity advice. You can deny or revoke location permission at any time in your browser settings.
            </p>
            <p className="text-stone-600 text-[11px] pt-1">
              Interactive map views integrate Google Maps Platform features and are subject to the{' '}
              <a
                href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-emerald-800 hover:text-emerald-950"
              >
                Google Maps End User Additional Terms of Service
              </a>{' '}
              and{' '}
              <a
                href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-emerald-800 hover:text-emerald-950"
              >
                Google Privacy Policy
              </a>
              .
            </p>
          </div>

          {/* Section 3: Agricultural Decision Support Disclaimer */}
          <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-700 space-y-1">
            <div className="font-bold text-stone-900 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-stone-600" />
              <span>3. Agricultural & Garden Decision-Support Disclaimer</span>
            </div>
            <p className="leading-relaxed text-stone-600">
              AgriGuard SA provides automated screening and practical growing guidance. It does not replace registered agronomists, extension officers, veterinarians, or official laboratory tests under the Animal Diseases Act (Act 35 of 1984). Software cannot prevent or reverse weather events such as drought, hail, or frost.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex items-center justify-between">
          <span className="text-[11px] text-stone-500 font-mono">POPIA Aligned · Open Access</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-emerald-900 hover:bg-emerald-950 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
