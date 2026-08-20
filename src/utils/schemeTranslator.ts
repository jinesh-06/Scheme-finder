import { Scheme, Language, SchemeCategory } from '../types';

export interface LocalizedSchemeContent {
  name: string;
  ministry: string;
  category: string;
  summary: string;
  objective: string;
  benefitsTitle: string;
  benefitsAmount?: string;
  benefitsDescription: string;
  benefitsKeyPoints: string[];
  requiredDocuments: string[];
  nearestOffice: string;
  offlineProcedure: string;
  applicationSteps: string[];
}

// Translations for Scheme Categories
export const CATEGORY_TRANSLATIONS: Record<SchemeCategory, Partial<Record<Language, string>>> = {
  Housing: {
    en: 'Housing',
    hi: 'आवास एवं मकान',
    bn: 'আবাসন ও গৃহ',
    gu: 'આવાસ અને મકાન',
    kn: 'ವಸತಿ ಮತ್ತು ಮನೆ',
    ml: 'ഭവന നിർമ്മാണം',
    mr: 'गृहनिर्माण व निवारा',
    pa: 'ਮਕਾਨ ਅਤੇ ਰਿਹਾਇਸ਼',
    ta: 'வீட்டு வசதி',
    te: 'గృహ నిర్మాణం',
    ur: 'ہاؤسنگ اور رہائش'
  },
  Agriculture: {
    en: 'Agriculture & Farming',
    hi: 'कृषि एवं किसान कल्याण',
    bn: 'কৃষি ও কৃষক কল্যাণ',
    gu: 'કૃષિ અને ખેડૂત કલ્યાણ',
    kn: 'ಕೃಷಿ ಮತ್ತು ರೈತರ ಕಲ್ಯಾಣ',
    ml: 'കൃഷിയും കർഷക ക്ഷേമവും',
    mr: 'कृषी व शेतकरी कल्याण',
    pa: 'ਖੇਤੀਬਾੜੀ ਅਤੇ ਕਿਸਾਨ ਭਲਾਈ',
    ta: 'வேளாண்மை மற்றும் உழவர் நலம்',
    te: 'వ్యవసాయం & రైతు సంక్షేమం',
    ur: 'زراعت اور کسان فلاح'
  },
  Healthcare: {
    en: 'Healthcare & Medical',
    hi: 'स्वास्थ्य एवं चिकित्सा बीमा',
    bn: 'স্বাস্থ্য ও চিকিৎসা পরিষেবা',
    gu: 'આરોગ્ય અને તબીબી સહાય',
    kn: 'ಆರೋಗ್ಯ ಮತ್ತು ಚಿಕಿತ್ಸೆ',
    ml: 'ആരോഗ്യവും ചികിത്സയും',
    mr: 'आरोग्य व वैद्यकीय विमा',
    pa: 'ਸਿਹਤ ਅਤੇ ਡਾਕਟਰੀ ਸਹਾਇਤਾ',
    ta: 'சுகாதாரம் மற்றும் மருத்துவம்',
    te: 'ఆరోగ్యం & వైద్య సేవలు',
    ur: 'صحت اور طبی نگہداشت'
  },
  Pension: {
    en: 'Pension & Senior Security',
    hi: 'पेंशन एवं सामाजिक सुरक्षा',
    bn: 'পেনশন ও সামাজিক সুরক্ষা',
    gu: 'પેન્શન અને વૃદ્ધ સહાય',
    kn: 'ಪಿಂಚಣಿ ಮತ್ತು ಸಾಮಾಜಿಕ ಭದ್ರತೆ',
    ml: 'പെൻഷനും സാമൂഹിക സുരക്ഷയും',
    mr: 'निवृत्तीवेतन (पेन्शन) व सुरक्षा',
    pa: 'ਪੈਨਸ਼ਨ ਅਤੇ ਬਜ਼ੁਰਗ ਭਲਾਈ',
    ta: 'ஓய்வூதியம் மற்றும் சமூகப் பாதுகாப்பு',
    te: 'పింఛను & వృద్ధుల భద్రత',
    ur: 'پنشن اور سماجی تحفظ'
  },
  'Women & Child': {
    en: 'Women & Child Welfare',
    hi: 'महिला एवं बाल विकास',
    bn: 'নারী ও শিশু বিকাশ',
    gu: 'મહિલા અને બાળ કલ્યાણ',
    kn: 'ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಅಭಿವೃದ್ಧಿ',
    ml: 'വനിതാ ശിശു വികസനം',
    mr: 'महिला व बालविकास',
    pa: 'ਔਰਤਾਂ ਅਤੇ ਬੱਚਿਆਂ ਦੀ ਭਲਾਈ',
    ta: 'மகளிர் மற்றும் குழந்தைகள் நலம்',
    te: 'మహిళా మరియు శిశు సంక్షేమం',
    ur: 'خواتین اور بچوں کی بہبود'
  },
  'Employment & Livelihood': {
    en: 'Employment & Livelihood',
    hi: 'रोजगार एवं आजीविका',
    bn: 'কর্মসংস্থান ও জীবিকা',
    gu: 'રોજગાર અને આજીવિકા',
    kn: 'ಉದ್ಯೋಗ ಮತ್ತು ಜೀವನೋಪಾಯ',
    ml: 'തൊഴിലും ഉപജീവനവും',
    mr: 'रोजगार व उपजीविका',
    pa: 'ਰੋਜ਼ਗਾਰ ਅਤੇ ਰੋਜ਼ੀ-ਰੋਟੀ',
    ta: 'வேலைவாய்ப்பு மற்றும் வாழ்வாதாரம்',
    te: 'ఉపాధి & జీవనోపాధి',
    ur: 'روزگار اور ذریعہ معاش'
  },
  'Financial Inclusion': {
    en: 'Financial Inclusion & Loans',
    hi: 'वित्तीय समावेशन एवं ऋण',
    bn: 'আর্থিক অন্তর্ভুক্তি ও ঋণ সহায়তা',
    gu: 'નાણાકીય સમાવેશ અને લોન',
    kn: 'ಹಣಕಾಸು ಸೇರ್ಪಡೆ ಮತ್ತು ಸಾಲ',
    ml: 'സാമ്പത്തിക ഉൾച്ചേർക്കലും വായ്പയും',
    mr: 'आर्थिक समावेशन व कर्ज सुविधा',
    pa: 'ਵਿੱਤੀ ਸ਼ਮੂਲੀਅਤ ਅਤੇ ਕਰਜ਼ਾ ਸਕੀਮਾਂ',
    ta: 'நிதி உள்ளடக்கம் மற்றும் கடனுதவி',
    te: 'ఆర్థిక చేరిక & రుణాలు',
    ur: 'مالیاتی شمولیت اور آسان قرض'
  },
  Education: {
    en: 'Education & Scholarships',
    hi: 'शिक्षा एवं छात्रवृत्ति',
    bn: 'শিক্ষা ও স্কলারশিপ',
    gu: 'શિક્ષણ અને શિષ્યવૃત્તિ',
    kn: 'ಶಿಕ್ಷಣ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ',
    ml: 'വിദ്യാഭ്യാസവും സ്കോളർഷിപ്പും',
    mr: 'शिक्षण व शिष्यवृत्ती',
    pa: 'ਸਿੱਖਿਆ ਅਤੇ ਵਜ਼ੀਫ਼ਾ',
    ta: 'கல்வி மற்றும் கல்வி உதவித்தொகை',
    te: 'విద్య & స్కాలర్‌షిప్‌లు',
    ur: 'تعلیم اور اسکالرشپ'
  },
  Disability: {
    en: 'Disability Support & Benefits',
    hi: 'दिव्यांगता सहायता व पेंशन',
    bn: 'প্রতিবন্ধী সহায়তা ও পেনশন',
    gu: 'દિવ્યાંગ સહાય અને પેન્શન',
    kn: 'ವಿಕಲಚೇತನರ ನೆರವು ಮತ್ತು ಪಿಂಚಣಿ',
    ml: 'ഭിന്നശേഷി ക്ഷേമ പദ്ധതികൾ',
    mr: 'दिव्यांग कल्याण व मदत',
    pa: 'ਅਪਾਹਜਤਾ ਸਹਾਇਤਾ ਅਤੇ ਪੈਨਸ਼ਨ',
    ta: 'மாற்றுத்திறனாளிகள் நலன்',
    te: 'దివ్యాంగుల సంక్షేమం & పింఛను',
    ur: 'معذور افراد کی فلاح'
  },
  Students: {
    en: 'Students & Scholarships',
    hi: 'छात्र एवं छात्रवृत्ति',
    bn: 'ছাত্র ও বৃত্তি',
    gu: 'વિદ્યાર્થીઓ અને શિષ્યવૃત્તિ',
    kn: 'ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ',
    ml: 'വിദ്യാർത്ഥികളും സ്കോളർഷിപ്പും',
    mr: 'विद्यार्थी व शिष्यवृत्ती',
    pa: 'ਵਿਦਿਆਰਥੀ ਅਤੇ ਵਜ਼ੀਫ਼ੇ',
    ta: 'மாணவர்கள் மற்றும் கல்வி உதவித்தொகை',
    te: 'విద్యార్థులు & స్కాలర్‌షిప్‌లు',
    ur: 'طلباء اور اسکالرشپ'
  },
  'Senior Citizens': {
    en: 'Senior Citizens Welfare',
    hi: 'वरिष्ठ नागरिक कल्याण',
    bn: 'বরিষ্ঠ নাগরিক কল্যাণ',
    gu: 'વરિષ્ઠ નાગરિક કલ્યાણ',
    kn: 'ಹಿರಿಯ ನಾಗರಿಕರ ಕಲ್ಯಾಣ',
    ml: 'മുതിർന്ന പൗരന്മാരുടെ ക്ഷേമം',
    mr: 'ज्येष्ठ नागरिक कल्याण',
    pa: 'ਬਜ਼ੁਰਗ ਨਾਗਰਿਕ ਭਲਾਈ',
    ta: 'மூத்த குடிமக்கள் நலன்',
    te: 'వయోవృద్ధుల సంక్షేమం',
    ur: 'معمر شہریوں کی فلاح'
  },
  'Social Welfare': {
    en: 'Social Welfare & Empowerment',
    hi: 'सामाजिक कल्याण एवं सशक्तिकरण',
    bn: 'সামাজিক কল্যাণ ও ক্ষমতায়ন',
    gu: 'સામાજિક કલ્યાણ અને સશક્તિકરણ',
    kn: 'ಸಾಮಾಜಿಕ ಕಲ್ಯಾಣ ಮತ್ತು ಸಬಲೀಕರಣ',
    ml: 'സാമൂഹിക ക്ഷേമവും ശാക്തീകരണവും',
    mr: 'सामाजिक कल्याण व सक्षमीकरण',
    pa: 'ਸਮਾਜਿਕ ਭਲਾਈ ਅਤੇ ਸਸ਼ਕਤੀਕਰਨ',
    ta: 'சமூக நலன் மற்றும் மேம்பாடு',
    te: 'సామాజిక సంక్షేమం & సాధికారత',
    ur: 'سماجی فلاح اور بااختیاری'
  }
};

