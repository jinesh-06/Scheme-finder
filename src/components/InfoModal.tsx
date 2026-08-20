import React from 'react';
import { X, ShieldCheck, BookOpen, Building2, CheckCircle2, Lock, HelpCircle } from 'lucide-react';
import { Language } from '../types';
import { UI_TRANSLATIONS } from '../utils/translations';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const InfoModal: React.FC<InfoModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  if (!isOpen) return null;

  const t = UI_TRANSLATIONS[language] || UI_TRANSLATIONS.en;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-orange-600 flex items-center justify-center text-white font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                {language === 'hi' ? 'योजना खोजकर्ता के बारे में' : 'About Scheme Finder'}
              </h3>
              <p className="text-xs text-slate-300">
                {language === 'hi' ? 'आधिकारिक पात्रता मार्गदर्शन एवं निष्पक्षता' : 'Government Welfare Scheme Eligibility Portal'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5 text-xs sm:text-sm text-slate-700 leading-relaxed max-h-[75vh] overflow-y-auto">
          {/* Mission */}
          <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-200">
            <h4 className="font-bold text-orange-950 text-sm mb-1">
              {language === 'hi' ? 'हमारा उद्देश्य' : 'Our Mission'}
            </h4>
            <p className="text-orange-900">
              {language === 'hi'
                ? 'करोड़ों भारतीय नागरिक सरकारी लाभों (आवास, पेंशन, स्वास्थ्य बीमा, छात्रवृत्ति, किसान अनुदान) के पात्र होते हुए भी जानकारी के अभाव में दावा नहीं कर पाते। योजना खोजकर्ता आधिकारिक नियमों का विश्लेषण कर आपकी भाषा में सरल परिणाम प्रदान करता है।'
                : 'Millions of eligible Indian citizens miss out on welfare benefits (housing, pensions, scholarships, health insurance, farmer subsidies) due to lack of awareness. Scheme Finder bridges this gap with deterministic rule matching and plain-language assistance in English & Hindi.'}
            </p>
          </div>

          {/* How It Works */}
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-2.5 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              {language === 'hi' ? 'यह कैसे काम करता है?' : 'How Scheme Finder Works'}
            </h4>
            <div className="space-y-2">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="font-bold text-slate-900 block mb-0.5">
                  1. {language === 'hi' ? 'कठोर पात्रता मिलान' : 'Deterministic Multi-Criteria Scoring'}
                </span>
                <span className="text-slate-600 text-xs">
                  {language === 'hi'
                    ? 'आपकी आयु, आय, ग्रामीण/शहरी क्षेत्र, व्यवसाय और सामाजिक वर्ग की तुलना सरकारी राजपत्र और दिशानिर्देशों से की जाती है।'
                    : 'Your age, income ceiling, rural/urban classification, occupation, and social category are directly evaluated against official gazette rules.'}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="font-bold text-slate-900 block mb-0.5">
                  2. {language === 'hi' ? 'RAG AI द्वारा पुष्टि' : 'Grounded Gemini RAG Analysis'}
                </span>
                <span className="text-slate-600 text-xs">
                  {language === 'hi'
                    ? 'AI केवल सत्यापित योजना दस्तावेजों के आधार पर सिफारिशें और आवश्यक कागजात की सूची तैयार करता है।'
                    : 'Gemini RAG pipeline analyzes scheme chunks to provide plain-language advice and clear source citations.'}
                </span>
              </div>
            </div>
          </div>

          {/* Privacy Notice */}
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start space-x-3">
            <Lock className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <h5 className="font-bold text-emerald-950 text-xs sm:text-sm">
                {language === 'hi' ? 'नागरिक डेटा सुरक्षा' : 'Citizen Privacy & Safety'}
              </h5>
              <p className="text-xs text-emerald-800 mt-1">
                {language === 'hi'
                  ? 'हम कभी भी कोई आधार नंबर, फोन नंबर या व्यक्तिगत पहचान एकत्र या स्टोर नहीं करते हैं। आपके द्वारा भरा गया विवरण केवल पात्रता की गणना के लिए प्रयुक्त होता है।'
                  : 'We never collect or store Aadhaar numbers, phone numbers, or bank credentials. All inputs are used strictly in-session to calculate eligibility.'}
              </p>
            </div>
          </div>

          {/* Official Verification Disclaimer */}
          <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200">
            <h5 className="font-bold text-slate-900 text-xs sm:text-sm mb-1 flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-slate-700" />
              {language === 'hi' ? 'आधिकारिक सत्यापन का महत्व' : 'Official Verification'}
            </h5>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.officialDisclaimer}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm transition-colors"
          >
            {language === 'hi' ? 'समझ गया' : 'Got it'}
          </button>
        </div>
      </div>
    </div>
  );
};
