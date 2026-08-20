export type Language =
  | 'en'
  | 'hi'
  | 'ta'
  | 'te'
  | 'kn'
  | 'ml'
  | 'mr'
  | 'bn'
  | 'gu'
  | 'pa'
  | 'ur';

export interface LanguageInfo {
  code: Language;
  nameEn: string;
  nameNative: string;
  script: string;
  isRTL?: boolean;
  bcp47?: string;
}

export type AreaType = 'rural' | 'urban' | 'both';

export type Gender = 'all' | 'female' | 'male' | 'transgender';

export type SocialCategory = 'General' | 'OBC' | 'SC' | 'ST' | 'EWS' | 'Minority';

export type OccupationCategory =
  | 'farmer'
  | 'daily_wage_laborer'
  | 'street_vendor'
  | 'self_employed'
  | 'salaried'
  | 'unemployed'
  | 'student'
  | 'senior_citizen'
  | 'artisan_craftsman'
  | 'differently_abled'
  | 'homemaker'
  | 'other';

export interface UserProfile {
  state: string;
  district: string;
  areaType: AreaType;
  age: number | null;
  gender: Gender | 'other' | '';
  annualFamilyIncome: number | null;
  occupation: OccupationCategory | '';
  socialCategory: SocialCategory | '';
  ownsHouse: boolean | null;
  hasPuccaHouse: boolean | null;
  hasBplCard: boolean | null;
  hasBankAccount: boolean | null;
  isAadhaarLinked: boolean | null;
  isDifferentlyAbled?: boolean;
  hasGirlChildUnder10?: boolean;
  isPregnantOrLactating?: boolean;
  freeTextQuery?: string;
}

export type EligibilityStatus = 'LIKELY_ELIGIBLE' | 'POSSIBLY_ELIGIBLE' | 'NOT_ELIGIBLE';

export type VerificationStatus = 'VERIFIED_OFFICIAL' | 'NEEDS_VERIFICATION';

export type AuthorityType = 'CENTRAL' | 'STATE';

export interface CriterionCheck {
  field: string;
  labelEn: string;
  labelHi: string;
  userValue: string;
  requiredValue: string;
  status: 'matched' | 'mismatched' | 'unknown' | 'not_applicable';
  reasonEn: string;
  reasonHi: string;
}

export interface SchemeRule {
  minAge?: number;
  maxAge?: number;
  genderAllowed?: Gender[];
  maxAnnualIncome?: number; // In INR
  allowedOccupations?: (OccupationCategory | 'all')[];
  allowedCategories?: (SocialCategory | 'all')[];
  allowedAreaTypes?: AreaType[];
  applicableStates?: string[]; // Empty or ['ALL'] means all states
  requiresNoPuccaHouse?: boolean;
  requiresBplOrEws?: boolean;
  requiresBankAccount?: boolean;
  requiresAadhaar?: boolean;
  specialConditionsEn?: string[];
  specialConditionsHi?: string[];
}

export type SchemeCategory =
  | 'Housing'
  | 'Agriculture'
  | 'Healthcare'
  | 'Pension'
  | 'Women & Child'
  | 'Employment & Livelihood'
  | 'Financial Inclusion'
  | 'Education'
  | 'Disability'
  | 'Students'
  | 'Senior Citizens'
  | 'Social Welfare';

export interface SchemeBenefit {
  title: string;
  amount?: string;
  description: string;
  keyPoints: string[];
}

export interface ApplicationProcess {
  steps: string[];
  onlineUrl?: string;
  nearestOfficeType: string;
  offlineProcedure: string;
}

export interface Scheme {
  id: string;
  code: string;
  nameEn: string;
  nameHi: string;
  shortName: string;
  ministryEn: string;
  ministryHi: string;
  category: SchemeCategory;
  categoryHi: string;
  plainSummaryEn: string;
  plainSummaryHi: string;
  objectiveEn: string;
  objectiveHi: string;
  rules: SchemeRule;
  benefitsEn: SchemeBenefit;
  benefitsHi: SchemeBenefit;
  requiredDocumentsEn: string[];
  requiredDocumentsHi: string[];
  applicationProcessEn: ApplicationProcess;
  applicationProcessHi: ApplicationProcess;
  officialSourceUrl: string;
  sourceAuthority: string;
  authorityType: AuthorityType;
  lastUpdated: string;
  verificationStatus: VerificationStatus;
  helplineNumber?: string;
  tags: string[];
  targetAudienceEn?: string;
  targetAudienceHi?: string;
}

export interface EvaluatedScheme {
  scheme: Scheme;
  matchScore: number; // 0 to 100
  verdict: EligibilityStatus;
  verdictReasonEn: string;
  verdictReasonHi: string;
  whyEligibleEn?: string[];
  whyEligibleHi?: string[];
  whyNotEligibleEn?: string[];
  whyNotEligibleHi?: string[];
  actionableStepsEn?: string[];
  actionableStepsHi?: string[];
  matchedCriteria: CriterionCheck[];
  mismatchedCriteria: CriterionCheck[];
  missingCriteria: CriterionCheck[];
  retrievalRelevanceScore?: number;
  aiNotesEn?: string;
  aiNotesHi?: string;
}

export interface SearchResult {
  query: string;
  results: EvaluatedScheme[];
  matchedCount: number;
  explanation: string;
}

export interface RagEvaluationResponse {
  results: EvaluatedScheme[];
  aiAnalysisEn?: string;
  aiAnalysisHi?: string;
  profileSummaryEn: string;
  profileSummaryHi: string;
  retrievalMetadata?: {
    chunksRetrieved: number;
    usedGemini: boolean;
  };
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  citedSchemeCodes?: string[];
  intent?: QueryIntent;
  sources?: { title: string; url: string; authority: string; lastUpdated: string }[];
}

export type QueryIntent =
  | 'SCHEME_SEARCH'
  | 'ELIGIBILITY_QUESTION'
  | 'BENEFIT_QUESTION'
  | 'DOCUMENT_QUESTION'
  | 'APPLICATION_PROCESS'
  | 'SIMILAR_SCHEME'
  | 'CATEGORY_SEARCH'
  | 'LOCATION_SEARCH'
  | 'AADHAAR_HELP'
  | 'GENERAL_HELP';

export interface AdminStats {
  totalSchemes: number;
  verifiedSchemesCount: number;
  lastDataRefresh: string;
  categoryBreakdown: Record<string, number>;
  popularSearchTerms: string[];
  languageUsageCount: Record<string, number>;
  averageMatchScore: number;
  systemHealth: 'OPERATIONAL' | 'DEGRADED';
}

export interface APIResponse<T = any> {
  success: boolean;
  data: T | null;
  error?: {
    code: string;
    message: string;
  } | null;
}
