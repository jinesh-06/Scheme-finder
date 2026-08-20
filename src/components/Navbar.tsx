import React, { useState } from 'react';
import {
  Globe2,
  RefreshCw,
  FileText,
  ShieldCheck,
  ChevronDown,
  Sparkles,
  Bookmark,
  Activity,
  Home,
  SlidersHorizontal,
} from 'lucide-react';
import { Language } from '../types';
import { UI_TRANSLATIONS } from '../utils/translations';
import { getLanguageInfo } from '../utils/languages';
import { LanguageSelectorModal } from './LanguageSelectorModal';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onReset: () => void;
  onOpenInfo: () => void;
  onOpenAiAssistant: () => void;
  onOpenAadhaarSeeding: () => void;
  onOpenSavedSchemes: () => void;
  onOpenComparison: () => void;
  onOpenAdmin: () => void;
  savedCount?: number;
  comparedCount?: number;
  hasResults: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onLanguageChange,
  onReset,
  onOpenInfo,
  onOpenAiAssistant,
  onOpenAadhaarSeeding,
  onOpenSavedSchemes,
  onOpenComparison,
  onOpenAdmin,
  savedCount = 0,
  comparedCount = 0,
  hasResults,
}) => {
  const t = UI_TRANSLATIONS[language] || UI_TRANSLATIONS.en;
  const currentLangInfo = getLanguageInfo(language);
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 bg-slate-900 text-white border-b border-slate-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18">
            {/* Logo and App Title */}
            <div
              onClick={onReset}
              className="flex items-center space-x-3.5 cursor-pointer group"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 via-orange-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-orange-500/20 ring-2 ring-white/20 group-hover:scale-105 transition-transform">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-1.5">
                    <span>{t.appTitle}</span>
                    <span className="text-xs uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      Govt Welfare
                    </span>
                  </h1>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 hidden sm:block">
                  {t.appSubtitle}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Home Reset */}
              <button
                type="button"
                onClick={onReset}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                title={language === 'hi' ? 'मुख्य पृष्ठ' : 'Home'}
              >
                <Home className="w-4 h-4" />
              </button>

              {/* Saved Schemes */}
              <button
                type="button"
                onClick={onOpenSavedSchemes}
                className="relative p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                title={t.savedSchemes || 'Saved Schemes'}
              >
                <Bookmark className="w-4 h-4" />
                {savedCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-slate-950 font-black text-[10px] flex items-center justify-center">
                    {savedCount}
                  </span>
                )}
              </button>

              {/* Scheme Comparison */}
              {comparedCount > 0 && (
                <button
                  type="button"
                  onClick={onOpenComparison}
                  className="px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shadow-sm"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>{t.compareSchemes || 'Compare'} ({comparedCount})</span>
                </button>
              )}

              {/* Aadhaar Seeding / NPCI Checker */}
              <button
                type="button"
                onClick={onOpenAadhaarSeeding}
                className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{language === 'hi' ? 'आधार DBT जांच' : 'Aadhaar DBT Status'}</span>
              </button>

              {/* Admin Stats */}
              <button
                type="button"
                onClick={onOpenAdmin}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                title={t.adminDashboard || 'Admin Dashboard'}
              >
                <Activity className="w-4 h-4" />
              </button>

              {/* Language Selector Trigger */}
              <button
                type="button"
                onClick={() => setIsLangModalOpen(true)}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 text-xs font-medium transition-all cursor-pointer"
              >
                <Globe2 className="w-4 h-4 text-orange-400" />
                <span className="font-semibold">{currentLangInfo.nameNative}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <LanguageSelectorModal
        isOpen={isLangModalOpen}
        onClose={() => setIsLangModalOpen(false)}
        currentLanguage={language}
        onSelectLanguage={onLanguageChange}
      />
    </>
  );
};
