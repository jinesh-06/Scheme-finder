import { Request, Response } from 'express';
import { SCHEMES_DATABASE } from '../../src/data/schemes';
import { sendSuccess } from '../middleware/responseHandler';
import { AdminStats, SchemeCategory } from '../../src/types';

export function getAdminStats(req: Request, res: Response) {
  const categoryBreakdown: Record<string, number> = {};
  let verifiedCount = 0;

  SCHEMES_DATABASE.forEach(s => {
    categoryBreakdown[s.category] = (categoryBreakdown[s.category] || 0) + 1;
    if (s.verificationStatus === 'VERIFIED_OFFICIAL') {
      verifiedCount += 1;
    }
  });

  const stats: AdminStats = {
    totalSchemes: SCHEMES_DATABASE.length,
    verifiedSchemesCount: verifiedCount,
    lastDataRefresh: '2026-02-15',
    categoryBreakdown,
    popularSearchTerms: ['farmer financial assistance', 'housing grant', 'ayushman bharat health card', 'pension for senior citizens', 'student scholarship'],
    languageUsageCount: {
      en: 1450,
      hi: 2890,
      ta: 420,
      te: 380,
      mr: 310,
      bn: 290,
      gu: 210,
      kn: 180,
      ml: 150,
      pa: 120,
      ur: 90,
    },
    averageMatchScore: 84.5,
    systemHealth: 'OPERATIONAL',
  };

  return sendSuccess(res, stats);
}
