import React from 'react';
import {
  Leaf,
  Activity,
  AlertTriangle,
  CloudSun,
  Users,
  MessageSquare,
  ArrowRight,
  PhoneCall,
  Lock,
  UserCheck,
  CheckCircle2,
  Sprout,
  ShieldCheck,
} from 'lucide-react';
import { AccountRole, AppLanguage, NavTab, UserProfile } from '../types';
import { ROLE_CONFIG, TRANSLATIONS } from '../i18n/translations';

interface HomePageProps {
  onNavigateTab: (tab: NavTab) => void;
  language: AppLanguage;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  onOpenAccountSwitcher: () => void;
  onSelectRoleForLogin: (identifier: string) => void;
  onOpenScopeModal: () => void;
  onOpenVetDirectory: () => void;
}

const ROLE_CARDS: Array<{
  loginIdentifier: string;
  role: AccountRole;
  icon: React.ReactNode;
  accentClass: string;
}> = [
  {
    loginIdentifier: 'lindiwe@example.org',
    role: 'Home Gardener',
    icon: <Sprout className="w-5 h-5 text-emerald-700" />,
    accentClass: 'border-emerald-200 hover:border-emerald-700 bg-emerald-50/30',
  },
  {
    loginIdentifier: 'nomsa@example.org',
    role: 'Livestock Keeper',
    icon: <Activity className="w-5 h-5 text-amber-800" />,
    accentClass: 'border-amber-200 hover:border-amber-700 bg-amber-50/30',
  },
  {
    loginIdentifier: 'sipho@example.org',
    role: 'Smallholder Farmer',
    icon: <Leaf className="w-5 h-5 text-stone-800" />,
    accentClass: 'border-stone-200 hover:border-emerald-800 bg-stone-50',
  },
  {
    loginIdentifier: 'extension@example.org',
    role: 'Agricultural Extension Officer',
    icon: <ShieldCheck className="w-5 h-5 text-slate-700" />,
    accentClass: 'border-slate-200 hover:border-slate-700 bg-slate-50/50',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigateTab,
  language,
  currentUser,
  onOpenAuth,
  onOpenAccountSwitcher,
  onSelectRoleForLogin,
  onOpenScopeModal,
  onOpenVetDirectory,
}) => {
  const t = TRANSLATIONS[language];

  // Signed-Out Starting Page: Welcome Home + Login & Account Type Gateway
  if (!currentUser) {
    return (
      <div className="space-y-8">
        <section className="bg-stone-900 text-white rounded-3xl p-6 sm:p-10 border border-stone-800">
          <div className="max-w-2xl space-y-4">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight text-balance">
              {t.home.landingTitle}
            </h1>
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              {t.home.landingSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenAuth}
                className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>{t.home.landingSignInCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateTab('crop')}
                className="px-5 py-2.5 bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold text-xs sm:text-sm rounded-xl border border-stone-700 transition-colors flex items-center gap-2 cursor-pointer"
              >
                <Leaf className="w-4 h-4 text-emerald-400" />
                <span>{t.home.landingBrowseCta}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Role Selector Cards so every person immediately sees how each account differs */}
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-bold text-stone-900">
              {t.home.chooseRoleTitle}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              {t.home.chooseRoleSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ROLE_CARDS.map(({ loginIdentifier, role, icon, accentClass }) => {
              const roleText = t.roles[role];
              return (
                <div
                  key={role}
                  className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors bg-white ${accentClass}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-white border border-stone-200 flex items-center justify-center">
                          {icon}
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-stone-900">
                            {roleText.label}
                          </h3>
                          <span className="text-[11px] font-semibold text-stone-500">
                            {roleText.badge}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-stone-600 leading-relaxed">
                      {roleText.shortDesc}
                    </p>

                    <ul className="space-y-1.5 pt-1">
                      {roleText.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="text-xs text-stone-700 flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectRoleForLogin(loginIdentifier)}
                    className="w-full py-2.5 px-4 bg-stone-900 hover:bg-emerald-900 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>
                      {t.home.enterWorkspace}: {roleText.label}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Official Support Strip */}
        <section className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5 text-stone-700">
            <PhoneCall className="w-4 h-4 text-red-700 shrink-0" />
            <span>{t.home.hotlineTitle}</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenVetDirectory}
              className="font-semibold text-emerald-800 hover:text-emerald-950 underline underline-offset-2 cursor-pointer"
            >
              {t.home.vetDirectoryBtn}
            </button>
            <span className="text-stone-300">|</span>
            <button
              type="button"
              onClick={onOpenScopeModal}
              className="font-semibold text-stone-600 hover:text-stone-900 underline underline-offset-2 cursor-pointer"
            >
              {t.home.scopeLimitsBtn}
            </button>
          </div>
        </section>
      </div>
    );
  }

  // Signed-In Role-Tailored Workspace
  const role = currentUser.accountRole;
  const roleCfg = ROLE_CONFIG[role];
  const roleText = t.roles[role];

  type FeatureCard = {
    tab: NavTab;
    title: string;
    description: string;
    cta: string;
    icon: React.ReactNode;
  };

  const roleFeaturesMap: Record<AccountRole, FeatureCard[]> = {
    'Home Gardener': [
      {
        tab: 'crop',
        title: t.home.cards.cropGardenTitle,
        description: t.home.cards.cropGardenDesc,
        cta: t.home.cards.cropGardenCta,
        icon: <Sprout className="w-5 h-5 text-emerald-800" />,
      },
      {
        tab: 'weather-map',
        title: t.home.cards.weatherGardenTitle,
        description: t.home.cards.weatherGardenDesc,
        cta: t.home.cards.weatherCta,
        icon: <CloudSun className="w-5 h-5 text-amber-700" />,
      },
      {
        tab: 'threats',
        title: t.home.cards.threatsTitle,
        description: t.home.cards.threatsDesc,
        cta: t.home.cards.threatsCta,
        icon: <AlertTriangle className="w-5 h-5 text-orange-700" />,
      },
      {
        tab: 'community',
        title: t.home.cards.communityTitle,
        description: t.home.cards.communityDesc,
        cta: t.home.cards.communityCta,
        icon: <Users className="w-5 h-5 text-blue-700" />,
      },
      {
        tab: 'advisor',
        title: t.home.cards.advisorTitle,
        description: t.home.cards.advisorDesc,
        cta: t.home.cards.advisorCta,
        icon: <MessageSquare className="w-5 h-5 text-emerald-800" />,
      },
    ],
    'Livestock Keeper': [
      {
        tab: 'livestock',
        title: t.home.cards.livestockTitle,
        description: t.home.cards.livestockDesc,
        cta: t.home.cards.livestockCta,
        icon: <Activity className="w-5 h-5 text-red-700" />,
      },
      {
        tab: 'threats',
        title: t.home.cards.threatsTitle,
        description: t.home.cards.threatsDesc,
        cta: t.home.cards.threatsCta,
        icon: <AlertTriangle className="w-5 h-5 text-orange-700" />,
      },
      {
        tab: 'weather-map',
        title: t.home.cards.weatherFarmTitle,
        description: t.home.cards.weatherFarmDesc,
        cta: t.home.cards.weatherCta,
        icon: <CloudSun className="w-5 h-5 text-amber-700" />,
      },
      {
        tab: 'community',
        title: t.home.cards.communityTitle,
        description: t.home.cards.communityDesc,
        cta: t.home.cards.communityCta,
        icon: <Users className="w-5 h-5 text-blue-700" />,
      },
      {
        tab: 'advisor',
        title: t.home.cards.advisorTitle,
        description: t.home.cards.advisorDesc,
        cta: t.home.cards.advisorCta,
        icon: <MessageSquare className="w-5 h-5 text-emerald-800" />,
      },
    ],
    'Smallholder Farmer': [
      {
        tab: 'crop',
        title: t.home.cards.cropPlotTitle,
        description: t.home.cards.cropPlotDesc,
        cta: t.home.cards.cropPlotCta,
        icon: <Leaf className="w-5 h-5 text-emerald-800" />,
      },
      {
        tab: 'livestock',
        title: t.home.cards.livestockTitle,
        description: t.home.cards.livestockDesc,
        cta: t.home.cards.livestockCta,
        icon: <Activity className="w-5 h-5 text-red-700" />,
      },
      {
        tab: 'weather-map',
        title: t.home.cards.weatherFarmTitle,
        description: t.home.cards.weatherFarmDesc,
        cta: t.home.cards.weatherCta,
        icon: <CloudSun className="w-5 h-5 text-amber-700" />,
      },
      {
        tab: 'threats',
        title: t.home.cards.threatsTitle,
        description: t.home.cards.threatsDesc,
        cta: t.home.cards.threatsCta,
        icon: <AlertTriangle className="w-5 h-5 text-orange-700" />,
      },
      {
        tab: 'community',
        title: t.home.cards.communityTitle,
        description: t.home.cards.communityDesc,
        cta: t.home.cards.communityCta,
        icon: <Users className="w-5 h-5 text-blue-700" />,
      },
      {
        tab: 'advisor',
        title: t.home.cards.advisorTitle,
        description: t.home.cards.advisorDesc,
        cta: t.home.cards.advisorCta,
        icon: <MessageSquare className="w-5 h-5 text-emerald-800" />,
      },
    ],
    'Agricultural Extension Officer': [
      {
        tab: 'threats',
        title: t.home.cards.threatsTitle,
        description: t.home.cards.threatsDesc,
        cta: t.home.cards.threatsCta,
        icon: <AlertTriangle className="w-5 h-5 text-orange-700" />,
      },
      {
        tab: 'crop',
        title: t.home.cards.cropPlotTitle,
        description: t.home.cards.cropPlotDesc,
        cta: t.home.cards.cropPlotCta,
        icon: <Leaf className="w-5 h-5 text-emerald-800" />,
      },
      {
        tab: 'livestock',
        title: t.home.cards.livestockTitle,
        description: t.home.cards.livestockDesc,
        cta: t.home.cards.livestockCta,
        icon: <Activity className="w-5 h-5 text-red-700" />,
      },
      {
        tab: 'weather-map',
        title: t.home.cards.weatherFarmTitle,
        description: t.home.cards.weatherFarmDesc,
        cta: t.home.cards.weatherCta,
        icon: <CloudSun className="w-5 h-5 text-amber-700" />,
      },
      {
        tab: 'community',
        title: t.home.cards.communityTitle,
        description: t.home.cards.communityDesc,
        cta: t.home.cards.communityCta,
        icon: <Users className="w-5 h-5 text-blue-700" />,
      },
      {
        tab: 'advisor',
        title: t.home.cards.advisorTitle,
        description: t.home.cards.advisorDesc,
        cta: t.home.cards.advisorCta,
        icon: <MessageSquare className="w-5 h-5 text-emerald-800" />,
      },
    ],
  };

  const features = roleFeaturesMap[role];

  return (
    <div className="space-y-8">
      {/* Role-Specific Hero */}
      <section className={`${roleCfg.heroThemeClass} text-white rounded-3xl p-6 sm:p-10 border`}>
        <div className="max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <UserCheck className="w-4 h-4" />
              <span>
                {roleText.badge} · {currentUser.fullName} ({currentUser.farmName})
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenAccountSwitcher}
              className="text-xs font-semibold text-stone-300 hover:text-white underline underline-offset-2 cursor-pointer"
            >
              {t.header.switchAccount}
            </button>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight text-balance">
            {roleText.workspaceTitle}
          </h1>
          <p className="text-stone-200 text-sm sm:text-base leading-relaxed">
            {roleText.workspaceSubtitle}
          </p>

          {/* Role Highlights Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
            {roleText.highlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-black/25 border border-white/10 rounded-xl p-3 text-xs text-stone-100 flex items-start gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="leading-snug">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigateTab(roleCfg.primaryTab)}
              className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>{roleText.primaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigateTab(roleCfg.secondaryTab)}
              className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm rounded-xl border border-white/15 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>{roleText.secondaryCta}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Role-Specific Tool Grid */}
      <section className="space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-stone-900">
          {t.home.toolsHeading} ({roleText.label})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feat) => (
            <div
              key={feat.tab}
              className="bg-white rounded-2xl border border-stone-200 p-5 flex flex-col justify-between gap-4 hover:border-emerald-700 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-stone-100 flex items-center justify-center">
                  {feat.icon}
                </div>
                <h3 className="text-base font-bold text-stone-900">{feat.title}</h3>
                <p className="text-xs text-stone-600 leading-relaxed">{feat.description}</p>
              </div>

              <button
                type="button"
                onClick={() => onNavigateTab(feat.tab)}
                className="w-full py-2.5 px-4 bg-stone-900 hover:bg-emerald-900 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>{feat.cta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Official Support Strip */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 text-stone-700">
          <PhoneCall className="w-4 h-4 text-red-700 shrink-0" />
          <span>{t.home.hotlineTitle}</span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenVetDirectory}
            className="font-semibold text-emerald-800 hover:text-emerald-950 underline underline-offset-2 cursor-pointer"
          >
            {t.home.vetDirectoryBtn}
          </button>
          <span className="text-stone-300">|</span>
          <button
            type="button"
            onClick={onOpenScopeModal}
            className="font-semibold text-stone-600 hover:text-stone-900 underline underline-offset-2 cursor-pointer"
          >
            {t.home.scopeLimitsBtn}
          </button>
        </div>
      </section>
    </div>
  );
};
