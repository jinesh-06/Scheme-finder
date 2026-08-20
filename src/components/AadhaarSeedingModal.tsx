import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  ExternalLink,
  PhoneCall,
  CheckCircle2,
  AlertTriangle,
  FileText,
  HelpCircle,
  Building,
  RefreshCw,
  Copy,
  Check,
  ChevronRight,
  ArrowRight,
  Info,
  Smartphone
} from 'lucide-react';
import { Language } from '../types';

interface AadhaarSeedingModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const AadhaarSeedingModal: React.FC<AadhaarSeedingModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  if (!isOpen) return null;

  const isHi = language === 'hi';
  const [activeTab, setActiveTab] = useState<'check_status' | 'diagnose' | 'npci_guide' | 'form_template'>('check_status');
  const [copiedForm, setCopiedForm] = useState(false);

  // Diagnostic states
  const [diagBank, setDiagBank] = useState('sbi');
  const [diagLinked, setDiagLinked] = useState<'yes' | 'no' | 'dont_know'>('yes');
  const [diagDbtReceived, setDiagDbtReceived] = useState<'never' | 'stopped' | 'active'>('stopped');
  const [diagMultipleAccounts, setDiagMultipleAccounts] = useState<'yes' | 'no'>('yes');

  const bankHelplines = [
    { name: 'State Bank of India (SBI)', code: 'sbi', phone: '1800 1234 / 1800 2100', sms: 'SMS "DBT <Account>" to 567676' },
    { name: 'India Post Payments Bank (IPPB)', code: 'ippb', phone: '155299 / 1800 8899 860', note: 'Fastest 24hr NPCI seeding at nearest Post Office' },
    { name: 'Punjab National Bank (PNB)', code: 'pnb', phone: '1800 1800 / 1800 2021', sms: 'NetBanking -> Value Added Services -> Aadhaar Seeding' },
    { name: 'Bank of Baroda (BOB)', code: 'bob', phone: '1800 258 4455 / 1800 102 4455', sms: 'Online Portal -> Aadhaar Verification & Seeding' },
    { name: 'Canara Bank', code: 'canara', phone: '1800 425 0018', sms: 'Canara ai1 App -> Services -> Aadhaar Seeding' },
    { name: 'Union Bank of India', code: 'union', phone: '1800 22 22 44', sms: 'Branch visit or Online NPCI consent' },
    { name: 'HDFC Bank', code: 'hdfc', phone: '1800 1600 / 1800 2600', sms: 'NetBanking -> Accounts -> Request -> Link Aadhaar for DBT' },
    { name: 'ICICI Bank', code: 'icici', phone: '1800 1080', sms: 'iMobile Pay -> Services -> Instabanking -> Aadhaar Seeding' },
  ];

  const handleCopyMandate = () => {
    const text = `APPLICATION FOR LINKING / SEEDING AADHAAR NUMBER AND RECEIVING DBT BENEFITS INTO NPCI MAPPER
To,
The Branch Manager,
[Bank Name]: ________________________
[Branch Name]: ______________________

Subject: Consent for Aadhaar Seeding into NPCI Mapper for DBT (Direct Benefit Transfer)

Account Number: ________________________
Aadhaar (UID) Number: __________________
Account Holder Name: ___________________
Mobile Number: _________________________

I hereby give my consent that:
1. My Aadhaar number mentioned above may be seeded into NPCI Mapper to enable receipt of all Direct Benefit Transfer (DBT) subsidies from the Government of India in this bank account.
2. If my Aadhaar is currently mapped with any other bank account, I request to change the mapping to THIS account.

Date: _______________
Signature / Thumb Impression: ____________________`;

    navigator.clipboard.writeText(text);
    setCopiedForm(true);
    setTimeout(() => setCopiedForm(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-4xl rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-start justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-emerald-600 flex items-center justify-center shadow-lg text-white font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  {isHi ? 'आधार बैंक सीडिंग एवं NPCI मैपर जांच' : 'Aadhaar Bank Seeding & NPCI DBT Checker'}
                </h3>
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold">
                  DBT Guide
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {isHi
                  ? 'PM-किसान, आवास, छात्रवृत्ति एवं DBT योजनाओं के पैसे के लिए NPCI स्थिति जांचें और ठीक करें'
                  : 'Verify & fix Aadhaar-NPCI mapper status for PM-KISAN, scholarships, PMAY & DBT subsidies'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Privacy Notice Banner */}
        <div className="bg-emerald-900 text-emerald-100 px-5 py-2.5 text-xs flex items-center gap-2 border-b border-emerald-800 shrink-0 font-medium">
          <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
          <span>
            {isHi
              ? '🔒 निजता सुरक्षा: योजना खोजकर्ता कभी भी आधार नंबर स्टोर या प्रदर्शित नहीं करता है। सभी विवरण यूजर की ओर से गोपनीय रखे जाते हैं।'
              : '🔒 Aadhaar Security Guaranteed: Scheme Finder NEVER stores or logs raw Aadhaar numbers. Verification is processed 100% transiently.'}
          </span>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-4 sm:px-6 overflow-x-auto shrink-0 scrollbar-none">
          <button
            onClick={() => setActiveTab('check_status')}
            className={`py-3.5 px-3 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'check_status'
                ? 'border-orange-600 text-orange-600 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {isHi ? '1. ऑनलाइन स्थिति जांचें' : '1. Check Status Online'}
          </button>
          <button
            onClick={() => setActiveTab('diagnose')}
            className={`py-3.5 px-3 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'diagnose'
                ? 'border-orange-600 text-orange-600 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {isHi ? '2. समस्या का समाधान (Troubleshoot)' : '2. Troubleshoot DBT Issue'}
          </button>
          <button
            onClick={() => setActiveTab('npci_guide')}
            className={`py-3.5 px-3 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'npci_guide'
                ? 'border-orange-600 text-orange-600 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {isHi ? '3. लिंकिंग vs सीडिंग में अंतर' : '3. Linking vs Seeding Difference'}
          </button>
          <button
            onClick={() => setActiveTab('form_template')}
            className={`py-3.5 px-3 sm:px-4 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'form_template'
                ? 'border-orange-600 text-orange-600 bg-white'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {isHi ? '4. बैंक सहमति फॉर्म (Mandate)' : '4. Bank NPCI Consent Form'}
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-5">
          {/* TAB 1: CHECK STATUS ONLINE */}
          {activeTab === 'check_status' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start space-x-3">
                <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-amber-900 leading-relaxed">
                  <strong>{isHi ? 'महत्वपूर्ण सूचना:' : 'Important Note:'}</strong>{' '}
                  {isHi
                    ? 'सरकार के नए नियम अनुसार, आपका बैंक खाता NPCI मैपर पर सक्रिय होना आवश्यक है। केवल बैंक में आधार जमा करने से DBT नहीं मिलता, NPCI सीडिंग अनिवार्य है।'
                    : 'Aadhaar must be actively seeded in the NPCI (National Payments Corporation of India) mapper for DBT subsidies to credit successfully. Simple bank KYC linking is not enough.'}
                </div>
              </div>

              {/* Method 1: Official UIDAI Portal */}
              <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold">1</span>
                    <h4 className="text-sm font-bold text-slate-900">
                      {isHi ? 'आधिकारिक myAadhaar पोर्टल (UIDAI) से जांचें' : 'Check via Official myAadhaar Portal (UIDAI)'}
                    </h4>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 font-semibold">
                    {isHi ? 'सबसे सटीक' : 'Official Portal'}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600">
                  {isHi
                    ? '1. नीचे दिए गए लिंक पर क्लिक करें -> 2. "Login" पर क्लिक करके आधार और OTP दर्ज करें -> 3. "Bank Seeding Status" विकल्प चुनें।'
                    : '1. Click the official UIDAI portal link below -> 2. Log in with your 12-digit Aadhaar & Mobile OTP -> 3. Select "Bank Seeding Status" to view your active seeded bank.'}
                </p>

                <div className="pt-1 flex flex-wrap gap-2">
                  <a
                    href="https://myaadhaar.uidai.gov.in/bank-seeding-status"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-xs sm:text-sm transition-colors shadow-xs"
                  >
                    <span>{isHi ? 'UIDAI बैंक सीडिंग स्टेटस पोर्टल खोलें' : 'Open UIDAI Bank Seeding Portal'}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.npci.org.in/what-we-do/nach/live-members/direct-benefit-transfer"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs sm:text-sm border border-slate-200 transition-colors"
                  >
                    <span>{isHi ? 'NPCI आधिकारिक डायरेक्टरी' : 'NPCI DBT Directory'}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Method 2: Offline USSD Code */}
              <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-xs space-y-3">
                <div className="flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold">2</span>
                  <h4 className="text-sm font-bold text-slate-900">
                    {isHi ? 'बिना इंटरनेट फोन से जांचें (USSD कोड)' : 'Check via Mobile Phone (No Internet Required)'}
                  </h4>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-xs text-slate-500 font-medium">{isHi ? 'डायल करें:' : 'Dial on registered mobile:'}</span>
                    <div className="text-base sm:text-lg font-mono font-bold text-slate-900 flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-emerald-600" />
                      <span>*99*99*1#</span>
                    </div>
                  </div>
                  <span className="text-xs text-slate-500 max-w-xs text-right">
                    {isHi ? '12 अंकों का आधार नंबर डालें -> स्क्रीन पर सीडेड बैंक दिखेगा' : 'Enter 12-digit Aadhaar -> Screen displays mapped bank'}
                  </span>
                </div>
              </div>

              {/* Method 3: Post Office / IPPB Instant Seeding */}
              <div className="p-5 rounded-2xl border border-emerald-200 bg-emerald-50/50 space-y-2">
                <h4 className="text-sm font-bold text-emerald-950 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{isHi ? 'यदि बैंक में समस्या आ रही है तो सबसे तेज़ समाधान:' : 'Fastest Guaranteed Fix If Bank Is Slow:'}</span>
                </h4>
                <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed">
                  {isHi
                    ? 'नजदीकी डाकघर (Post Office / IPPB) में जाकर 5 मिनट में आधार बायोमेट्रिक से "IPPB DBT खाता" खुलवाएं। यह 24 घंटे में NPCI पर स्वतः सक्रिय हो जाता है और आपकी PM-किसान, छात्रवृत्ति व सरकारी राशि तुरंत आनी शुरू हो जाएगी।'
                    : 'Visit your nearest Post Office / Gramin Dak Sevak to open an IPPB (India Post Payments Bank) account with Aadhaar biometric. IPPB accounts are automatically mapped to NPCI within 24 hours without paperwork delays.'}
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: DIAGNOSE & TROUBLESHOOT */}
          {activeTab === 'diagnose' && (
            <div className="space-y-5">
              <p className="text-xs sm:text-sm text-slate-600">
                {isHi
                  ? 'नीचे दिए गए 3 प्रश्नों का उत्तर दें। सिस्टम आपकी समस्या का सटीक कारण और निवारण बताएगा:'
                  : 'Answer these 3 quick questions to get the exact diagnosis and next steps for your bank account:'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Q1 */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
                  <label className="block text-xs font-bold text-slate-800">
                    {isHi ? '1. क्या आधार बैंक में जमा है (KYC)?' : '1. Is Aadhaar submitted to your bank?'}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['yes', 'no', 'dont_know'] as const).map(opt => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setDiagLinked(opt)}
                        className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-all text-center ${
                          diagLinked === opt
                            ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {opt === 'yes' ? (isHi ? 'हाँ' : 'Yes') : opt === 'no' ? (isHi ? 'नहीं' : 'No') : (isHi ? 'पता नहीं' : 'Unsure')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Q2 */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
                  <label className="block text-xs font-bold text-slate-800">
                    {isHi ? '2. क्या सरकारी योजना/DBT का पैसा आ रहा है?' : '2. Status of DBT / Subsidy Credits?'}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['active', 'stopped', 'never'] as const).map(opt => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setDiagDbtReceived(opt)}
                        className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-all text-center ${
                          diagDbtReceived === opt
                            ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {opt === 'active' ? (isHi ? 'चालू है' : 'Active') : opt === 'stopped' ? (isHi ? 'रुक गया है' : 'Stopped') : (isHi ? 'कभी नहीं आया' : 'Never')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Q3 */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2 sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-800">
                    {isHi ? '3. क्या आपके पास एक से अधिक बैंक खाते हैं?' : '3. Do you have more than 1 bank account?'}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['yes', 'no'] as const).map(opt => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setDiagMultipleAccounts(opt)}
                        className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-all text-center ${
                          diagMultipleAccounts === opt
                            ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {opt === 'yes' ? (isHi ? 'हाँ (Multiple Accounts)' : 'Yes, Multiple Banks') : (isHi ? 'केवल 1 खाता' : 'Only 1 Account')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Diagnosis Output Card */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white space-y-3 shadow-md">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
                  <h4 className="text-sm font-bold text-white">
                    {isHi ? 'निदान एवं आवश्यक कदम (Diagnosis & Required Action):' : 'Diagnosis & Action Plan:'}
                  </h4>
                </div>

                {diagDbtReceived === 'stopped' && diagMultipleAccounts === 'yes' && (
                  <div className="space-y-2 text-xs sm:text-sm text-slate-200">
                    <p className="font-semibold text-amber-300">
                      {isHi
                        ? 'कारण: आपका आधार दूसरे किसी खाते में ओवरराइट (Overwrite) हो गया है या NPCI मैपर निष्क्रिय हो गया है।'
                        : 'Cause: Your NPCI mapping was likely overwritten by another bank account or went inactive due to lack of recent Aadhaar consent.'}
                    </p>
                    <p>
                      {isHi
                        ? 'समाधान: जिस बैंक में आप पैसा चाहते हैं, उस शाखा में जाकर "NPCI Aadhaar Seeding Mandate Form" भरकर जमा करें और रसीद लें।'
                        : 'Solution: Visit the branch of your preferred bank, submit the NPCI Mandate Form requesting to shift DBT mapping to this account.'}
                    </p>
                  </div>
                )}

                {diagLinked === 'no' && (
                  <div className="space-y-2 text-xs sm:text-sm text-slate-200">
                    <p className="font-semibold text-rose-300">
                      {isHi
                        ? 'कारण: बैंक खाते में आधार लिंक ही नहीं है।'
                        : 'Cause: Bank account has no Aadhaar linked for DBT transactions.'}
                    </p>
                    <p>
                      {isHi
                        ? 'समाधान: बैंक शाखा या CSC केंद्र पर जाएं, आधार कार्ड की फोटोकॉपी और पासबुक के साथ E-KYC बायोमेट्रिक करवाएं।'
                        : 'Solution: Visit your branch or nearest CSC with Aadhaar card + passbook to complete biometric E-KYC.'}
                    </p>
                  </div>
                )}

                {(diagDbtReceived === 'active' && diagLinked === 'yes') && (
                  <div className="space-y-2 text-xs sm:text-sm text-slate-200">
                    <p className="font-semibold text-emerald-300">
                      {isHi
                        ? 'स्थिति: आपका खाता सक्रिय प्रतीत होता है!'
                        : 'Status: Your account appears properly configured for DBT.'}
                    </p>
                    <p>
                      {isHi
                        ? 'आप बिना किसी रुकावट के PM-किसान, आवास व अन्य DBT योजनाओं के पात्र हैं।'
                        : 'You are ready to receive Direct Benefit Transfer subsidies seamlessly.'}
                    </p>
                  </div>
                )}
              </div>

              {/* Bank Helplines */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  {isHi ? 'प्रमुख बैंकों के टोल-फ्री हेल्पलाइन नंबर:' : 'Major Bank DBT Helplines & Portals:'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {bankHelplines.map(b => (
                    <div key={b.code} className="p-3 rounded-xl border border-slate-200 bg-white text-xs space-y-1">
                      <div className="font-bold text-slate-900">{b.name}</div>
                      <div className="text-slate-600 flex items-center gap-1.5">
                        <PhoneCall className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{b.phone}</span>
                      </div>
                      {b.sms && <div className="text-[11px] text-slate-500">{b.sms}</div>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: LINKING VS SEEDING */}
          {activeTab === 'npci_guide' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Linking Column */}
                <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50 space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                      1
                    </div>
                    <h4 className="text-base font-bold text-slate-900">
                      {isHi ? 'आधार लिंकिंग (Aadhaar Linking / KYC)' : 'Aadhaar Linking (KYC)'}
                    </h4>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{isHi ? 'यह केवल पहचान सत्यापन (KYC) के लिए होता है।' : 'Used purely for customer identity verification (KYC).'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{isHi ? 'आधार को एक साथ 10 अलग-अलग बैंक खातों में लिंक किया जा सकता है।' : 'Can be linked to multiple bank accounts at the same time.'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{isHi ? 'केवल लिंकिंग होने से सरकारी योजना का पैसा (DBT) खाते में नहीं आता।' : 'Does NOT guarantee receipt of DBT welfare payments.'}</span>
                    </li>
                  </ul>
                </div>

                {/* Seeding Column */}
                <div className="p-5 rounded-2xl border-2 border-emerald-500 bg-emerald-50/40 space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
                      2
                    </div>
                    <h4 className="text-base font-bold text-emerald-950">
                      {isHi ? 'आधार सीडिंग (Aadhaar Seeding / NPCI Mapper)' : 'Aadhaar Seeding (NPCI Mapper)'}
                    </h4>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-emerald-900">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{isHi ? 'यह NPCI के राष्ट्रीय सर्वर पर आपके आधार को 1 मुख्य खाते से जोड़ता है।' : 'Maps your Aadhaar to ONE primary account on national NPCI servers.'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{isHi ? 'पूरी भारत में केवल 1 खाता ही एक समय में NPCI पर सक्रिय हो सकता है।' : 'Only ONE bank account can be active on NPCI mapper at a time.'}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{isHi ? 'सरकारी योजनाओं (PM-किसान, गैस सब्सिडी, आवास) का पैसा इसी में आता है।' : 'All DBT government subsidies and grants arrive in this specific account.'}</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Visual Flow diagram */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <h4 className="text-sm font-bold text-slate-900">
                  {isHi ? 'सरकारी पैसा खाते में आने की प्रक्रिया (DBT Flow)' : 'How Government DBT Payments Work:'}
                </h4>
                <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
                  <div className="p-3 rounded-xl bg-slate-100 text-center font-semibold text-slate-800 w-full md:w-auto flex-1">
                    {isHi ? 'भारत सरकार / मंत्रालय' : 'Govt Ministry'}
                    <span className="block text-[11px] text-slate-500 font-normal">{isHi ? 'आधार नंबर पर राशि भेजती है' : 'Disburses funds to Aadhaar UID'}</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-400 hidden md:block" />
                  <div className="p-3 rounded-xl bg-amber-100 text-center font-semibold text-amber-900 w-full md:w-auto flex-1 border border-amber-300">
                    {isHi ? 'NPCI मैपर गेटवे' : 'NPCI Mapper Server'}
                    <span className="block text-[11px] text-amber-700 font-normal">{isHi ? 'सक्रिय बैंक खाता ढूंढता है' : 'Routes to Active Mapped Bank'}</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-400 hidden md:block" />
                  <div className="p-3 rounded-xl bg-emerald-100 text-center font-semibold text-emerald-900 w-full md:w-auto flex-1 border border-emerald-300">
                    {isHi ? 'आपका बैंक खाता' : 'Your Bank Account'}
                    <span className="block text-[11px] text-emerald-700 font-normal">{isHi ? 'सीधे पैसे जमा (Credit)' : 'Instant Direct Credit'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: BANK MANDATE FORM */}
          {activeTab === 'form_template' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs sm:text-sm text-slate-600">
                  {isHi
                    ? 'यदि आपका DBT रुका हुआ है, तो इस फॉर्म को भरकर अपनी बैंक शाखा में जमा करें:'
                    : 'Standard application letter template to submit to your bank manager for NPCI DBT seeding:'}
                </p>
                <button
                  type="button"
                  onClick={handleCopyMandate}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedForm ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedForm ? (isHi ? 'कॉपी हो गया!' : 'Copied!') : (isHi ? 'फॉर्म टेक्स्ट कॉपी करें' : 'Copy Form Text')}</span>
                </button>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 font-mono text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">
{`APPLICATION FOR LINKING / SEEDING AADHAAR NUMBER AND RECEIVING DBT BENEFITS INTO NPCI MAPPER

To,
The Branch Manager,
Bank Name: _________________________________________
Branch: ____________________________________________

Subject: Consent for Aadhaar Seeding into NPCI Mapper for DBT (Direct Benefit Transfer)

Respected Sir / Madam,

I maintain a savings bank account with your branch. My details are as follows:
• Account Number: ___________________________________
• Account Holder Name: ______________________________
• 12-Digit Aadhaar (UID) Number: _____________________
• Mobile Number (Linked to Aadhaar): _________________

I hereby request and authorize you to:
1. Seed my Aadhaar Number to my above-mentioned Account with your bank.
2. Map my Aadhaar Number in the NPCI (National Payments Corporation of India) Mapper to enable receipt of all Direct Benefit Transfer (DBT) subsidies from the Government of India in THIS account.
3. If my Aadhaar is currently mapped to another bank account, I give my explicit consent to change the mapping to THIS account.

Enclosures: Self-attested copy of Aadhaar Card & Bank Passbook

Date: _______________
Place: ______________
Signature / Thumb Impression: ________________________`}
              </div>

              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                <strong>{isHi ? 'जमा करते समय ध्यान रखें:' : 'Important checklist when visiting branch:'}</strong>{' '}
                {isHi
                  ? 'फॉर्म के साथ आधार कार्ड की फोटोकॉपी लगाएं और शाखा प्रबंधक से पावती (Acknowlegement Receipt) अवश्य लें।'
                  : 'Attach a photocopy of your Aadhaar card and take an acknowledgement stamp from the bank officer.'}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500">
            {isHi ? 'UIDAI एवं NPCI के आधिकारिक दिशा-निर्देशों पर आधारित' : 'Based on official UIDAI & NPCI DBT operational guidelines'}
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
          >
            {isHi ? 'बंद करें' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
