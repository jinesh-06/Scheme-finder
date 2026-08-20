import React, { useState, useEffect } from 'react';
import { getApiUrl } from './utils/apiConfig';
import {
  Sparkles,
  Filter,
  Search,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  RotateCcw,
  Printer,
  MessageSquareText,
  UserCheck,
  Building2,
  ChevronDown,
  Info,
  HelpCircle,
  Compass,
  FileDown,
  Loader2,
  Bookmark,
  SlidersHorizontal,
  ArrowLeft,
  X,
  Check,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { DisclaimerBanner } from './components/DisclaimerBanner';
import { HeroLanding } from './components/HeroLanding';
import { ProfileForm } from './components/ProfileForm';
import { SchemeCard } from './components/SchemeCard';
import { SchemeDetailModal } from './components/SchemeDetailModal';
import { SchemeComparisonModal } from './components/SchemeComparisonModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { FollowUpChatModal } from './components/FollowUpChatModal';
import { InfoModal } from './components/InfoModal';
import { AadhaarSeedingModal } from './components/AadhaarSeedingModal';
import { EvaluatedScheme, Language, SchemeCategory, UserProfile } from './types';
import { UI_TRANSLATIONS } from './utils/translations';
import { SCHEMES_DATABASE } from './data/schemes';
import { rankAllSchemesForProfile } from './utils/eligibilityEngine';
import { searchSchemesSemantically } from './utils/semanticSearch';
import { CATEGORY_TRANSLATIONS } from './utils/schemeTranslator';
import { generateEligibilityReportPdf } from './utils/pdfReportGenerator';

const DEFAULT_PROFILE: UserProfile = {
  state: 'Uttar Pradesh',
  district: 'Varanasi',
  areaType: 'rural',
  age: 38,
  gender: 'female',
  annualFamilyIncome: 120000,
  occupation: 'daily_wage_laborer',
  socialCategory: 'OBC',
  ownsHouse: true,
  hasPuccaHouse: false,
  hasBplCard: true,
  hasBankAccount: true,
  isAadhaarLinked: true,
  isDifferentlyAbled: false,
  hasGirlChildUnder10: true,
  isPregnantOrLactating: false,
  freeTextQuery: '',
};

export function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [results, setResults] = useState<EvaluatedScheme[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);

  // View state: 'landing' | 'assessment' | 'results'
  const [currentView, setCurrentView] = useState<'landing' | 'assessment' | 'results'>('landing');

  // Favorites & Comparison state (stored in localStorage for non-sensitive scheme IDs)
  const [savedSchemeIds, setSavedSchemeIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('scheme_finder_saved');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [comparedSchemeIds, setComparedSchemeIds] = useState<string[]>([]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  // Filter & Search states
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'LIKELY_ELIGIBLE' | 'POSSIBLY_ELIGIBLE' | 'NOT_ELIGIBLE'>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals state
  const [selectedScheme, setSelectedScheme] = useState<EvaluatedScheme | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatTargetScheme, setChatTargetScheme] = useState<EvaluatedScheme | null>(null);
  const [chatInitialQuery, setChatInitialQuery] = useState<string>('');
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [isAadhaarModalOpen, setIsAadhaarModalOpen] = useState(false);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = UI_TRANSLATIONS[language] || UI_TRANSLATIONS.en;

  useEffect(() => {
    try {
      localStorage.setItem('scheme_finder_saved', JSON.stringify(savedSchemeIds));
    } catch (err) {
      console.error('Failed to persist saved schemes:', err);
    }
  }, [savedSchemeIds]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const toggleSaveScheme = (schemeId: string) => {
    if (savedSchemeIds.includes(schemeId)) {
      setSavedSchemeIds(prev => prev.filter(id => id !== schemeId));
      showToast(language === 'hi' ? 'सेव सूची से हटाया गया' : 'Removed from Saved Schemes');
    } else {
      setSavedSchemeIds(prev => [...prev, schemeId]);
      showToast(language === 'hi' ? 'योजना सेव की गई!' : 'Scheme saved to your list!');
    }
  };

  const toggleCompareScheme = (schemeId: string) => {
    if (comparedSchemeIds.includes(schemeId)) {
      setComparedSchemeIds(prev => prev.filter(id => id !== schemeId));
    } else {
      if (comparedSchemeIds.length >= 4) {
        showToast(language === 'hi' ? 'अधिकतम 4 योजनाओं की तुलना की जा सकती है' : 'Maximum 4 schemes can be compared');
        return;
      }
      setComparedSchemeIds(prev => [...prev, schemeId]);
    }
  };

  const handleDownloadReport = async () => {
    if (!results) return;
    setIsGeneratingPdf(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 50));
      generateEligibilityReportPdf({
        profile,
        results,
        language,
        aiAnalysis: aiAnalysis || undefined,
      });
    } catch (error) {
      console.error('Error generating PDF report:', error);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleProfileSubmit = async (submittedProfile: UserProfile) => {
    setProfile(submittedProfile);
    setIsLoading(true);
    setCurrentView('results');

    try {
      const deterministicResults = rankAllSchemesForProfile(SCHEMES_DATABASE, submittedProfile);
      setResults(deterministicResults);

      const response = await fetch(getApiUrl('/api/evaluate-profile'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile: submittedProfile, language }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.data?.results) {
          setResults(data.data.results);
        }
        if (data.data?.aiAnalysisEn || data.data?.aiAnalysisHi) {
          setAiAnalysis(data.data.aiAnalysisEn || data.data.aiAnalysisHi);
        }
      }
    } catch (error) {
      console.error('Error submitting profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResults(null);
    setAiAnalysis(null);
    setProfile(DEFAULT_PROFILE);
    setStatusFilter('ALL');
    setCategoryFilter('ALL');
    setSearchQuery('');
    setShowSavedOnly(false);
    setCurrentView('landing');
  };

  const handleHeroSearch = (query: string) => {
    setSearchQuery(query);
    const searchRes = searchSchemesSemantically(SCHEMES_DATABASE, query, profile);
    setResults(searchRes.results);
    setCurrentView('results');
  };

  const handleHeroSelectCategory = (cat: SchemeCategory) => {
    setCategoryFilter(cat);
    const deterministicResults = rankAllSchemesForProfile(SCHEMES_DATABASE, profile);
    setResults(deterministicResults);
    setCurrentView('results');
  };

  const handleOpenChat = (schemeItem?: EvaluatedScheme, query?: string) => {
    setChatTargetScheme(schemeItem || null);
    setChatInitialQuery(query || '');
    setIsChatOpen(true);
  };

  // Evaluated schemes list for UI
  const currentSchemesToDisplay = results || rankAllSchemesForProfile(SCHEMES_DATABASE, profile);

  const filteredResults = currentSchemesToDisplay.filter(item => {
    if (showSavedOnly && !savedSchemeIds.includes(item.scheme.id)) {
      return false;
    }

    if (statusFilter !== 'ALL' && item.verdict !== statusFilter) {
      return false;
    }

    if (categoryFilter !== 'ALL' && item.scheme.category !== categoryFilter) {
      return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = item.scheme.nameEn.toLowerCase().includes(q) || item.scheme.nameHi.includes(q);
      const matchCode = item.scheme.code.toLowerCase().includes(q);
      const matchDesc = item.scheme.plainSummaryEn.toLowerCase().includes(q) || item.scheme.plainSummaryHi.includes(q);
      const matchTag = item.scheme.tags.some(tag => tag.toLowerCase().includes(q));
      if (!matchName && !matchCode && !matchDesc && !matchTag) {
        return false;
      }
    }

    return true;
  });

  const comparedSchemesList = currentSchemesToDisplay.filter(item => comparedSchemeIds.includes(item.scheme.id));

  const likelyCount = currentSchemesToDisplay.filter(r => r.verdict === 'LIKELY_ELIGIBLE').length;
  const possibleCount = currentSchemesToDisplay.filter(r => r.verdict === 'POSSIBLY_ELIGIBLE').length;
  const notEligibleCount = currentSchemesToDisplay.filter(r => r.verdict === 'NOT_ELIGIBLE').length;

  const allCategories: SchemeCategory[] = [
    'Housing',
    'Agriculture',
    'Healthcare',
    'Pension',
    'Women & Child',
    'Employment & Livelihood',
    'Financial Inclusion',
    'Education',
    'Disability',
    'Students',
    'Senior Citizens',
    'Social Welfare',
  ];

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 flex flex-col font-sans selection:bg-orange-200 selection:text-orange-900">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 px-4 py-3 rounded-2xl bg-slate-900 text-white font-bold text-xs sm:text-sm shadow-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-4">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navbar */}
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        onReset={handleReset}
        onOpenInfo={() => setIsInfoModalOpen(true)}
        onOpenAiAssistant={() => handleOpenChat()}
        onOpenAadhaarSeeding={() => setIsAadhaarModalOpen(true)}
        onOpenSavedSchemes={() => {
          setShowSavedOnly(true);
          setCurrentView('results');
        }}
        onOpenComparison={() => setIsComparisonOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        savedCount={savedSchemeIds.length}
        comparedCount={comparedSchemeIds.length}
        hasResults={!!results}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        <DisclaimerBanner language={language} />

        {/* View Mode 1: Landing Page */}
        {currentView === 'landing' && (
          <HeroLanding
            language={language}
            onStartAssessment={() => setCurrentView('assessment')}
            onSearch={handleHeroSearch}
            onSelectCategory={handleHeroSelectCategory}
          />
        )}

        {/* View Mode 2: Profile Intake Assessment Form */}
        {currentView === 'assessment' && (
          <div className="space-y-4 max-w-4xl mx-auto">
            <button
              onClick={() => setCurrentView('landing')}
              className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{language === 'hi' ? 'मुख्य पृष्ठ पर वापस' : 'Back to Home'}</span>
            </button>

            <ProfileForm
              initialProfile={profile}
              language={language}
              onSubmit={handleProfileSubmit}
              isLoading={isLoading}
              onOpenAadhaarSeeding={() => setIsAadhaarModalOpen(true)}
            />
          </div>
        )}

        {/* View Mode 3: Evaluated Results Dashboard */}
        {currentView === 'results' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Dashboard Header */}
            <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                    {likelyCount} {t.likelyEligible}
                  </span>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                    {possibleCount} {t.possiblyEligible}
                  </span>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200">
                    {notEligibleCount} {t.notEligible}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  {showSavedOnly
                    ? (language === 'hi' ? 'सेव की गई योजनाएं' : 'Saved Schemes')
                    : t.step2Title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  {language === 'hi'
                    ? `प्रोफाइल: ${profile.state}, ${profile.areaType === 'rural' ? 'ग्रामीण' : 'शहरी'}, आय ₹${profile.annualFamilyIncome?.toLocaleString('en-IN')}, ${profile.socialCategory}`
                    : `Profile: ${profile.state}, ${profile.areaType}, Income ₹${profile.annualFamilyIncome?.toLocaleString('en-IN')}, ${profile.socialCategory}`}
                </p>
              </div>

              {/* Header Actions */}
              <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                <button
                  type="button"
                  onClick={handleDownloadReport}
                  disabled={isGeneratingPdf}
                  className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-900 disabled:opacity-75 text-white text-xs sm:text-sm font-bold shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  {isGeneratingPdf ? <Loader2 className="w-4 h-4 animate-spin shrink-0" /> : <FileDown className="w-4 h-4 shrink-0" />}
                  <span>{isGeneratingPdf ? (t.generatingPdf || 'Generating PDF...') : (t.downloadReportBtn || 'Download Report')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCurrentView('assessment')}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold border border-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.editProfileBtn}</span>
                </button>
              </div>
            </div>

            {/* AI Advisor Synthesis Banner */}
            {aiAnalysis && (
              <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-emerald-500/10 rounded-2xl p-5 border border-amber-200/80 shadow-xs space-y-2">
                <div className="flex items-center space-x-2 text-slate-900 font-bold text-sm">
                  <div className="w-6 h-6 rounded-md bg-amber-500 text-white flex items-center justify-center font-bold text-xs">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <span>{language === 'hi' ? 'योजना AI सलाहकार विश्लेषण (Grounded RAG)' : 'Grounded Scheme Advisor Summary'}</span>
                </div>
                <div className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
                  {aiAnalysis}
                </div>
              </div>
            )}

            {/* Toolbar: Search, Status Tabs, Category Pills */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs space-y-3">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                {/* Search Box */}
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder || 'Search government schemes...'}
                    className="w-full h-10 pl-9 pr-4 rounded-xl border border-slate-300 bg-slate-50 text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                  />
                </div>

                {/* Status Filter Tabs */}
                <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto scrollbar-none">
                  <button
                    onClick={() => {
                      setStatusFilter('ALL');
                      setShowSavedOnly(false);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 cursor-pointer ${
                      statusFilter === 'ALL' && !showSavedOnly
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {t.filterAll} ({currentSchemesToDisplay.length})
                  </button>
                  <button
                    onClick={() => {
                      setStatusFilter('LIKELY_ELIGIBLE');
                      setShowSavedOnly(false);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 flex items-center gap-1 cursor-pointer ${
                      statusFilter === 'LIKELY_ELIGIBLE'
                        ? 'bg-emerald-700 text-white'
                        : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{t.likelyEligible} ({likelyCount})</span>
                  </button>
                  <button
                    onClick={() => {
                      setStatusFilter('POSSIBLY_ELIGIBLE');
                      setShowSavedOnly(false);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 flex items-center gap-1 cursor-pointer ${
                      statusFilter === 'POSSIBLY_ELIGIBLE'
                        ? 'bg-amber-600 text-white'
                        : 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'
                    }`}
                  >
                    <AlertTriangle className="w-3 h-3" />
                    <span>{t.possiblyEligible} ({possibleCount})</span>
                  </button>
                  <button
                    onClick={() => {
                      setStatusFilter('NOT_ELIGIBLE');
                      setShowSavedOnly(false);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 flex items-center gap-1 cursor-pointer ${
                      statusFilter === 'NOT_ELIGIBLE'
                        ? 'bg-rose-700 text-white'
                        : 'bg-rose-50 text-rose-900 border border-rose-200 hover:bg-rose-100'
                    }`}
                  >
                    <XCircle className="w-3 h-3" />
                    <span>{t.notEligible} ({notEligibleCount})</span>
                  </button>
                </div>
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none pt-1 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-500 shrink-0 mr-1">
                  {t.categoryFilterLabel || 'Category'}:
                </span>
                <button
                  onClick={() => setCategoryFilter('ALL')}
                  className={`text-xs px-2.5 py-1 rounded-md transition-colors shrink-0 font-medium cursor-pointer ${
                    categoryFilter === 'ALL'
                      ? 'bg-slate-800 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {t.filterAll}
                </button>
                {allCategories.map(cat => {
                  const localizedCatName = CATEGORY_TRANSLATIONS[cat]?.[language] || CATEGORY_TRANSLATIONS[cat]?.en || cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`text-xs px-2.5 py-1 rounded-md transition-colors shrink-0 font-medium cursor-pointer ${
                        categoryFilter === cat
                          ? 'bg-slate-800 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {localizedCatName}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scheme Grid */}
            {filteredResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredResults.map((item, idx) => (
                  <SchemeCard
                    key={item.scheme.id}
                    item={item}
                    index={idx}
                    language={language}
                    isSaved={savedSchemeIds.includes(item.scheme.id)}
                    isCompared={comparedSchemeIds.includes(item.scheme.id)}
                    onSelect={setSelectedScheme}
                    onAskAi={schemeItem => handleOpenChat(schemeItem)}
                    onToggleSave={toggleSaveScheme}
                    onToggleCompare={toggleCompareScheme}
                  />
                ))}
              </div>
            ) : (
              /* Empty State */
              <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{t.noSchemesFound}</h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  {t.noSchemesDesc}
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setStatusFilter('ALL');
                      setCategoryFilter('ALL');
                      setSearchQuery('');
                      setShowSavedOnly(false);
                    }}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {language === 'hi' ? 'सभी फिल्टर हटाएं' : 'Clear All Filters'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Floating AI Assistant Button */}
      <button
        id="floating-ai-assistant-btn"
        onClick={() => handleOpenChat()}
        className="fixed bottom-6 right-6 z-40 px-4 py-3 bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-600 hover:from-amber-600 hover:to-orange-600 text-white font-bold rounded-2xl shadow-xl shadow-orange-500/30 flex items-center gap-2.5 transition-all transform hover:scale-105 active:scale-95 cursor-pointer ring-2 ring-white/30"
        title={t.chatTitle}
      >
        <div className="relative">
          <Sparkles className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
          </span>
        </div>
        <span className="text-xs sm:text-sm font-bold tracking-tight">{t.chatTitle}</span>
      </button>

      {/* Modals */}
      <SchemeDetailModal
        item={selectedScheme}
        language={language}
        profile={profile}
        onClose={() => setSelectedScheme(null)}
        onOpenChatWithQuery={query => handleOpenChat(selectedScheme || undefined, query)}
      />

      <SchemeComparisonModal
        isOpen={isComparisonOpen}
        schemes={comparedSchemesList}
        language={language}
        onClose={() => setIsComparisonOpen(false)}
        onRemoveScheme={toggleCompareScheme}
      />

      <AdminDashboardModal
        isOpen={isAdminOpen}
        language={language}
        onClose={() => setIsAdminOpen(false)}
      />

      <FollowUpChatModal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        language={language}
        profile={profile}
        evaluatedSchemes={currentSchemesToDisplay}
        initialScheme={chatTargetScheme?.scheme}
        initialQuery={chatInitialQuery}
      />

      <InfoModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        language={language}
      />

      <AadhaarSeedingModal
        isOpen={isAadhaarModalOpen}
        onClose={() => setIsAadhaarModalOpen(false)}
        language={language}
      />

      {/* Footer */}
      <footer className="mt-auto bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-medium text-slate-700">
            {language === 'hi'
              ? 'योजना खोजकर्ता — भारत सरकार की कल्याणकारी योजनाओं हेतु नागरिक मार्गदर्शिका'
              : 'Scheme Finder — Citizen Guidance Portal for Indian Government Welfare Schemes'}
          </p>
          <p className="text-[11px] text-slate-400">
            {t.officialDisclaimer}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