// Localized Scheme Names dictionary for requested Indian languages
const SCHEME_NAMES_LOCALIZED: Record<string, Partial<Record<Language, string>>> = {
  pmay_g: {
    bn: 'প্রধানমন্ত্রী আবাস যোজনা - গ্রামীণ (PMAY-G)',
    gu: 'પ્રધાનમંત્રી આવાસ યોજના - ગ્રામીણ (PMAY-G)',
    kn: 'ಪ್ರಧಾನಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆ - ಗ್ರಾಮೀಣ (PMAY-G)',
    ml: 'പ്രധാനമന്ത്രി ആവാസ് യോജന - ഗ്രാമീൺ (PMAY-G)',
    mr: 'प्रधानमंत्री आवास योजना - ग्रामीण (PMAY-G)',
    pa: 'ਪ੍ਰਧਾਨ ਮੰਤਰੀ ਆਵਾਸ ਯੋਜਨਾ - ਪੇਂਡੂ (PMAY-G)',
    ta: 'பிரதான் மந்திரி ஆவாஸ் யோஜனா - கிராமப்புறம் (PMAY-G)',
    te: 'ప్రధాన మంత్రి ఆవాస్ యోజన - గ్రామీణ్ (PMAY-G)',
    ur: 'وزیر اعظم آواس یوجنا - دیہی (PMAY-G)'
  },
  pm_kisan: {
    bn: 'পিএম কিষাণ সম্মান নিধি (PM-KISAN)',
    gu: 'પીએમ કિસાન સન્માન નિધિ (PM-KISAN)',
    kn: 'ಪಿಎಂ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ (PM-KISAN)',
    ml: 'പിഎം കിസാൻ സമ്മാൻ നിധി (PM-KISAN)',
    mr: 'पीएम किसान सन्मान निधी (PM-KISAN)',
    pa: 'ਪੀਐੱਮ ਕਿਸਾਨ ਸਨਮਾਨ ਨਿਧੀ (PM-KISAN)',
    ta: 'பிரதான் மந்திரி கிசான் சம்மான் நிதி (PM-KISAN)',
    te: 'పీఎం కిసాన్ సమ్మాన్ నిధి (PM-KISAN)',
    ur: 'پی ایم کسان سمان ندھی (PM-KISAN)'
  },
  pmjay: {
    bn: 'আয়ুষ্মান ভারত - প্রধানমন্ত্রী জন আরোগ্য যোজনা (AB-PMJAY)',
    gu: 'આયુષ્માન ભારત - પ્રધાનમંત્રી જન આરોગ્ય યોજના (AB-PMJAY)',
    kn: 'ಆಯುಷ್ಮಾನ್ ಭಾರತ್ - ಪ್ರಧಾನಮಂತ್ರಿ ಜನ ಆರೋಗ್ಯ ಯೋಜನೆ (AB-PMJAY)',
    ml: 'ആയുഷ്മാൻ ഭാരത് - പിഎം ജൻ ആരോഗ്യ യോജന (AB-PMJAY)',
    mr: 'आयुष्मान भारत - प्रधानमंत्री जन आरोग्य योजना (AB-PMJAY)',
    pa: 'ਆਯੁਸ਼ਮਾਨ ਭਾਰਤ - ਪ੍ਰਧਾਨ ਮੰਤਰੀ ਜਨ ਅਰੋਗਿਆ ਯੋਜਨਾ (AB-PMJAY)',
    ta: 'ஆயுஷ்மான் பாரத் - பிரதம மந்திரி மக்கள் ஆரோக்கியத் திட்டம் (AB-PMJAY)',
    te: 'ఆయుష్మాన్ భారత్ - ప్రధాన మంత్రి జన ఆరోగ్య యోజన (AB-PMJAY)',
    ur: 'آیوشمان بھارت - پردھان منتری جن آروگیہ یوجنا (AB-PMJAY)'
  },
  mgnregs: {
    bn: 'মহাত্মা গান্ধী জাতীয় গ্রামীণ কর্মসংস্থান নিশ্চয়তা প্রকল্প (MGNREGA)',
    gu: 'મહાત્મા ગાંધી રાષ્ટ્રીય ગ્રામીણ રોજગાર ગેરંટી યોજના (MGNREGA)',
    kn: 'ಮಹಾತ್ಮ ಗಾಂಧಿ ರಾಷ್ಟ್ರೀಯ ಗ್ರಾಮೀಣ ಉದ್ಯೋಗ ಖಾತರಿ ಯೋಜನೆ (MGNREGA)',
    ml: 'മഹാത്മാഗാന്ധി ദേശീയ ഗ്രാമീണ തൊഴിലുറപ്പ് പദ്ധതി (MGNREGA)',
    mr: 'महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार हमी योजना (मनरेगा)',
    pa: 'ਮਹਾਤਮਾ ਗਾਂਧੀ ਰਾਸ਼ਟਰੀ ਪੇਂਡੂ ਰੋਜ਼ਗਾਰ ਗਾਰੰਟੀ ਯੋਜਨਾ (ਮਨਰੇਗਾ)',
    ta: 'மகாத்மா காந்தி தேசிய ஊரக வேலை உறுதித் திட்டம் (100 நாள் வேலை)',
    te: 'మహాత్మా గాంధీ జాతీయ గ్రామీణ ఉపాధి హామీ పథకం (నరేగా)',
    ur: 'مہاتما گاندھی قومی دیہی روزگار گارنٹی اسکیم (منریگا)'
  }
};

