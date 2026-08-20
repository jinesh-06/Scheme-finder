import { Request, Response } from 'express';
import { SCHEMES_DATABASE } from '../../src/data/schemes';
import { rankAllSchemesForProfile } from '../../src/utils/eligibilityEngine';
import { searchSchemesSemantically } from '../../src/utils/semanticSearch';
import { validateSchemeData } from '../../src/utils/dataValidator';
import { processRAGChatQuery } from '../ai/ragEngine';
import { sendSuccess, sendError } from '../middleware/responseHandler';
import { sanitizeInput } from '../middleware/security';
import { UserProfile } from '../../src/types';

export function getAllSchemes(req: Request, res: Response) {
  const category = req.query.category as string;
  let schemes = SCHEMES_DATABASE;

  if (category && category !== 'ALL') {
    schemes = schemes.filter(s => s.category === category);
  }

  return sendSuccess(res, {
    total: schemes.length,
    lastUpdated: '2026-02-15',
    schemes,
  });
}

export function evaluateProfile(req: Request, res: Response) {
  try {
    const { profile, language = 'en' } = req.body as { profile: UserProfile; language: string };

    if (!profile) {
      return sendError(res, 'MISSING_PROFILE', 'User profile is required', 400);
    }

    // Deterministic ranking engine
    const evaluatedResults = rankAllSchemesForProfile(SCHEMES_DATABASE, profile);

    return sendSuccess(res, {
      results: evaluatedResults,
      profileSummaryEn: `State: ${profile.state}, Income: ₹${profile.annualFamilyIncome?.toLocaleString('en-IN') ?? 'N/A'}, Occupation: ${profile.occupation}`,
      profileSummaryHi: `राज्य: ${profile.state}, आय: ₹${profile.annualFamilyIncome?.toLocaleString('en-IN') ?? 'N/A'}, व्यवसाय: ${profile.occupation}`,
    });
  } catch (err: any) {
    return sendError(res, 'EVALUATION_ERROR', err.message || 'Error evaluating profile', 500);
  }
}

export function searchSchemes(req: Request, res: Response) {
  try {
    const query = sanitizeInput((req.query.q as string) || (req.body.query as string) || '');
    const profile = req.body.profile as UserProfile | undefined;

    const searchResult = searchSchemesSemantically(SCHEMES_DATABASE, query, profile);
    return sendSuccess(res, searchResult);
  } catch (err: any) {
    return sendError(res, 'SEARCH_ERROR', err.message || 'Error executing search', 500);
  }
}

export async function chatScheme(req: Request, res: Response) {
  try {
    const { message, schemeId, profile, language = 'en' } = req.body;
    const sanitizedMsg = sanitizeInput(message || '');

    if (!sanitizedMsg) {
      return sendError(res, 'INVALID_MESSAGE', 'Message cannot be empty', 400);
    }

    const ragResult = await processRAGChatQuery(sanitizedMsg, schemeId, profile, language);
    return sendSuccess(res, ragResult);
  } catch (err: any) {
    return sendError(res, 'CHAT_ERROR', err.message || 'Error processing chat query', 500);
  }
}

export function validateData(req: Request, res: Response) {
  const report = validateSchemeData(SCHEMES_DATABASE);
  return sendSuccess(res, report);
}
