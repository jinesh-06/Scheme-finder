import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  IndianRupee,
  Building2,
  ChevronRight,
  MessageSquareText,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  ShieldCheck,
  Check,
  Calendar,
} from 'lucide-react';
import { EvaluatedScheme, Language } from '../types';
import { UI_TRANSLATIONS } from '../utils/translations';
import { getLocalizedScheme } from '../utils/schemeTranslator';

interface SchemeCardProps {
  item: EvaluatedScheme;
  language: Language;
  index?: number;
  isSaved?: boolean;
  isCompared?: boolean;
  onSelect: (scheme: EvaluatedScheme) => void;
  onAskAi: (scheme: EvaluatedScheme) => void;
  onToggleSave?: (schemeId: string) => void;
  onToggleCompare?: (schemeId: string) => void;
}

export const SchemeCard: React.FC<SchemeCardProps> = ({
  item,
  language,
  index = 0,
  isSaved = false,
  isCompared = false,
  onSelect,
  onAskAi,
  onToggleSave,
  onToggleCompare,
}) => {
  const t = UI_TRANSLATIONS[language] || UI_TRANSLATIONS.en;
  const { scheme, matchScore, verdict, matchedCriteria, mismatchedCriteria, missingCriteria } = item;

  const loc = getLocalizedScheme(scheme, language);

  const isLikely = verdict === 'LIKELY_ELIGIBLE';
  const isPossible = verdict === 'POSSIBLY_ELIGIBLE';

  const badgeConfig = {
    LIKELY_ELIGIBLE: {
      bg: 'bg-emerald-100 text-emerald-900 border-emerald-300',
      label: language === 'hi' ? '🟢 पात्र (Strong Match)' : '🟢 Likely Eligible',
      scoreBg: 'bg-emerald-600',
    },
    POSSIBLY_ELIGIBLE: {
      bg: 'bg-amber-100 text-amber-900 border-amber-300',
      label: language === 'hi' ? '🟡 संभावित (Needs Verification)' : '🟡 Needs Verification',
      scoreBg: 'bg-amber-600',
    },
    NOT_ELIGIBLE: {
      bg: 'bg-rose-100 text-rose-900 border-rose-200',
      label: language === 'hi' ? '🔴 अपात्र (Not Match)' : '🔴 Not Eligible',
      scoreBg: 'bg-rose-600',
    },
  }[verdict];

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between overflow-hidden group">
      {/* Top Header */}
      <div className="p-5 sm:p-6 space-y-4">
        {/* Badges Row */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Verdict Badge */}
            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${badgeConfig.bg}`}>
              {badgeConfig.label}
            </span>

            {/* Verification Status */}
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200 text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>{t.verifiedBadge || 'Verified Official'}</span>
            </span>
          </div>

          {/* Match Score & Action Toggles */}
          <div className="flex items-center gap-2">
            {/* Save Toggle */}
            {onToggleSave && (
              <button
                type="button"
                onClick={() => onToggleSave(scheme.id)}
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-amber-50 border-amber-300 text-amber-600'
                    : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-700'
                }`}
                title={t.saveScheme || 'Save Scheme'}
              >
                {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              </button>
            )}

            {/* Compare Checkbox */}
            {onToggleCompare && (
              <label className="flex items-center gap-1 text-[11px] font-bold text-slate-600 cursor-pointer bg-slate-50 px-2 py-1 rounded-lg border border-slate-200 hover:bg-slate-100">
                <input
                  type="checkbox"
                  checked={isCompared}
                  onChange={() => onToggleCompare(scheme.id)}
                  className="rounded text-orange-600 focus:ring-orange-500"
                />
                <span>{language === 'hi' ? 'तुलना' : 'Compare'}</span>
              </label>
            )}

            {/* Match Percentage Pill */}
            <div className={`px-2.5 py-1 rounded-xl text-white font-black text-xs ${badgeConfig.scoreBg}`}>
              {matchScore}% {language === 'hi' ? 'स्कॉर' : 'Match'}
            </div>
          </div>
        </div>

        {/* Title & Ministry */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
            <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{loc.ministry}</span>
          </div>
          <h3
            onClick={() => onSelect(item)}
            className="text-base sm:text-lg font-black text-slate-900 group-hover:text-orange-700 transition-colors cursor-pointer leading-snug"
          >
            {loc.name} <span className="text-xs font-bold text-slate-400 font-mono">({scheme.code})</span>
          </h3>
        </div>

        {/* Summary Description */}
        <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
          {loc.summary}
        </p>

        {/* Highlighted Main Benefit */}
        <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-200/80 flex items-start gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
            <IndianRupee className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-amber-900 uppercase tracking-wide">
              {language === 'hi' ? 'मुख्य लाभ' : 'Key Benefit'}
            </div>
            <div className="text-xs font-extrabold text-slate-900">
              {loc.benefitsAmount || loc.benefitsTitle}
            </div>
          </div>
        </div>

        {/* Reason breakdown pills */}
        <div className="space-y-1.5 pt-1">
          {item.whyEligibleEn && item.whyEligibleEn.length > 0 && isLikely && (
            <div className="flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
              <span className="truncate">
                {language === 'hi' ? item.whyEligibleHi?.[0] : item.whyEligibleEn[0]}
              </span>
            </div>
          )}

          {item.whyNotEligibleEn && item.whyNotEligibleEn.length > 0 && !isLikely && (
            <div className="flex items-center gap-1.5 text-xs text-rose-900 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-200">
              <XCircle className="w-3.5 h-3.5 shrink-0 text-rose-600" />
              <span className="truncate">
                {language === 'hi' ? item.whyNotEligibleHi?.[0] : item.whyNotEligibleEn[0]}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
          <Calendar className="w-3 h-3" />
          <span>{scheme.lastUpdated}</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Ask AI button */}
          <button
            type="button"
            onClick={() => onAskAi(item)}
            className="p-2 rounded-xl bg-white hover:bg-orange-50 text-slate-700 hover:text-orange-700 border border-slate-200 text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
            title={t.askAiBtn}
          >
            <MessageSquareText className="w-4 h-4 text-orange-600" />
            <span className="hidden sm:inline">{t.askAiBtn}</span>
          </button>

          {/* View Details button */}
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer shadow-xs"
          >
            <span>{language === 'hi' ? 'विवरण देखें' : 'View Details'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
