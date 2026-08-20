import React, { useState } from 'react';
import {
  Sparkles,
  Search,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
  Building2,
  FileCheck,
  HelpCircle,
  TrendingUp,
} from 'lucide-react';
import { Language, SchemeCategory } from '../types';
import { CATEGORY_TRANSLATIONS } from '../utils/schemeTranslator';

interface HeroLandingProps {
  language: Language;
  onStartAssessment: () => void;
  onSearch: (query: string) => void;
  onSelectCategory: (category: SchemeCategory) => void;
}

export function HeroLanding({
  language,
  onStartAssessment,
  onSearch,
  onSelectCategory,
}: HeroLandingProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  const sampleQueries = [
    'I am a farmer and need financial assistance',
    'I need a housing scheme for rural area',
    'Scholarships for college students',
    'Government welfare schemes for women',
    'Pension scheme for senior citizens',
  ];

  const sampleQueriesHi = [
    'मैं किसान हूँ और कृषि अनुदान सहायता चाहिए',
    'ग्रामीण क्षेत्र में पक्का मकान हेतु आवास योजना',
    'छात्रों के लिए सरकारी छात्रवृत्ति योजनाएं',
    'महिलाओं के लिए वित्तीय सहायता योजनाएं',
    'वरिष्ठ नागरिकों हेतु वृद्धावस्था पेंशन',
  ];

  const queriesToDisplay = language === 'hi' ? sampleQueriesHi : sampleQueries;

  const categories: SchemeCategory[] = [
    'Agriculture',
    'Housing',
    'Healthcare',
    'Pension',
    'Women & Child',
    'Students',
    'Disability',
    'Employment & Livelihood',
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-300">
      {/* Hero Container */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-2xl relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-orange-500/20 to-amber-500/20 text-orange-300 border border-orange-500/30 text-xs sm:text-sm font-semibold shadow-xs">
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span>
              {language === 'hi'
                ? 'भारत सरकार की सत्यापित जनकल्याणकारी योजनाएं'
                : 'Verified Indian Government Welfare Discovery Platform'}
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            {language === 'hi'
              ? 'उन सभी सरकारी योजनाओं को खोजें जिनके आप पात्र हैं'
              : 'Find Government Schemes You Are Eligible For'}
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {language === 'hi'
              ? 'कुछ सरल प्रश्नों के उत्तर दें और अपने लिए प्रासंगिक सरकारी योजनाएं, लाभ, आवश्यक दस्तावेज और आवेदन जानकारी प्राप्त करें।'
              : 'Answer a few simple questions and discover government schemes, benefits, documents, and application information relevant to you.'}
          </p>

          {/* Natural Language Search Bar */}
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto relative pt-2">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={
                  language === 'hi'
                    ? 'सरकारी योजनाएं खोजें या अपनी आवश्यकता लिखें...'
                    : 'Search government schemes or describe what you need...'
                }
                className="w-full h-14 pl-12 pr-32 rounded-2xl bg-white text-slate-900 placeholder:text-slate-400 text-sm sm:text-base font-medium shadow-xl focus:outline-none focus:ring-4 focus:ring-orange-500/50 transition-all"
              />
              <button
                type="submit"
                className="absolute right-2 px-5 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>{language === 'hi' ? 'खोजें' : 'Search'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Example Suggestions */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-slate-400 font-semibold">{language === 'hi' ? 'उदाहरण:' : 'Try:'}</span>
            {queriesToDisplay.slice(0, 3).map((q, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setSearchQuery(q);
                  onSearch(q);
                }}
                className="px-3 py-1 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors cursor-pointer"
              >
                "{q}"
              </button>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onStartAssessment}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-black text-base rounded-2xl shadow-xl shadow-emerald-900/30 transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{language === 'hi' ? 'पात्रता जांच शुरू करें' : 'Start Finding Schemes'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Browse Categories */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {language === 'hi' ? 'श्रेणी अनुसार योजनाएं' : 'Browse Categories'}
          </h2>
          <span className="text-xs text-slate-500 font-medium">18+ Central Schemes</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categories.map(cat => {
            const label = CATEGORY_TRANSLATIONS[cat]?.[language] || CATEGORY_TRANSLATIONS[cat]?.en || cat;
            return (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className="p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-orange-500 hover:shadow-md transition-all text-left space-y-2 group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-700 group-hover:bg-orange-600 group-hover:text-white flex items-center justify-center transition-colors">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-orange-700 transition-colors">
                  {label}
                </h3>
              </button>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {language === 'hi' ? 'यह कैसे काम करता है?' : 'How It Works'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            {language === 'hi'
              ? '3 आसान चरणों में अपनी योजनाओं का पता लगाएं'
              : 'Find your relevant welfare schemes in 3 simple steps'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/60 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-orange-600 text-white font-black text-base flex items-center justify-center">
              1
            </div>
            <h3 className="text-base font-bold text-slate-900">
              {language === 'hi' ? 'प्रोफाइल विवरण भरें' : 'Answer Simple Questions'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {language === 'hi'
                ? 'आयु, आय, व्यवसाय, निवास स्थान और श्रेणी संबंधी प्राथमिक प्रश्नों के उत्तर दें।'
                : 'Enter basic profile info like age, income, area, and occupation without sensitive identity numbers.'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/60 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-orange-600 text-white font-black text-base flex items-center justify-center">
              2
            </div>
            <h3 className="text-base font-bold text-slate-900">
              {language === 'hi' ? 'सत्यापित मिलान देखें' : 'Instant Eligibility Scoring'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {language === 'hi'
                ? 'हमारा इंजन सरकारी नियमों के अनुसार 3 श्रेणियों (पात्र, संभावित पात्र, अपात्र) में मिलान दिखाता है।'
                : 'Our rule engine evaluates eligibility into Eligible, Needs Verification, and Not Eligible states.'}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/60 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-orange-600 text-white font-black text-base flex items-center justify-center">
              3
            </div>
            <h3 className="text-base font-bold text-slate-900">
              {language === 'hi' ? 'कागजात तैयार करें व आवेदन करें' : 'Get Checklist & Official Link'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {language === 'hi'
                ? 'जरूरी दस्तावेजों की सूची और सीधे आधिकारिक पोर्टल/ब्लॉक कार्यालय का मार्गदर्शन प्राप्त करें।'
                : 'Download PDF checklist, view exact required documents, and apply on official portals.'}
            </p>
          </div>
        </div>
      </section>

      {/* Trust & Privacy Notice */}
      <section className="bg-emerald-50 rounded-3xl p-6 border border-emerald-200/80 flex flex-col md:flex-row items-center gap-5">
        <div className="w-12 h-12 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div className="space-y-1 text-center md:text-left">
          <h3 className="text-base font-bold text-emerald-900">
            {language === 'hi' ? '100% निजता सुरक्षा एवं आधार सुरक्षा' : '100% Privacy & Aadhaar Security Protected'}
          </h3>
          <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed">
            {language === 'hi'
              ? 'हम आपका आधार नंबर कभी भी स्टोर नहीं करते हैं। सभी डेटा आपकी ही डिवाइस में सुरक्षित रहता है।'
              : 'We never store raw Aadhaar numbers or personal identity files. All evaluation is processed transiently for citizen guidance only.'}
          </p>
        </div>
      </section>
    </div>
  );
}
