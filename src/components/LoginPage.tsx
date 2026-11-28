import React, { useState, useEffect } from 'react';
import {
  Lock,
  UserPlus,
  Smartphone,
  Mail,
  User,
  MapPin,
  Sprout,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  LogOut,
  ArrowRight,
  Users,
  ShieldCheck,
} from 'lucide-react';
import {
  AccountRole,
  AppLanguage,
  FarmingType,
  SampleAccountPreset,
  SouthAfricanProvince,
  UserProfile,
} from '../types';
import { SA_PROVINCES } from '../data/saAgriData';
import { TRANSLATIONS } from '../i18n/translations';

interface LoginPageProps {
  language: AppLanguage;
  currentUser: UserProfile | null;
  onLoginSuccess: (user: UserProfile, token: string) => void;
  onLogout: () => void;
  onNavigateToHome: () => void;
  onOpenTerms: () => void;
  initialMode?: 'signin' | 'signup' | 'otp';
  prefillIdentifier?: string;
}

const ACCOUNT_ROLES: AccountRole[] = [
  'Home Gardener',
  'Smallholder Farmer',
  'Livestock Keeper',
  'Agricultural Extension Officer',
];

const FARMING_TYPES: FarmingType[] = [
  'Home Garden & Vegetables',
  'Smallholder Crops',
  'Livestock & Poultry',
  'Mixed Farming & Garden',
  'Extension Advisory',
];

