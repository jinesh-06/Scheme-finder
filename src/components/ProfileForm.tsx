import React, { useState } from 'react';
import {
  MapPin,
  User,
  IndianRupee,
  Briefcase,
  Home,
  FileCheck2,
  Sparkles,
  HelpCircle,
  Tractor,
  HardHat,
  ShoppingBag,
  Building,
  GraduationCap,
  HeartHandshake,
  Hammer,
  Accessibility,
  Heart,
  Baby,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  ShieldAlert,
  Info,
} from 'lucide-react';
import { Language, OccupationCategory, SocialCategory, UserProfile } from '../types';
import { INDIAN_STATES_DISTRICTS } from '../data/geo';
import { UI_TRANSLATIONS } from '../utils/translations';

interface ProfileFormProps {
  initialProfile: UserProfile;
  language: Language;
  onSubmit: (profile: UserProfile) => void;
  isLoading: boolean;
  onOpenAadhaarSeeding?: () => void;
}

export const ProfileForm: React.FC<ProfileFormProps> = ({
  initialProfile,
  language,
  onSubmit,
  isLoading,
  onOpenAadhaarSeeding,
}) => {
  const t = UI_TRANSLATIONS[language] || UI_TRANSLATIONS.en;
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [currentStep, setCurrentStep] = useState(1);
  const [districtSearch, setDistrictSearch] = useState(initialProfile.district || '');
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const selectedStateObj = INDIAN_STATES_DISTRICTS.find(s => s.name === profile.state);
  const districts = selectedStateObj ? selectedStateObj.districts : [];

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newState = e.target.value;
    setProfile(prev => ({
      ...prev,
      state: newState,
      district: '',
    }));
    setDistrictSearch('');
  };

  const handlePresetIncome = (amount: number) => {
    setProfile(prev => ({ ...prev, annualFamilyIncome: amount }));
  };

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 300, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 300, behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(profile);
  };

  const toggleTooltip = (key: string) => {
    setActiveTooltip(activeTooltip === key ? null : key);
  };

  const steps = [
    { number: 1, labelEn: 'Basic Info', labelHi: 'मूल जानकारी' },
    { number: 2, labelEn: 'Location', labelHi: 'स्थान विवरण' },
    { number: 3, labelEn: 'Economic', labelHi: 'आर्थिक विवरण' },
    { number: 4, labelEn: 'Occupation', labelHi: 'व्यवसाय व वर्ग' },
    { number: 5, labelEn: 'Family & Flags', labelHi: 'विशेष स्थितियां' },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden animate-in fade-in duration-200">
      {/* Step Progress Bar */}
      <div className="bg-slate-900 text-white p-4 sm:p-6 border-b border-slate-800">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-extrabold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-orange-400" />
              <span>
                {language === 'hi'
                  ? `चरण ${currentStep} / 5: ${steps[currentStep - 1].labelHi}`
                  : `Step ${currentStep} of 5: ${steps[currentStep - 1].labelEn}`}
              </span>
            </h2>
            <button
              type="button"
              onClick={() => {
                setProfile(initialProfile);
                setCurrentStep(1);
              }}
              className="text-xs text-slate-400 hover:text-white underline cursor-pointer"
            >
              {t.resetBtn}
            </button>
          </div>

          {/* Stepper Dots */}
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-slate-800 z-0" />
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-orange-500 transition-all duration-300 z-0"
              style={{ width: `${((currentStep - 1) / 4) * 100}%` }}
            />

            {steps.map(step => {
              const isCompleted = step.number < currentStep;
              const isCurrent = step.number === currentStep;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setCurrentStep(step.number)}
                  className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all cursor-pointer ${
                    isCompleted
                      ? 'bg-emerald-500 text-white shadow-md'
                      : isCurrent
                      ? 'bg-orange-500 text-white ring-4 ring-orange-500/30 font-black'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : step.number}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-8">
        {/* Step 1: Basic Personal Info */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                <User className="w-5 h-5 text-orange-600" />
                <span>{t.personalSection}</span>
              </h3>
              <button
                type="button"
                onClick={() => toggleTooltip('ageGender')}
                className="text-xs text-orange-600 flex items-center gap-1 hover:underline cursor-pointer"
              >
                <Info className="w-3.5 h-3.5" />
                <span>{language === 'hi' ? 'यह क्यों पूछा जा रहा है?' : 'Why is this required?'}</span>
              </button>
            </div>

            {activeTooltip === 'ageGender' && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900">
                {language === 'hi'
                  ? 'सरकारी पेंशन, छात्रवृत्ति और स्वास्थ्य योजनाओं में आयु सीमा और लिंग पात्रता की मुख्य शर्त होती है।'
                  : 'Age and gender are statutory eligibility bounds for pensions, student schemes, and maternity benefits.'}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Age */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">{t.ageLabel} *</label>
                <input
                  type="number"
                  min={0}
                  max={110}
                  value={profile.age ?? ''}
                  onChange={e =>
                    setProfile(prev => ({
                      ...prev,
                      age: e.target.value ? parseInt(e.target.value, 10) : null,
                    }))
                  }
                  placeholder={t.agePlaceholder}
                  className="w-full h-11 px-4 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  required
                />
              </div>

              {/* Gender */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">{t.genderLabel} *</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'female', label: t.genderFemale },
                    { id: 'male', label: t.genderMale },
                    { id: 'transgender', label: t.genderTransgender },
                    { id: 'other', label: 'Other' },
                  ].map(g => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setProfile(prev => ({ ...prev, gender: g.id as any }))}
                      className={`h-11 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        profile.gender === g.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Location */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-orange-600" />
                <span>{t.locationSection}</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* State */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">{t.stateLabel} *</label>
                <select
                  value={profile.state}
                  onChange={handleStateChange}
                  className="w-full h-11 px-4 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white"
                  required
                >
                  {INDIAN_STATES_DISTRICTS.map(st => (
                    <option key={st.name} value={st.name}>
                      {st.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Area Type */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">{t.areaTypeLabel} *</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setProfile(prev => ({ ...prev, areaType: 'rural' }))}
                    className={`h-11 rounded-xl text-xs font-bold border transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                      profile.areaType === 'rural'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span>🌾 {t.rural}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setProfile(prev => ({ ...prev, areaType: 'urban' }))}
                    className={`h-11 rounded-xl text-xs font-bold border transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                      profile.areaType === 'urban'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span>🏙️ {t.urban}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Economic Info */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                <IndianRupee className="w-5 h-5 text-orange-600" />
                <span>{t.financialSection}</span>
              </h3>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">{t.incomeLabel} *</label>
                <input
                  type="number"
                  min={0}
                  step={5000}
                  value={profile.annualFamilyIncome ?? ''}
                  onChange={e =>
                    setProfile(prev => ({
                      ...prev,
                      annualFamilyIncome: e.target.value ? parseInt(e.target.value, 10) : null,
                    }))
                  }
                  placeholder={t.incomePlaceholder}
                  className="w-full h-11 px-4 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  required
                />
                <p className="text-[11px] text-slate-500">{t.incomeHelp}</p>
              </div>

              {/* Income Presets */}
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handlePresetIncome(90000)}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  {t.incomePresets.below1L}
                </button>
                <button
                  type="button"
                  onClick={() => handlePresetIncome(150000)}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  {t.incomePresets.oneTo2L}
                </button>
                <button
                  type="button"
                  onClick={() => handlePresetIncome(300000)}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  {t.incomePresets.twoTo5L}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Occupation & Social Category */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-orange-600" />
                <span>{t.occupationLabel}</span>
              </h3>
            </div>

            <div className="space-y-6">
              {/* Occupation selection */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { id: 'farmer', label: t.occFarmer, icon: Tractor },
                  { id: 'daily_wage_laborer', label: t.occLaborer, icon: HardHat },
                  { id: 'street_vendor', label: t.occVendor, icon: ShoppingBag },
                  { id: 'self_employed', label: t.occSelfEmployed, icon: Building },
                  { id: 'student', label: t.occStudent, icon: GraduationCap },
                  { id: 'senior_citizen', label: t.occSeniorCitizen, icon: HeartHandshake },
                  { id: 'artisan_craftsman', label: t.occArtisan, icon: Hammer },
                  { id: 'differently_abled', label: t.occDifferentlyAbled, icon: Accessibility },
                  { id: 'other', label: t.occOther, icon: Briefcase },
                ].map(item => {
                  const Icon = item.icon;
                  const isSelected = profile.occupation === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setProfile(prev => ({ ...prev, occupation: item.id as any }))}
                      className={`p-3 rounded-2xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-orange-50 border-orange-500 text-orange-950 font-bold shadow-xs'
                          : 'bg-slate-50 border-slate-200/80 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-orange-600 text-white' : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Social Category */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">{t.socialCategoryLabel} *</label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {['General', 'OBC', 'SC', 'ST', 'EWS', 'Minority'].map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setProfile(prev => ({ ...prev, socialCategory: cat as SocialCategory }))}
                      className={`h-11 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        profile.socialCategory === cat
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Special Family & Household Flags */}
        {currentStep === 5 && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                <Home className="w-5 h-5 text-orange-600" />
                <span>{t.householdSection}</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Pucca House */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{t.hasPuccaHouseLabel}</h4>
                  <p className="text-[11px] text-slate-500">Required for PMAY Housing Grants</p>
                </div>
                <button
                  type="button"
                  onClick={() => setProfile(prev => ({ ...prev, hasPuccaHouse: !prev.hasPuccaHouse }))}
                  className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer ${
                    profile.hasPuccaHouse ? 'bg-emerald-600' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white transition-transform ${
                      profile.hasPuccaHouse ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* BPL Card */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{t.hasBplCardLabel}</h4>
                  <p className="text-[11px] text-slate-500">Ration / Antyodaya / SECC List</p>
                </div>
                <button
                  type="button"
                  onClick={() => setProfile(prev => ({ ...prev, hasBplCard: !prev.hasBplCard }))}
                  className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer ${
                    profile.hasBplCard ? 'bg-emerald-600' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white transition-transform ${
                      profile.hasBplCard ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Girl Child under 10 */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{t.hasGirlChildLabel}</h4>
                  <p className="text-[11px] text-slate-500">Sukanya Samriddhi Yojana</p>
                </div>
                <button
                  type="button"
                  onClick={() => setProfile(prev => ({ ...prev, hasGirlChildUnder10: !prev.hasGirlChildUnder10 }))}
                  className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer ${
                    profile.hasGirlChildUnder10 ? 'bg-emerald-600' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white transition-transform ${
                      profile.hasGirlChildUnder10 ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Differently Abled */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{t.isDifferentlyAbledLabel}</h4>
                  <p className="text-[11px] text-slate-500">UDID Disability Card</p>
                </div>
                <button
                  type="button"
                  onClick={() => setProfile(prev => ({ ...prev, isDifferentlyAbled: !prev.isDifferentlyAbled }))}
                  className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer ${
                    profile.isDifferentlyAbled ? 'bg-emerald-600' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white transition-transform ${
                      profile.isDifferentlyAbled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Navigation & Submit Controls */}
        <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{language === 'hi' ? 'पीछे' : 'Back'}</span>
            </button>
          ) : (
            <div />
          )}

          {currentStep < 5 ? (
            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>{language === 'hi' ? 'अगला कदम' : 'Next Step'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isLoading}
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-sm font-black shadow-lg shadow-emerald-900/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isLoading ? t.evaluatingBtn : t.submitBtn}</span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
