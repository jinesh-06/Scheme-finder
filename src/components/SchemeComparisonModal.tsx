import React from 'react';
import { X, Check, Building2, IndianRupee, FileText, MapPin, ExternalLink } from 'lucide-react';
import { EvaluatedScheme, Language } from '../types';
import { UI_TRANSLATIONS } from '../utils/translations';
import { getLocalizedScheme } from '../utils/schemeTranslator';

interface SchemeComparisonModalProps {
  isOpen: boolean;
  schemes: EvaluatedScheme[];
  language: Language;
  onClose: () => void;
  onRemoveScheme: (schemeId: string) => void;
}

export const SchemeComparisonModal: React.FC<SchemeComparisonModalProps> = ({
  isOpen,
  schemes,
  language,
  onClose,
  onRemoveScheme,
}) => {
  if (!isOpen) return null;

  const t = UI_TRANSLATIONS[language] || UI_TRANSLATIONS.en;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-5xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-center justify-between">
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold flex items-center gap-2">
              <span>{t.compareSchemes || 'Scheme Comparison Matrix'}</span>
            </h3>
            <p className="text-xs text-slate-300">
              {language === 'hi'
                ? '2 से 4 योजनाओं के लाभ, पात्रता व प्रक्रिया की आमने-सामने तुलना करें'
                : 'Side-by-side comparison of benefits, eligibility, and steps'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Table / Matrix */}
        <div className="p-6 overflow-x-auto flex-1">
          {schemes.length === 0 ? (
            <div className="text-center py-12 space-y-2">
              <p className="text-base font-bold text-slate-700">
                {language === 'hi' ? 'तुलना के लिए कोई योजना नहीं चुनी गई है' : 'No schemes selected for comparison'}
              </p>
              <p className="text-xs text-slate-500">
                {language === 'hi'
                  ? 'कार्ड पर "तुलना" चेकबॉक्स पर क्लिक करके 2 से 4 योजनाएं चुनें'
                  : 'Check the "Compare" box on 2 to 4 scheme cards'}
              </p>
            </div>
          ) : (
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="p-3 font-extrabold text-slate-500 uppercase tracking-wider w-36 bg-slate-50">
                    {language === 'hi' ? 'विशेषता' : 'Feature'}
                  </th>
                  {schemes.map(item => {
                    const loc = getLocalizedScheme(item.scheme, language);
                    return (
                      <th key={item.scheme.id} className="p-3 font-black text-slate-900 border-l border-slate-200 min-w-56">
                        <div className="flex items-center justify-between">
                          <span>{loc.name}</span>
                          <button
                            onClick={() => onRemoveScheme(item.scheme.id)}
                            className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                            title="Remove"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="text-[11px] font-normal text-slate-500 font-mono pt-1">
                          {item.scheme.code} • {item.matchScore}% Match
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {/* Category */}
                <tr>
                  <td className="p-3 font-bold text-slate-700 bg-slate-50">{t.categoryFilterLabel || 'Category'}</td>
                  {schemes.map(item => (
                    <td key={item.scheme.id} className="p-3 border-l border-slate-100 text-slate-800">
                      {item.scheme.category}
                    </td>
                  ))}
                </tr>

                {/* Key Benefit */}
                <tr>
                  <td className="p-3 font-bold text-slate-700 bg-slate-50">{t.benefits || 'Key Benefit'}</td>
                  {schemes.map(item => {
                    const loc = getLocalizedScheme(item.scheme, language);
                    return (
                      <td key={item.scheme.id} className="p-3 border-l border-slate-100 font-bold text-emerald-900 bg-emerald-50/40">
                        {loc.benefitsAmount || loc.benefitsTitle}
                      </td>
                    );
                  })}
                </tr>

                {/* Age Criteria */}
                <tr>
                  <td className="p-3 font-bold text-slate-700 bg-slate-50">{t.ageLabel || 'Age Limit'}</td>
                  {schemes.map(item => (
                    <td key={item.scheme.id} className="p-3 border-l border-slate-100 text-slate-800">
                      {item.scheme.rules.minAge ?? 0} to {item.scheme.rules.maxAge ?? 'No limit'} yrs
                    </td>
                  ))}
                </tr>

                {/* Income Limit */}
                <tr>
                  <td className="p-3 font-bold text-slate-700 bg-slate-50">{t.incomeLabel || 'Income Limit'}</td>
                  {schemes.map(item => (
                    <td key={item.scheme.id} className="p-3 border-l border-slate-100 text-slate-800">
                      {item.scheme.rules.maxAnnualIncome
                        ? `Max ₹${item.scheme.rules.maxAnnualIncome.toLocaleString('en-IN')}/yr`
                        : 'No Income Limit'}
                    </td>
                  ))}
                </tr>

                {/* Target Occupations */}
                <tr>
                  <td className="p-3 font-bold text-slate-700 bg-slate-50">{t.occupationLabel || 'Occupations'}</td>
                  {schemes.map(item => (
                    <td key={item.scheme.id} className="p-3 border-l border-slate-100 text-slate-800">
                      {item.scheme.rules.allowedOccupations?.join(', ') || 'All'}
                    </td>
                  ))}
                </tr>

                {/* Nearest Office */}
                <tr>
                  <td className="p-3 font-bold text-slate-700 bg-slate-50">{t.nearestOffice || 'Office'}</td>
                  {schemes.map(item => {
                    const loc = getLocalizedScheme(item.scheme, language);
                    return (
                      <td key={item.scheme.id} className="p-3 border-l border-slate-100 text-xs text-slate-600">
                        {loc.nearestOffice}
                      </td>
                    );
                  })}
                </tr>

                {/* Official Portal */}
                <tr>
                  <td className="p-3 font-bold text-slate-700 bg-slate-50">{t.officialWebsite || 'Official Portal'}</td>
                  {schemes.map(item => (
                    <td key={item.scheme.id} className="p-3 border-l border-slate-100">
                      <a
                        href={item.scheme.officialSourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 hover:underline"
                      >
                        <span>Visit Site</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            {language === 'hi' ? 'बंद करें' : 'Close Matrix'}
          </button>
        </div>
      </div>
    </div>
  );
};
