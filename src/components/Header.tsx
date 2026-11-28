import React from 'react';
import {
  Leaf,
  MapPin,
  Globe2,
  Wifi,
  WifiOff,
  PhoneCall,
  Activity,
  AlertTriangle,
  Users,
  MessageSquare,
  CloudSun,
  Lock,
  LogOut,
  Home,
  UserCheck,
} from 'lucide-react';
import { SouthAfricanProvince, AppLanguage, NavTab, UserProfile } from '../types';
import { SA_PROVINCES } from '../data/saAgriData';
import { ROLE_CONFIG, TRANSLATIONS } from '../i18n/translations';

interface HeaderProps {
  currentProvince: SouthAfricanProvince;
  onProvinceChange: (province: SouthAfricanProvince) => void;
  language: AppLanguage;
  onLanguageChange: (lang: AppLanguage) => void;
  lowDataMode: boolean;
  onToggleLowData: () => void;
  onOpenVetDirectory: () => void;
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentProvince,
  onProvinceChange,
  language,
  onLanguageChange,
  lowDataMode,
  onToggleLowData,
  onOpenVetDirectory,
  activeTab,
  onSelectTab,
  currentUser,
  onOpenAuth,
  onLogout,
}) => {
  const t = TRANSLATIONS[language];
  const allowedTabs: NavTab[] = currentUser
    ? ROLE_CONFIG[currentUser.accountRole].allowedTabs
    : ['home', 'crop', 'livestock', 'weather-map', 'threats', 'community', 'advisor', 'auth'];

  const tabMeta: Record<NavTab, { label: string; icon: React.ReactNode }> = {
    home: { label: t.tabs.home, icon: <Home className="w-4 h-4" /> },
    crop: {
      label: currentUser?.accountRole === 'Home Gardener' ? t.tabs.leafScanner : t.tabs.crop,
      icon: <Leaf className="w-4 h-4" />,
    },
    livestock: { label: t.tabs.livestock, icon: <Activity className="w-4 h-4" /> },
    'weather-map': { label: t.tabs.weatherMap, icon: <CloudSun className="w-4 h-4" /> },
    threats: { label: t.tabs.threats, icon: <AlertTriangle className="w-4 h-4" /> },
    community: { label: t.tabs.community, icon: <Users className="w-4 h-4" /> },
    advisor: { label: t.tabs.advisor, icon: <MessageSquare className="w-4 h-4" /> },
    auth: { label: t.tabs.auth, icon: <Lock className="w-4 h-4" /> },
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200">
      {/* Main Header Row */}
      <div className="max-w-6xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          aria-label="Go to AgriGuard SA home"
          aria-current={activeTab === 'home' ? 'page' : undefined}
          className="flex items-center gap-2.5 cursor-pointer text-left shrink-0"
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-900 flex items-center justify-center text-emerald-200">
            <Leaf className="w-4 h-4 text-emerald-300" />
          </div>
          <span className="text-lg font-extrabold text-stone-900 tracking-tight whitespace-nowrap">
            AgriGuard <span className="text-emerald-800">SA</span>
          </span>
        </button>

        {/* Regional, Language & Account Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Province selector */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-stone-700 bg-stone-100 hover:bg-stone-200/80 rounded-lg border border-stone-200 transition-colors">
            <MapPin className="w-3.5 h-3.5 text-emerald-800 shrink-0" />
            <select
              aria-label="Select South African Province"
              value={currentProvince}
              onChange={(e) => onProvinceChange(e.target.value as SouthAfricanProvince)}
              className="bg-transparent font-medium text-stone-800 focus:outline-none cursor-pointer pr-1"
            >
              {SA_PROVINCES.map((prov) => (
                <option key={prov} value={prov}>
                  {prov}
                </option>
              ))}
            </select>
          </div>

          {/* Language selector (always visible on mobile & desktop) */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-stone-700 bg-stone-100 hover:bg-stone-200/80 rounded-lg border border-stone-200 transition-colors">
            <Globe2 className="w-3.5 h-3.5 text-emerald-800 shrink-0" />
            <select
              aria-label="Select Language"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as AppLanguage)}
              className="bg-transparent font-medium text-stone-800 focus:outline-none cursor-pointer pr-1"
            >
              <option value="English">English</option>
              <option value="isiZulu">isiZulu</option>
              <option value="isiXhosa">isiXhosa</option>
              <option value="Afrikaans">Afrikaans</option>
              <option value="Sesotho">Sesotho</option>
            </select>
          </div>

          {/* Low-data toggle */}
          <button
            type="button"
            onClick={onToggleLowData}
            title={lowDataMode ? t.header.lowData : t.header.standardData}
            className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
              lowDataMode
                ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
            }`}
          >
            {lowDataMode ? <WifiOff className="w-3.5 h-3.5" /> : <Wifi className="w-3.5 h-3.5" />}
            <span>{lowDataMode ? t.header.lowData : t.header.standardData}</span>
          </button>

          {/* State Vet Hotline */}
          <button
            type="button"
            onClick={onOpenVetDirectory}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors whitespace-nowrap cursor-pointer"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>{t.header.stateVet}</span>
          </button>

          {/* Auth / Account Switcher */}
          {currentUser ? (
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs">
              <button
                type="button"
                onClick={onOpenAuth}
                title={t.header.switchAccount}
                className="flex items-center gap-1.5 font-semibold text-emerald-950 hover:text-emerald-800 cursor-pointer"
              >
                <UserCheck className="w-3.5 h-3.5 text-emerald-800 shrink-0" />
                <span className="truncate max-w-[100px]">{currentUser.fullName}</span>
                <span className="hidden lg:inline text-[10px] text-emerald-800 font-medium">
                  ({t.roles[currentUser.accountRole].label})
                </span>
              </button>
              <button
                type="button"
                onClick={onLogout}
                title={t.header.signOut}
                aria-label={t.header.signOut}
                className="text-stone-500 hover:text-stone-900 ml-1 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onSelectTab('auth')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-900 hover:bg-emerald-950 text-white font-semibold text-xs transition-colors whitespace-nowrap cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{t.header.signInAccounts}</span>
            </button>
          )}
        </div>
      </div>

      {/* Role-Filtered Navigation Tabs */}
      <nav aria-label="Primary navigation" className="border-t border-stone-200 bg-stone-50/70">
        <div className="max-w-6xl mx-auto px-2 flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar py-1.5">
          {allowedTabs.map((tabId) => {
            const meta = tabMeta[tabId];
            return (
              <button
                key={tabId}
                type="button"
                onClick={() => onSelectTab(tabId)}
                aria-current={activeTab === tabId ? 'page' : undefined}
                className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tabId
                    ? 'bg-emerald-900 text-white'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/60'
                }`}
              >
                {meta.icon}
                <span>{meta.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
};
