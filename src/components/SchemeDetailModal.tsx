import React, { useState } from 'react';
import { getApiUrl } from '../utils/apiConfig';
import {
  X,
  Building2,
  PhoneCall,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  FileText,
  IndianRupee,
  MapPin,
  HelpCircle,
  Printer,
  Sparkles,
  MessageSquareText,
  Send,
  Loader2,
  CheckSquare,
  Square
} from 'lucide-react';
import { EvaluatedScheme, Language, UserProfile } from '../types';
import { UI_TRANSLATIONS } from '../utils/translations';
import { getLocalizedScheme } from '../utils/schemeTranslator';

interface SchemeDetailModalProps {
  item: EvaluatedScheme | null;
  language: Language;
  profile: UserProfile;
  onClose: () => void;
  onOpenChatWithQuery?: (initialPrompt: string) => void;
}

export const SchemeDetailModal: React.FC<SchemeDetailModalProps> = ({
  item,
  language,
  profile,
  onClose,
  onOpenChatWithQuery,
}) => {
  if (!item) return null;

  const t = UI_TRANSLATIONS[language] || UI_TRANSLATIONS.en;
  const { scheme, matchScore, verdict, verdictReasonEn, verdictReasonHi, matchedCriteria, mismatchedCriteria, missingCriteria } = item;

  const loc = getLocalizedScheme(scheme, language);

  const [activeTab, setActiveTab] = useState<'overview' | 'eligibility' | 'benefits' | 'documents' | 'apply' | 'ask_ai'>('overview');
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});

  // Embedded Ask AI State
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const schemeName = loc.name;
  const ministry = loc.ministry;
  const summary = loc.summary;
  const objective = loc.objective;
  const benefits = {
    title: loc.benefitsTitle,
    amount: loc.benefitsAmount,
    description: loc.benefitsDescription,
    keyPoints: loc.benefitsKeyPoints,
  };
  const docs = loc.requiredDocuments;
  const process = {
    nearestOfficeType: loc.nearestOffice,
    offlineProcedure: loc.offlineProcedure,
    steps: loc.applicationSteps,
  };
  const verdictReason = language === 'hi' ? verdictReasonHi : verdictReasonEn;

  const toggleDoc = (index: number) => {
    setCheckedDocs(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const handleAskSchemeAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuestion.trim()) return;

    setIsAiLoading(true);
    try {
      const res = await fetch(getApiUrl('/api/chat-scheme'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: aiQuestion,
          schemeId: scheme.id,
          profile,
          language,
        }),
      });
      const data = await res.json();
      const replyText = data.data?.reply || data.reply;
      setAiAnswer(replyText || (language === 'hi' ? 'कोई उत्तर नहीं मिला।' : 'No response received.'));
    } catch (err) {
      console.error(err);
      setAiAnswer(language === 'hi' ? 'उत्तर प्राप्त करने में त्रुटि हुई।' : 'Error retrieving AI answer.');
    } finally {
      setIsAiLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-4xl rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-start justify-between border-b border-slate-800 shrink-0">
          <div className="space-y-1.5 pr-4">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                {loc.category}
              </span>
              <span className="text-xs font-mono font-bold text-slate-400">
                {scheme.code}
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-slate-800 text-amber-300 border border-slate-700">
                {t.matchScoreLabel}: {matchScore}%
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white leading-tight">
              {schemeName}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
              <span>{ministry}</span>
            </p>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={handlePrint}
              title={t.printChecklist}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              <Printer className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-4 sm:px-6 overflow-x-auto shrink-0 scrollbar-none">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3.5 px-3 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors ${
              activeTab === 'overview'
                ? 'border-orange-600 text-orange-600 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.schemeOverview}
          </button>
          <button
            onClick={() => setActiveTab('eligibility')}
            className={`py-3.5 px-3 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors ${
              activeTab === 'eligibility'
                ? 'border-orange-600 text-orange-600 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.eligibilityChecklist}
          </button>
          <button
            onClick={() => setActiveTab('benefits')}
            className={`py-3.5 px-3 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors ${
              activeTab === 'benefits'
                ? 'border-orange-600 text-orange-600 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.benefitsTab}
          </button>
          <button
            onClick={() => setActiveTab('documents')}
            className={`py-3.5 px-3 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors ${
              activeTab === 'documents'
                ? 'border-orange-600 text-orange-600 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.documentsTab} ({Object.values(checkedDocs).filter(Boolean).length}/{docs.length})
          </button>
          <button
            onClick={() => setActiveTab('apply')}
            className={`py-3.5 px-3 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors ${
              activeTab === 'apply'
                ? 'border-orange-600 text-orange-600 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.applyTab}
          </button>
          <button
            onClick={() => setActiveTab('ask_ai')}
            className={`py-3.5 px-3 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-1.5 ${
              activeTab === 'ask_ai'
                ? 'border-orange-600 text-orange-600 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>{t.aiTab}</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-5 sm:p-7 overflow-y-auto flex-1 space-y-6">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Verdict Summary Box */}
              <div className={`p-4 rounded-2xl border ${
                verdict === 'LIKELY_ELIGIBLE'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : verdict === 'POSSIBLY_ELIGIBLE'
                  ? 'bg-amber-50 border-amber-200 text-amber-950'
                  : 'bg-slate-100 border-slate-200 text-slate-900'
              }`}>
                <div className="flex items-center space-x-2 mb-1.5">
                  {verdict === 'LIKELY_ELIGIBLE' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  ) : verdict === 'POSSIBLY_ELIGIBLE' ? (
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-slate-500" />
                  )}
                  <h4 className="text-base font-bold">
                    {verdict === 'LIKELY_ELIGIBLE' ? t.likelyEligible : verdict === 'POSSIBLY_ELIGIBLE' ? t.possiblyEligible : t.notEligible}
                  </h4>
                </div>
                <p className="text-sm leading-relaxed">{verdictReason}</p>
              </div>

              {/* Plain Summary */}
              <div>
                <h4 className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-2">
                  {language === 'hi' ? 'योजना का सार (Plain Language Summary)' : 'Plain-Language Summary'}
                </h4>
                <p className="text-base text-slate-800 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  {summary}
                </p>
              </div>

              {/* Official Objective */}
              <div>
                <h4 className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-2">
                  {language === 'hi' ? 'आधिकारिक उद्देश्य (Scheme Objective)' : 'Official Objective'}
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {objective}
                </p>
              </div>

              {/* Quick Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
                  <span className="text-xs text-slate-500 font-medium block mb-1">
                    {language === 'hi' ? 'वित्तीय सहायता / अनुदान' : 'Financial Aid / Benefit'}
                  </span>
                  <span className="text-base font-bold text-emerald-800 block">
                    {benefits.amount}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
                  <span className="text-xs text-slate-500 font-medium block mb-1">
                    {language === 'hi' ? 'आवेदन का स्थान' : 'Where to Apply'}
                  </span>
                  <span className="text-sm font-semibold text-slate-800 block">
                    {process.nearestOfficeType}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ELIGIBILITY CHECKLIST */}
          {activeTab === 'eligibility' && (
            <div className="space-y-6">
              <p className="text-sm text-slate-600">
                {language === 'hi'
                  ? 'नीचे आपके प्रोफाइल के आधार पर योजना के प्रत्येक आधिकारिक नियम का मिलान दिया गया है:'
                  : 'Field-by-field comparison of your profile against official scheme criteria:'}
              </p>

              {/* Why Eligible Section */}
              {item.whyEligibleEn && item.whyEligibleEn.length > 0 && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>{t.whyEligible || 'Why am I matched?'}</span>
                  </h4>
                  <ul className="space-y-1 pl-5 list-disc text-xs sm:text-sm text-emerald-900">
                    {(language === 'hi' ? item.whyEligibleHi : item.whyEligibleEn)?.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Why Not Eligible Section */}
              {item.whyNotEligibleEn && item.whyNotEligibleEn.length > 0 && (
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-900 flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 text-rose-600" />
                    <span>{t.whyNotEligible || 'Why am I not eligible?'}</span>
                  </h4>
                  <ul className="space-y-1 pl-5 list-disc text-xs sm:text-sm text-rose-900">
                    {(language === 'hi' ? item.whyNotEligibleHi : item.whyNotEligibleEn)?.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>

                  {/* What Can I Do Actionable Steps */}
                  {item.actionableStepsEn && item.actionableStepsEn.length > 0 && (
                    <div className="pt-2 border-t border-rose-200/60 mt-2 space-y-1">
                      <span className="text-xs font-bold text-rose-950 block">{t.whatCanIDo || 'What can I do?'}</span>
                      <ul className="space-y-1 pl-5 list-circle text-xs text-rose-800">
                        {(language === 'hi' ? item.actionableStepsHi : item.actionableStepsEn)?.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Matched Criteria */}
              {matchedCriteria.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    {language === 'hi' ? 'संतुष्ट शर्तें (Matched Criteria)' : 'Matched Criteria'}
                  </h4>
                  <div className="space-y-2">
                    {matchedCriteria.map((c, i) => (
                      <div key={i} className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-start justify-between text-xs sm:text-sm">
                        <div>
                          <p className="font-bold text-emerald-950">{language === 'hi' ? c.labelHi : c.labelEn}</p>
                          <p className="text-emerald-800 text-xs mt-0.5">{language === 'hi' ? c.reasonHi : c.reasonEn}</p>
                        </div>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-emerald-200/60 text-emerald-900 shrink-0 ml-2">
                          {c.userValue}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Mismatched Criteria */}
              {mismatchedCriteria.length > 0 && (
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
                    <XCircle className="w-4 h-4" />
                    {language === 'hi' ? 'अपात्रता के कारण (Unmet Criteria)' : 'Unmet Criteria (Disqualifying)'}
                  </h4>
                  <div className="space-y-2">
                    {mismatchedCriteria.map((c, i) => (
                      <div key={i} className="p-3 rounded-xl bg-rose-50 border border-rose-200 flex items-start justify-between text-xs sm:text-sm">
                        <div>
                          <p className="font-bold text-rose-950">{language === 'hi' ? c.labelHi : c.labelEn}</p>
                          <p className="text-rose-800 text-xs mt-0.5">{language === 'hi' ? c.reasonHi : c.reasonEn}</p>
                        </div>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-rose-200 text-rose-950 shrink-0 ml-2">
                          {c.userValue}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Missing or Unverified Criteria */}
              {missingCriteria.length > 0 && (
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" />
                    {language === 'hi' ? 'पुष्टि की आवश्यकता (Verification Needed)' : 'Verification Needed at Centre'}
                  </h4>
                  <div className="space-y-2">
                    {missingCriteria.map((c, i) => (
                      <div key={i} className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-start justify-between text-xs sm:text-sm">
                        <div>
                          <p className="font-bold text-amber-950">{language === 'hi' ? c.labelHi : c.labelEn}</p>
                          <p className="text-amber-800 text-xs mt-0.5">{language === 'hi' ? c.reasonHi : c.reasonEn}</p>
                        </div>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-amber-200 text-amber-950 shrink-0 ml-2">
                          {c.requiredValue}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Special Conditions Note */}
              {scheme.rules.specialConditionsEn && scheme.rules.specialConditionsEn.length > 0 && (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 mt-4">
                  <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                    {language === 'hi' ? 'विशेष शर्तें एवं अपवाद' : 'Special Terms & Exclusions'}
                  </h5>
                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-600">
                    {(language === 'hi' ? scheme.rules.specialConditionsHi : scheme.rules.specialConditionsEn)?.map((cond, idx) => (
                      <li key={idx}>{cond}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: BENEFITS */}
          {activeTab === 'benefits' && (
            <div className="space-y-5">
              <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 p-5 rounded-2xl border border-emerald-200">
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                  {language === 'hi' ? 'वित्तीय सहायता राशि' : 'Direct Financial Support'}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 mt-1">
                  {benefits.amount}
                </h3>
                <p className="text-sm font-semibold text-emerald-900 mt-1">
                  {benefits.title}
                </p>
                <p className="text-xs text-emerald-800 mt-2">
                  {benefits.description}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-3">
                  {language === 'hi' ? 'मुख्य लाभ एवं विशेषताएं' : 'Key Benefit Highlights'}
                </h4>
                <div className="space-y-2.5">
                  {benefits.keyPoints.map((point, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: REQUIRED DOCUMENTS CHECKLIST */}
          {activeTab === 'documents' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs sm:text-sm text-slate-600">
                  {language === 'hi'
                    ? 'आवेदन करने से पहले इन आवश्यक दस्तावेजों को तैयार रखें। चेकबॉक्स पर क्लिक करके अपनी तैयारी जांचें:'
                    : 'Interactive checklist: Check off documents as you prepare them for your application:'}
                </p>
              </div>

              <div className="space-y-2.5">
                {docs.map((doc, idx) => {
                  const isChecked = !!checkedDocs[idx];
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleDoc(idx)}
                      className={`p-3.5 rounded-xl border flex items-center space-x-3 cursor-pointer transition-all ${
                        isChecked
                          ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950 shadow-2xs'
                          : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      <button
                        type="button"
                        className="text-emerald-700 shrink-0"
                      >
                        {isChecked ? (
                          <CheckSquare className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-400" />
                        )}
                      </button>
                      <span className={`text-xs sm:text-sm font-medium ${isChecked ? 'line-through text-slate-500' : ''}`}>
                        {doc}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 flex items-center justify-between">
                <span>
                  {language === 'hi'
                    ? 'दस्तावेज तैयार हैं? नजदीकी CSC या ग्राम पंचायत पर ले जाएं।'
                    : 'All documents ready? Take originals + 2 photocopies to your nearest CSC.'}
                </span>
                <button
                  onClick={handlePrint}
                  className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-xs transition-colors shrink-0 ml-2"
                >
                  {t.printChecklist}
                </button>
              </div>
            </div>
          )}

          {/* TAB 5: HOW TO APPLY & OFFICES */}
          {activeTab === 'apply' && (
            <div className="space-y-5">
              {/* Online Portal Button */}
              {scheme.officialSourceUrl && (
                <div className="p-4 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
                  <div>
                    <span className="text-xs text-amber-300 font-semibold uppercase tracking-wider">
                      {language === 'hi' ? 'आधिकारिक सरकारी पोर्टल' : 'Official Portal'}
                    </span>
                    <p className="text-sm font-bold text-white">{scheme.officialSourceUrl}</p>
                  </div>
                  <a
                    href={scheme.officialSourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold rounded-xl flex items-center gap-1.5 transition-colors shrink-0"
                  >
                    <span>{t.applyOnlineLink}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              {/* Nearest Office Locator / Info */}
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
                <div className="flex items-center space-x-2 mb-1 text-amber-900">
                  <MapPin className="w-4 h-4 text-amber-700 shrink-0" />
                  <h4 className="text-sm font-bold">{t.nearestOffice}</h4>
                </div>
                <p className="text-xs sm:text-sm font-medium text-amber-950 mt-1">
                  {process.nearestOfficeType}
                </p>
                <p className="text-xs text-amber-800 mt-1">
                  {process.offlineProcedure}
                </p>
              </div>

              {/* Step-by-Step Procedure */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-3">
                  {language === 'hi' ? 'आवेदन के चरण (Step-by-Step Guide)' : 'Application Steps'}
                </h4>
                <div className="space-y-2.5">
                  {process.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start space-x-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800">
                      <div className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <span className="leading-relaxed">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Helpline info */}
              {scheme.helplineNumber && (
                <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <PhoneCall className="w-4 h-4 text-emerald-700 shrink-0" />
                    <div>
                      <span className="text-xs font-medium text-slate-500 block">{t.helpline}</span>
                      <span className="text-sm font-bold text-slate-900 font-mono">{scheme.helplineNumber}</span>
                    </div>
                  </div>
                  <span className="text-xs text-slate-500 font-medium">{language === 'hi' ? 'टोल-फ्री' : 'Toll-Free'}</span>
                </div>
              )}
            </div>
          )}

          {/* TAB 6: ASK AI QUESTIONS (GROUNDED IN SCHEME) */}
          {activeTab === 'ask_ai' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50 border border-amber-200">
                <div className="flex items-center space-x-2 text-amber-950 font-bold text-sm mb-1">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>{language === 'hi' ? `${schemeName} के बारे में कुछ भी पूछें` : `Ask AI about ${schemeName}`}</span>
                </div>
                <p className="text-xs text-amber-800">
                  {language === 'hi'
                    ? 'AI आधिकारिक योजना दस्तावेजों और आपके प्रोफाइल के अनुसार सटीक उत्तर देगा।'
                    : 'Our AI answers strictly grounded in official documents and your stated profile.'}
                </p>
              </div>

              {/* Pre-made quick questions */}
              <div className="flex flex-wrap gap-2">
                {[
                  language === 'hi' ? 'मुझे कौन-से दस्तावेज चाहिए?' : 'What documents do I need to apply?',
                  language === 'hi' ? 'क्या मैं पक्के घर के बिना पात्र हूँ?' : 'Am I eligible without a pucca house?',
                  language === 'hi' ? 'पैसा बैंक खाते में कैसे आएगा?' : 'How will money be credited into my bank?',
                ].map((q, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAiQuestion(q)}
                    className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-colors text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Input Form */}
              <form onSubmit={handleAskSchemeAi} className="relative">
                <input
                  type="text"
                  value={aiQuestion}
                  onChange={e => setAiQuestion(e.target.value)}
                  placeholder={language === 'hi' ? 'उदा. क्या मुझे जमीन के कागजात देने होंगे?...' : 'e.g. Can I apply if my family has 1 acre of land?...'}
                  className="w-full h-12 pl-4 pr-12 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 text-sm focus:bg-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all"
                />
                <button
                  type="submit"
                  disabled={isAiLoading || !aiQuestion.trim()}
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center transition-colors disabled:opacity-50"
                >
                  {isAiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                </button>
              </form>

              {/* AI Answer Display */}
              {isAiLoading && (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center space-x-2.5 text-xs text-slate-600">
                  <Loader2 className="w-4 h-4 animate-spin text-amber-600" />
                  <span>{t.aiThinking}</span>
                </div>
              )}

              {aiAnswer && !isAiLoading && (
                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-700">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>{language === 'hi' ? 'AI का उत्तर (आधिकारिक नियमों अनुसार):' : 'AI Response (Grounded in Scheme Rules):'}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                    {aiAnswer}
                  </p>
                  <p className="text-[11px] text-slate-400 pt-2 border-t border-slate-100">
                    {t.sourcesCited} {scheme.nameEn} ({scheme.code})
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs sm:text-sm font-semibold transition-colors"
          >
            {language === 'hi' ? 'बंद करें' : 'Close'}
          </button>

          <div className="flex items-center space-x-2">
            {scheme.officialSourceUrl && (
              <a
                href={scheme.officialSourceUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors"
              >
                <span>{t.applyOnlineLink}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