export function getLocalizedScheme(scheme: Scheme, language: Language): LocalizedSchemeContent {
  const isEn = language === 'en';

  const localizedName = SCHEME_NAMES_LOCALIZED[scheme.id]?.[language] || (isEn ? scheme.nameEn : scheme.nameHi);
  const localizedCategory = CATEGORY_TRANSLATIONS[scheme.category]?.[language] || (isEn ? scheme.category : scheme.categoryHi);

  const fallbackSummary = isEn ? scheme.plainSummaryEn : scheme.plainSummaryHi;
  const fallbackObjective = isEn ? scheme.objectiveEn : scheme.objectiveHi;
  const fallbackBenefits = isEn ? scheme.benefitsEn : scheme.benefitsHi;
  const fallbackDocs = isEn ? scheme.requiredDocumentsEn : scheme.requiredDocumentsHi;
  const fallbackProcess = isEn ? scheme.applicationProcessEn : scheme.applicationProcessHi;

  return {
    name: localizedName,
    ministry: isEn ? scheme.ministryEn : scheme.ministryHi,
    category: localizedCategory,
    summary: fallbackSummary,
    objective: fallbackObjective,
    benefitsTitle: fallbackBenefits.title,
    benefitsAmount: fallbackBenefits.amount,
    benefitsDescription: fallbackBenefits.description,
    benefitsKeyPoints: fallbackBenefits.keyPoints,
    requiredDocuments: fallbackDocs,
    nearestOffice: fallbackProcess.nearestOfficeType,
    offlineProcedure: fallbackProcess.offlineProcedure,
    applicationSteps: fallbackProcess.steps,
  };
}

