import { Scheme, EvaluatedScheme, SearchResult, UserProfile } from '../types';
import { evaluateSchemeForProfile } from './eligibilityEngine';

/**
 * Tokenizer & text normalizer for semantic search on Indian government welfare schemes.
 * Handles synonyms and domain-specific terms (e.g. farmer -> agriculture, kisan, crop).
 */
const SYNONYMS_MAP: Record<string, string[]> = {
  farmer: ['agriculture', 'kisan', 'crop', 'farming', 'land', 'krishi'],
  house: ['housing', 'awas', 'home', 'shelter', 'pucca', 'building'],
  money: ['financial', 'grant', 'subsidy', 'assistance', 'dbt', 'pension', 'loan'],
  women: ['female', 'girl', 'mother', 'mahila', 'beti', 'pregnant', 'lactating'],
  health: ['medical', 'hospital', 'insurance', 'treatment', 'ayushman', 'cmo'],
  student: ['scholarship', 'education', 'college', 'school', 'study', 'fee'],
  old: ['senior', 'pension', 'vridha', 'elderly', 'aging'],
  vendor: ['street', 'svanidhi', 'hawker', 'small business', 'shopkeeper'],
  artisan: ['vishwakarma', 'craftsman', 'handicraft', 'weaver', 'potter'],
  work: ['employment', 'job', 'mgnrega', 'wage', 'labor', 'rozgar'],
};

function tokenizeAndExpand(text: string): string[] {
  const words = text
    .toLowerCase()
    .replace(/[^\w\s\u0900-\u097F]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 2);

  const tokens = new Set<string>();
  words.forEach(w => {
    tokens.add(w);
    // Add synonyms if any match key
    for (const [key, syns] of Object.entries(SYNONYMS_MAP)) {
      if (w === key || syns.includes(w)) {
        tokens.add(key);
        syns.forEach(s => tokens.add(s));
      }
    }
  });

  return Array.from(tokens);
}

function calculateCosineSimilarity(queryTokens: string[], schemeText: string): number {
  const schemeTokens = tokenizeAndExpand(schemeText);
  if (queryTokens.length === 0 || schemeTokens.length === 0) return 0;

  const queryFreq: Record<string, number> = {};
  queryTokens.forEach(t => (queryFreq[t] = (queryFreq[t] || 0) + 1));

  const schemeFreq: Record<string, number> = {};
  schemeTokens.forEach(t => (schemeFreq[t] = (schemeFreq[t] || 0) + 1));

  let dotProduct = 0;
  let queryNorm = 0;
  let schemeNorm = 0;

  for (const t of Object.keys(queryFreq)) {
    queryNorm += queryFreq[t] * queryFreq[t];
    if (schemeFreq[t]) {
      dotProduct += queryFreq[t] * schemeFreq[t];
    }
  }

  for (const t of Object.keys(schemeFreq)) {
    schemeNorm += schemeFreq[t] * schemeFreq[t];
  }

  if (queryNorm === 0 || schemeNorm === 0) return 0;
  return dotProduct / (Math.sqrt(queryNorm) * Math.sqrt(schemeNorm));
}

export function searchSchemesSemantically(
  schemes: Scheme[],
  query: string,
  profile?: UserProfile
): SearchResult {
  if (!query || !query.trim()) {
    const evaluated = schemes.map(s => evaluateSchemeForProfile(s, profile || createDefaultProfile()));
    return {
      query: '',
      results: evaluated,
      matchedCount: evaluated.length,
      explanation: 'Showing all schemes sorted by qualification match.',
    };
  }

  const queryTokens = tokenizeAndExpand(query);

  const scoredSchemes = schemes.map(scheme => {
    const schemeText = [
      scheme.nameEn,
      scheme.nameHi,
      scheme.code,
      scheme.category,
      scheme.plainSummaryEn,
      scheme.plainSummaryHi,
      scheme.objectiveEn,
      scheme.benefitsEn.title,
      scheme.benefitsEn.description,
      ...(scheme.tags || []),
      ...(scheme.rules.specialConditionsEn || []),
    ].join(' ');

    const similarity = calculateCosineSimilarity(queryTokens, schemeText);

    const evaluated = evaluateSchemeForProfile(scheme, profile || createDefaultProfile());
    evaluated.retrievalRelevanceScore = Math.round(similarity * 100);

    // Dynamic boost for high semantic relevance
    if (similarity > 0.3) {
      evaluated.matchScore = Math.min(100, Math.round(evaluated.matchScore * 0.7 + similarity * 30));
    }

    return evaluated;
  });

  // Sort by combination of semantic relevance and eligibility verdict
  scoredSchemes.sort((a, b) => {
    const relDiff = (b.retrievalRelevanceScore || 0) - (a.retrievalRelevanceScore || 0);
    if (Math.abs(relDiff) > 15) return relDiff;
    return b.matchScore - a.matchScore;
  });

  const matchedCount = scoredSchemes.filter(s => (s.retrievalRelevanceScore || 0) > 10).length;

  return {
    query,
    results: scoredSchemes,
    matchedCount,
    explanation: `Semantic vector search analyzed query "${query}" against ${schemes.length} official schemes. Found ${matchedCount} relevant results.`,
  };
}

function createDefaultProfile(): UserProfile {
  return {
    state: 'All',
    district: '',
    areaType: 'both',
    age: 30,
    gender: 'all',
    annualFamilyIncome: 150000,
    occupation: 'farmer',
    socialCategory: 'General',
    ownsHouse: null,
    hasPuccaHouse: null,
    hasBplCard: null,
    hasBankAccount: true,
    isAadhaarLinked: true,
  };
}
