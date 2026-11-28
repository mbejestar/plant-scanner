import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { CropScreening } from './components/CropScreening';
import { LivestockTriage } from './components/LivestockTriage';
import { ThreatRadar } from './components/ThreatRadar';
import { CommunityFeed } from './components/CommunityFeed';
import { AdvisorChat } from './components/AdvisorChat';
import { WeatherLocationMap } from './components/WeatherLocationMap';
import { AuthModal } from './components/AuthModal';
import { TermsConsentModal } from './components/TermsConsentModal';
import { ScopeClarificationModal } from './components/ScopeClarificationModal';
import { StateVetDirectoryModal } from './components/StateVetDirectoryModal';
import { HomePage } from './components/HomePage';
import { LoginPage } from './components/LoginPage';
import {
  SouthAfricanProvince,
  AppLanguage,
  NavTab,
  UserProfile,
} from './types';
import {
  CloudSun,
  Users,
  HeartPulse,
  Leaf,
  ShieldCheck,
} from 'lucide-react';
import { ROLE_CONFIG, TRANSLATIONS } from './i18n/translations';

export default function App() {
  const [currentProvince, setCurrentProvince] = useState<SouthAfricanProvince>('Limpopo');
  const [language, setLanguage] = useState<AppLanguage>('English');
  const [lowDataMode, setLowDataMode] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<NavTab>('home');

  // Authenticated user and session token held in memory (not localStorage)
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [authPrefillIdentifier, setAuthPrefillIdentifier] = useState<string>('');

  // Modals state
  const [isScopeModalOpen, setIsScopeModalOpen] = useState(false);
  const [isVetDirectoryOpen, setIsVetDirectoryOpen] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isMapsQuotaExceeded, setIsMapsQuotaExceeded] = useState(false);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    const handleQuotaExceeded = () => setIsMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  // Restore saved preferences from localStorage if available
  useEffect(() => {
    try {
      const savedProv = localStorage.getItem('agriguard_province');
      if (savedProv) setCurrentProvince(savedProv as SouthAfricanProvince);

      const savedLang = localStorage.getItem('agriguard_language');
      if (savedLang && savedLang in TRANSLATIONS) {
        setLanguage(savedLang as AppLanguage);
      }

      const savedLowData = localStorage.getItem('agriguard_lowdata');
      if (savedLowData !== null) setLowDataMode(savedLowData === 'true');
    } catch {
      // Local storage unavailable or restricted
    }
  }, []);

  const handleProvinceChange = (prov: SouthAfricanProvince) => {
    setCurrentProvince(prov);
    try {
      localStorage.setItem('agriguard_province', prov);
    } catch {}
  };

  const handleLanguageChange = (lang: AppLanguage) => {
    setLanguage(lang);
    try {
      localStorage.setItem('agriguard_language', lang);
    } catch {}
  };

  const handleToggleLowData = () => {
    setLowDataMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('agriguard_lowdata', String(next));
      } catch {}
      return next;
    });
  };

  const handleLoginSuccess = (user: UserProfile, token: string) => {
    setCurrentUser(user);
    setAuthToken(token);
    if (user.province && user.province !== 'All South Africa') {
      handleProvinceChange(user.province);
    }
    setIsAuthModalOpen(false);
    setActiveTab('home');
  };

  const handleSelectAccountForLogin = (identifier: string) => {
    setAuthPrefillIdentifier(identifier);
    setIsAuthModalOpen(false);
    setActiveTab('auth');
  };

  const handleLogout = async () => {
    if (authToken) {
      try {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${authToken}` },
        });
      } catch {}
    }
    setCurrentUser(null);
    setAuthToken(null);
    setActiveTab('home');
  };

  const allowedTabs: NavTab[] = currentUser
    ? ROLE_CONFIG[currentUser.accountRole].allowedTabs
    : ['home', 'crop', 'livestock', 'weather-map', 'threats', 'community', 'advisor', 'auth'];

  const effectiveTab: NavTab = allowedTabs.includes(activeTab) ? activeTab : 'home';

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col text-stone-900 pb-20 sm:pb-8">
      {isMapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/documentation/javascript/usage-and-billing#over-limit"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        currentProvince={currentProvince}
        onProvinceChange={handleProvinceChange}
        language={language}
        onLanguageChange={handleLanguageChange}
        lowDataMode={lowDataMode}
        onToggleLowData={handleToggleLowData}
        onOpenVetDirectory={() => setIsVetDirectoryOpen(true)}
        activeTab={effectiveTab}
        onSelectTab={setActiveTab}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main Container */}
      <main className="max-w-6xl w-full mx-auto px-4 py-6 flex-1 space-y-6">
        {effectiveTab === 'home' && (
          <HomePage
            onNavigateTab={setActiveTab}
            language={language}
            currentUser={currentUser}
            onOpenAuth={() => {
              setAuthPrefillIdentifier('');
              setActiveTab('auth');
            }}
            onOpenAccountSwitcher={() => setIsAuthModalOpen(true)}
            onSelectRoleForLogin={handleSelectAccountForLogin}
            onOpenScopeModal={() => setIsScopeModalOpen(true)}
            onOpenVetDirectory={() => setIsVetDirectoryOpen(true)}
          />
        )}

        {effectiveTab === 'auth' && (
          <LoginPage
            language={language}
            currentUser={currentUser}
            onLoginSuccess={handleLoginSuccess}
            onLogout={handleLogout}
            onNavigateToHome={() => setActiveTab('home')}
            onOpenTerms={() => setIsTermsModalOpen(true)}
            initialMode="signin"
            prefillIdentifier={authPrefillIdentifier}
          />
        )}

        {effectiveTab === 'crop' && (
          <CropScreening
            province={currentProvince}
            language={language}
            lowDataMode={lowDataMode}
          />
        )}

        {effectiveTab === 'livestock' && (
          <LivestockTriage
            province={currentProvince}
            language={language}
            lowDataMode={lowDataMode}
            onOpenVetDirectory={() => setIsVetDirectoryOpen(true)}
          />
        )}

        {effectiveTab === 'weather-map' && (
          <WeatherLocationMap
            currentProvince={currentProvince}
            language={language}
            onProvinceSelect={handleProvinceChange}
          />
        )}

        {effectiveTab === 'threats' && (
          <ThreatRadar
            currentProvince={currentProvince}
            language={language}
            accountRole={currentUser?.accountRole}
            onSelectProvince={handleProvinceChange}
            onOpenScopeModal={() => setIsScopeModalOpen(true)}
          />
        )}

        {effectiveTab === 'community' && (
          <CommunityFeed
            currentProvince={currentProvince}
            language={language}
            currentUser={currentUser}
          />
        )}

        {effectiveTab === 'advisor' && (
          <AdvisorChat
            province={currentProvince}
            language={language}
            onOpenScopeModal={() => setIsScopeModalOpen(true)}
            onOpenVetDirectory={() => setIsVetDirectoryOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto bg-stone-900 text-stone-400 text-xs border-t border-stone-800">
        <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Leaf className="w-4 h-4 text-emerald-400" />
              <span>AgriGuard SA</span>
            </div>
            <p className="text-stone-400 text-xs">{t.footer.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => setActiveTab('auth')}
              className="text-stone-300 hover:text-white underline underline-offset-2 cursor-pointer"
            >
              {t.footer.accountsLink}
            </button>
            <span className="text-stone-700">|</span>
            <button
              type="button"
              onClick={() => setIsTermsModalOpen(true)}
              className="text-stone-300 hover:text-white underline underline-offset-2 cursor-pointer"
            >
              {t.footer.privacyLink}
            </button>
            <span className="text-stone-700">|</span>
            <button
              type="button"
              onClick={() => setIsScopeModalOpen(true)}
              className="text-stone-300 hover:text-white underline underline-offset-2 cursor-pointer"
            >
              {t.footer.scopeLink}
            </button>
          </div>
        </div>
      </footer>

      {/* Role-Aware Mobile Sticky Bottom Bar */}
      <nav aria-label="Mobile navigation" className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 px-2 py-1.5 flex items-center justify-around text-[10px]">
        {allowedTabs.includes('crop') && (
          <button
            type="button"
            onClick={() => setActiveTab('crop')}
            aria-current={effectiveTab === 'crop' ? 'page' : undefined}
            className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-lg ${
              effectiveTab === 'crop' ? 'text-emerald-900 font-bold' : 'text-stone-500'
            }`}
          >
            <Leaf className="w-4 h-4" />
            <span>{t.tabs.cropGardenShort}</span>
          </button>
        )}

        {allowedTabs.includes('livestock') && (
          <button
            type="button"
            onClick={() => setActiveTab('livestock')}
            aria-current={effectiveTab === 'livestock' ? 'page' : undefined}
            className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-lg ${
              effectiveTab === 'livestock' ? 'text-emerald-900 font-bold' : 'text-stone-500'
            }`}
          >
            <HeartPulse className="w-4 h-4" />
            <span>{t.tabs.livestock}</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setActiveTab('weather-map')}
          aria-current={effectiveTab === 'weather-map' ? 'page' : undefined}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-lg ${
            effectiveTab === 'weather-map' ? 'text-emerald-900 font-bold' : 'text-stone-500'
          }`}
        >
          <CloudSun className="w-4 h-4" />
          <span>{t.tabs.weatherMap}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('threats')}
          aria-current={effectiveTab === 'threats' ? 'page' : undefined}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-lg ${
            effectiveTab === 'threats' ? 'text-emerald-900 font-bold' : 'text-stone-500'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>{t.tabs.threats}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('community')}
          aria-current={effectiveTab === 'community' ? 'page' : undefined}
          className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-lg ${
            effectiveTab === 'community' ? 'text-emerald-900 font-bold' : 'text-stone-500'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>{t.tabs.community}</span>
        </button>
      </nav>

      {/* Modals */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        language={language}
        currentUser={currentUser}
        onSelectAccountForLogin={handleSelectAccountForLogin}
        onOpenFullAuthPage={() => {
          setAuthPrefillIdentifier('');
          setActiveTab('auth');
        }}
      />

      <TermsConsentModal
        isOpen={isTermsModalOpen}
        onClose={() => setIsTermsModalOpen(false)}
      />

      <ScopeClarificationModal
        isOpen={isScopeModalOpen}
        onClose={() => setIsScopeModalOpen(false)}
      />

      <StateVetDirectoryModal
        isOpen={isVetDirectoryOpen}
        onClose={() => setIsVetDirectoryOpen(false)}
        selectedProvince={currentProvince}
      />
    </div>
  );
}
