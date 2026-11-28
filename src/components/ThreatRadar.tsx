import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  CloudSun, 
  ShieldCheck, 
  Flame, 
  Snowflake, 
  Bug, 
  MapPin, 
  Filter, 
  ExternalLink,
  ChevronRight,
  Info,
  CheckCircle2
} from 'lucide-react';
import { SouthAfricanProvince, ThreatAlert, AppLanguage, AccountRole } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface ThreatRadarProps {
  currentProvince: SouthAfricanProvince;
  language: AppLanguage;
  accountRole?: AccountRole;
  onSelectProvince: (prov: SouthAfricanProvince) => void;
  onOpenScopeModal: () => void;
}

export const ThreatRadar: React.FC<ThreatRadarProps> = ({
  currentProvince,
  language,
  accountRole,
  onOpenScopeModal,
}) => {
  const t = TRANSLATIONS[language];
  const [alerts, setAlerts] = useState<ThreatAlert[]>([]);
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchAlerts();
  }, [currentProvince]);

  const fetchAlerts = async () => {
    setIsLoading(true);
    try {
      const url = currentProvince && currentProvince !== 'All South Africa'
        ? `/api/threat-alerts?province=${encodeURIComponent(currentProvince)}`
        : '/api/threat-alerts';
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setAlerts(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const getRolePriorityScore = (alert: ThreatAlert) => {
    const cat = alert.category.toLowerCase();
    if (accountRole === 'Livestock Keeper') {
      if (cat.includes('animal') || cat.includes('disease')) return 0;
      if (cat.includes('weather') || cat.includes('heat')) return 1;
      return 2;
    }
    if (accountRole === 'Home Gardener') {
      if (cat.includes('frost') || cat.includes('weather')) return 0;
      if (cat.includes('pest')) return 1;
      return 2;
    }
    if (accountRole === 'Smallholder Farmer') {
      if (cat.includes('pest') || cat.includes('weather')) return 0;
      return 1;
    }
    return 0;
  };

  const filteredAlerts = alerts
    .filter((a) => {
      if (filterCategory === 'All') return true;
      return a.category.toLowerCase().includes(filterCategory.toLowerCase());
    })
    .sort((a, b) => getRolePriorityScore(a) - getRolePriorityScore(b));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-stone-900 to-stone-950 text-white p-5 rounded-2xl border border-stone-800">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold">
              {t.threats.bannerTitle}
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 mt-1 max-w-xl">
              {t.threats.bannerDesc}
            </p>
          </div>

          <button
            onClick={onOpenScopeModal}
            className="px-3.5 py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer"
          >
            <CloudSun className="w-4 h-4 text-amber-400" />
            <span>{t.threats.weatherLimitsBtn}</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {[
            { id: 'All', label: t.threats.allAlerts },
            { id: 'Weather', label: t.threats.weatherFilter },
            { id: 'Pest', label: t.threats.pestFilter },
            { id: 'Disease', label: t.threats.diseaseFilter },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                filterCategory === cat.id
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-stone-500">
          <MapPin className="w-3.5 h-3.5 text-emerald-700" />
          <span>{t.threats.activeFilter} <strong>{currentProvince}</strong></span>
        </div>
      </div>

      {/* Alert Cards List */}
      <div className="space-y-4">
        {filteredAlerts.map((alert) => {
          const isCritical = alert.severity === 'critical';
          const isHigh = alert.severity === 'high';

          return (
            <div
              key={alert.id}
              className={`bg-white rounded-2xl border p-5 transition-all shadow-xs space-y-4 ${
                isCritical 
                  ? 'border-red-300 bg-red-50/20' 
                  : isHigh 
                  ? 'border-amber-300 bg-amber-50/20' 
                  : 'border-stone-200'
              }`}
            >
              {/* Alert Title & Severity */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-100 pb-3">
                <div>
                  <div className="flex items-center gap-2 text-xs text-stone-500 mb-1">
                    <span className="font-bold text-stone-800 uppercase tracking-wide">
                      {alert.category}
                    </span>
                    <span>·</span>
                    <span>{alert.province}</span>
                    <span>·</span>
                    <span>{alert.date}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-stone-900 flex items-center gap-2">
                    {alert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-1 text-xs font-bold rounded-lg uppercase tracking-wider ${
                    isCritical
                      ? 'bg-red-700 text-white'
                      : isHigh
                      ? 'bg-amber-600 text-white'
                      : 'bg-stone-200 text-stone-800'
                  }`}>
                    {alert.severity} Risk
                  </span>
                </div>
              </div>

              {/* Verified Source */}
              <div className="flex items-center gap-2 text-xs text-stone-600 bg-stone-50 px-3 py-1.5 rounded-lg border border-stone-200/80">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{t.threats.verifiedAuthority} <strong>{alert.verifiedBy}</strong></span>
              </div>

              {/* Summary */}
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                {alert.summary}
              </p>

              {/* Dedicated Farmer Advisory Notice */}
              <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-800 space-y-1">
                <div className="font-bold text-stone-900 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  {t.threats.actionGuidance}
                </div>
                <p className="text-stone-600 leading-relaxed">
                  {alert.farmerActionNotice}
                </p>
              </div>

              {/* Action Steps */}
              {alert.recommendedActions && (
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-bold text-stone-700 uppercase tracking-wide block">
                    {t.threats.prepSteps}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    {alert.recommendedActions.map((step, idx) => (
                      <div
                        key={idx}
                        className="bg-white p-2.5 rounded-lg border border-stone-200 text-stone-700 flex items-start gap-2"
                      >
                        <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                        </span>
                        <span className="text-[11px] leading-snug">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filteredAlerts.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-stone-200 text-stone-500 text-xs sm:text-sm">
            No active threat alerts for the selected category in {currentProvince}.
          </div>
        )}
      </div>
    </div>
  );
};