export const LoginPage: React.FC<LoginPageProps> = ({
  language,
  currentUser,
  onLoginSuccess,
  onLogout,
  onNavigateToHome,
  onOpenTerms,
  initialMode = 'signin',
  prefillIdentifier = '',
}) => {
  const t = TRANSLATIONS[language];
  const [mode, setMode] = useState<'signin' | 'signup' | 'otp'>(initialMode);
  const [sampleAccounts, setSampleAccounts] = useState<SampleAccountPreset[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Sign In fields
  const [identifier, setIdentifier] = useState(prefillIdentifier);
  const [password, setPassword] = useState('');

  // Sign Up fields
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [farmName, setFarmName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [province, setProvince] = useState<SouthAfricanProvince>('Limpopo');
  const [accountRole, setAccountRole] = useState<AccountRole>('Home Gardener');
  const [farmingType, setFarmingType] = useState<FarmingType>('Home Garden & Vegetables');
  const [termsAccepted, setTermsAccepted] = useState(true);

  // OTP fields
  const [otpPhone, setOtpPhone] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpRole, setOtpRole] = useState<AccountRole>('Smallholder Farmer');

  useEffect(() => {
    if (prefillIdentifier) {
      setMode('signin');
      setIdentifier(prefillIdentifier);
      setPassword('');
      setErrorMsg(null);
      setStatusMsg(`Enter your password to sign in as ${prefillIdentifier}.`);
    }
  }, [prefillIdentifier]);

  useEffect(() => {
    fetch('/api/auth/sample-accounts')
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (Array.isArray(data)) setSampleAccounts(data);
      })
      .catch(() => {});
  }, []);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);
    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Sign in failed');
      }
      onLoginSuccess(data.user, data.token);
    } catch (err: any) {
      setErrorMsg(err.message || 'Unable to sign in. Please check your details.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);

    if (!termsAccepted) {
      setErrorMsg('Please confirm the Privacy & Platform Notice to create an account.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          username: username.trim() || undefined,
          farmName,
          email,
          phoneNumber,
          password: signupPassword,
          province,
          accountRole,
          farmingType,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Registration failed');
      }
      onLoginSuccess(data.user, data.token);
    } catch (err: any) {
      setErrorMsg(err.message || 'Could not create account.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendOtp = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    if (!otpPhone.trim()) {
      setErrorMsg('Enter a mobile number to receive a verification code.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber: otpPhone.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to send code');
      }
      setOtpSent(true);
      setStatusMsg(data.message || 'An OTP has been sent to the submitted mobile number.');
    } catch (err: any) {
      setErrorMsg(err.message || 'Could not send verification code.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber: otpPhone.trim(),
          code: otpCode.trim(),
          accountRole: otpRole,
          province,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Invalid verification code');
      }
      onLoginSuccess(data.user, data.token);
    } catch (err: any) {
      setErrorMsg(err.message || 'Code verification failed.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectAccountCard = (preset: SampleAccountPreset) => {
    setMode('signin');
    setErrorMsg(null);
    setPassword('');
    setIdentifier(preset.email || preset.username || '');
    setStatusMsg(
      `Enter the password for ${preset.fullName} (${preset.username || preset.email}) to sign in.`
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Current Signed-In Account Card */}
      {currentUser && (
        <div className="bg-emerald-950 text-white rounded-2xl p-5 border border-emerald-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-emerald-300 font-semibold">
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {t.auth.activeAccountLabel} · {t.roles[currentUser.accountRole].label}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold">{currentUser.fullName}</h2>
            <p className="text-xs text-emerald-100/80">
              {currentUser.farmName} · {currentUser.province}
            </p>
            <p className="text-[11px] text-emerald-200/70">
              {currentUser.email} {currentUser.phoneNumber ? `· ${currentUser.phoneNumber}` : ''}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onNavigateToHome}
              className="px-4 py-2 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>{t.auth.continueToWorkspace}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="px-3.5 py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold rounded-xl border border-stone-700 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t.header.signOut}</span>
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Main Auth Card */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden">
          <div className="p-5 bg-stone-900 text-white border-b border-stone-800">
            <h1 className="text-lg sm:text-xl font-bold flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>{t.auth.title}</span>
            </h1>
            <p className="text-xs text-stone-300 mt-1">{t.auth.subtitle}</p>
          </div>

          {/* Mode Tabs */}
          <div className="p-2 bg-stone-50 border-b border-stone-200 grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => {
                setMode('signin');
                setErrorMsg(null);
              }}
              className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                mode === 'signin'
                  ? 'bg-emerald-900 text-white shadow-xs'
                  : 'text-stone-700 hover:bg-stone-200/70'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{t.auth.signInTab}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setErrorMsg(null);
              }}
              className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                mode === 'signup'
                  ? 'bg-emerald-900 text-white shadow-xs'
                  : 'text-stone-700 hover:bg-stone-200/70'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>{t.auth.signUpTab}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('otp');
                setErrorMsg(null);
              }}
              className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                mode === 'otp'
                  ? 'bg-emerald-900 text-white shadow-xs'
                  : 'text-stone-700 hover:bg-stone-200/70'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>{t.auth.otpTab}</span>
            </button>
          </div>

          <div className="p-5 space-y-4">
            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {statusMsg && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{statusMsg}</span>
              </div>
            )}

            {/* Sign In Form */}
            {mode === 'signin' && (
              <form onSubmit={handleSignIn} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-stone-800 mb-1">
                    {t.auth.emailOrPhone}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="e.g. lindiwe@example.org or lindiwe.ndlovu"
                      className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-800 mb-1">
                    {t.auth.password}
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2.5 bg-emerald-900 hover:bg-emerald-950 disabled:opacity-50 text-white text-xs sm:text-sm font-bold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isLoading ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <Lock className="w-4 h-4" />
                  )}
                  <span>{t.auth.signInBtn}</span>
                </button>
              </form>
            )}

            {/* Sign Up Form */}
            {mode === 'signup' && (
              <form onSubmit={handleSignUp} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-800 mb-1">
                      {t.auth.fullName}
                    </label>
                    <div className="relative">
                      <User className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Lindiwe Ndlovu"
                        className="w-full pl-8 pr-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-800 mb-1">
                      {t.auth.plotOrFarmName}
                    </label>
                    <div className="relative">
                      <Sprout className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={farmName}
                        onChange={(e) => setFarmName(e.target.value)}
                        placeholder="e.g. Backyard Veg Garden"
                        className="w-full pl-8 pr-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-800 mb-1">
                      {t.auth.accountRoleLabel}
                    </label>
                    <select
                      value={accountRole}
                      onChange={(e) => setAccountRole(e.target.value as AccountRole)}
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    >
                      {ACCOUNT_ROLES.map((role) => (
                        <option key={role} value={role}>
                          {t.roles[role].label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-800 mb-1">
                      {t.auth.primaryFocusLabel}
                    </label>
                    <select
                      value={farmingType}
                      onChange={(e) => setFarmingType(e.target.value as FarmingType)}
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    >
                      {FARMING_TYPES.map((ft) => (
                        <option key={ft} value={ft}>
                          {ft}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-800 mb-1">
                      {t.auth.provinceLabel}
                    </label>
                    <div className="relative">
                      <MapPin className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <select
                        value={province}
                        onChange={(e) => setProvince(e.target.value as SouthAfricanProvince)}
                        className="w-full pl-8 pr-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
                      >
                        {SA_PROVINCES.filter((p) => p !== 'All South Africa').map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-800 mb-1">
                      {t.auth.mobileOptional}
                    </label>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="e.g. +27 00 000 0000"
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-800 mb-1">
                      {t.auth.emailLabel}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. name@example.org"
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-800 mb-1">
                      {t.auth.createPassword}
                    </label>
                    <input
                      type="password"
                      required
                      minLength={8}
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-800 mb-1">
                    Username (optional)
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. lindiwe.ndlovu"
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>

                <label className="flex items-start gap-2 text-xs text-stone-600 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    className="mt-0.5 rounded border-stone-300 text-emerald-800 focus:ring-emerald-700"
                  />
                  <span>
                    <button
                      type="button"
                      onClick={onOpenTerms}
                      className="underline font-semibold text-emerald-800 hover:text-emerald-950"
                    >
                      {t.footer.privacyLink}
                    </button>
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2.5 bg-emerald-900 hover:bg-emerald-950 disabled:opacity-50 text-white text-xs sm:text-sm font-bold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isLoading ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <UserPlus className="w-4 h-4" />
                  )}
                  <span>{t.auth.createAccountBtn}</span>
                </button>
              </form>
            )}

            {/* Mobile OTP Form */}
            {mode === 'otp' && (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-stone-800 mb-1">
                    {t.auth.accountRoleLabel}
                  </label>
                  <select
                    value={otpRole}
                    onChange={(e) => setOtpRole(e.target.value as AccountRole)}
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  >
                    {ACCOUNT_ROLES.map((role) => (
                      <option key={role} value={role}>
                        {t.roles[role].label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-800 mb-1">
                    {t.auth.mobileNumber}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="tel"
                      value={otpPhone}
                      onChange={(e) => setOtpPhone(e.target.value)}
                      placeholder="e.g. +27 00 000 0000"
                      className="flex-1 px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      disabled={isLoading}
                      className="px-4 py-2 bg-stone-900 hover:bg-stone-800 disabled:opacity-60 text-white text-xs font-semibold rounded-xl transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer"
                    >
                      {isLoading && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                      <span>
                        {isLoading ? 'Sending...' : otpSent ? t.auth.resendCode : t.auth.sendCode}
                      </span>
                    </button>
                  </div>
                </div>

                {otpSent && (
                  <>
                    <div>
                      <label className="block text-xs font-bold text-stone-800 mb-1">
                        {t.auth.otpLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value)}
                        placeholder="000000"
                        className="w-full px-3 py-2 text-xs sm:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-700 font-mono"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading || !otpCode.trim()}
                      className="w-full py-2.5 bg-emerald-900 hover:bg-emerald-950 disabled:opacity-50 text-white text-xs sm:text-sm font-bold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isLoading ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4" />
                      )}
                      <span>{t.auth.verifySignIn}</span>
                    </button>
                  </>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Different Account Presets Panel */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-stone-200 shadow-xs p-5 space-y-4">
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-stone-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-800" />
              <span>{t.auth.sampleAccountsTitle}</span>
            </h2>
            <p className="text-xs text-stone-600">{t.auth.sampleAccountsSubtitle}</p>
          </div>

          <div className="space-y-2.5">
            {sampleAccounts.map((preset) => {
              const isActive = currentUser?.email === preset.email;
              const roleInfo = t.roles[preset.accountRole];
              return (
                <button
                  key={preset.id}
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleSelectAccountCard(preset)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                    isActive
                      ? 'border-emerald-800 bg-emerald-50/70'
                      : 'border-stone-200 bg-stone-50/60 hover:border-emerald-700 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-emerald-900">
                      {roleInfo ? roleInfo.label : preset.accountRole}
                    </span>
                    {isActive ? (
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                        {t.auth.activeBadge}
                      </span>
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-stone-400" />
                    )}
                  </div>
                  <div className="text-sm font-bold text-stone-900 mt-1">
                    {preset.fullName}
                  </div>
                  <div className="text-xs text-stone-600">
                    {preset.farmName} · {preset.province}
                  </div>
                  <div className="text-[11px] text-stone-500 mt-1 font-mono">
                    {preset.username ? `${preset.username} · ` : ''}{preset.email}
                  </div>
                  <p className="text-[11px] text-stone-500 mt-1 leading-relaxed">
                    {roleInfo ? roleInfo.shortDesc : preset.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
