import React, { useEffect, useState } from 'react';
import { X, Users, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { AppLanguage, SampleAccountPreset, UserProfile } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AppLanguage;
  currentUser: UserProfile | null;
  onSelectAccountForLogin: (identifier: string) => void;
  onOpenFullAuthPage: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  language,
  currentUser,
  onSelectAccountForLogin,
  onOpenFullAuthPage,
}) => {
  const t = TRANSLATIONS[language];
  const [sampleAccounts, setSampleAccounts] = useState<SampleAccountPreset[]>([]);

  useEffect(() => {
    if (!isOpen) return;
    fetch('/api/auth/sample-accounts')
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (Array.isArray(data)) setSampleAccounts(data);
      })
      .catch(() => {});
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSelectAccount = (preset: SampleAccountPreset) => {
    onClose();
    onSelectAccountForLogin(preset.email || preset.username || '');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden">
        <div className="bg-stone-900 text-white px-5 py-4 flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-400" />
            <div>
              <h2 className="text-base font-bold">{t.auth.modalTitle}</h2>
              <p className="text-xs text-stone-400">{t.auth.modalSubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.auth.close}
            className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-3 max-h-[70vh] overflow-y-auto">
          {sampleAccounts.map((preset) => {
            const isActive = currentUser?.email === preset.email;
            const roleInfo = t.roles[preset.accountRole];
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectAccount(preset)}
                className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                  isActive
                    ? 'border-emerald-800 bg-emerald-50/70'
                    : 'border-stone-200 bg-stone-50 hover:border-emerald-700 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-900">
                    {roleInfo ? roleInfo.label : preset.accountRole}
                  </span>
                  {isActive ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-800" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-stone-400" />
                  )}
                </div>
                <div className="text-sm font-bold text-stone-900 mt-0.5">
                  {preset.fullName}
                </div>
                <div className="text-xs text-stone-600">
                  {preset.farmName} · {preset.province}
                </div>
                <div className="text-[11px] text-stone-500 mt-0.5 font-mono">
                  {preset.username ? `${preset.username} · ` : ''}{preset.email}
                </div>
              </button>
            );
          })}
        </div>

        <div className="p-4 bg-stone-50 border-t border-stone-200 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenFullAuthPage();
            }}
            className="px-4 py-2 bg-emerald-900 hover:bg-emerald-950 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>{t.header.signInAccounts}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-xl text-xs font-semibold cursor-pointer"
          >
            {t.auth.close}
          </button>
        </div>
      </div>
    </div>
  );
};
