import { Scheme } from '../types';

/**
 * Knowledge base of major Indian Central Government welfare schemes.
 * In a production system, this dataset would be synchronized via a scheduled scraper/ETL
 * ingesting official gazettes, ministry circulars, and Open Government Data (data.gov.in).
 */
export const SCHEMES_DATABASE: Scheme[] = [
  {
    id: 'pmay-g',
    code: 'PMAY-G',
    nameEn: 'Pradhan Mantri Awas Yojana - Gramin',
    nameHi: 'प्रधानमंत्री आवास योजना - ग्रामीण',
    shortName: 'PMAY Gramin',
    ministryEn: 'Ministry of Rural Development',
    ministryHi: 'ग्रामीण विकास मंत्रालय',
    category: 'Housing',
    categoryHi: 'आवास',
    plainSummaryEn: 'Gives financial assistance up to ₹1.20 Lakh (plains) or ₹1.30 Lakh (hilly areas) directly into your bank account to build a permanent pucca house with a toilet and clean cooking gas.',
    plainSummaryHi: 'कच्चे घर में रहने वाले ग्रामीण परिवारों को पक्का मकान बनाने के लिए ₹1.20 लाख (मैदानी) या ₹1.30 लाख (पहाड़ी क्षेत्र) की सीधी आर्थिक मदद मिलती है।',
    objectiveEn: 'To provide a pucca house with basic amenities to all houseless households and households living in kutcha/dilapidated houses in rural areas.',
    objectiveHi: 'ग्रामीण क्षेत्रों में बेघर और कच्चे/टूटे-फूटे घरों में रहने वाले सभी परिवारों को बुनियादी सुविधाओं से युक्त पक्का मकान उपलब्ध कराना।',
    rules: {
      minAge: 18,
      genderAllowed: ['all', 'female', 'male'],
      allowedAreaTypes: ['rural'],
      maxAnnualIncome: 200000,
      allowedOccupations: ['all'],
      allowedCategories: ['all'],
      requiresNoPuccaHouse: true,
      requiresBplOrEws: true,
      requiresBankAccount: true,
      requiresAadhaar: true,
      specialConditionsEn: [
        'Must NOT own any pucca house anywhere in India',
        'Must be listed in SECC 2011 or Awaas+ priority list',
        'Must not possess a motorized 3/4 wheeler or agricultural equipment over 50k value'
      ],
      specialConditionsHi: [
        'भारत में कहीं भी परिवार के पास कोई पक्का मकान नहीं होना चाहिए',
        'SECC 2011 या आवास+ प्राथमिकता सूची में नाम होना चाहिए',
        'परिवार में कोई 3/4 पहिया मोटर वाहन या सरकारी कर्मचारी नहीं होना चाहिए'
      ]
    },
    benefitsEn: {
      title: 'Direct Financial Grant for House Construction',
      amount: '₹1,20,000 to ₹1,30,000',
      description: 'Funds transferred in installments via DBT directly into your Aadhaar-linked bank account.',
      keyPoints: [
        '₹1,20,000 grant in plain areas, ₹1,30,000 in hilly/difficult/northeastern states',
        '90 to 95 days of unskilled labor wages under MGNREGA (approx. ₹18,000 - ₹25,000 extra)',
        '₹12,000 additional assistance for toilet construction under Swachh Bharat Mission',
        'Free LPG connection under PM Ujjwala Yojana'
      ]
    },
    benefitsHi: {
      title: 'मकान निर्माण हेतु सीधी आर्थिक सहायता',
      amount: '₹1,20,000 से ₹1,30,000 तक',
      description: 'किस्तों में सीधे आपके आधार-लिंक्ड बैंक खाते में प्रत्यक्ष लाभ अंतरण (DBT) द्वारा राशि भेजी जाती है।',
      keyPoints: [
        'मैदानी क्षेत्रों में ₹1.20 लाख, पहाड़ी/पूर्वोत्तर राज्यों में ₹1.30 लाख की सहायता',
        'मनरेगा के तहत 90-95 दिनों की मजदूरी (लगभग ₹18,000 - ₹25,000 अतिरिक्त)',
        'स्वच्छ भारत मिशन के तहत शौचालय बनाने के लिए ₹12,000 अतिरिक्त सहायता',
        'उज्ज्वला योजना के तहत मुफ्त गैस कनेक्शन'
      ]
    },
    requiredDocumentsEn: [
      'Aadhaar Card of all family members',
      'Bank Account Passbook (Aadhaar linked)',
      'Job Card (MGNREGA) number',
      'Consent to use Aadhaar number',
      'Land ownership or Patta documents / Gram Panchayat certificate'
    ],
    requiredDocumentsHi: [
      'परिवार के सभी सदस्यों का आधार कार्ड',
      'आधार से लिंक बैंक खाता पासबुक',
      'मनरेगा जॉब कार्ड नंबर',
      'भूमि स्वामित्व या पट्टा दस्तावेज / ग्राम पंचायत प्रमाण पत्र',
      'आधार उपयोग हेतु सहमति पत्र'
    ],
    applicationProcessEn: {
      steps: [
        'Visit your local Gram Panchayat or Gram Rozgar Sahayak to check your name on Awaas+ list.',
        'Submit required documents to the Panchayat Secretary or Common Service Centre (CSC).',
        'Gram Sabha verifies your kutcha house status via geotagged mobile survey.',
        'Sanction order issued by District Collectorate / Block Development Officer (BDO).',
        'Grant money credited in 3 to 4 stages after physical geo-tagged inspection of foundation, roof, and completion.'
      ],
      onlineUrl: 'https://pmayg.nic.in',
      nearestOfficeType: 'Gram Panchayat Office / CSC Centre / Block Development Office (BDO)',
      offlineProcedure: 'Contact your Village Pradhan/Sarpanch, Gram Rozgar Sahayak (GRS), or visit your Block Development Office (BDO).'
    },
    applicationProcessHi: {
      steps: [
        'अपनी ग्राम पंचायत या ग्राम रोजगार सहायक से आवास+ सूची में नाम जांचें।',
        'पंचायत सचिव या नजदीकी कॉमन सर्विस सेंटर (CSC) पर दस्तावेज जमा करें।',
        'ग्राम सभा द्वारा जियोटैग्ड मोबाइल सर्वे से कच्चे मकान का सत्यापन किया जाएगा।',
        'प्रखंड विकास अधिकारी (BDO) द्वारा स्वीकृति आदेश जारी किया जाएगा।',
        'नींव, छत और काम पूरा होने पर 3-4 किस्तों में राशि बैंक खाते में आएगी।'
      ],
      onlineUrl: 'https://pmayg.nic.in',
      nearestOfficeType: 'ग्राम पंचायत कार्यालय / CSC केंद्र / प्रखंड विकास अधिकारी (BDO) कार्यालय',
      offlineProcedure: 'अपने गांव के प्रधान/सरपंच, ग्राम रोजगार सहायक से संपर्क करें या अपने ब्लॉक ऑफिस (BDO) जाएं।'
    },
    officialSourceUrl: 'https://pmayg.nic.in',
    sourceAuthority: 'Central Ministry, Govt. of India',
    authorityType: 'CENTRAL',
    lastUpdated: '2026-02-15',
    verificationStatus: 'VERIFIED_OFFICIAL',
    helplineNumber: '1800-11-6446',
    tags: ['housing', 'rural', 'pucca house', 'gramin', 'bpl', 'grant', 'awaas']
  },
  {
    id: 'pmay-u',
    code: 'PMAY-U',
    nameEn: 'Pradhan Mantri Awas Yojana - Urban 2.0',
    nameHi: 'प्रधानमंत्री आवास योजना - शहरी 2.0',
    shortName: 'PMAY Urban',
    ministryEn: 'Ministry of Housing and Urban Affairs',
    ministryHi: 'आवासन और शहरी कार्य मंत्रालय',
    category: 'Housing',
    categoryHi: 'आवास',
    plainSummaryEn: 'Assists poor and middle-class urban families to buy or construct a permanent home through interest subsidies up to ₹1.80 Lakh on home loans or direct construction grants.',
    plainSummaryHi: 'शहरी क्षेत्रों में रहने वाले गरीब और मध्यम वर्गीय परिवारों को अपना पक्का मकान खरीदने या बनाने के लिए होम लोन पर ब्याज सब्सिडी या सीधी अनुदान सहायता दी जाती है।',
    objectiveEn: 'To ensure pucca houses to all eligible urban families under Beneficiary-Led Construction, Affordable Housing in Partnership, and Interest Subsidy Schemes.',
    objectiveHi: 'शहरी क्षेत्रों के सभी पात्र परिवारों को किफायती आवास और ब्याज सब्सिडी के माध्यम से पक्का घर प्रदान करना।',
    rules: {
      minAge: 18,
      genderAllowed: ['all', 'female', 'male'],
      allowedAreaTypes: ['urban'],
      maxAnnualIncome: 900000,
      allowedOccupations: ['all'],
      allowedCategories: ['all'],
      requiresNoPuccaHouse: true,
      requiresBankAccount: true,
      requiresAadhaar: true,
      specialConditionsEn: [
        'Family must not own a pucca house in any part of India',
        'EWS income limit: up to ₹3 Lakh/yr; LIG: ₹3-6 Lakh/yr; MIG: ₹6-9 Lakh/yr',
        'Property must be in female head of family name or co-owned with female head'
      ],
      specialConditionsHi: [
        'परिवार के पास भारत में कहीं भी पक्का मकान नहीं होना चाहिए',
        'आर्थिक कमजोर वर्ग (EWS): ₹3 लाख तक; निम्न आय वर्ग (LIG): ₹3-6 लाख; मध्यम आय वर्ग: ₹6-9 लाख',
        'मकान का स्वामित्व परिवार की महिला मुखिया के नाम पर या संयुक्त नाम पर होना चाहिए'
      ]
    },
    benefitsEn: {
      title: 'Credit Linked Interest Subsidy or Construction Subsidy',
      amount: 'Up to ₹2,50,000 subsidy',
      description: 'Subsidy credited upfront to loan account, reducing monthly EMI burden significantly.',
      keyPoints: [
        'Interest subsidy of up to 4% on home loans up to ₹25 Lakhs',
        'Direct cash assistance of ₹1.5 to ₹2.5 Lakhs for individual house construction on own land',
        'Subsidized flats in urban municipal projects for slum dwellers'
      ]
    },
    benefitsHi: {
      title: 'ब्याज सब्सिडी एवं मकान निर्माण अनुदान',
      amount: 'अधिकतम ₹2.5 लाख तक की सब्सिडी',
      description: 'सब्सिडी सीधे आपके लोन खाते में जमा होती है, जिससे आपकी मासिक EMI काफी घट जाती है।',
      keyPoints: [
        'होम लोन पर 4% तक की ब्याज सब्सिडी',
        'अपनी जमीन पर घर बनाने हेतु ₹1.5 से ₹2.5 लाख तक की सीधी मदद',
        'झुग्गीवासियों और निम्न आय वर्ग हेतु शहरी किफायती फ्लैट्स'
      ]
    },
    requiredDocumentsEn: [
      'Aadhaar Cards of applicant and family',
      'Income Certificate / ITR / Salary slip or self-declaration for informal sector',
      'Bank Account statements (last 6 months)',
      'Proof of land ownership/registry (for new construction)',
      'Affidavit stating no pucca house is owned anywhere in India'
    ],
    requiredDocumentsHi: [
      'आवेदक एवं परिवार का आधार कार्ड',
      'आय प्रमाण पत्र / वेतन पर्ची / स्व-घोषणा पत्र',
      'बैंक खाता विवरण (पिछले 6 माह का)',
      'जमीन के दस्तावेज / रजिस्ट्री की कॉपी',
      'पक्का मकान न होने का शपथ पत्र'
    ],
    applicationProcessEn: {
      steps: [
        'Apply online at pmaymis.gov.in or through your Urban Local Body (Municipality/Corporation).',
        'Can also apply at authorized Common Service Centres (CSC) with Aadhaar and income proof.',
        'Municipal body conducts field verification of land/tenure status.',
        'Approval status tracked via Application Reference Number (Application ID).',
        'Subsidy released via Direct Benefit Transfer through nodal bank.'
      ],
      onlineUrl: 'https://pmaymis.gov.in',
      nearestOfficeType: 'Municipal Corporation / Nagar Palika / Ward Office / CSC',
      offlineProcedure: 'Visit your city’s Municipal Corporation Housing Department or Nagar Palika office.'
    },
    applicationProcessHi: {
      steps: [
        'pmaymis.gov.in पोर्टल पर या अपने नगर निगम/नगर पालिका में आवेदन करें।',
        'नजदीकी CSC केंद्र पर जाकर आधार व आय प्रमाण पत्र देकर फॉर्म भरें।',
        'नगर निगम टीम द्वारा जमीन और आवासीय स्थिति का स्थलीय सत्यापन किया जाएगा।',
        'स्वीकृति के बाद नोडल बैंक के माध्यम से सब्सिडी आपके खाते में जारी होगी।'
      ],
      onlineUrl: 'https://pmaymis.gov.in',
      nearestOfficeType: 'नगर निगम / नगर पालिका / वार्ड कार्यालय / CSC केंद्र',
      offlineProcedure: 'अपने शहर के नगर निगम या नगर पालिका के आवास विभाग में संपर्क करें।'
    },
    officialSourceUrl: 'https://pmaymis.gov.in',
    sourceAuthority: 'Central Ministry, Govt. of India',
    authorityType: 'CENTRAL',
    lastUpdated: '2026-02-15',
    verificationStatus: 'VERIFIED_OFFICIAL',
    helplineNumber: '011-23063285',
    tags: ['housing', 'urban', 'shahar', 'subsidy', 'home loan', 'ews', 'lig']
  },
  {
    id: 'pm-kisan',
    code: 'PM-KISAN',
    nameEn: 'PM Kisan Samman Nidhi Yojana',
    nameHi: 'प्रधानमंत्री किसान सम्मान निधि योजना',
    shortName: 'PM-KISAN',
    ministryEn: 'Ministry of Agriculture and Farmers Welfare',
    ministryHi: 'कृषि एवं किसान कल्याण मंत्रालय',
    category: 'Agriculture',
    categoryHi: 'कृषि',
    plainSummaryEn: 'Gives ₹6,000 per year directly to all landholding farmer families in 3 equal installments of ₹2,000 every 4 months.',
    plainSummaryHi: 'खेती योग्य भूमि वाले सभी किसान परिवारों को प्रति वर्ष ₹6,000 की आर्थिक मदद ₹2,000 की 3 समान किस्तों में सीधे बैंक खाते में मिलती है।',
    objectiveEn: 'To supplement the financial needs of landholding farmers in procuring various inputs to ensure proper crop health and appropriate yields.',
    objectiveHi: 'खेती से जुड़े खर्चे जैसे बीज, खाद और कीटनाशक खरीदने में किसानों की आर्थिक मदद करना।',
    rules: {
      minAge: 18,
      genderAllowed: ['all', 'female', 'male'],
      allowedAreaTypes: ['rural', 'urban'],
      allowedOccupations: ['farmer'],
      allowedCategories: ['all'],
      requiresBankAccount: true,
      requiresAadhaar: true,
      specialConditionsEn: [
        'Must possess cultivable landholding in own name',
        'Institutional landholders excluded',
        'Excludes serving/retired govt employees, income-tax payers, and constitutional post holders'
      ],
      specialConditionsHi: [
        'आवेदक के नाम पर कृषि योग्य भूमि (जमीन के कागजात) होनी चाहिए',
        'सरकारी कर्मचारी, पेंशनभोगी (₹10,000+ पेंशन), और आयकर देने वाले किसान अपात्र हैं'
      ]
    },
    benefitsEn: {
      title: 'Direct Income Support to Farmers',
      amount: '₹6,000 per year',
      description: 'Transferred in 3 equal installments of ₹2,000 directly every 4 months (April-July, August-November, December-March).',
      keyPoints: [
        '100% centrally funded direct cash benefit',
        'Directly linked with Kisan Credit Card (KCC) for easy low-interest farm loans',
        'E-KYC authentication via OTP or facial recognition on PM-KISAN mobile app'
      ]
    },
    benefitsHi: {
      title: 'किसानों के लिए सीधी आय सहायता',
      amount: '₹6,000 प्रति वर्ष',
      description: 'हर 4 महीने में ₹2,000 की 3 समान किस्तों में DBT के माध्यम से सीधा बैंक खाते में।',
      keyPoints: [
        '100% केंद्र सरकार द्वारा वित्तपोषित नकद लाभ',
        'किसान क्रेडिट कार्ड (KCC) से जोड़कर कम ब्याज पर कृषि ऋण की सुविधा',
        'PM-KISAN ऐप या CSC पर सरल बायोमेट्रिक/ओटीपी e-KYC'
      ]
    },
    requiredDocumentsEn: [
      'Aadhaar Card',
      'Land records (Khatauni / Khasra / Land ownership document)',
      'Bank Account Passbook (Aadhaar and NPCI linked)',
      'Active mobile number linked to Aadhaar for e-KYC'
    ],
    requiredDocumentsHi: [
      'आधार कार्ड',
      'खतौनी / खसरा / भूमि स्वामित्व के कागजात',
      'आधार और NPCI से लिंक बैंक पासबुक',
      'आधार से जुड़ा सक्रिय मोबाइल नंबर'
    ],
    applicationProcessEn: {
      steps: [
        'Open pmkisan.gov.in -> "New Farmer Registration" or visit nearest CSC.',
        'Enter Aadhaar number, state, district, sub-district, block, and village.',
        'Upload land ownership details (Khata number, Khasra number, land area).',
        'Complete mandatory e-KYC via OTP or CSC biometric device.',
        'State Agriculture Nodal Officer verifies land records before approval.'
      ],
      onlineUrl: 'https://pmkisan.gov.in',
      nearestOfficeType: 'Panchayat Bhavan / District Agriculture Officer / CSC / Lekhpal (Patwari)',
      offlineProcedure: 'Visit your Village Lekhpal/Patwari or District Agriculture Extension Officer.'
    },
    applicationProcessHi: {
      steps: [
        'pmkisan.gov.in पर "New Farmer Registration" पर जाएं या नजदीकी CSC केंद्र पर जाएं।',
        'आधार नंबर, राज्य, जिला, ब्लॉक और गांव की जानकारी भरें।',
        'जमीन का खसरा/खतौनी नंबर और रकबा दर्ज करें।',
        'ओटीपी या बायोमेट्रिक से e-KYC पूरा करें।',
        'कृषि विभाग और पटवारी द्वारा जमीन सत्यापन के बाद किस्तें शुरू होंगी।'
      ],
      onlineUrl: 'https://pmkisan.gov.in',
      nearestOfficeType: 'ग्राम पंचायत भवन / जिला कृषि अधिकारी / CSC केंद्र / लेखपाल (पटवारी)',
      offlineProcedure: 'अपने गांव के लेखपाल (पटवारी) या जिला कृषि अधिकारी से संपर्क करें।'
    },
    officialSourceUrl: 'https://pmkisan.gov.in',
    sourceAuthority: 'Central Ministry, Govt. of India',
    authorityType: 'CENTRAL',
    lastUpdated: '2026-02-15',
    verificationStatus: 'VERIFIED_OFFICIAL',
    helplineNumber: '155261 / 1800-11-5526',
    tags: ['farmer', 'kisan', 'agriculture', 'kisan samman', 'landholding', 'income support']
  },
  {
    id: 'pm-jay',
    code: 'PM-JAY',
    nameEn: 'Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana (PM-JAY)',
    nameHi: 'आयुष्मान भारत - प्रधानमंत्री जन आरोग्य योजना (PM-JAY)',
    shortName: 'Ayushman Bharat',
    ministryEn: 'Ministry of Health and Family Welfare / National Health Authority',
    ministryHi: 'स्वास्थ्य एवं परिवार कल्याण मंत्रालय / राष्ट्रीय स्वास्थ्य प्राधिकरण',
    category: 'Healthcare',
    categoryHi: 'स्वास्थ्य',
    plainSummaryEn: 'Provides free cashless hospital treatment up to ₹5 Lakh per family per year across 28,000+ empanelled government and private hospitals in India.',
    plainSummaryHi: 'प्रति परिवार प्रति वर्ष ₹5 लाख तक का मुफ्त कैशलेस इलाज सरकारी और सूचीबद्ध निजी अस्पतालों में मिलता है।',
    objectiveEn: 'To provide financial protection against catastrophic healthcare expenditures for vulnerable families (covers secondary and tertiary hospitalization).',
    objectiveHi: 'गरीब और कमजोर परिवारों को गंभीर बीमारियों के इलाज के भारी खर्च से मुक्ति दिलाना।',
    rules: {
      minAge: 0,
      genderAllowed: ['all', 'female', 'male'],
      allowedAreaTypes: ['rural', 'urban'],
      maxAnnualIncome: 300000,
      allowedOccupations: ['all'],
      allowedCategories: ['all'],
      requiresBplOrEws: true,
      requiresAadhaar: true,
      specialConditionsEn: [
        'Covers bottom 40% vulnerable population identified through SECC 2011 & Ration Cards',
        'All citizens aged 70+ now eligible under Universal Senior Ayushman coverage regardless of income',
        'No restriction on family size, age, or gender'
      ],
      specialConditionsHi: [
        'SECC 2011 सूची या राष्ट्रीय खाद्य सुरक्षा (राशन कार्ड) के पात्र परिवार',
        '70 वर्ष या उससे अधिक आयु के सभी वरिष्ठ नागरिक बिना किसी आय सीमा के पात्र हैं',
        'परिवार के सदस्यों की संख्या पर कोई सीमा नहीं'
      ]
    },
    benefitsEn: {
      title: 'Free Cashless Health Insurance Coverage',
      amount: 'Up to ₹5,00,000 per family per year',
      description: 'Covers 1,900+ medical packages including surgeries, cardiology, cancer care, ICU, pre & post hospitalization medicines for 15 days.',
      keyPoints: [
        '100% cashless and paperless treatment at empanelled hospitals nationwide',
        'Covers pre-existing diseases from day one',
        'Ayushman Card generated instantly with Aadhaar authentication'
      ]
    },
    benefitsHi: {
      title: 'मुफ्त कैशलेस स्वास्थ्य बीमा कवर',
      amount: '₹5,00,000 प्रति परिवार प्रति वर्ष',
      description: 'सर्जरी, हृदय रोग, कैंसर, आईसीयू, 1,900+ बीमारियां और अस्पताल में भर्ती से 3 दिन पहले तथा 15 दिन बाद की दवाएं कवर होती हैं।',
      keyPoints: [
        'देश भर के सरकारी व निजी अस्पतालों में 100% कैशलेस और पेपरलेस इलाज',
        'पुरानी बीमारियां पहले दिन से कवर',
        'आधार से तुरंत आयुष्मान कार्ड (Golden Card) बन जाता है'
      ]
    },
    requiredDocumentsEn: [
      'Aadhaar Card of all family members',
      'Ration Card / BPL Card / Family ID (e.g. Samagra/Parivar Pehchan Patra)',
      'Active Mobile Number for OTP authentication'
    ],
    requiredDocumentsHi: [
      'परिवार के सभी सदस्यों का आधार कार्ड',
      'राशन कार्ड / बीपीएल कार्ड / परिवार पहचान पत्र',
      'ओटीपी सत्यापन हेतु सक्रिय मोबाइल नंबर'
    ],
    applicationProcessEn: {
      steps: [
        'Check eligibility online at beneficiary.nha.gov.in using Aadhaar, Ration Card or Family ID.',
        'Visit nearest Empanelled Hospital, Ayushman Mitra kiosk, or CSC centre.',
        'Verify identity using biometric fingerprint, iris, or mobile OTP.',
        'Download and print the Ayushman PVC Card or PVC digital card on your phone.',
        'Show card at hospital admission desk for cashless treatment.'
      ],
      onlineUrl: 'https://beneficiary.nha.gov.in',
      nearestOfficeType: 'Empanelled Hospital (Ayushman Mitra desk) / CSC / Community Health Centre (CHC)',
      offlineProcedure: 'Visit the "Ayushman Mitra" desk at any District Hospital, CHC, or empanelled private hospital.'
    },
    applicationProcessHi: {
      steps: [
        'beneficiary.nha.gov.in पर आधार या राशन कार्ड नंबर डालकर पात्रता जांचें।',
        'नजदीकी सूचीबद्ध अस्पताल, आयुष्मान मित्र कियोस्क या CSC केंद्र पर जाएं।',
        'फिंगरप्रिंट या मोबाइल OTP से e-KYC पूरा करें।',
        'अपना आयुष्मान कार्ड (गोल्डन कार्ड) तुरंत डाउनलोड करें।',
        'अस्पताल में भर्ती होते समय कार्ड दिखाएं और कैशलेस इलाज पाएं।'
      ],
      onlineUrl: 'https://beneficiary.nha.gov.in',
      nearestOfficeType: 'सूचीबद्ध अस्पताल (आयुष्मान मित्र डेस्क) / CSC केंद्र / सामुदायिक स्वास्थ्य केंद्र (CHC)',
      offlineProcedure: 'किसी भी जिला अस्पताल या नजदीकी सरकारी अस्पताल में आयुष्मान मित्र से मिलें।'
    },
    officialSourceUrl: 'https://pmjay.gov.in',
    sourceAuthority: 'Central Ministry, Govt. of India',
    authorityType: 'CENTRAL',
    lastUpdated: '2026-02-15',
    verificationStatus: 'VERIFIED_OFFICIAL',
    helplineNumber: '14555',
    tags: ['healthcare', 'health insurance', 'ayushman', 'pmjay', 'hospital', 'cashless', 'free treatment']
  },
  {
    id: 'pmuy',
    code: 'PMUY',
    nameEn: 'Pradhan Mantri Ujjwala Yojana (Ujjwala 2.0)',
    nameHi: 'प्रधानमंत्री उज्ज्वला योजना (उज्ज्वला 2.0)',
    shortName: 'PM Ujjwala Yojana',
    ministryEn: 'Ministry of Petroleum and Natural Gas',
    ministryHi: 'पेट्रोलियम और प्राकृतिक गैस मंत्रालय',
    category: 'Women & Child',
    categoryHi: 'महिला एवं बाल विकास',
    plainSummaryEn: 'Provides a free LPG cooking gas connection (cylinder, regulator, pipe, stove) and ₹300 subsidy per refill cylinder to adult women from poor households.',
    plainSummaryHi: 'गरीब परिवारों की वयस्क महिलाओं को मुफ्त एलपीजी गैस कनेक्शन (सिलेंडर, चूल्हा, रेगुलेटर) और हर सिलेंडर रिफिल पर ₹300 की सीधी सब्सिडी मिलती है।',
    objectiveEn: 'To safeguard the health of women and children by providing them with a clean cooking fuel (LPG) to reduce smoke-related respiratory illnesses.',
    objectiveHi: 'महिलाओं और बच्चों को धुंए से मुक्ति दिलाकर स्वच्छ ईंधन (LPG) उपलब्ध कराना।',
    rules: {
      minAge: 18,
      genderAllowed: ['female'],
      allowedAreaTypes: ['rural', 'urban'],
      maxAnnualIncome: 250000,
      allowedOccupations: ['all'],
      allowedCategories: ['all'],
      requiresBplOrEws: true,
      requiresBankAccount: true,
      requiresAadhaar: true,
      specialConditionsEn: [
        'Applicant must be an adult woman (aged 18+)',
        'No other existing LPG connection in the same household',
        'Applicant must belong to SC/ST, PMAY beneficiary, Forest Dwellers, MBC, Tea Garden tribes, or BPL/poor list'
      ],
      specialConditionsHi: [
        'आवेदक परिवार की 18 वर्ष या अधिक आयु की महिला होनी चाहिए',
        'उसी घर में पहले से कोई अन्य एलपीजी गैस कनेक्शन नहीं होना चाहिए',
        'SC/ST, अत्यंत पिछड़ा वर्ग, आवास योजना लाभार्थी या बीपीएल परिवार से होना चाहिए'
      ]
    },
    benefitsEn: {
      title: 'Free LPG Connection & Cylinder Subsidy',
      amount: 'Free Connection + ₹300 subsidy per cylinder',
      description: 'Security deposit for cylinder, pressure regulator, LPG hose, safety booklet, and first refill + stove provided completely free.',
      keyPoints: [
        'Zero upfront cost: Free double-burner gas stove and first 14.2kg filled cylinder',
        '₹300 direct subsidy per cylinder for up to 12 refills per year into your bank account',
        'Migrants can apply easily using self-declaration of address'
      ]
    },
    benefitsHi: {
      title: 'मुफ्त गैस कनेक्शन और सिलेंडर सब्सिडी',
      amount: 'मुफ्त कनेक्शन + ₹300 प्रति सिलेंडर सब्सिडी',
      description: 'सिलेंडर की सुरक्षा राशि, रेगुलेटर, पाइप, गैस चूल्हा और पहला भरा हुआ सिलेंडर पूरी तरह मुफ्त।',
      keyPoints: [
        'शून्य खर्च: मुफ्त गैस चूल्हा और पहला भरा हुआ 14.2 किग्रा सिलेंडर',
        'प्रति वर्ष 12 सिलेंडरों तक हर रिफिल पर ₹300 की सीधी सब्सिडी बैंक खाते में',
        'प्रवासी मजदूर केवल स्व-घोषणा पत्र देकर आसानी से कनेक्शन ले सकते हैं'
      ]
    },
    requiredDocumentsEn: [
      'Aadhaar Card of the female applicant and adult family members',
      'Ration Card / Proof of BPL or 14-point declaration',
      'Bank Account Passbook (Aadhaar linked)',
      'Passport size photograph'
    ],
    requiredDocumentsHi: [
      'महिला आवेदक व परिवार के सदस्यों का आधार कार्ड',
      'राशन कार्ड / बीपीएल प्रमाण पत्र / 14-सूत्रीय घोषणा पत्र',
      'आधार से जुड़ा बैंक पासबुक',
      'पासपोर्ट साइज फोटो'
    ],
    applicationProcessEn: {
      steps: [
        'Apply online at pmuy.gov.in or visit nearest LPG distributor (Indane, Bharatgas, HP Gas).',
        'Submit the completed Ujjwala 2.0 application form with KYC documents.',
        'Distributor verifies de-duplication to ensure no existing connection exists.',
        'Connection sanctioned and free stove + first cylinder installed at home.'
      ],
      onlineUrl: 'https://pmuy.gov.in',
      nearestOfficeType: 'Nearest Gas Agency (Indane, Bharatgas, HP Gas) / CSC',
      offlineProcedure: 'Visit any authorized LPG Gas Agency in your town or village with your Ration Card & Aadhaar.'
    },
    applicationProcessHi: {
      steps: [
        'pmuy.gov.in पर ऑनलाइन आवेदन करें या नजदीकी गैस एजेंसी (Indane / Bharatgas / HP Gas) जाएं।',
        'उज्ज्वला फॉर्म भरकर आधार व राशन कार्ड की कॉपी जमा करें।',
        'एजेंसी द्वारा सत्यापन के बाद कनेक्शन स्वीकृत किया जाएगा।',
        'मुफ्त गैस चूल्हा और पहला सिलेंडर आपके घर पर डिलीवर किया जाएगा।'
      ],
      onlineUrl: 'https://pmuy.gov.in',
      nearestOfficeType: 'नजदीकी गैस एजेंसी (Indane, Bharatgas, HP Gas) / CSC केंद्र',
      offlineProcedure: 'अपने इलाके की इंडेन, भारत पेट्रोलियम या एचपी गैस एजेंसी पर आधार और राशन कार्ड लेकर जाएं।'
    },
    officialSourceUrl: 'https://pmuy.gov.in',
    sourceAuthority: 'Central Ministry, Govt. of India',
    authorityType: 'CENTRAL',
    lastUpdated: '2026-02-15',
    verificationStatus: 'VERIFIED_OFFICIAL',
    helplineNumber: '1800-266-6696 / 1906',
    tags: ['gas', 'lpg', 'ujjwala', 'women', 'cylinder', 'clean fuel', 'subsidy']
  },
  {
    id: 'ignoaps',
    code: 'IGNOAPS',
    nameEn: 'Indira Gandhi National Old Age Pension Scheme',
    nameHi: 'इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना',
    shortName: 'Old Age Pension',
    ministryEn: 'Ministry of Rural Development',
    ministryHi: 'ग्रामीण विकास मंत्रालय',
    category: 'Pension',
    categoryHi: 'पेंशन',
    plainSummaryEn: 'Provides a monthly cash pension (₹500 to ₹3,000 depending on state top-up) directly to senior citizens aged 60+ belonging to BPL households.',
    plainSummaryHi: '60 वर्ष या अधिक आयु के गरीब (BPL) वरिष्ठ नागरिकों को प्रति माह नियमित पेंशन (₹500 से ₹3,000 तक) सीधे बैंक खाते में मिलती है।',
    objectiveEn: 'To provide social security and financial independence to destitute and elderly persons living below the poverty line.',
    objectiveHi: 'गरीबी रेखा से नीचे रहने वाले बुजुर्गों को बुढ़ापे में आर्थिक सुरक्षा और सहारा देना।',
    rules: {
      minAge: 60,
      genderAllowed: ['all', 'female', 'male'],
      allowedAreaTypes: ['rural', 'urban'],
      maxAnnualIncome: 150000,
      allowedOccupations: ['senior_citizen', 'unemployed', 'other'],
      allowedCategories: ['all'],
      requiresBplOrEws: true,
      requiresBankAccount: true,
      requiresAadhaar: true,
      specialConditionsEn: [
        'Applicant must be aged 60 years or above',
        'Must belong to a household living Below Poverty Line (BPL)',
        'For age 60-79: central contribution ₹200 + state share (total ₹500 - ₹2,500/mo); For 80+: central ₹500 + state share (total ₹1,000 - ₹3,000/mo)'
      ],
      specialConditionsHi: [
        'आवेदक की आयु 60 वर्ष या उससे अधिक होनी चाहिए',
        'परिवार गरीबी रेखा (BPL) से नीचे होना चाहिए',
        '60-79 वर्ष की आयु पर केंद्र + राज्य मिलाकर ₹500-₹2,500/माह; 80 वर्ष से ऊपर ₹1,000-₹3,000/माह'
      ]
    },
    benefitsEn: {
      title: 'Monthly Cash Pension for Senior Citizens',
      amount: '₹500 to ₹3,000 per month',
      description: 'Monthly pension deposited directly into bank/post office savings account on the 1st of every month.',
      keyPoints: [
        'Lifelong monthly financial support',
        'Annual digital life certificate (Jeevan Pramaan) can be submitted from home via smartphone face-auth',
        'Additional state government top-up benefits apply in almost all states (e.g. ₹2,000 in Delhi/AP, ₹1,000 in UP)'
      ]
    },
    benefitsHi: {
      title: 'बुजुर्गों के लिए मासिक नकद पेंशन',
      amount: '₹500 से ₹3,000 प्रति माह',
      description: 'हर महीने की पहली तारीख को सीधे बैंक या डाकघर बचत खाते में पेंशन राशि जमा होती है।',
      keyPoints: [
        'आजीवन नियमित मासिक वित्तीय सहायता',
        'जीवन प्रमाण पत्र (Digital Life Certificate) मोबाइल से घर बैठे जमा किया जा सकता है',
        'राज्य सरकारों द्वारा अतिरिक्त अंशदान जोड़कर पेंशन दी जाती है'
      ]
    },
    requiredDocumentsEn: [
      'Age Proof (Aadhaar Card / Voter ID / Birth Certificate / Matriculation certificate)',
      'BPL Card / Ration Card / Income Certificate',
      'Bank / Post Office Passbook with Aadhaar seeding',
      'Passport size photographs'
    ],
    requiredDocumentsHi: [
      'आयु प्रमाण पत्र (आधार कार्ड / वोटर आईडी / जन्म प्रमाण पत्र)',
      'बीपीएल कार्ड / राशन कार्ड / आय प्रमाण पत्र',
      'आधार से लिंक बैंक या डाकघर पासबुक',
      'पासपोर्ट साइज फोटो'
    ],
    applicationProcessEn: {
      steps: [
        'Apply online at National Social Assistance Programme (nsap.nic.in) or state social welfare portal.',
        'Submit application at nearest Gram Panchayat (rural) or Sub-Divisional Magistrate (SDM) / Municipal office (urban).',
        'Verification of age and BPL status conducted by Panchayat Secretary or Revenue Officer.',
        'Sanction order issued and monthly DBT pension starts within 30-45 days.'
      ],
      onlineUrl: 'https://nsap.nic.in',
      nearestOfficeType: 'Social Welfare Department / Tehsil Office / SDM Office / Gram Panchayat',
      offlineProcedure: 'Visit the Block Development Office (Rural) or SDM / Social Welfare Office (Urban).'
    },
    applicationProcessHi: {
      steps: [
        'nsap.nic.in या अपने राज्य के समाज कल्याण पोर्टल पर ऑनलाइन आवेदन करें।',
        'ग्रामीण क्षेत्र में ग्राम पंचायत या ब्लॉक और शहरी क्षेत्र में तहसील/एसडीएम कार्यालय में फॉर्म जमा करें।',
        'पंचायत सचिव या राजस्व अधिकारी द्वारा आयु और बीपीएल स्थिति का सत्यापन।',
        'स्वीकृति के बाद 30-45 दिनों में पेंशन बैंक खाते में आना शुरू हो जाती है।'
      ],
      onlineUrl: 'https://nsap.nic.in',
      nearestOfficeType: 'समाज कल्याण विभाग / तहसील कार्यालय / SDM ऑफिस / ग्राम पंचायत',
      offlineProcedure: 'अपने ब्लॉक के समाज कल्याण अधिकारी या तहसील के एसडीएम कार्यालय में संपर्क करें।'
    },
    officialSourceUrl: 'https://nsap.nic.in',
    sourceAuthority: 'Central Ministry, Govt. of India',
    authorityType: 'CENTRAL',
    lastUpdated: '2026-02-15',
    verificationStatus: 'VERIFIED_OFFICIAL',
    helplineNumber: '011-24360647',
    tags: ['pension', 'senior citizen', 'old age', 'bpl', 'vridha pension', 'social security', 'elderly']
  },
  {
    id: 'ssy',
    code: 'SSY',
    nameEn: 'Sukanya Samriddhi Yojana (SSY)',
    nameHi: 'सुकन्या समृद्धि योजना (SSY)',
    shortName: 'Sukanya Samriddhi',
    ministryEn: 'Ministry of Finance / Ministry of Women and Child Development',
    ministryHi: 'वित्त मंत्रालय / महिला एवं बाल विकास मंत्रालय',
    category: 'Women & Child',
    categoryHi: 'महिला एवं बाल विकास',
    plainSummaryEn: 'High-interest government savings scheme (8.2% tax-free interest) for girl children below 10 years to fund their higher education and marriage.',
    plainSummaryHi: '10 वर्ष से कम उम्र की बेटियों के लिए सरकार की सबसे अधिक ब्याज (8.2% टैक्स-फ्री) वाली बचत योजना, जो उनकी उच्च शिक्षा और विवाह के लिए बड़ा फंड बनाती है।',
    objectiveEn: 'To promote the welfare of the girl child and encourage parents to build a fund for future education and marriage expenses (Beti Bachao Beti Padhao initiative).',
    objectiveHi: 'बालिकाओं के भविष्य, उच्च शिक्षा और विवाह हेतु अभिभावकों को सुरक्षित और उच्च रिटर्न वाली बचत के लिए प्रेरित करना।',
    rules: {
      minAge: 0,
      maxAge: 10,
      genderAllowed: ['female'],
      allowedAreaTypes: ['rural', 'urban'],
      allowedOccupations: ['all'],
      allowedCategories: ['all'],
      requiresBankAccount: true,
      requiresAadhaar: true,
      specialConditionsEn: [
        'Account can be opened for a girl child from birth up to age 10 years',
        'Maximum 2 accounts per family (one for each girl child; 3 in case of twin girls)',
        'Minimum deposit ₹250 per year; Maximum deposit ₹1,50,000 per year'
      ],
      specialConditionsHi: [
        'बेटी के जन्म से लेकर 10 वर्ष की आयु तक खाता खोला जा सकता है',
        'एक परिवार में अधिकतम 2 बेटियों के लिए खाता (जुड़वां बच्चियों के मामले में 3)',
        'सालाना न्यूनतम ₹250 और अधिकतम ₹1.5 लाख जमा किए जा सकते हैं'
      ]
    },
    benefitsEn: {
      title: 'Guaranteed High Returns & Triple Tax Exemption (EEE)',
      amount: '8.2% Compound Interest (Current Rate)',
      description: 'Account matures after 21 years or on marriage after age 18. Partial withdrawal of up to 50% allowed for higher education after age 18.',
      keyPoints: [
        'Highest government-backed interest rate among all small savings schemes (8.2% compounded annually)',
        'Triple tax exemption: Tax deduction under 80C, tax-free interest, and 100% tax-free maturity amount',
        'Small deposit flexibility starting from just ₹250/year'
      ]
    },
    benefitsHi: {
      title: 'गारंटीड उच्च रिटर्न और पूर्ण टैक्स छूट (EEE)',
      amount: '8.2% वार्षिक चक्रवृद्धि ब्याज',
      description: 'खाता 21 वर्ष में या बेटी के 18 वर्ष बाद विवाह पर परिपक्व होता है। 18 वर्ष की आयु के बाद उच्च शिक्षा हेतु 50% राशि निकाली जा सकती है।',
      keyPoints: [
        'सभी छोटी बचत योजनाओं में सबसे अधिक सुरक्षित ब्याज दर (8.2%)',
        'धारा 80C के तहत टैक्स छूट, ब्याज पूरी तरह टैक्स फ्री और मैच्योरिटी राशि पर कोई टैक्स नहीं',
        'मात्र ₹250 सालाना से शुरुआत की जा सकती है'
      ]
    },
    requiredDocumentsEn: [
      'Birth Certificate of the girl child',
      'Identity and Address proof of parent/guardian (Aadhaar, PAN Card)',
      'Photographs of the child and guardian'
    ],
    requiredDocumentsHi: [
      'बेटी का जन्म प्रमाण पत्र (Birth Certificate)',
      'माता-पिता/अभिभावक का आधार कार्ड व पैन कार्ड',
      'बच्ची और अभिभावक की पासपोर्ट साइज फोटो'
    ],
    applicationProcessEn: {
      steps: [
        'Visit nearest Post Office or authorized nationalized/commercial bank branch (SBI, PNB, BoB, etc.).',
        'Fill Sukanya Samriddhi Account Opening Form (Form-1).',
        'Submit child’s birth certificate and guardian’s KYC with initial deposit (min ₹250).',
        'Receive SSY Passbook tracking all deposits and interest earned.'
      ],
      onlineUrl: 'https://www.indiapost.gov.in',
      nearestOfficeType: 'Post Office / Public or Private Bank Branch (SBI, PNB, HDFC, ICICI, etc.)',
      offlineProcedure: 'Visit any nearby Post Office or State Bank of India branch with child’s birth certificate.'
    },
    applicationProcessHi: {
      steps: [
        'नजदीकी डाकघर (Post Office) या किसी भी बैंक (SBI, PNB, आदि) में जाएं।',
        'सुकन्या समृद्धि खाता खोलने का फॉर्म (फॉर्म-1) भरें।',
        'बेटी का जन्म प्रमाण पत्र और अभिभावक का आधार कार्ड लगाकर न्यूनतम ₹250 जमा करें।',
        'पासबुक प्राप्त करें जिसमें हर वर्ष ब्याज और जमा राशि दर्ज होगी।'
      ],
      onlineUrl: 'https://www.indiapost.gov.in',
      nearestOfficeType: 'डाकघर (Post Office) / राष्ट्रीयकृत बैंक शाखा (SBI, PNB, आदि)',
      offlineProcedure: 'अपने नजदीकी पोस्ट ऑफिस या एसबीआई बैंक शाखा में जाकर सुकन्या खाता फॉर्म मांगें।'
    },
    officialSourceUrl: 'https://www.indiapost.gov.in',
    sourceAuthority: 'Central Ministry, Govt. of India',
    authorityType: 'CENTRAL',
    lastUpdated: '2026-02-15',
    verificationStatus: 'VERIFIED_OFFICIAL',
    helplineNumber: '1800-266-6868',
    tags: ['girl child', 'sukanya', 'daughter', 'savings', 'education', 'beti bachao', 'investment', 'high interest']
  },
  {
    id: 'pmfby',
    code: 'PMFBY',
    nameEn: 'Pradhan Mantri Fasal Bima Yojana',
    nameHi: 'प्रधानमंत्री फसल बीमा योजना',
    shortName: 'Fasal Bima (PMFBY)',
    ministryEn: 'Ministry of Agriculture and Farmers Welfare',
    ministryHi: 'कृषि एवं किसान कल्याण मंत्रालय',
    category: 'Agriculture',
    categoryHi: 'कृषि',
    plainSummaryEn: 'Low-cost crop insurance providing full financial compensation to farmers if their crops are damaged due to floods, drought, unseasonal rain, pests, or hailstorms.',
    plainSummaryHi: 'मात्र 1.5% से 2% प्रीमियम पर फसलों का पूरा बीमा, जिससे सूखा, बाढ़, बेमौसम बारिश, कीट या ओलावृष्टि से फसल नष्ट होने पर पूरा मुआवजा मिलता है।',
    objectiveEn: 'To provide comprehensive insurance cover against failure of crop thus helping in stabilizing the income of the farmers and encouraging innovative practices.',
    objectiveHi: 'प्राकृतिक आपदाओं और कीटों से फसल खराब होने पर किसानों को त्वरित वित्तीय राहत और मुआवजा देना।',
    rules: {
      minAge: 18,
      genderAllowed: ['all', 'female', 'male'],
      allowedAreaTypes: ['rural', 'urban'],
      allowedOccupations: ['farmer'],
      allowedCategories: ['all'],
      requiresBankAccount: true,
      requiresAadhaar: true,
      specialConditionsEn: [
        'Available to all farmers including tenant farmers and sharecroppers growing notified crops',
        'Farmer pays only 2% premium for Kharif crops, 1.5% for Rabi crops, and 5% for annual commercial/horticultural crops',
        'Claims must be reported within 72 hours of localized disaster (hailstorm, cloudburst, inundation)'
      ],
      specialConditionsHi: [
        'अधिसूचित फसलें उगाने वाले सभी किसान (बटाईदार और पट्टेदार किसान भी) पात्र हैं',
        'किसान को खरीफ फसल पर मात्र 2%, रबी फसल पर 1.5% और बागवानी फसल पर 5% प्रीमियम देना होता है',
        'ओलावृष्टि या जलभराव होने पर 72 घंटे के भीतर सूचना देना अनिवार्य है'
      ]
    },
    benefitsEn: {
      title: 'Full Crop Loss Compensation',
      amount: 'Full sum insured based on loss assessment',
      description: 'Rest of the premium is heavily subsidized (split 50:50 between Central and State Governments). Covers prevented sowing, mid-season adversity, and post-harvest losses up to 14 days.',
      keyPoints: [
        'Ultra-low premium: only 1.5% - 2% paid by farmer',
        'Direct claim settlement directly into farmer bank account via National Crop Insurance Portal',
        'Covers damage from sowing stage till 2 weeks post-harvest'
      ]
    },
    benefitsHi: {
      title: 'फसल नुकसान पर शत-प्रतिशत मुआवजा',
      amount: 'फसल नुकसान के आधार पर पूरी बीमित राशि',
      description: 'प्रीमियम का 95% से अधिक हिस्सा सरकार खुद वहन करती है। बुवाई न हो पाने से लेकर कटाई के 14 दिन बाद तक के नुकसान की भरपाई।',
      keyPoints: [
        'मात्र 1.5% से 2% का मामूली प्रीमियम',
        'नेशनल क्रॉप इंश्योरेंस पोर्टल के माध्यम से सीधा बैंक खाते में क्लेम भुगतान',
        'खेत में कटी रखी फसल पर बेमौसम बारिश से नुकसान भी कवर'
      ]
    },
    requiredDocumentsEn: [
      'Aadhaar Card',
      'Land records (RoR / Khasra / Khatauni / Tenant agreement)',
      'Sowing Certificate / Sowing declaration issued by Patwari/Gram Sevak',
      'Bank Account Passbook (Aadhaar linked)'
    ],
    requiredDocumentsHi: [
      'आधार कार्ड',
      'जमीन की नकल / खसरा-खतौनी / बटाईदारी अनुबंध',
      'बुवाई प्रमाण पत्र / पटवारी द्वारा जारी घोषणा पत्र',
      'बैंक पासबुक की कॉपी'
    ],
    applicationProcessEn: {
      steps: [
        'Enroll at pmfby.gov.in, nearest bank branch, or CSC centre before seasonal cut-off date.',
        'Upload land records and sowing details, and pay the nominal 1.5-2% farmer share premium.',
        'In case of crop loss, report within 72 hours via Crop Insurance App or toll-free number 14447.',
        'Joint survey conducted by agriculture department and insurance company.',
        'Claim amount credited directly to bank account within weeks.'
      ],
      onlineUrl: 'https://pmfby.gov.in',
      nearestOfficeType: 'CSC / District Agriculture Office / Bank Branch / Primary Agricultural Cooperative (PACS)',
      offlineProcedure: 'Apply at your local bank branch where you have a Kisan Credit Card (KCC) or at the nearest CSC.'
    },
    applicationProcessHi: {
      steps: [
        'फसल सीजन की अंतिम तिथि से पहले pmfby.gov.in या नजदीकी CSC / बैंक शाखा पर पंजीकरण कराएं।',
        'खसरा नंबर और बुवाई की जानकारी दर्ज कर 1.5-2% का प्रीमियम भरें।',
        'फसल खराब होने पर 72 घंटे के भीतर क्रॉप इंश्योरेंस ऐप या 14447 पर कॉल करके शिकायत दर्ज करें।',
        'कृषि विभाग द्वारा खेत सर्वे के बाद मुआवजा सीधा बैंक खाते में भेजा जाएगा।'
      ],
      onlineUrl: 'https://pmfby.gov.in',
      nearestOfficeType: 'CSC केंद्र / जिला कृषि कार्यालय / बैंक शाखा / पैक्स (PACS)',
      offlineProcedure: 'अपनी बैंक शाखा जहां KCC खाता है या नजदीकी CSC केंद्र पर जाकर बीमा कराएं।'
    },
    officialSourceUrl: 'https://pmfby.gov.in',
    sourceAuthority: 'Central Ministry, Govt. of India',
    authorityType: 'CENTRAL',
    lastUpdated: '2026-02-15',
    verificationStatus: 'VERIFIED_OFFICIAL',
    helplineNumber: '14447 / 1800-180-1551',
    tags: ['farmer', 'crop insurance', 'fasal bima', 'drought', 'flood', 'kisan', 'compensation']
  },
  {
    id: 'mgnrega',
    code: 'MGNREGA',
    nameEn: 'Mahatma Gandhi National Rural Employment Guarantee Scheme',
    nameHi: 'महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी अधिनियम (मनरेगा)',
    shortName: 'MGNREGA',
    ministryEn: 'Ministry of Rural Development',
    ministryHi: 'ग्रामीण विकास मंत्रालय',
    category: 'Employment & Livelihood',
    categoryHi: 'रोजगार एवं आजीविका',
    plainSummaryEn: 'Legal guarantee of at least 100 days of wage employment per financial year to every rural household whose adult members volunteer to do unskilled manual work.',
    plainSummaryHi: 'हर ग्रामीण परिवार को साल में कम से कम 100 दिनों के अकुशल रोजगार की कानूनी गारंटी और सीधे बैंक खाते में समय पर मजदूरी भुगतान।',
    objectiveEn: 'To enhance livelihood security in rural areas by providing at least 100 days of guaranteed wage employment in a financial year to every household.',
    objectiveHi: 'ग्रामीण क्षेत्रों में परिवारों की आजीविका सुरक्षा बढ़ाना और स्थायी सार्वजनिक संपत्तियों का निर्माण करना।',
    rules: {
      minAge: 18,
      genderAllowed: ['all', 'female', 'male'],
      allowedAreaTypes: ['rural'],
      allowedOccupations: ['daily_wage_laborer', 'unemployed', 'farmer', 'other'],
      allowedCategories: ['all'],
      requiresBankAccount: true,
      requiresAadhaar: true,
      specialConditionsEn: [
        'Must reside in a rural area',
        'Must volunteer for unskilled manual work (water conservation, rural roads, afforestation, land levelling)',
        'Unemployment allowance must be paid by government if work is not provided within 15 days of application'
      ],
      specialConditionsHi: [
        'आवेदक ग्रामीण क्षेत्र का निवासी होना चाहिए',
        'शारीरिक अकुशल श्रम कार्य करने को तैयार होना चाहिए',
        'काम मांगने के 15 दिनों के भीतर काम न मिलने पर सरकार द्वारा बेरोजगारी भत्ता दिया जाता है'
      ]
    },
    benefitsEn: {
      title: 'Guaranteed 100 Days Rural Wage Employment',
      amount: '₹240 to ₹375 per day (state-wise wage rate)',
      description: 'Wages transferred directly into bank/post office account via Aadhaar Based Payment System (ABPS) within 15 days of work completion.',
      keyPoints: [
        'Legal right to work: 100 days guaranteed work per household',
        'Work provided within 5 km of village residence (travel allowance if farther)',
        'Equal wages for men and women with on-site crèche/drinking water facilities',
        'Free Job Card issued to every eligible household'
      ]
    },
    benefitsHi: {
      title: '100 दिनों के गारंटीशुदा ग्रामीण रोजगार का अधिकार',
      amount: '₹240 से ₹375 प्रतिदिन (राज्य अनुसार दर)',
      description: 'काम पूरा होने के 15 दिनों के भीतर आधार आधारित भुगतान प्रणाली (ABPS) से सीधा बैंक खाते में मजदूरी।',
      keyPoints: [
        'काम का कानूनी अधिकार: प्रति परिवार 100 दिन का पक्का रोजगार',
        'गांव से 5 किमी के दायरे में काम (दूरी अधिक होने पर यात्रा भत्ता)',
        'महिला और पुरुष को समान मजदूरी तथा कार्यस्थल पर छाया, पानी और शिशु गृह की सुविधा',
        'हर पात्र परिवार को मुफ्त मनरेगा जॉब कार्ड'
      ]
    },
    requiredDocumentsEn: [
      'Aadhaar Card',
      'Proof of residence in Gram Panchayat',
      'Bank / Post Office Passbook with Aadhaar linking',
      'Passport size photo of all adult household members'
    ],
    requiredDocumentsHi: [
      'आधार कार्ड',
      'ग्राम पंचायत का निवास प्रमाण',
      'आधार लिंक बैंक/डाकघर पासबुक',
      'परिवार के वयस्क सदस्यों की फोटो'
    ],
    applicationProcessEn: {
      steps: [
        'Apply to the local Gram Panchayat or Gram Rozgar Sahayak (GRS) for a Job Card.',
        'Panchayat verifies details and issues free Job Card within 15 days.',
        'Submit a written application for work stating the period and days needed.',
        'Panchayat issues work allotment letter within 15 days.',
        'Attend worksite, mark attendance (NMMS mobile app), and receive weekly/fortnightly wages via DBT.'
      ],
      onlineUrl: 'https://nrega.nic.in',
      nearestOfficeType: 'Gram Panchayat Bhavan / Gram Rozgar Sahayak / Block Programme Officer',
      offlineProcedure: 'Visit your Village Panchayat Office and meet the Gram Rozgar Sahayak or Panchayat Secretary.'
    },
    applicationProcessHi: {
      steps: [
        'ग्राम पंचायत या ग्राम रोजगार सहायक (GRS) को जॉब कार्ड हेतु आवेदन दें।',
        'सत्यापन के बाद 15 दिनों में परिवार को मुफ्त जॉब कार्ड जारी किया जाता है।',
        'काम मांगने हेतु लिखित अर्जी दें कि आपको कितने दिन काम चाहिए।',
        '15 दिनों में काम आवंटित होगा और कार्यस्थल पर उपस्थिति दर्ज होगी।',
        'प्रत्येक सप्ताह या पखवाड़े की मजदूरी सीधे बैंक खाते में आ जाएगी।'
      ],
      onlineUrl: 'https://nrega.nic.in',
      nearestOfficeType: 'ग्राम पंचायत भवन / ग्राम रोजगार सहायक / ब्लॉक कार्यक्रम अधिकारी (BPO)',
      offlineProcedure: 'अपनी ग्राम पंचायत में जाकर पंचायत सचिव या रोजगार सहायक से जॉब कार्ड बनवाएं।'
    },
    officialSourceUrl: 'https://nrega.nic.in',
    sourceAuthority: 'Central Ministry, Govt. of India',
    authorityType: 'CENTRAL',
    lastUpdated: '2026-02-15',
    verificationStatus: 'VERIFIED_OFFICIAL',
    helplineNumber: '1800-111-555',
    tags: ['mgnrega', 'nrega', 'rural employment', 'job card', 'labor', 'wages', '100 days work']
  },
  {
    id: 'pm-svanidhi',
    code: 'PM-SVANIDHI',
    nameEn: 'PM Street Vendor\'s AtmaNirbhar Nidhi (PM SVANidhi)',
    nameHi: 'पीएम स्ट्रीट वेंडर्स आत्मनिर्भर निधि (पीएम स्वनिधि)',
    shortName: 'PM SVANidhi',
    ministryEn: 'Ministry of Housing and Urban Affairs',
    ministryHi: 'आवासन और शहरी कार्य मंत्रालय',
    category: 'Employment & Livelihood',
    categoryHi: 'रोजगार एवं आजीविका',
    plainSummaryEn: 'Provides collateral-free working capital micro-loans of ₹10,000, ₹20,000, and up to ₹50,000 to urban and peri-urban street vendors with 7% interest subsidy and cashback on digital payments.',
    plainSummaryHi: 'सड़क किनारे ठेले/रेहड़ी-पटरी लगाने वाले दुकानदारों को बिना किसी गारंटी के ₹10,000, ₹20,000 और ₹50,000 तक का सस्ता कर्ज, 7% ब्याज सब्सिडी और डिजिटल कैशबैक मिलता है।',
    objectiveEn: 'To facilitate collateral-free working capital loan to street vendors to restart their business, incentivize digital transactions, and promote socio-economic upward mobility.',
    objectiveHi: 'रेहड़ी-पटरी वालों को सस्ता कार्यशील पूंजी ऋण देकर साहूकारों के चंगुल से मुक्त करना और डिजिटल लेनदेन को बढ़ावा देना।',
    rules: {
      minAge: 18,
      genderAllowed: ['all', 'female', 'male'],
      allowedAreaTypes: ['urban', 'rural'],
      allowedOccupations: ['street_vendor', 'self_employed', 'daily_wage_laborer'],
      allowedCategories: ['all'],
      requiresBankAccount: true,
      requiresAadhaar: true,
      specialConditionsEn: [
        'Must be engaged in street vending / hawking (fruits, vegetables, tea, snacks, artisan goods, repair services)',
        'Must possess Certificate of Vending / ID Card issued by Urban Local Body or Letter of Recommendation (LoR) from Town Vending Committee'
      ],
      specialConditionsHi: [
        'शहरी या अर्ध-शहरी क्षेत्र में रेहड़ी, ठेला, पटरी या फेरी लगाकर सामान बेचने वाले वेंडर',
        'नगर निकाय द्वारा जारी वेंडिंग प्रमाण पत्र / पहचान पत्र या सिफारिश पत्र (Letter of Recommendation - LoR) होना चाहिए'
      ]
    },
    benefitsEn: {
      title: 'Collateral-Free Graduated Micro-Loan with Interest Subsidy',
      amount: '₹10,000 (1st tranche) -> ₹20,000 -> ₹50,000',
      description: 'No collateral required. Repay 1st loan on time to unlock 2nd tranche of ₹20,000, then 3rd tranche of ₹50,000.',
      keyPoints: [
        'Zero collateral or guarantor needed',
        '7% annual interest subsidy credited directly to bank account on timely repayment',
        'Up to ₹1,200/year cashback on making UPI / digital transactions',
        'SVANidhi Se Samriddhi: Extends 8 other social security schemes to vendor families'
      ]
    },
    benefitsHi: {
      title: 'बिना गारंटी सस्ता कर्ज और ब्याज छूट',
      amount: '₹10,000 (पहली बार) -> ₹20,000 -> ₹50,000 तक',
      description: 'समय पर लोन चुकाने पर अगला बड़ा लोन मिलता है और 7% ब्याज सब्सिडी सरकार सीधे आपके खाते में लौटाती है।',
      keyPoints: [
        'कोई गारंटी या संपत्ति गिरवी रखने की आवश्यकता नहीं',
        'समय पर ईएमआई चुकाने पर 7% वार्षिक ब्याज सब्सिडी बैंक खाते में',
        'UPI से डिजिटल भुगतान लेने पर ₹1,200 तक का सालाना कैशबैक',
        'स्वनिधि से समृद्धि अभियान के तहत परिवार को अन्य 8 सरकारी योजनाओं का लाभ'
      ]
    },
    requiredDocumentsEn: [
      'Aadhaar Card',
      'Vending Certificate / Identity Card / Letter of Recommendation (LoR)',
      'Bank Account Passbook (Aadhaar linked)',
      'Active mobile number linked to Aadhaar'
    ],
    requiredDocumentsHi: [
      'आधार कार्ड',
      'वेंडिंग पहचान पत्र / वेंडिंग सर्टिफिकेट या LoR',
      'आधार से जुड़ा बैंक पासबुक',
      'आधार से लिंक मोबाइल नंबर'
    ],
    applicationProcessEn: {
      steps: [
        'Apply online at pmsvanidhi.mohua.gov.in or PM SVANidhi Mobile App or visit nearest CSC.',
        'If you do not have a vending ID, request Letter of Recommendation (LoR) online from your Municipality.',
        'Select preferred lending bank and submit Aadhaar KYC.',
        'Bank approves loan without collateral within 7-10 days.',
        'Disbursement credited to bank account; start digital payments for cashback.'
      ],
      onlineUrl: 'https://pmsvanidhi.mohua.gov.in',
      nearestOfficeType: 'Municipality / Town Vending Committee / CSC / Nationalized Bank Branch',
      offlineProcedure: 'Visit your city’s Nagar Nigam/Palika office or nearest CSC / Bank branch.'
    },
    applicationProcessHi: {
      steps: [
        'pmsvanidhi.mohua.gov.in या PM SVANidhi ऐप पर जाएं या नजदीकी CSC केंद्र पर जाएं।',
        'यदि वेंडिंग कार्ड नहीं है तो पोर्टल पर नगर पालिका से LoR (अनुशंसा पत्र) के लिए आवेदन करें।',
        'बैंक का चयन करें और ई-केवाईसी सबमिट करें।',
        'बैंक द्वारा 7-10 दिनों में लोन स्वीकृत कर खाते में भेज दिया जाएगा।',
        'क्यूआर कोड से पेमेंट लेकर कैशबैक का लाभ उठाएं।'
      ],
      onlineUrl: 'https://pmsvanidhi.mohua.gov.in',
      nearestOfficeType: 'नगर निगम / टाउन वेंडिंग कमेटी / CSC केंद्र / बैंक शाखा',
      offlineProcedure: 'अपने नगर निगम/पालिका के वेंडिंग सेल या नजदीकी सरकारी बैंक में संपर्क करें।'
    },
    officialSourceUrl: 'https://pmsvanidhi.mohua.gov.in',
    sourceAuthority: 'Central Ministry, Govt. of India',
    authorityType: 'CENTRAL',
    lastUpdated: '2026-02-15',
    verificationStatus: 'VERIFIED_OFFICIAL',
    helplineNumber: '1800-11-1979',
    tags: ['street vendor', 'svanidhi', 'loan', 'micro credit', 'hawker', 'thela', 'working capital']
  },
  {
    id: 'nsp-postmatric',
    code: 'NSP-SCHOLARSHIP',
    nameEn: 'National Scholarship Portal - Post Matric Scholarship for SC/ST/OBC/Minorities',
    nameHi: 'राष्ट्रीय छात्रवृत्ति पोर्टल - पोस्ट मैट्रिक छात्रवृत्ति (SC/ST/OBC/अल्पसंख्यक)',
    shortName: 'Post-Matric Scholarship',
    ministryEn: 'Ministry of Social Justice / Ministry of Tribal Affairs / Ministry of Minority Affairs',
    ministryHi: 'सामाजिक न्याय एवं अधिकारिता मंत्रालय / जनजातीय कार्य मंत्रालय',
    category: 'Education',
    categoryHi: 'शिक्षा',
    plainSummaryEn: 'Provides 100% tuition fee reimbursement and a monthly maintenance allowance up to ₹13,500/yr for students studying in Class 11, 12, ITI, Diploma, College, Medical, Engineering, or University.',
    plainSummaryHi: 'कक्षा 11वीं, 12वीं, आईटीआई, डिप्लोमा, कॉलेज, इंजीनियरिंग, मेडिकल या यूनिवर्सिटी में पढ़ने वाले छात्रों को पूरी कॉलेज फीस और ₹13,500/वर्ष तक का मासिक भत्ता मिलता है।',
    objectiveEn: 'To support higher education among students belonging to economically weaker SC, ST, OBC, EWS and Minority categories to reduce drop-out rates.',
    objectiveHi: 'आर्थिक रूप से कमजोर वर्गों के मेधावी छात्र-छात्राओं को उच्च शिक्षा पूरी करने हेतु संपूर्ण वित्तीय सहायता प्रदान करना।',
    rules: {
      minAge: 15,
      maxAge: 35,
      genderAllowed: ['all', 'female', 'male'],
      allowedAreaTypes: ['rural', 'urban'],
      allowedOccupations: ['student'],
      allowedCategories: ['SC', 'ST', 'OBC', 'EWS', 'Minority'],
      maxAnnualIncome: 250000,
      requiresBankAccount: true,
      requiresAadhaar: true,
      specialConditionsEn: [
        'Must be enrolled in post-matriculation / post-secondary recognized courses (Class 11 to Ph.D.)',
        'Annual family income must not exceed ₹2.50 Lakh (SC/ST) or ₹1.5 - ₹2.5 Lakh (OBC/EWS/Minority)',
        'Must have passed previous qualifying examination'
      ],
      specialConditionsHi: [
        'मान्यता प्राप्त स्कूल/कॉलेज/विश्वविद्यालय में 11वीं कक्षा से लेकर उच्च शिक्षा में नियमित नामांकित होना चाहिए',
        'परिवार की वार्षिक आय ₹2.5 लाख से अधिक नहीं होनी चाहिए',
        'पिछली कक्षा न्यूनतम उत्तीर्ण अंकों के साथ पास की हो'
      ]
    },
    benefitsEn: {
      title: 'Full Fee Reimbursement & Monthly Maintenance Allowance',
      amount: 'Full Course Fee + up to ₹13,500/yr allowance',
      description: 'Tuition fees, admission fees, exam fees reimbursed 100% directly to institution or student. Monthly maintenance allowance transferred via DBT.',
      keyPoints: [
        '100% non-refundable fees covered directly',
        'Special higher maintenance allowance for hostellers (up to ₹13,500/year)',
        'Additional book bank allowance and study tour grants for professional degree courses'
      ]
    },
    benefitsHi: {
      title: 'पूरी फीस वापसी और मासिक छात्रवृत्ति भत्ता',
      amount: 'पूरी कॉलेज फीस + ₹13,500/वर्ष तक भत्ता',
      description: 'ट्यूशन फीस, दाखिला फीस और परीक्षा फीस की 100% भरपाई। हॉस्टल व डे-स्कॉलर छात्रों को मासिक गुजारा भत्ता DBT द्वारा बैंक में।',
      keyPoints: [
        'सभी अनिवार्य नॉन-रिफंडेबल फीस की पूरी वापसी',
        'हॉस्टल में रहने वाले छात्रों को अतिरिक्त उच्च भत्ता (₹13,500/वर्ष तक)',
        'इंजीनियरिंग, मेडिकल, मैनेजमेंट छात्रों हेतु पुस्तक भत्ता व प्रोजेक्ट सहायता'
      ]
    },
    requiredDocumentsEn: [
      'Aadhaar Card',
      'Caste Certificate (SC/ST/OBC/Minority declaration)',
      'Income Certificate issued by competent revenue authority (Tehsildar/SDM)',
      'Previous year Marksheet / Certificate',
      'Current course Admission fee receipt / Bonafide Student Certificate',
      'Bank Account Passbook (Aadhaar linked)'
    ],
    requiredDocumentsHi: [
      'आधार कार्ड',
      'जाति प्रमाण पत्र (SC/ST/OBC/अल्पसंख्यक प्रमाण)',
      'सक्षम अधिकारी (तहसीलदार/SDM) द्वारा जारी आय प्रमाण पत्र',
      'पिछली कक्षा की मार्कशीट',
      'कॉलेज फीस रसीद एवं बोनाफाइड छात्र प्रमाण पत्र',
      'आधार से लिंक बैंक पासबुक'
    ],
    applicationProcessEn: {
      steps: [
        'Register on National Scholarship Portal (scholarships.gov.in) with Aadhaar and OTR (One Time Registration).',
        'Select scheme based on your category and course details.',
        'Upload income, caste, fee receipt, and marksheet documents.',
        'Institute Nodal Officer verifies application electronically.',
        'District/State Nodal Officer approves, and scholarship credited via PFMS Direct Benefit Transfer.'
      ],
      onlineUrl: 'https://scholarships.gov.in',
      nearestOfficeType: 'College / Institute Scholarship Cell / District Welfare Office / CSC',
      offlineProcedure: 'Contact your College/Institute Scholarship Nodal Officer or District Social Welfare Officer.'
    },
    applicationProcessHi: {
      steps: [
        'scholarships.gov.in पर OTR (One Time Registration) और आधार से पंजीकरण करें।',
        'अपनी श्रेणी (SC/ST/OBC) और कोर्स के अनुसार स्कॉलरशिप चुनें।',
        'आय, जाति प्रमाण पत्र, फीस रसीद और मार्कशीट अपलोड करें।',
        'आपके स्कूल/कॉलेज के नोडल अधिकारी द्वारा ऑनलाइन सत्यापन किया जाएगा।',
        'स्वीकृति के बाद छात्रवृत्ति सीधे आपके बैंक खाते में DBT द्वारा आएगी।'
      ],
      onlineUrl: 'https://scholarships.gov.in',
      nearestOfficeType: 'स्कूल/कॉलेज स्कॉलरशिप सेल / जिला समाज कल्याण कार्यालय / CSC केंद्र',
      offlineProcedure: 'अपने कॉलेज के स्कॉलरशिप विभाग या जिले के समाज कल्याण अधिकारी से संपर्क करें।'
    },
    officialSourceUrl: 'https://scholarships.gov.in',
    sourceAuthority: 'Central Ministry, Govt. of India',
    authorityType: 'CENTRAL',
    lastUpdated: '2026-02-15',
    verificationStatus: 'VERIFIED_OFFICIAL',
    helplineNumber: '0120-6619540',
    tags: ['scholarship', 'education', 'students', 'post matric', 'sc st obc', 'college fee', 'tuition grant']
  },
  {
    id: 'pmjdy',
    code: 'PMJDY',
    nameEn: 'Pradhan Mantri Jan Dhan Yojana',
    nameHi: 'प्रधानमंत्री जन धन योजना',
    shortName: 'Jan Dhan Yojana',
    ministryEn: 'Ministry of Finance (Department of Financial Services)',
    ministryHi: 'वित्त मंत्रालय (वित्तीय सेवाएं विभाग)',
    category: 'Financial Inclusion',
    categoryHi: 'वित्तीय समावेशन',
    plainSummaryEn: 'Zero-balance bank account for every unbanked citizen with a free RuPay debit card, ₹2 Lakh accidental insurance cover, and ₹10,000 overdraft facility.',
    plainSummaryHi: 'शून्य बैलेंस पर बचत बैंक खाता, मुफ्त रूपे डेबिट कार्ड, ₹2 लाख का मुफ्त दुर्घटना बीमा और खाते में ₹10,000 तक की ओवरड्राफ्ट (आपातकालीन लोन) सुविधा।',
    objectiveEn: 'To ensure universal access to banking facilities with at least one basic banking account for every unbanked adult household.',
    objectiveHi: 'देश के हर नागरिक को बैंकिंग, बीमा और पेंशन जैसी वित्तीय सेवाओं से जोड़ना।',
    rules: {
      minAge: 10,
      genderAllowed: ['all', 'female', 'male'],
      allowedAreaTypes: ['rural', 'urban'],
      allowedOccupations: ['all'],
      allowedCategories: ['all'],
      requiresAadhaar: true,
      specialConditionsEn: [
        'Any Indian citizen aged 10 years or older can open an account',
        'No minimum balance requirement (zero balance)',
        'RuPay debit card must be used at least once in 90 days to keep the ₹2 Lakh accidental insurance active'
      ],
      specialConditionsHi: [
        '10 वर्ष या उससे अधिक आयु का कोई भी भारतीय नागरिक खाता खुलवा सकता है',
        'खाते में कोई न्यूनतम बैलेंस रखने की बाध्यता नहीं (जीरो बैलेंस)',
        '₹2 लाख के दुर्घटना बीमा को सक्रिय रखने के लिए 90 दिनों में एक बार रूपे कार्ड का उपयोग जरूरी है'
      ]
    },
    benefitsEn: {
      title: 'Zero Balance Banking with Free Insurance & Overdraft',
      amount: 'Zero Balance + ₹2 Lakh Insurance + ₹10,000 Overdraft',
      description: 'Serves as the gateway for receiving all government subsidies (DBT) directly without middleman leakage.',
      keyPoints: [
        'Zero minimum balance maintenance charges',
        'Free RuPay Debit Card with built-in ₹2,00,000 accidental insurance cover',
        'Overdraft (emergency loan) facility up to ₹10,000 after 6 months of satisfactory account operation',
        'Direct gateway for PM-KISAN, LPG subsidy, pensions, and scholarships'
      ]
    },
    benefitsHi: {
      title: 'जीरो बैलेंस खाता, मुफ्त बीमा एवं ओवरड्राफ्ट सुविधा',
      amount: 'जीरो बैलेंस + ₹2 लाख दुर्घटना बीमा + ₹10,000 ओवरड्राफ्ट',
      description: 'सभी सरकारी योजनाओं (DBT) का पैसा सीधे और बिना किसी बिचौलिये के प्राप्त करने का सबसे सुरक्षित माध्यम।',
      keyPoints: [
        'खाते में कोई न्यूनतम बैलेंस रखने का शुल्क नहीं',
        'मुफ्त रूपे डेबिट कार्ड और साथ में ₹2 लाख का दुर्घटना बीमा कवर',
        '6 महीने नियमित लेनदेन के बाद ₹10,000 तक की आपातकालीन ओवरड्राफ्ट सुविधा',
        'पीएम किसान, गैस सब्सिडी, पेंशन और छात्रवृत्ति का पैसा सीधे इसी में आता है'
      ]
    },
    requiredDocumentsEn: [
      'Aadhaar Card',
      'Passport size photograph',
      '(If Aadhaar address is different, any valid address proof or self-declaration)'
    ],
    requiredDocumentsHi: [
      'आधार कार्ड',
      'पासपोर्ट साइज फोटो',
      '(यदि आधार पर वर्तमान पता नहीं है तो कोई अन्य पहचान/निवास प्रमाण पत्र)'
    ],
    applicationProcessEn: {
      steps: [
        'Visit any bank branch (SBI, PNB, BoB, etc.) or Bank Mitra / Customer Service Point (CSP) in your village/town.',
        'Ask for the PMJDY Account Opening Form (available in Hindi and English).',
        'Provide Aadhaar card copy and complete biometric e-KYC on the micro-ATM.',
        'Account is opened instantly; receive Passbook and RuPay Debit Card.'
      ],
      onlineUrl: 'https://pmjdy.gov.in',
      nearestOfficeType: 'Any Bank Branch (Public/Private/Grameen Bank) or Bank Mitra CSP Kiosk',
      offlineProcedure: 'Walk into any nearby commercial bank branch or village Bank Mitra / CSP kiosk with Aadhaar.'
    },
    applicationProcessHi: {
      steps: [
        'किसी भी बैंक शाखा (SBI, PNB, ग्रामीण बैंक) या गांव के बैंक मित्र (CSP कियोस्क) पर जाएं।',
        'जन धन खाता खोलने का फॉर्म मांगें।',
        'आधार कार्ड की फोटोकॉपी देकर माइक्रो-एटीएम पर बायोमेट्रिक e-KYC करें।',
        'खाता तुरंत खुल जाता है; अपनी पासबुक और रूपे डेबिट कार्ड प्राप्त करें।'
      ],
      onlineUrl: 'https://pmjdy.gov.in',
      nearestOfficeType: 'कोई भी बैंक शाखा (सरकारी/ग्रामीण बैंक) या बैंक मित्र CSP कियोस्क',
      offlineProcedure: 'अपने नजदीकी बैंक या ग्राहक सेवा केंद्र (CSP) पर आधार कार्ड लेकर जाएं।'
    },
    officialSourceUrl: 'https://pmjdy.gov.in',
    sourceAuthority: 'Central Ministry, Govt. of India',
    authorityType: 'CENTRAL',
    lastUpdated: '2026-02-15',
    verificationStatus: 'VERIFIED_OFFICIAL',
    helplineNumber: '1800-180-1111 / 1800-11-0001',
    tags: ['bank account', 'jan dhan', 'zero balance', 'rupay card', 'insurance', 'overdraft', 'financial inclusion']
  },
  {
    id: 'apy',
    code: 'APY',
    nameEn: 'Atal Pension Yojana',
    nameHi: 'अटल पेंशन योजना',
    shortName: 'Atal Pension (APY)',
    ministryEn: 'Ministry of Finance / PFRDA',
    ministryHi: 'वित्त मंत्रालय / पीएफआरडीए',
    category: 'Pension',
    categoryHi: 'पेंशन',
    plainSummaryEn: 'Guaranteed government pension scheme for unorganized sector workers that pays ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 per month after age 60 for life.',
    plainSummaryHi: 'असंगठित क्षेत्र के कामगारों के लिए सरकार की गारंटीशुदा पेंशन योजना, जिसमें 60 वर्ष की आयु के बाद आजीवन ₹1,000 से ₹5,000 प्रति माह पेंशन मिलती है।',
    objectiveEn: 'To create a universal social security system for all Indians, especially the poor, unorganized workers, and self-employed laborers.',
    objectiveHi: 'असंगठित क्षेत्र के गरीबों और श्रमिकों को बुढ़ापे में निश्चित मासिक आय की सुरक्षा प्रदान करना।',
    rules: {
      minAge: 18,
      maxAge: 40,
      genderAllowed: ['all', 'female', 'male'],
      allowedAreaTypes: ['rural', 'urban'],
      allowedOccupations: ['all'],
      allowedCategories: ['all'],
      requiresBankAccount: true,
      requiresAadhaar: true,
      specialConditionsEn: [
        'Must be between 18 and 40 years of age at joining',
        'Must NOT be an income-tax payer (as of October 2022 amendment)',
        'Auto-debit facility from bank savings account'
      ],
      specialConditionsHi: [
        'जुड़ते समय आयु 18 से 40 वर्ष के बीच होनी चाहिए',
        'आवेदक आयकर दाता (Income Tax Payer) नहीं होना चाहिए',
        'प्रीमियम राशि हर महीने बैंक खाते से स्वतः (Auto Debit) कटती है'
      ]
    },
    benefitsEn: {
      title: 'Guaranteed Monthly Pension for Life',
      amount: '₹1,000 to ₹5,000 per month for life',
      description: 'Same pension amount guaranteed to spouse upon subscriber death. Full accumulated corpus returned to nominee upon death of both.',
      keyPoints: [
        '100% government-guaranteed minimum pension',
        'Very small monthly contribution starting from ₹42/month (for ₹1,000 pension at age 18) or ₹210/month (for ₹5,000 pension at age 18)',
        'Spouse continues to get 100% pension; nominee receives lump sum corpus up to ₹8.5 Lakhs'
      ]
    },
    benefitsHi: {
      title: 'आजीवन गारंटीशुदा मासिक पेंशन',
      amount: '₹1,000 से ₹5,000 प्रति माह आजीवन',
      description: 'सब्सक्राइबर की मृत्यु के बाद जीवनसाथी को पूरी पेंशन, और दोनों के बाद नॉमिनी को ₹8.5 लाख तक का पूरा फंड वापस।',
      keyPoints: [
        'सरकार द्वारा 100% गारंटीशुदा न्यूनतम पेंशन',
        'मात्र ₹42/माह (18 वर्ष पर ₹1,000 पेंशन हेतु) या ₹210/माह (₹5,000 पेंशन हेतु) से शुरुआत',
        'पति/पत्नी को समान पेंशन तथा बच्चों/नॉमिनी को पूरा संचित कोष वापस'
      ]
    },
    requiredDocumentsEn: [
      'Aadhaar Card',
      'Savings Bank Account details with auto-debit consent',
      'Active mobile number',
      'Nominee details (Spouse/Children Aadhaar)'
    ],
    requiredDocumentsHi: [
      'आधार कार्ड',
      'बचत बैंक खाता विवरण एवं ऑटो-डेबिट सहमति',
      'सक्रिय मोबाइल नंबर',
      'नॉमिनी (पति/पत्नी/बच्चे) का विवरण व आधार'
    ],
    applicationProcessEn: {
      steps: [
        'Visit your bank branch where you hold a savings account or apply via NetBanking/Mobile Banking app.',
        'Fill the APY Registration Form and choose desired pension slab (₹1,000 to ₹5,000).',
        'Provide nominee details and authorize monthly auto-debit.',
        'Receive Permanent Retirement Account Number (PRAN) slip and confirmation SMS.'
      ],
      onlineUrl: 'https://enps.nsdl.com',
      nearestOfficeType: 'Any Bank Branch (SBI, PNB, etc.) or Post Office Branch',
      offlineProcedure: 'Visit the bank branch where you have a savings account and submit the APY subscriber registration form.'
    },
    applicationProcessHi: {
      steps: [
        'जिस बैंक में आपका खाता है वहां जाएं या बैंक के मोबाइल ऐप/नेटबैंकिंग से आवेदन करें।',
        'अटल पेंशन योजना फॉर्म भरें और इच्छित पेंशन स्लैब (₹1,000 से ₹5,000) चुनें।',
        'नॉमिनी की जानकारी दें और खाते से मासिक कटौती की सहमति दें।',
        'अपना PRAN नंबर और स्वीकृति रसीद प्राप्त करें।'
      ],
      onlineUrl: 'https://enps.nsdl.com',
      nearestOfficeType: 'कोई भी बैंक शाखा या डाकघर',
      offlineProcedure: 'अपने बैंक में जाकर "अटल पेंशन योजना" का फॉर्म भरकर जमा करें।'
    },
    officialSourceUrl: 'https://pfrda.org.in',
    sourceAuthority: 'Central Ministry, Govt. of India',
    authorityType: 'CENTRAL',
    lastUpdated: '2026-02-15',
    verificationStatus: 'VERIFIED_OFFICIAL',
    helplineNumber: '1800-110-069',
    tags: ['pension', 'atal pension', 'apy', 'retirement', 'unorganized worker', 'guaranteed income']
  },
  {
    id: 'pmmvy',
    code: 'PMMVY',
    nameEn: 'Pradhan Mantri Matru Vandana Yojana (PMMVY 2.0)',
    nameHi: 'प्रधानमंत्री मातृ वंदना योजना (PMMVY 2.0)',
    shortName: 'Matru Vandana (PMMVY)',
    ministryEn: 'Ministry of Women and Child Development',
    ministryHi: 'महिला एवं बाल विकास मंत्रालय',
    category: 'Women & Child',
    categoryHi: 'महिला एवं बाल विकास',
    plainSummaryEn: 'Gives ₹5,000 direct cash incentive for the first living child and ₹6,000 for a second girl child to pregnant women and lactating mothers for health checkups and nutrition.',
    plainSummaryHi: 'गर्भवती और स्तनपान कराने वाली माताओं को पहले बच्चे के जन्म पर ₹5,000 और दूसरी कन्या के जन्म पर ₹6,000 की नकद सहायता सीधे बैंक खाते में दी जाती है।',
    objectiveEn: 'To provide partial wage compensation during pregnancy and child birth and promote health-seeking behavior and nutrition among women.',
    objectiveHi: 'गर्भवती महिलाओं को पोषण सहायता और मजदूरी के नुकसान की भरपाई हेतु सीधी आर्थिक मदद देना।',
    rules: {
      minAge: 19,
      genderAllowed: ['female'],
      allowedAreaTypes: ['rural', 'urban'],
      maxAnnualIncome: 800000,
      allowedOccupations: ['all'],
      allowedCategories: ['all'],
      requiresBankAccount: true,
      requiresAadhaar: true,
      specialConditionsEn: [
        'Applicant must be a pregnant woman or lactating mother',
        'Women in regular employment with Central/State Govt or PSUs are excluded',
        'First child: ₹5,000 in 2 installments; Second child (if girl): ₹6,000 in single installment'
      ],
      specialConditionsHi: [
        'गर्भवती या स्तनपान कराने वाली पात्र महिलाएं',
        'सरकारी या पीएसयू में नियमित कार्यरत महिलाएं अपात्र हैं',
        'पहले बच्चे पर ₹5,000 (2 किस्तों में); दूसरे बच्चे के रूप में बेटी होने पर ₹6,000 एकमुश्त'
      ]
    },
    benefitsEn: {
      title: 'Maternity Cash Benefit for Nutrition & Healthcare',
      amount: '₹5,000 (1st child) / ₹6,000 (2nd girl child)',
      description: 'Transferred directly via DBT into mother’s Aadhaar-seeded bank account upon completion of ante-natal checkups and vaccination.',
      keyPoints: [
        '₹3,000 on registration of pregnancy and at least one Ante-Natal Checkup (ANC) within 6 months',
        '₹2,000 on child birth registration and completion of first cycle of immunization (BCG, OPV, DPT, Hepatitis B)',
        '₹6,000 one-time grant for birth of second child if it is a girl child'
      ]
    },
    benefitsHi: {
      title: 'मातृत्व पोषण और स्वास्थ्य सुरक्षा हेतु नकद लाभ',
      amount: '₹5,000 (पहला बच्चा) / ₹6,000 (दूसरी कन्या)',
      description: 'गर्भावस्था जांच (ANC) और बच्चे के टीकाकरण के आधार पर सीधे मां के आधार-लिंक बैंक खाते में DBT द्वारा।',
      keyPoints: [
        'गर्भावस्था पंजीकरण और कम से कम एक प्रसव पूर्व जांच (ANC) पर ₹3,000',
        'बच्चे के जन्म पंजीकरण और प्रथम चक्र के टीकों (BCG, OPV, DPT आदि) पर ₹2,000',
        'दूसरे बच्चे के रूप में बेटी के जन्म पर ₹6,000 का एकमुश्त प्रोत्साहन'
      ]
    },
    requiredDocumentsEn: [
      'Mother and Husband’s Aadhaar Card',
      'Mother’s Bank Account Passbook (Aadhaar linked)',
      'Mother and Child Protection (MCP) Card issued by Anganwadi / Health Centre',
      'Child Birth Certificate (for 2nd installment)'
    ],
    requiredDocumentsHi: [
      'माता और पति का आधार कार्ड',
      'माता का आधार-लिंक्ड बैंक पासबुक',
      'आंगनवाड़ी या स्वास्थ्य केंद्र द्वारा जारी मातृ एवं शिशु सुरक्षा (MCP) कार्ड',
      'बच्चे का जन्म प्रमाण पत्र (दूसरी किस्त हेतु)'
    ],
    applicationProcessEn: {
      steps: [
        'Register pregnancy at nearest Anganwadi Centre (AWC) or Primary Health Centre (PHC) to get MCP Card.',
        'Submit Form 1A/1B online at pmmvy.wcd.gov.in or through the Anganwadi Worker (ASHA / AWW).',
        'Upload MCP card with ANC dates and child vaccination details.',
        'CDPO (Child Development Project Officer) verifies application.',
        'Cash transferred directly into mother’s bank account.'
      ],
      onlineUrl: 'https://pmmvy.wcd.gov.in',
      nearestOfficeType: 'Anganwadi Centre / Primary Health Centre (PHC) / ASHA Worker / CDPO Office',
      offlineProcedure: 'Contact your village/ward Anganwadi Worker (AWW) or ASHA worker with your MCP card and Aadhaar.'
    },
    applicationProcessHi: {
      steps: [
        'नजदीकी आंगनवाड़ी केंद्र या प्राथमिक स्वास्थ्य केंद्र (PHC) पर गर्भावस्था दर्ज कराकर MCP कार्ड बनवाएं।',
        'pmmvy.wcd.gov.in पर या आंगनवाड़ी कार्यकर्ता (आशा/आंगनवाड़ी दीदी) के माध्यम से फॉर्म भरें।',
        'प्रसव पूर्व जांच और टीकाकरण की जानकारी दर्ज करें।',
        'बाल विकास परियोजना अधिकारी (CDPO) द्वारा सत्यापन के बाद राशि सीधे बैंक खाते में आएगी।'
      ],
      onlineUrl: 'https://pmmvy.wcd.gov.in',
      nearestOfficeType: 'आंगनवाड़ी केंद्र / प्राथमिक स्वास्थ्य केंद्र (PHC) / आशा कार्यकर्ता / CDPO कार्यालय',
      offlineProcedure: 'अपनी आंगनवाड़ी कार्यकर्ता (आंगनवाड़ी दीदी) या आशा बहु से संपर्क करें।'
    },
    officialSourceUrl: 'https://pmmvy.wcd.gov.in',
    sourceAuthority: 'Central Ministry, Govt. of India',
    authorityType: 'CENTRAL',
    lastUpdated: '2026-02-15',
    verificationStatus: 'VERIFIED_OFFICIAL',
    helplineNumber: '011-23382393',
    tags: ['pregnant', 'mother', 'maternity benefit', 'nutrition', 'infant', 'girl child', 'asha', 'anganwadi']
  },
  {
    id: 'pm-vishwakarma',
    code: 'PM-VISHWAKARMA',
    nameEn: 'PM Vishwakarma Yojana',
    nameHi: 'पीएम विश्वकर्मा योजना',
    shortName: 'PM Vishwakarma',
    ministryEn: 'Ministry of Micro, Small and Medium Enterprises (MSME)',
    ministryHi: 'सूक्ष्म, लघु एवं मध्यम उद्यम मंत्रालय (MSME)',
    category: 'Employment & Livelihood',
    categoryHi: 'रोजगार एवं आजीविका',
    plainSummaryEn: 'Comprehensive support for traditional artisans and craftspeople: Free skill training with ₹500/day stipend, ₹15,000 toolkit voucher, and collateral-free loans up to ₹3 Lakh at 5% interest.',
    plainSummaryHi: 'पारंपरिक कारीगरों और शिल्पकारों (बढ़ई, लोहार, कुम्हार, दर्जी, मोची आदि) को मुफ्त ट्रेनिंग, ₹500/दिन स्टाइपेंड, ₹15,000 का टूलकिट वाउचर और मात्र 5% ब्याज पर ₹3 लाख तक का लोन।',
    objectiveEn: 'To strengthen and nurture the Guru-Shishya parampara or family-based practice of traditional skills by artisans and craftspeople working with hands and tools.',
    objectiveHi: 'पारंपरिक हाथों और औजारों से काम करने वाले 18 पारंपरिक शिल्पों के कारीगरों को पहचान, आधुनिक औजार और सस्ता ऋण देना।',
    rules: {
      minAge: 18,
      genderAllowed: ['all', 'female', 'male'],
      allowedAreaTypes: ['rural', 'urban'],
      allowedOccupations: ['artisan_craftsman', 'self_employed', 'daily_wage_laborer', 'other'],
      allowedCategories: ['all'],
      requiresBankAccount: true,
      requiresAadhaar: true,
      specialConditionsEn: [
        'Must be practicing one of 18 eligible traditional trades (Carpenter, Blacksmith, Potter, Sculptor, Cobbler, Mason, Basket/Mat Maker, Doll Maker, Barber, Garland Maker, Washerman, Tailor, Fishing Net Maker, etc.)',
        'Only one member per family is eligible',
        'Should not have availed similar credit schemes (PMEGP, Stand-Up India, Mudra) in the last 5 years'
      ],
      specialConditionsHi: [
        '18 पारंपरिक व्यवसायों (बढ़ई, लोहार, कुम्हार, मूर्तिकार, मोची, राजमिस्त्री, नाई, धोबी, दर्जी आदि) में से किसी एक में कार्यरत होना चाहिए',
        'एक परिवार से केवल एक सदस्य ही पात्र है',
        'पिछले 5 वर्षों में PMEGP या मुद्रा योजना में लोन न लिया हो'
      ]
    },
    benefitsEn: {
      title: 'Free Skill Training, Toolkit Grant & Low-Interest Loan',
      amount: '₹15,000 Grant + up to ₹3 Lakh Loan @ 5%',
      description: '5-7 days basic training + 15 days advanced training with ₹500/day stipend. Free modern toolkit worth ₹15,000.',
      keyPoints: [
        'PM Vishwakarma Certificate and ID Card',
        '₹15,000 digital e-voucher for modern toolkits',
        'Collateral-free enterprise loan: ₹1 Lakh (18 month tenure) in 1st tranche, followed by ₹2 Lakh (30 month tenure) @ concessional 5% interest rate (8% interest subvention by govt)',
        'Cashback incentives on digital transactions'
      ]
    },
    benefitsHi: {
      title: 'मुफ्त कौशल प्रशिक्षण, ₹15,000 टूलकिट अनुदान और 5% पर लोन',
      amount: '₹15,000 अनुदान + ₹3 लाख तक 5% ब्याज पर लोन',
      description: '5-7 दिन की बुनियादी ट्रेनिंग के दौरान ₹500 प्रतिदिन का स्टाइपेंड। आधुनिक औजार खरीदने हेतु ₹15,000 का मुफ्त ई-वाउचर।',
      keyPoints: [
        'पीएम विश्वकर्मा प्रमाण पत्र और डिजिटल आईडी कार्ड',
        'आधुनिक टूलकिट खरीदने के लिए ₹15,000 का डिजिटल वाउचर',
        'बिना गारंटी लोन: पहली बार ₹1 लाख, चुकाने पर दूसरी बार ₹2 लाख मात्र 5% ब्याज दर पर',
        'डिजिटल लेनदेन पर मासिक कैशबैक'
      ]
    },
    requiredDocumentsEn: [
      'Aadhaar Card and active linked mobile number',
      'Bank Account Passbook (Aadhaar linked)',
      'Ration Card / Family details',
      'Trade skill self-declaration'
    ],
    requiredDocumentsHi: [
      'आधार कार्ड एवं लिंक मोबाइल नंबर',
      'आधार से जुड़ा बैंक पासबुक',
      'राशन कार्ड / परिवार विवरण',
      'पारंपरिक शिल्प/व्यवसाय स्व-घोषणा'
    ],
    applicationProcessEn: {
      steps: [
        'Apply online at pmvishwakarma.gov.in through nearest Common Service Centre (CSC).',
        'Biometric authentication of artisan and family details on CSC portal.',
        'Stage 1: Verification by Gram Panchayat Sarpanch or Urban Local Body (ULB) Head.',
        'Stage 2: District Implementation Committee screening and approval.',
        'Attend 5-day basic training at NSDC centre, receive ₹15,000 toolkit voucher and loan eligibility.'
      ],
      onlineUrl: 'https://pmvishwakarma.gov.in',
      nearestOfficeType: 'Common Service Centre (CSC) / District Industries Centre (DIC) / Gram Panchayat',
      offlineProcedure: 'Visit your nearest CSC Centre or District Industries Centre (DIC) with Aadhaar and bank passbook.'
    },
    applicationProcessHi: {
      steps: [
        'नजदीकी CSC केंद्र पर जाकर pmvishwakarma.gov.in पोर्टल पर निःशुल्क पंजीकरण कराएं।',
        'बायोमेट्रिक सत्यापन द्वारा अपने व्यवसाय का चयन करें।',
        'ग्राम प्रधान/सरपंच (ग्रामीण) या नगर पालिका अध्यक्ष (शहरी) द्वारा सत्यापन।',
        'जिला स्क्रीनिंग कमेटी की मंजूरी के बाद 5 दिन की ट्रेनिंग में भाग लें।',
        'ट्रेनिंग के बाद ₹15,000 टूलकिट वाउचर और ₹1 लाख का सस्ता लोन प्राप्त करें।'
      ],
      onlineUrl: 'https://pmvishwakarma.gov.in',
      nearestOfficeType: 'कॉमन सर्विस सेंटर (CSC) / जिला उद्योग केंद्र (DIC) / ग्राम पंचायत',
      offlineProcedure: 'अपने नजदीकी CSC सेंटर पर जाकर विश्वकर्मा योजना में बायोमेट्रिक रजिस्ट्रेशन कराएं।'
    },
    officialSourceUrl: 'https://pmvishwakarma.gov.in',
    sourceAuthority: 'Central Ministry, Govt. of India',
    authorityType: 'CENTRAL',
    lastUpdated: '2026-02-15',
    verificationStatus: 'VERIFIED_OFFICIAL',
    helplineNumber: '1800-267-7777',
    tags: ['artisan', 'craftsman', 'vishwakarma', 'carpenter', 'blacksmith', 'tailor', 'barber', 'potter', 'toolkit', 'loan']
  },
  {
    id: 'pmegp',
    code: 'PMEGP',
    nameEn: 'Prime Minister\'s Employment Generation Programme (PMEGP)',
    nameHi: 'प्रधानमंत्री रोजगार सृजन कार्यक्रम (PMEGP)',
    shortName: 'PMEGP Business Loan',
    ministryEn: 'Ministry of Micro, Small and Medium Enterprises (MSME) / KVIC',
    ministryHi: 'सूक्ष्म, लघु एवं मध्यम उद्यम मंत्रालय / केवीआईसी',
    category: 'Employment & Livelihood',
    categoryHi: 'रोजगार एवं आजीविका',
    plainSummaryEn: 'Provides government subsidy of 15% to 35% on bank project loans up to ₹50 Lakh for setting up new manufacturing enterprises and up to ₹20 Lakh for service businesses.',
    plainSummaryHi: 'नया उद्योग, कारखाना या दुकान/सर्विस सेंटर शुरू करने के लिए ₹50 लाख (विनिर्माण) और ₹20 लाख (सेवा) तक के बैंक लोन पर सरकार से 15% से 35% तक की सीधी सब्सिडी मिलती है।',
    objectiveEn: 'To generate continuous sustainable employment opportunities in rural as well as urban areas through setting up of self-employment micro-enterprises.',
    objectiveHi: 'ग्रामीण एवं शहरी क्षेत्रों में नए सूक्ष्म उद्यम स्थापित कर स्वरोजगार और नए रोजगार के अवसर पैदा करना।',
    rules: {
      minAge: 18,
      genderAllowed: ['all', 'female', 'male'],
      allowedAreaTypes: ['rural', 'urban'],
      allowedOccupations: ['self_employed', 'unemployed', 'artisan_craftsman', 'other'],
      allowedCategories: ['all'],
      requiresBankAccount: true,
      requiresAadhaar: true,
      specialConditionsEn: [
        'Must be at least 18 years of age',
        'For projects above ₹10 Lakh in manufacturing and ₹5 Lakh in service, minimum educational qualification is 8th standard pass',
        'Subsidy rates: General category (Urban: 15%, Rural: 25%); Special category SC/ST/OBC/Women/Minority/Differently-abled (Urban: 25%, Rural: 35%)'
      ],
      specialConditionsHi: [
        'आयु 18 वर्ष से अधिक होनी चाहिए',
        '₹10 लाख से अधिक की विनिर्माण और ₹5 लाख से अधिक की सेवा परियोजना के लिए न्यूनतम 8वीं पास होना जरूरी',
        'सब्सिडी दरें: सामान्य वर्ग (शहरी: 15%, ग्रामीण: 25%); विशेष वर्ग SC/ST/OBC/महिला/दिव्यांग/अल्पसंख्यक (शहरी: 25%, ग्रामीण: 35%)'
      ]
    },
    benefitsEn: {
      title: 'Credit-Linked Capital Subsidy on Bank Business Loans',
      amount: '15% to 35% Government Subsidy (up to ₹17.5 Lakhs)',
      description: 'Beneficiary only brings 5% to 10% own contribution. Bank finances 90-95% of project cost, and subsidy is kept in a 3-year term deposit without interest charge.',
      keyPoints: [
        'Manufacturing projects up to ₹50 Lakhs; Service projects up to ₹20 Lakhs',
        'High rural subsidy: 35% for women, SC, ST, OBC, Ex-Servicemen, and Differently-abled in rural areas',
        'Second loan for upgrading existing PMEGP units up to ₹1 Crore with 15% subsidy'
      ]
    },
    benefitsHi: {
      title: 'व्यापार ऋण पर 15% से 35% तक की सरकारी सब्सिडी',
      amount: '15% से 35% तक सरकारी अनुदान (अधिकतम ₹17.5 लाख तक)',
      description: 'आवेदक को मात्र 5% से 10% खुद का अंशदान लगाना होता है। शेष राशि बैंक लोन देता है और सरकार सब्सिडी प्रदान करती है।',
      keyPoints: [
        'मैन्युफैक्चरिंग हेतु ₹50 लाख और सर्विस सेक्टर हेतु ₹20 लाख तक का प्रोजेक्ट लोन',
        'ग्रामीण क्षेत्रों में महिलाओं, SC, ST, OBC को 35% की भारी सब्सिडी',
        'सफलतापूर्वक चलने पर व्यवसाय विस्तार के लिए ₹1 करोड़ तक का अगला लोन'
      ]
    },
    requiredDocumentsEn: [
      'Aadhaar Card and PAN Card',
      'Detailed Project Report (DPR) / Business Plan',
      'Special Category Certificate (Caste, Disability, Ex-Serviceman, etc.)',
      'Educational Qualification Certificate (8th / 10th mark sheet for large projects)',
      'Rural Area Certificate from Sarpanch/Panchayat (for 35% rural subsidy rate)'
    ],
    requiredDocumentsHi: [
      'आधार कार्ड और पैन कार्ड',
      'विस्तृत प्रोजेक्ट रिपोर्ट (DPR) / बिजनेस प्लान',
      'जाति / दिव्यांगता / विशेष श्रेणी प्रमाण पत्र',
      'शैक्षणिक योग्यता प्रमाण पत्र (8वीं/10वीं की मार्कशीट)',
      'ग्राम प्रधान/सरपंच से ग्रामीण क्षेत्र का प्रमाण पत्र'
    ],
    applicationProcessEn: {
      steps: [
        'Apply online at kviconline.gov.in/pmegpeportal with Aadhaar, project report (DPR), and documents.',
        'Select agency (KVIC, KVIB, or DIC) and preferred financing bank branch.',
        'District Task Force Committee reviews and forwards proposal to bank.',
        'Bank sanctions loan and disburses capital.',
        'Government subsidy transferred to Margin Money account.'
      ],
      onlineUrl: 'https://www.kviconline.gov.in/pmegpeportal',
      nearestOfficeType: 'District Industries Centre (DIC) / KVIC Office / Nationalized Bank Branch',
      offlineProcedure: 'Visit your District Industries Centre (DIC) or KVIC/KVIB state office for guidance on DPR preparation.'
    },
    applicationProcessHi: {
      steps: [
        'kviconline.gov.in/pmegpeportal पर जाकर ऑनलाइन आवेदन और DPR अपलोड करें।',
        'एजेंसी (DIC / KVIC) और अपने पसंदीदा बैंक का चयन करें।',
        'जिला टास्क फोर्स कमेटी द्वारा आवेदन का परीक्षण कर बैंक को भेजा जाएगा।',
        'बैंक द्वारा लोन स्वीकृत होने के बाद मार्जिन मनी (सब्सिडी) खाते में ट्रांसफर होगी।'
      ],
      onlineUrl: 'https://www.kviconline.gov.in/pmegpeportal',
      nearestOfficeType: 'जिला उद्योग केंद्र (DIC) / खादी ग्रामोद्योग (KVIC) कार्यालय / बैंक शाखा',
      offlineProcedure: 'अपने जिले के जिला उद्योग केंद्र (DIC) कार्यालय में महाप्रबंधक से संपर्क करें।'
    },
    officialSourceUrl: 'https://www.kviconline.gov.in/pmegpeportal',
    sourceAuthority: 'Central Ministry, Govt. of India',
    authorityType: 'CENTRAL',
    lastUpdated: '2026-02-15',
    verificationStatus: 'VERIFIED_OFFICIAL',
    helplineNumber: '1800-180-6763',
    tags: ['business loan', 'pmegp', 'subsidy', 'startup', 'manufacturing', 'self employment', 'micro enterprise']
  },
  {
    id: 'stand-up-india',
    code: 'STAND-UP-INDIA',
    nameEn: 'Stand-Up India Scheme',
    nameHi: 'स्टैंड-अप इंडिया योजना',
    shortName: 'Stand-Up India',
    ministryEn: 'Ministry of Finance (Department of Financial Services)',
    ministryHi: 'वित्त मंत्रालय (वित्तीय सेवाएं विभाग)',
    category: 'Employment & Livelihood',
    categoryHi: 'रोजगार एवं आजीविका',
    plainSummaryEn: 'Facilitates bank loans between ₹10 Lakh and ₹1 Crore to at least one SC or ST borrower and at least one woman borrower per bank branch for setting up greenfield enterprises.',
    plainSummaryHi: 'अनुसूचित जाति (SC), अनुसूचित जनजाति (ST) और महिला उद्यमियों को नया व्यवसाय, फैक्ट्री, कृषि-संबंधित उद्योग या सर्विस फर्म लगाने हेतु ₹10 लाख से ₹1 करोड़ तक का बैंक लोन।',
    objectiveEn: 'To support entrepreneurship among SC/ST and Women categories by facilitating institutional credit for greenfield ventures.',
    objectiveHi: 'महिला और एससी/एसटी उद्यमियों को बड़े पैमाने पर व्यवसाय स्थापित करने के लिए संस्थागत बैंक ऋण उपलब्ध कराना।',
    rules: {
      minAge: 18,
      genderAllowed: ['all', 'female', 'male'],
      allowedAreaTypes: ['rural', 'urban'],
      allowedOccupations: ['self_employed', 'unemployed', 'other'],
      allowedCategories: ['SC', 'ST', 'General', 'OBC', 'EWS', 'Minority'],
      requiresBankAccount: true,
      requiresAadhaar: true,
      specialConditionsEn: [
        'Borrower must be an SC/ST individual OR a Woman of any category',
        'Enterprise must be a greenfield project (first-time venture) in manufacturing, services, trading, or agri-allied activities',
        'In non-individual enterprises, at least 51% shareholding must be held by an SC/ST or Woman'
      ],
      specialConditionsHi: [
        'उद्यमी अनिवार्य रूप से SC/ST वर्ग से हो या किसी भी वर्ग की महिला होनी चाहिए',
        'उद्यम ग्रीनफील्ड (नया शुरू होने वाला व्यवसाय) होना चाहिए',
        'कंपनी/फर्म होने पर 51% या अधिक हिस्सेदारी महिला या SC/ST के पास होनी चाहिए'
      ]
    },
    benefitsEn: {
      title: 'High-Value Bank Business Financing',
      amount: '₹10 Lakh to ₹1 Crore',
      description: 'Composite loan (term loan + working capital) covering up to 85% of project cost with low interest rate (Base Rate + MCLR) and 7-year repayment window.',
      keyPoints: [
        'Loans from ₹10 Lakhs up to ₹1 Crore per bank branch',
        'Only 15% margin money required (can be supplemented with state/central subsidies)',
        'Credit Guarantee Scheme support (no need for third-party personal guarantee)',
        'Handholding support via SIDBI and Lead District Managers'
      ]
    },
    benefitsHi: {
      title: 'उच्च मूल्य बैंक व्यवसाय ऋण',
      amount: '₹10 लाख से ₹1 करोड़ तक',
      description: 'परियोजना लागत का 85% तक कंपोजिट लोन (टर्म लोन + वर्किंग कैपिटल), 7 वर्ष की आसान पुनर्भुगतान अवधि और न्यूनतम ब्याज दर पर।',
      keyPoints: [
        'हर बैंक शाखा से न्यूनतम ₹10 लाख से ₹1 करोड़ तक का लोन',
        'मात्र 15% मार्जिन मनी (सरकारी सब्सिडी से भी समायोजित)',
        'क्रेडिट गारंटी फंड द्वारा सुरक्षित (तृतीय पक्ष गारंटी की आवश्यकता नहीं)',
        'सिडबी (SIDBI) और बैंक द्वारा व्यावसायिक मार्गदर्शन'
      ]
    },
    requiredDocumentsEn: [
      'Aadhaar Card and PAN Card',
      'Caste Certificate (for SC/ST applicants)',
      'Detailed Project Proposal (DPR) with projected balance sheets',
      'Proof of business location / lease agreement',
      'Bank statement of the applicant for last 6 months'
    ],
    requiredDocumentsHi: [
      'आधार कार्ड और पैन कार्ड',
      'जाति प्रमाण पत्र (SC/ST आवेदकों के लिए)',
      'परियोजना रिपोर्ट (DPR) एवं वित्तीय विवरण',
      'व्यवसाय स्थल का किरायानामा / पट्टा',
      'पिछले 6 महीने का बैंक स्टेटमेंट'
    ],
    applicationProcessEn: {
      steps: [
        'Register at standupmitra.in portal.',
        'Choose whether to apply as "Ready Borrower" or request "Handholding Support".',
        'Fill loan application form and select nearby bank branch.',
        'Upload DPR and KYC documents on the portal.',
        'Bank branch manager processes appraisal and sanctions loan.'
      ],
      onlineUrl: 'https://www.standupmitra.in',
      nearestOfficeType: 'Any Scheduled Commercial Bank Branch / SIDBI Office / Lead District Manager (LDM)',
      offlineProcedure: 'Visit the nearest Nationalized Bank Branch and meet the Branch Manager or Lead District Manager.'
    },
    applicationProcessHi: {
      steps: [
        'standupmitra.in पोर्टल पर ऑनलाइन पंजीकरण करें।',
        'आवेदन फॉर्म भरें और अपनी पसंदीदा बैंक शाखा का चयन करें।',
        'प्रोजेक्ट रिपोर्ट (DPR) और आवश्यक दस्तावेज अपलोड करें।',
        'बैंक शाखा प्रबंधक द्वारा प्रोजेक्ट की जांच के बाद ऋण स्वीकृत किया जाएगा।'
      ],
      onlineUrl: 'https://www.standupmitra.in',
      nearestOfficeType: 'अनुसूचित वाणिज्यिक बैंक शाखा / सिडबी (SIDBI) कार्यालय / लीड डिस्ट्रिक्ट मैनेजर (LDM)',
      offlineProcedure: 'किसी भी राष्ट्रीयकृत बैंक के शाखा प्रबंधक या जिले के लीड बैंक अधिकारी से संपर्क करें।'
    },
    officialSourceUrl: 'https://www.standupmitra.in',
    sourceAuthority: 'Central Ministry, Govt. of India',
    authorityType: 'CENTRAL',
    lastUpdated: '2026-02-15',
    verificationStatus: 'VERIFIED_OFFICIAL',
    helplineNumber: '1800-180-1111',
    tags: ['standup india', 'women entrepreneur', 'sc st loan', 'crore loan', 'business startup', 'greenfield']
  },
  {
    id: 'igndps',
    code: 'IGNDPS',
    nameEn: 'Indira Gandhi National Disability Pension Scheme',
    nameHi: 'इंदिरा गांधी राष्ट्रीय दिव्यांगता पेंशन योजना',
    shortName: 'Disability Pension',
    ministryEn: 'Ministry of Rural Development',
    ministryHi: 'ग्रामीण विकास मंत्रालय',
    category: 'Pension',
    categoryHi: 'पेंशन',
    plainSummaryEn: 'Provides a monthly cash pension (₹500 to ₹3,000/mo depending on state) directly into the bank account of persons with severe or multiple disabilities (80%+ disability or UDID card) living below poverty line.',
    plainSummaryHi: 'गरीबी रेखा (BPL) से नीचे रहने वाले गंभीर दिव्यांगजनों (80% या अधिक दिव्यांगता) को हर महीने नियमित नकद पेंशन (₹500 से ₹3,000 तक) सीधे बैंक खाते में मिलती है।',
    objectiveEn: 'To provide life-long social security and financial assistance to persons with severe disabilities living below the poverty line.',
    objectiveHi: 'गंभीर दिव्यांगता से प्रभावित गरीब व्यक्तियों को सम्मानजनक जीवन और वित्तीय सुरक्षा प्रदान करना।',
    rules: {
      minAge: 18,
      maxAge: 79,
      genderAllowed: ['all', 'female', 'male'],
      allowedAreaTypes: ['rural', 'urban'],
      maxAnnualIncome: 150000,
      allowedOccupations: ['differently_abled', 'unemployed', 'other'],
      allowedCategories: ['all'],
      requiresBplOrEws: true,
      requiresBankAccount: true,
      requiresAadhaar: true,
      specialConditionsEn: [
        'Applicant must have 80% or greater disability (or multiple disabilities / dwarfism / acid attack as recognized under RPwD Act 2016)',
        'Must possess a valid Disability Certificate / Unique Disability ID (UDID) Card',
        'Must belong to a household living Below Poverty Line (BPL)'
      ],
      specialConditionsHi: [
        'दिव्यांगता 80% या उससे अधिक होनी चाहिए (या बहु-दिव्यांगता)',
        'सक्षम मेडिकल बोर्ड द्वारा जारी दिव्यांग प्रमाण पत्र या UDID कार्ड अनिवार्य',
        'परिवार गरीबी रेखा (BPL) से नीचे होना चाहिए'
      ]
    },
    benefitsEn: {
      title: 'Monthly Disability Pension and Assistive Device Support',
      amount: '₹500 to ₹3,000 per month',
      description: 'Regular monthly pension credited on the 1st of every month. Eligible for free assistive aids (wheelchairs, hearing aids, tricycles) under ADIP scheme.',
      keyPoints: [
        'Lifelong social security pension direct into Aadhaar-seeded bank account',
        'State government contribution provides extra monthly top-up (e.g. ₹2,500 in Delhi/Haryana, ₹1,000 in UP/Bihar)',
        'Automatic transition to Old Age Pension at age 80 with higher benefits'
      ]
    },
    benefitsHi: {
      title: 'मासिक दिव्यांग पेंशन एवं सहायक उपकरण सहायता',
      amount: '₹500 से ₹3,000 प्रति माह',
      description: 'हर माह की पहली तारीख को पेंशन सीधे बैंक खाते में। एडिप (ADIP) योजना के तहत मुफ्त सहायक उपकरण (ट्राईसाइकिल, व्हीलचेयर, श्रवण यंत्र आदि)।',
      keyPoints: [
        'आजीवन नियमित मासिक पेंशन सहायता',
        'राज्य सरकारों के टॉप-अप के साथ आकर्षक मासिक राशि',
        '80 वर्ष पूर्ण होने पर स्वतः उच्च वृद्धावस्था पेंशन में परिवर्तन'
      ]
    },
    requiredDocumentsEn: [
      'Disability Certificate from Medical Board / Unique Disability ID (UDID) Card',
      'Aadhaar Card',
      'BPL Card / Ration Card / Income Certificate',
      'Bank Account Passbook (Aadhaar linked)',
      'Photographs showing disability'
    ],
    requiredDocumentsHi: [
      'मेडिकल बोर्ड द्वारा जारी दिव्यांग प्रमाण पत्र / UDID कार्ड',
      'आधार कार्ड',
      'बीपीएल राशन कार्ड / आय प्रमाण पत्र',
      'आधार से लिंक बैंक पासबुक',
      'दिव्यांगता दर्शाती पासपोर्ट साइज फोटो'
    ],
    applicationProcessEn: {
      steps: [
        'Obtain UDID card online at swavlambancard.gov.in or through District Hospital Medical Board.',
        'Apply for disability pension online at nsap.nic.in or state social welfare portal.',
        'Submit application copy at Block Development Office (rural) or SDM / Social Welfare Office (urban).',
        'After verification by Social Welfare Officer, monthly pension starts via Direct Benefit Transfer.'
      ],
      onlineUrl: 'https://nsap.nic.in',
      nearestOfficeType: 'District Social Welfare Office / Chief Medical Officer (CMO) / Tehsil / Gram Panchayat',
      offlineProcedure: 'Visit the District Social Welfare Office or Tehsil with your UDID Card, BPL Card, and Aadhaar.'
    },
    applicationProcessHi: {
      steps: [
        'swavlambancard.gov.in पर या जिला अस्पताल के मेडिकल बोर्ड से UDID कार्ड बनवाएं।',
        'nsap.nic.in या राज्य के समाज कल्याण पोर्टल पर पेंशन हेतु आवेदन करें।',
        'ग्रामीण क्षेत्र में ब्लॉक और शहरी क्षेत्र में तहसील/समाज कल्याण कार्यालय में फॉर्म जमा करें।',
        'सत्यापन के बाद मासिक पेंशन सीधे बैंक खाते में आनी शुरू हो जाएगी।'
      ],
      onlineUrl: 'https://nsap.nic.in',
      nearestOfficeType: 'जिला समाज कल्याण कार्यालय / मुख्य चिकित्सा अधिकारी (CMO) / तहसील / ग्राम पंचायत',
      offlineProcedure: 'अपने जिले के समाज कल्याण अधिकारी या ब्लॉक कार्यालय में UDID कार्ड और आधार लेकर जाएं।'
    },
    officialSourceUrl: 'https://nsap.nic.in',
    sourceAuthority: 'Central Ministry, Govt. of India',
    authorityType: 'CENTRAL',
    lastUpdated: '2026-02-15',
    verificationStatus: 'VERIFIED_OFFICIAL',
    helplineNumber: '011-24360647',
    tags: ['disability', 'divyang', 'pension', 'udid', 'handicapped', 'special abled', 'social security']
  }
];
