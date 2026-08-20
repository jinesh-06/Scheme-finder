import React from 'react';
import { AlertCircle, Building2, ExternalLink } from 'lucide-react';
import { Language } from '../types';
import { UI_TRANSLATIONS } from '../utils/translations';

interface DisclaimerBannerProps {
  language: Language;
}

export const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({ language }) => {
  const t = UI_TRANSLATIONS[language] || UI_TRANSLATIONS.en;

  return (
    <div className="bg-amber-50 border-l-4 border-amber-500 p-3.5 sm:p-4 rounded-r-xl shadow-xs text-amber-950">
      <div className="flex items-start space-x-3">
        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm leading-relaxed">
          <span className="font-semibold">{language === 'hi' ? 'महत्वपूर्ण सूचना: ' : 'Official Guidance Notice: '}</span>
          {t.officialDisclaimer}
          <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-amber-800 font-medium">
            <span className="inline-flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-amber-700" />
              {language === 'hi' ? 'कॉमन सर्विस सेंटर (CSC) या पंचायत भवन पर निःशुल्क मार्गदर्शन लें' : 'Free assistance at nearest CSC or Gram Panchayat'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
