import { evaluateSchemeForProfile, rankAllSchemesForProfile } from '../utils/eligibilityEngine';
import { SCHEMES_DATABASE } from '../data/schemes';
import { UserProfile, Scheme } from '../types';
import { validateSchemeData } from '../utils/dataValidator';

function runEligibilityEngineTests() {
  console.log('--- RUNNING ELIGIBILITY ENGINE & DATA VALIDATION TESTS ---');

  // Test 1: Data Integrity
  const report = validateSchemeData(SCHEMES_DATABASE);
  console.log(`[TEST 1] Data Validation: Total Schemes = ${report.totalSchemes}, Passed = ${report.passed}`);
  if (!report.passed) {
    console.error('Data Validation Failed:', report.issues);
    throw new Error('Data Validation Test Failed');
  }

  // Test 2: PM-KISAN Farmer Eligibility Match
  const farmerProfile: UserProfile = {
    state: 'Uttar Pradesh',
    district: 'Varanasi',
    areaType: 'rural',
    age: 40,
    gender: 'male',
    annualFamilyIncome: 120000,
    occupation: 'farmer',
    socialCategory: 'OBC',
    ownsHouse: true,
    hasPuccaHouse: false,
    hasBplCard: true,
    hasBankAccount: true,
    isAadhaarLinked: true,
  };

  const pmKisanScheme = SCHEMES_DATABASE.find(s => s.code === 'PM-KISAN');
  if (!pmKisanScheme) throw new Error('PM-KISAN scheme not found in database');

  const evalResult = evaluateSchemeForProfile(pmKisanScheme, farmerProfile);
  console.log(`[TEST 2] PM-KISAN match for farmer: verdict = ${evalResult.verdict}, score = ${evalResult.matchScore}%`);
  if (evalResult.verdict !== 'LIKELY_ELIGIBLE' || evalResult.matchScore < 80) {
    throw new Error(`PM-KISAN test failed: Expected LIKELY_ELIGIBLE but got ${evalResult.verdict}`);
  }

  // Test 3: Disqualification for non-farmer on PM-KISAN
  const studentProfile: UserProfile = {
    ...farmerProfile,
    occupation: 'student',
  };
  const evalResultStudent = evaluateSchemeForProfile(pmKisanScheme, studentProfile);
  console.log(`[TEST 3] PM-KISAN match for student: verdict = ${evalResultStudent.verdict}, score = ${evalResultStudent.matchScore}%`);
  if (evalResultStudent.verdict !== 'NOT_ELIGIBLE') {
    throw new Error(`PM-KISAN student test failed: Expected NOT_ELIGIBLE but got ${evalResultStudent.verdict}`);
  }

  // Test 4: Ranking Order Test
  const ranked = rankAllSchemesForProfile(SCHEMES_DATABASE, farmerProfile);
  console.log(`[TEST 4] Ranking output count = ${ranked.length}. Top scheme = ${ranked[0].scheme.code}`);
  if (ranked[0].verdict !== 'LIKELY_ELIGIBLE') {
    throw new Error('Ranking Test Failed: First scheme should be LIKELY_ELIGIBLE');
  }

  console.log('✅ ALL ELIGIBILITY ENGINE TESTS PASSED SUCCESSFULLY!');
}

runEligibilityEngineTests();
