import { Scheme } from '../types';
import { SCHEMES_DATABASE } from '../data/schemes';

export interface DataValidationIssue {
  schemeId: string;
  field: string;
  issue: string;
  severity: 'ERROR' | 'WARNING';
}

export interface DataValidationReport {
  totalSchemes: number;
  validSchemesCount: number;
  issues: DataValidationIssue[];
  passed: boolean;
}

export function validateSchemeData(schemes: Scheme[] = SCHEMES_DATABASE): DataValidationReport {
  const issues: DataValidationIssue[] = [];
  const schemeIds = new Set<string>();
  const schemeCodes = new Set<string>();

  schemes.forEach((s, idx) => {
    const idStr = s.id || `index_${idx}`;

    // Duplicate Check
    if (schemeIds.has(s.id)) {
      issues.push({ schemeId: idStr, field: 'id', issue: `Duplicate scheme ID: ${s.id}`, severity: 'ERROR' });
    } else {
      schemeIds.add(s.id);
    }

    if (schemeCodes.has(s.code)) {
      issues.push({ schemeId: idStr, field: 'code', issue: `Duplicate scheme code: ${s.code}`, severity: 'ERROR' });
    } else {
      schemeCodes.add(s.code);
    }

    // Required String Fields
    if (!s.nameEn || s.nameEn.trim() === '') {
      issues.push({ schemeId: idStr, field: 'nameEn', issue: 'English name is missing', severity: 'ERROR' });
    }
    if (!s.nameHi || s.nameHi.trim() === '') {
      issues.push({ schemeId: idStr, field: 'nameHi', issue: 'Hindi name is missing', severity: 'ERROR' });
    }
    if (!s.category) {
      issues.push({ schemeId: idStr, field: 'category', issue: 'Category is missing', severity: 'ERROR' });
    }

    // URL Validation
    if (!s.officialSourceUrl || !s.officialSourceUrl.startsWith('http')) {
      issues.push({ schemeId: idStr, field: 'officialSourceUrl', issue: `Invalid or missing URL: ${s.officialSourceUrl}`, severity: 'ERROR' });
    }

    // Benefits & Documents Validation
    if (!s.benefitsEn || !s.benefitsEn.description) {
      issues.push({ schemeId: idStr, field: 'benefitsEn', issue: 'English benefits description missing', severity: 'ERROR' });
    }
    if (!s.requiredDocumentsEn || s.requiredDocumentsEn.length === 0) {
      issues.push({ schemeId: idStr, field: 'requiredDocumentsEn', issue: 'Required documents list is empty', severity: 'WARNING' });
    }

    // Rules Sanity Check
    if (s.rules.minAge !== undefined && s.rules.maxAge !== undefined && s.rules.minAge > s.rules.maxAge) {
      issues.push({ schemeId: idStr, field: 'rules.age', issue: `minAge (${s.rules.minAge}) > maxAge (${s.rules.maxAge})`, severity: 'ERROR' });
    }
  });

  const errorCount = issues.filter(i => i.severity === 'ERROR').length;
  return {
    totalSchemes: schemes.length,
    validSchemesCount: schemes.length - errorCount,
    issues,
    passed: errorCount === 0,
  };
}
