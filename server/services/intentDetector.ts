import { QueryIntent } from '../../src/types';

export function detectQueryIntent(query: string): QueryIntent {
  const q = query.toLowerCase();

  if (q.includes('aadhaar') || q.includes('aadhar') || q.includes('npci') || q.includes('dbt') || q.includes('सीडिंग') || q.includes('बैंक लिंक')) {
    return 'AADHAAR_HELP';
  }

  if (q.includes('document') || q.includes('paper') || q.includes('proof') || q.includes('दस्तावेज') || q.includes('कागजात')) {
    return 'DOCUMENT_QUESTION';
  }

  if (q.includes('apply') || q.includes('where to go') || q.includes('office') || q.includes('process') || q.includes('आवेदन') || q.includes('प्रक्रिया')) {
    return 'APPLICATION_PROCESS';
  }

  if (q.includes('benefit') || q.includes('amount') || q.includes('money') || q.includes('grant') || q.includes('लाभ') || q.includes('पैसा')) {
    return 'BENEFIT_QUESTION';
  }

  if (q.includes('eligible') || q.includes('qualify') || q.includes('rule') || q.includes('पात्रता') || q.includes('शर्त')) {
    return 'ELIGIBILITY_QUESTION';
  }

  if (q.includes('category') || q.includes('farming') || q.includes('housing') || q.includes('pension') || q.includes('health') || q.includes('scholarship')) {
    return 'CATEGORY_SEARCH';
  }

  if (q.includes('similar') || q.includes('like this') || q.includes('other scheme')) {
    return 'SIMILAR_SCHEME';
  }

  return 'SCHEME_SEARCH';
}
