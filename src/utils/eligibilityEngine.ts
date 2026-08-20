import { CriterionCheck, EligibilityStatus, EvaluatedScheme, Scheme, UserProfile } from '../types';

export function evaluateSchemeForProfile(scheme: Scheme, profile: UserProfile): EvaluatedScheme {
  const matchedCriteria: CriterionCheck[] = [];
  const mismatchedCriteria: CriterionCheck[] = [];
  const missingCriteria: CriterionCheck[] = [];

  const whyEligibleEn: string[] = [];
  const whyEligibleHi: string[] = [];
  const whyNotEligibleEn: string[] = [];
  const whyNotEligibleHi: string[] = [];
  const actionableStepsEn: string[] = [];
  const actionableStepsHi: string[] = [];

  let hardDisqualification = false;
  let hardDisqualificationReasonEn = '';
  let hardDisqualificationReasonHi = '';

  let totalScorePoints = 0;
  let earnedScorePoints = 0;

  const rules = scheme.rules;

  // 1. Location / Area Type Check
  if (rules.allowedAreaTypes && rules.allowedAreaTypes.length > 0) {
    totalScorePoints += 20;
    const isAreaMatched = rules.allowedAreaTypes.includes(profile.areaType) || rules.allowedAreaTypes.includes('both');
    if (isAreaMatched) {
      earnedScorePoints += 20;
      whyEligibleEn.push(`Location matched for ${profile.areaType} areas`);
      whyEligibleHi.push(`${profile.areaType === 'rural' ? 'ग्रामीण' : 'शहरी'} क्षेत्र हेतु स्थान मेल खाता है`);
      matchedCriteria.push({
        field: 'areaType',
        labelEn: 'Area Type',
        labelHi: 'निवास क्षेत्र',
        userValue: profile.areaType === 'rural' ? 'Rural' : 'Urban',
        requiredValue: rules.allowedAreaTypes.join(' / '),
        status: 'matched',
        reasonEn: `Applicable for ${profile.areaType} areas.`,
        reasonHi: `${profile.areaType === 'rural' ? 'ग्रामीण' : 'शहरी'} क्षेत्र के लिए लागू।`
      });
    } else {
      hardDisqualification = true;
      hardDisqualificationReasonEn = `Only for ${rules.allowedAreaTypes.join('/')} areas; your profile indicates ${profile.areaType}.`;
      hardDisqualificationReasonHi = `यह केवल ${rules.allowedAreaTypes.join('/')} क्षेत्रों हेतु है; आपका प्रोफाइल ${profile.areaType === 'rural' ? 'ग्रामीण' : 'शहरी'} दर्शा रहा है।`;
      whyNotEligibleEn.push(hardDisqualificationReasonEn);
      whyNotEligibleHi.push(hardDisqualificationReasonHi);
      actionableStepsEn.push(`Verify if you reside or possess valid address proof in ${rules.allowedAreaTypes.join('/')} areas.`);
      actionableStepsHi.push(`जांचें कि क्या आपके पास ${rules.allowedAreaTypes.join('/')} क्षेत्र का वैध निवास प्रमाण पत्र उपलब्ध है।`);
      mismatchedCriteria.push({
        field: 'areaType',
        labelEn: 'Area Type',
        labelHi: 'निवास क्षेत्र',
        userValue: profile.areaType === 'rural' ? 'Rural' : 'Urban',
        requiredValue: rules.allowedAreaTypes.join(' / '),
        status: 'mismatched',
        reasonEn: hardDisqualificationReasonEn,
        reasonHi: hardDisqualificationReasonHi
      });
    }
  }

  // 2. Age Check
  if (rules.minAge !== undefined || rules.maxAge !== undefined) {
    totalScorePoints += 20;
    if (profile.age !== null && profile.age !== undefined && !isNaN(profile.age)) {
      const minAge = rules.minAge ?? 0;
      const maxAge = rules.maxAge ?? 120;
      if (profile.age >= minAge && profile.age <= maxAge) {
        earnedScorePoints += 20;
        whyEligibleEn.push(`Age (${profile.age} yrs) satisfies required bracket (${minAge}-${maxAge} yrs)`);
        whyEligibleHi.push(`आयु (${profile.age} वर्ष) निर्धारित सीमा (${minAge}-${maxAge} वर्ष) में आती है`);
        matchedCriteria.push({
          field: 'age',
          labelEn: 'Age Limit',
          labelHi: 'आयु सीमा',
          userValue: `${profile.age} years`,
          requiredValue: `${minAge} to ${maxAge} years`,
          status: 'matched',
          reasonEn: `Your age (${profile.age}) is within the required range of ${minAge}-${maxAge} years.`,
          reasonHi: `आपकी आयु (${profile.age} वर्ष) निर्धारित सीमा ${minAge}-${maxAge} वर्ष के अंदर है।`
        });
      } else {
        hardDisqualification = true;
        const reasonEn = `Age must be between ${minAge} and ${maxAge} years; your entered age is ${profile.age}.`;
        const reasonHi = `आयु ${minAge} से ${maxAge} वर्ष के बीच होनी चाहिए; आपकी दर्ज आयु ${profile.age} वर्ष है।`;
        hardDisqualificationReasonEn = reasonEn;
        hardDisqualificationReasonHi = reasonHi;
        whyNotEligibleEn.push(reasonEn);
        whyNotEligibleHi.push(reasonHi);
        mismatchedCriteria.push({
          field: 'age',
          labelEn: 'Age Limit',
          labelHi: 'आयु सीमा',
          userValue: `${profile.age} years`,
          requiredValue: `${minAge} to ${maxAge} years`,
          status: 'mismatched',
          reasonEn,
          reasonHi
        });
      }
    } else {
      missingCriteria.push({
        field: 'age',
        labelEn: 'Age',
        labelHi: 'आयु',
        userValue: 'Not provided',
        requiredValue: `${rules.minAge ?? 0} to ${rules.maxAge ?? 'No limit'} years`,
        status: 'unknown',
        reasonEn: 'Age not specified in profile.',
        reasonHi: 'प्रोफाइल में आयु दर्ज नहीं है।'
      });
      actionableStepsEn.push('Provide exact age in profile to confirm eligibility.');
      actionableStepsHi.push('पात्रता की पुष्टि के लिए अपनी सही आयु दर्ज करें।');
    }
  }

  // 3. Gender Check
  if (rules.genderAllowed && !rules.genderAllowed.includes('all')) {
    totalScorePoints += 15;
    if (profile.gender) {
      if (rules.genderAllowed.includes(profile.gender as any)) {
        earnedScorePoints += 15;
        whyEligibleEn.push(`Target gender criterion satisfied (${profile.gender})`);
        whyEligibleHi.push(`लक्षित लिंग मानदंड संतुष्ट है (${profile.gender === 'female' ? 'महिला' : profile.gender})`);
        matchedCriteria.push({
          field: 'gender',
          labelEn: 'Target Gender',
          labelHi: 'लक्षित लिंग',
          userValue: profile.gender,
          requiredValue: rules.genderAllowed.join(', '),
          status: 'matched',
          reasonEn: `Reserved for ${rules.genderAllowed.join(', ')} applicants.`,
          reasonHi: `${rules.genderAllowed.includes('female') ? 'महिला' : rules.genderAllowed.join(', ')} आवेदकों के लिए विशेष रूप से।`
        });
      } else {
        hardDisqualification = true;
        const reasonEn = `Scheme is exclusively reserved for ${rules.genderAllowed.join(', ')} beneficiaries.`;
        const reasonHi = `यह योजना विशेष रूप से ${rules.genderAllowed.includes('female') ? 'महिला' : rules.genderAllowed.join(', ')} लाभार्थियों के लिए है।`;
        hardDisqualificationReasonEn = reasonEn;
        hardDisqualificationReasonHi = reasonHi;
        whyNotEligibleEn.push(reasonEn);
        whyNotEligibleHi.push(reasonHi);
        mismatchedCriteria.push({
          field: 'gender',
          labelEn: 'Target Gender',
          labelHi: 'लक्षित लिंग',
          userValue: profile.gender,
          requiredValue: rules.genderAllowed.join(', '),
          status: 'mismatched',
          reasonEn,
          reasonHi
        });
      }
    } else {
      missingCriteria.push({
        field: 'gender',
        labelEn: 'Gender',
        labelHi: 'लिंग',
        userValue: 'Not specified',
        requiredValue: rules.genderAllowed.join(', '),
        status: 'unknown',
        reasonEn: 'Gender not selected.',
        reasonHi: 'लिंग का चयन नहीं किया गया है।'
      });
    }
  }

  // 4. Annual Income Check
  if (rules.maxAnnualIncome !== undefined) {
    totalScorePoints += 25;
    if (profile.annualFamilyIncome !== null && profile.annualFamilyIncome !== undefined) {
      if (profile.annualFamilyIncome <= rules.maxAnnualIncome) {
        earnedScorePoints += 25;
        whyEligibleEn.push(`Annual income ₹${profile.annualFamilyIncome.toLocaleString('en-IN')} is below ceiling ₹${rules.maxAnnualIncome.toLocaleString('en-IN')}`);
        whyEligibleHi.push(`वार्षिक आय ₹${profile.annualFamilyIncome.toLocaleString('en-IN')} अधिकतम आय सीमा ₹${rules.maxAnnualIncome.toLocaleString('en-IN')} के अंदर है`);
        matchedCriteria.push({
          field: 'income',
          labelEn: 'Annual Income Ceiling',
          labelHi: 'वार्षिक आय सीमा',
          userValue: `₹${profile.annualFamilyIncome.toLocaleString('en-IN')}`,
          requiredValue: `Max ₹${rules.maxAnnualIncome.toLocaleString('en-IN')}/yr`,
          status: 'matched',
          reasonEn: `Income ₹${profile.annualFamilyIncome.toLocaleString('en-IN')} is within ceiling of ₹${rules.maxAnnualIncome.toLocaleString('en-IN')}.`,
          reasonHi: `आपकी आय ₹${profile.annualFamilyIncome.toLocaleString('en-IN')} अधिकतम सीमा ₹${rules.maxAnnualIncome.toLocaleString('en-IN')} से कम है।`
        });
      } else {
        hardDisqualification = true;
        const reasonEn = `Income limit is ₹${rules.maxAnnualIncome.toLocaleString('en-IN')}/yr; your family income exceeds this ceiling.`;
        const reasonHi = `अधिकतम आय सीमा ₹${rules.maxAnnualIncome.toLocaleString('en-IN')}/वर्ष है; आपकी पारिवारिक आय इस सीमा से अधिक है।`;
        hardDisqualificationReasonEn = reasonEn;
        hardDisqualificationReasonHi = reasonHi;
        whyNotEligibleEn.push(reasonEn);
        whyNotEligibleHi.push(reasonHi);
        actionableStepsEn.push(`Verify latest Income Certificate issued by Tahsildar/SDM as per official scheme rules.`);
        actionableStepsHi.push(`आधिकारिक नियमों के अनुसार तहसीलदार/एसडीएम द्वारा जारी नवीनतम आय प्रमाण पत्र की पुष्टि करें।`);
        mismatchedCriteria.push({
          field: 'income',
          labelEn: 'Annual Income Ceiling',
          labelHi: 'वार्षिक आय सीमा',
          userValue: `₹${profile.annualFamilyIncome.toLocaleString('en-IN')}`,
          requiredValue: `Max ₹${rules.maxAnnualIncome.toLocaleString('en-IN')}/yr`,
          status: 'mismatched',
          reasonEn,
          reasonHi
        });
      }
    } else {
      missingCriteria.push({
        field: 'income',
        labelEn: 'Annual Income',
        labelHi: 'वार्षिक आय',
        userValue: 'Not specified',
        requiredValue: `Up to ₹${rules.maxAnnualIncome.toLocaleString('en-IN')}`,
        status: 'unknown',
        reasonEn: 'Income not specified.',
        reasonHi: 'आय दर्ज नहीं की गई है।'
      });
      actionableStepsEn.push(`Enter family income to verify eligibility under ₹${rules.maxAnnualIncome.toLocaleString('en-IN')}/yr.`);
      actionableStepsHi.push(`₹${rules.maxAnnualIncome.toLocaleString('en-IN')}/वर्ष की सीमा के तहत पात्रता जांचने के लिए आय दर्ज करें।`);
    }
  }

  // 5. Occupation Check
  if (rules.allowedOccupations && !rules.allowedOccupations.includes('all')) {
    totalScorePoints += 25;
    if (profile.occupation) {
      if (rules.allowedOccupations.includes(profile.occupation)) {
        earnedScorePoints += 25;
        whyEligibleEn.push(`Occupation (${profile.occupation.replace(/_/g, ' ')}) matches scheme focus`);
        whyEligibleHi.push(`व्यवसाय (${profile.occupation}) योजना के उद्देश्य से मेल खाता है`);
        matchedCriteria.push({
          field: 'occupation',
          labelEn: 'Occupation Category',
          labelHi: 'व्यवसाय श्रेणी',
          userValue: profile.occupation,
          requiredValue: rules.allowedOccupations.join(', '),
          status: 'matched',
          reasonEn: `Targeted for your occupation (${profile.occupation.replace(/_/g, ' ')}).`,
          reasonHi: `आपके व्यवसाय (${profile.occupation}) के लिए उपयुक्त।`
        });
      } else {
        hardDisqualification = true;
        const reasonEn = `Scheme is designed for ${rules.allowedOccupations.map(o => o.replace(/_/g, ' ')).join(', ')}; you selected ${profile.occupation.replace(/_/g, ' ')}.`;
        const reasonHi = `यह योजना केवल ${rules.allowedOccupations.join(', ')} के लिए है; आपने ${profile.occupation} चुना है।`;
        hardDisqualificationReasonEn = reasonEn;
        hardDisqualificationReasonHi = reasonHi;
        whyNotEligibleEn.push(reasonEn);
        whyNotEligibleHi.push(reasonHi);
        mismatchedCriteria.push({
          field: 'occupation',
          labelEn: 'Occupation Category',
          labelHi: 'व्यवसाय श्रेणी',
          userValue: profile.occupation,
          requiredValue: rules.allowedOccupations.join(', '),
          status: 'mismatched',
          reasonEn,
          reasonHi
        });
      }
    } else {
      missingCriteria.push({
        field: 'occupation',
        labelEn: 'Occupation',
        labelHi: 'व्यवसाय',
        userValue: 'Not specified',
        requiredValue: rules.allowedOccupations.join(', '),
        status: 'unknown',
        reasonEn: 'Occupation not selected.',
        reasonHi: 'व्यवसाय नहीं चुना गया।'
      });
    }
  }

  // 6. Social Category Check
  if (rules.allowedCategories && !rules.allowedCategories.includes('all')) {
    totalScorePoints += 15;
    if (profile.socialCategory) {
      if (rules.allowedCategories.includes(profile.socialCategory)) {
        earnedScorePoints += 15;
        whyEligibleEn.push(`Social Category (${profile.socialCategory}) is eligible`);
        whyEligibleHi.push(`सामाजिक वर्ग (${profile.socialCategory}) पात्र है`);
        matchedCriteria.push({
          field: 'socialCategory',
          labelEn: 'Social Category Reservation',
          labelHi: 'सामाजिक वर्ग आरक्षण',
          userValue: profile.socialCategory,
          requiredValue: rules.allowedCategories.join(', '),
          status: 'matched',
          reasonEn: `Eligible for ${profile.socialCategory} category applicants.`,
          reasonHi: `${profile.socialCategory} वर्ग के आवेदकों के लिए पात्र।`
        });
      } else {
        hardDisqualification = true;
        const reasonEn = `Reserved for ${rules.allowedCategories.join(', ')} categories; you selected ${profile.socialCategory}.`;
        const reasonHi = `यह योजना ${rules.allowedCategories.join(', ')} वर्गों हेतु आरक्षित है; आपने ${profile.socialCategory} चुना है।`;
        hardDisqualificationReasonEn = reasonEn;
        hardDisqualificationReasonHi = reasonHi;
        whyNotEligibleEn.push(reasonEn);
        whyNotEligibleHi.push(reasonHi);
        mismatchedCriteria.push({
          field: 'socialCategory',
          labelEn: 'Social Category',
          labelHi: 'सामाजिक वर्ग',
          userValue: profile.socialCategory,
          requiredValue: rules.allowedCategories.join(', '),
          status: 'mismatched',
          reasonEn,
          reasonHi
        });
      }
    } else {
      missingCriteria.push({
        field: 'socialCategory',
        labelEn: 'Social Category',
        labelHi: 'सामाजिक वर्ग',
        userValue: 'Not specified',
        requiredValue: rules.allowedCategories.join(', '),
        status: 'unknown',
        reasonEn: 'Social category not chosen.',
        reasonHi: 'सामाजिक वर्ग नहीं चुना गया।'
      });
    }
  }

  // 7. Housing Condition
  if (rules.requiresNoPuccaHouse) {
    totalScorePoints += 15;
    if (profile.hasPuccaHouse === false) {
      earnedScorePoints += 15;
      whyEligibleEn.push('Living in kutcha/dilapidated house matches housing grant rules');
      whyEligibleHi.push('कच्चे/टूटे घर में निवास पक्का मकान अनुदान शर्त से मेल खाता है');
      matchedCriteria.push({
        field: 'hasPuccaHouse',
        labelEn: 'Kutcha / No Pucca House',
        labelHi: 'कच्चा मकान / पक्का मकान नहीं',
        userValue: 'No pucca house (Kutcha)',
        requiredValue: 'Must not own a pucca house',
        status: 'matched',
        reasonEn: 'You do not own a pucca house, satisfying the core housing criterion.',
        reasonHi: 'आपके पास पक्का मकान नहीं है, जो इस योजना की प्रमुख शर्त है।'
      });
    } else if (profile.hasPuccaHouse === true) {
      hardDisqualification = true;
      const reasonEn = 'Possessing a pucca house disqualifies from housing construction subsidy.';
      const reasonHi = 'परिवार के पास पक्का मकान होने के कारण आवास अनुदान हेतु अपात्र।';
      hardDisqualificationReasonEn = reasonEn;
      hardDisqualificationReasonHi = reasonHi;
      whyNotEligibleEn.push(reasonEn);
      whyNotEligibleHi.push(reasonHi);
      mismatchedCriteria.push({
        field: 'hasPuccaHouse',
        labelEn: 'Pucca House Status',
        labelHi: 'पक्का मकान स्थिति',
        userValue: 'Has pucca house',
        requiredValue: 'Must not own a pucca house',
        status: 'mismatched',
        reasonEn,
        reasonHi
      });
    }
  }

  // Score Normalization
  if (totalScorePoints === 0) {
    totalScorePoints = 100;
    earnedScorePoints = 90;
  }

  let rawMatchScore = Math.round((earnedScorePoints / totalScorePoints) * 100);

  // Soft query boost
  if (profile.freeTextQuery) {
    const q = profile.freeTextQuery.toLowerCase();
    const matchesTag = scheme.tags.some(t => q.includes(t.toLowerCase()));
    const matchesCategory = scheme.category.toLowerCase().includes(q) || scheme.nameEn.toLowerCase().includes(q) || scheme.nameHi.includes(q);
    if (matchesTag || matchesCategory) {
      rawMatchScore = Math.min(100, rawMatchScore + 10);
    }
  }

  let verdict: EligibilityStatus = 'LIKELY_ELIGIBLE';
  let verdictReasonEn = '';
  let verdictReasonHi = '';

  if (hardDisqualification) {
    verdict = 'NOT_ELIGIBLE';
    verdictReasonEn = hardDisqualificationReasonEn || 'One or more mandatory eligibility criteria are not met.';
    verdictReasonHi = hardDisqualificationReasonHi || 'एक या अधिक अनिवार्य पात्रता शर्तें पूरी नहीं होती हैं।';
    rawMatchScore = Math.min(rawMatchScore, 35);
  } else if (missingCriteria.length > 0 || rawMatchScore < 80) {
    verdict = 'POSSIBLY_ELIGIBLE';
    const missingFieldsEn = missingCriteria.map(c => c.labelEn).join(', ');
    const missingFieldsHi = missingCriteria.map(c => c.labelHi).join(', ');
    verdictReasonEn = missingFieldsEn
      ? `Primary rules satisfied; needs verification: ${missingFieldsEn}.`
      : 'You match major requirements; verify document rules at nearest CSC.';
    verdictReasonHi = missingFieldsHi
      ? `मुख्य शर्तें संतुष्ट हैं; सत्यापन आवश्यक: ${missingFieldsHi}।`
      : 'आप अधिकांश आवश्यकताओं को पूरा करते हैं; आवश्यक दस्तावेजों की पुष्टि करें।';
  } else {
    verdict = 'LIKELY_ELIGIBLE';
    verdictReasonEn = `Strong qualification match across all core criteria.`;
    verdictReasonHi = `सभी प्रमुख शर्तों पर मजबूत पात्रता मिलान।`;
  }

  return {
    scheme,
    matchScore: rawMatchScore,
    verdict,
    verdictReasonEn,
    verdictReasonHi,
    whyEligibleEn: whyEligibleEn.length > 0 ? whyEligibleEn : ['Core profile attributes align with scheme rules.'],
    whyEligibleHi: whyEligibleHi.length > 0 ? whyEligibleHi : ['मुख्य प्रोफाइल विवरण योजना की शर्तों से मेल खाते हैं।'],
    whyNotEligibleEn: whyNotEligibleEn.length > 0 ? whyNotEligibleEn : undefined,
    whyNotEligibleHi: whyNotEligibleHi.length > 0 ? whyNotEligibleHi : undefined,
    actionableStepsEn: actionableStepsEn.length > 0 ? actionableStepsEn : ['Visit official portal or Gram Panchayat to present identity & income certificates.'],
    actionableStepsHi: actionableStepsHi.length > 0 ? actionableStepsHi : ['पहचान व आय प्रमाण पत्र लेकर निकटतम ग्राम पंचायत या CSC केंद्र पर संपर्क करें।'],
    matchedCriteria,
    mismatchedCriteria,
    missingCriteria
  };
}

export function rankAllSchemesForProfile(schemes: Scheme[], profile: UserProfile): EvaluatedScheme[] {
  const evaluated = schemes.map(s => evaluateSchemeForProfile(s, profile));

  const order: Record<EligibilityStatus, number> = {
    LIKELY_ELIGIBLE: 1,
    POSSIBLY_ELIGIBLE: 2,
    NOT_ELIGIBLE: 3
  };

  return evaluated.sort((a, b) => {
    if (order[a.verdict] !== order[b.verdict]) {
      return order[a.verdict] - order[b.verdict];
    }
    return b.matchScore - a.matchScore;
  });
}