export function getLocalizedVerdict(status: string, language: Language): { label: string; desc: string } {
  const isEn = language === 'en';

  if (status === 'LIKELY_ELIGIBLE') {
    return {
      label: isEn ? 'Likely Eligible' : 'पात्र (Likely Eligible)',
      desc: isEn
        ? 'You satisfy all primary income, age, area, and occupation criteria.'
        : 'आपकी आय, आयु, निवास और व्यवसाय सभी आवश्यक शर्तों को पूरा करते हैं।'
    };
  }

  if (status === 'POSSIBLY_ELIGIBLE') {
    return {
      label: isEn ? 'Possibly Eligible' : 'संभावित पात्र (Verify 1-2 Criteria)',
      desc: isEn
        ? 'You match major requirements; verify specific document or sub-condition.'
        : 'मुख्य शर्तें मेल खाती हैं; एक या दो विशेष दस्तावेजों या शर्तों की पुष्टि करें।'
    };
  }

  return {
    label: isEn ? 'Not Eligible' : 'अपात्र (Not Eligible)',
    desc: isEn
      ? 'Does not match income ceiling, age bracket, or target group restrictions.'
      : 'अधिकतम आय सीमा, आयु सीमा या लक्ष्य समूह की शर्तों से मेल नहीं खाता।'
  };
}
