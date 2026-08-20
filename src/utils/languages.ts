import { Language, LanguageInfo } from '../types';

export const SUPPORTED_LANGUAGES: LanguageInfo[] = [
  { code: 'en', nameEn: 'English', nameNative: 'English', script: 'Latin', bcp47: 'en-IN' },
  { code: 'hi', nameEn: 'Hindi', nameNative: 'हिन्दी', script: 'Devanagari', bcp47: 'hi-IN' },
  { code: 'ta', nameEn: 'Tamil', nameNative: 'தமிழ்', script: 'Tamil', bcp47: 'ta-IN' },
  { code: 'te', nameEn: 'Telugu', nameNative: 'తెలుగు', script: 'Telugu', bcp47: 'te-IN' },
  { code: 'kn', nameEn: 'Kannada', nameNative: 'ಕನ್ನಡ', script: 'Kannada', bcp47: 'kn-IN' },
  { code: 'ml', nameEn: 'Malayalam', nameNative: 'മലയാളം', script: 'Malayalam', bcp47: 'ml-IN' },
  { code: 'mr', nameEn: 'Marathi', nameNative: 'मराठी', script: 'Devanagari', bcp47: 'mr-IN' },
  { code: 'bn', nameEn: 'Bengali', nameNative: 'বাংলা', script: 'Bengali', bcp47: 'bn-IN' },
  { code: 'gu', nameEn: 'Gujarati', nameNative: 'ગુજરાતી', script: 'Gujarati', bcp47: 'gu-IN' },
  { code: 'pa', nameEn: 'Punjabi', nameNative: 'ਪੰਜਾਬੀ', script: 'Gurmukhi', bcp47: 'pa-IN' },
  { code: 'ur', nameEn: 'Urdu', nameNative: 'اردو', script: 'Arabic-Persian', isRTL: true, bcp47: 'ur-IN' }
];

export function getLanguageInfo(code: Language): LanguageInfo {
  return SUPPORTED_LANGUAGES.find(l => l.code === code) || SUPPORTED_LANGUAGES[0];
}
