import React, { useState, useRef, useEffect } from 'react';
import { getApiUrl } from '../utils/apiConfig';
import {
  X,
  Send,
  Sparkles,
  Bot,
  User,
  Loader2,
  Volume2,
  VolumeX,
  Copy,
  Check,
  Building2,
  CornerDownRight,
  RefreshCw
} from 'lucide-react';
import { EvaluatedScheme, Language, Scheme, UserProfile } from '../types';
import { UI_TRANSLATIONS } from '../utils/translations';
import { getLocalizedScheme } from '../utils/schemeTranslator';
import { getLanguageInfo } from '../utils/languages';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
  citedCodes?: string[];
}

interface FollowUpChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  profile: UserProfile;
  evaluatedSchemes: EvaluatedScheme[];
  initialScheme?: Scheme | null;
  initialQuery?: string;
}

const LOCALIZED_GREETINGS: Record<Language, (profile: UserProfile) => string> = {
  en: p =>
    `Namaste! I am your Scheme AI Assistant. Ask me anything about Indian government welfare schemes, eligibility rules, application procedures, or required documents.`,
  hi: p =>
    `नमस्ते! मैं आपका योजना AI सहायक हूँ। आप भारत सरकार की किसी भी कल्याणकारी योजना, पात्रता, आवेदन प्रक्रिया या आवश्यक दस्तावेजों के बारे में सीधे पूछ सकते हैं।`,
  ta: p =>
    `வணக்கம்! நான் உங்கள் திட்ட AI உதவியாளர். இந்திய அரசு நலத்திட்டங்கள், தகுதி விதிகள், விண்ணப்ப நடைமுறைகள் அல்லது தேவையான ஆவணங்கள் பற்றி நீங்கள் கேட்கலாம்.`,
  te: p =>
    `నమస్కారం! నేను మీ స్కీమ్ AI అసిస్టెంట్‌ని. భారత ప్రభుత్వ సంక్షేమ పథకాలు, అర్హత నిబంధనలు, దరఖాస్తు విధానాలు లేదా అవసరమైన పత్రాల గురించి నన్ను అడగండి.`,
  kn: p =>
    `ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಯೋಜನೆ AI ಸಹಾಯಕ. ಭಾರತ ಸರ್ಕಾರದ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು, ಅರ್ಹತಾ ನಿಯಮಗಳು, ಅರ್ಜಿ ಪ್ರಕ್ರಿಯೆ ಅಥವಾ ಅಗತ್ಯ ದಾಖಲೆಗಳ ಕುರಿತು ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ.`,
  ml: p =>
    `നമസ്കാരം! ഞാൻ നിങ്ങളുടെ സ്കീം AI അസിസ്റ്റന്റാണ്. സർക്കാർ ക്ഷേമ പദ്ധതികൾ, യോഗ്യതാ മാനദണ്ഡങ്ങൾ, അപേക്ഷാ രീതികൾ അല്ലെങ്കിൽ രേഖകളെക്കുറിച്ച് ചോദിക്കാം.`,
  mr: p =>
    `नमस्ते! मी तुमचा योजना AI सहाय्यक आहे. भारत सरकारच्या कल्याणकारी योजना, पात्रता नियम, अर्ज प्रक्रिया किंवा आवश्यक कागदपत्रांबद्दल मला काहीही विचारा.`,
  bn: p =>
    `নমস্কার! আমি আপনার স্কিম এআই সহকারী। ভারত সরকারের কল্যাণমূলক প্রকল্প, যোগ্যতা, আবেদন প্রক্রিয়া বা প্রয়োজনীয় নথিপত্র সম্পর্কে যেকোনো প্রশ্ন করতে পারেন।`,
  gu: p =>
    `નમસ્તે! હું તમારો યોજના AI સહાયક છું. ભારત સરકારની કલ્યાણકારી યોજનાઓ, પાત્રતાના નિયમો, અરજી પ્રક્રિયા અથવા જરૂરી દસ્તાવેજો વિશે મને પૂછો.`,
  pa: p =>
    `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡਾ ਸਕੀਮ AI ਸਹਾਇਕ ਹਾਂ। ਸਰਕਾਰੀ ਭਲਾਈ ਸਕੀਮਾਂ, ਯੋਗਤਾ ਨਿਯਮਾਂ, ਅਰਜ਼ੀ ਪ੍ਰਕਿਰਿਆ ਜਾਂ ਲੋੜੀਂਦੇ ਦਸਤਾਵੇਜ਼ਾਂ ਬਾਰੇ ਕੋਈ ਵੀ ਸਵਾਲ ਪੁੱਛੋ।`,
  ur: p =>
    `آداب! میں آپ کا اسکیم AI اسسٹنٹ ہوں۔ بھارتی سرکاری فلاحی اسکیموں، اہلیت کے قواعد، درخواست کے طریقہ کار اور ضروری دستاویزات کے بارے میں دریافت کریں۔`,
};

const LOCALIZED_QUESTIONS: Record<Language, string[]> = {
  en: [
    'Is there any fee at CSC for applying?',
    'Can I apply without a Ration Card?',
    'How to link Aadhaar to bank account for DBT?',
    'How to track application status?',
  ],
  hi: [
    'क्या मुझे CSC सेंटर पर कोई शुल्क देना होगा?',
    'अगर राशन कार्ड नहीं है तो क्या मैं पात्र हूँ?',
    'DBT के लिए बैंक खाता आधार से कैसे लिंक करें?',
    'आवेदन का स्टेटस कैसे चेक करें?',
  ],
  ta: [
    'விண்ணப்பிக்க CSC மையத்தில் கட்டணம் செலுத்த வேண்டுமா?',
    'ரேஷன் கார்டு இல்லாமல் விண்ணப்பிக்க முடியுமா?',
    'DBT-க்கு வங்கிக் கணக்கை ஆதாருடன் இணைப்பது எப்படி?',
    'விண்ணப்ப நிலையை எவ்வாறு சரிபார்ப்பது?',
  ],
  te: [
    'దరఖాస్తు చేసుకోవడానికి CSC లో రుసుము చెల్లించాలా?',
    'రేషన్ కార్డు లేకుండా దరఖాస్తు చేసుకోవచ్చా?',
    'DBT కోసం ఆధార్‌ను బ్యాంక్ ఖాతాకు ఎలా లింక్ చేయాలి?',
    'దరఖాస్తు స్థితిని ఎలా తనిఖీ చేయాలి?',
  ],
  kn: [
    'ಅರ್ಜಿ ಸಲ್ಲಿಸಲು CSC ಕೇಂದ್ರದಲ್ಲಿ ಶುಲ್ಕವಿದೆಯೇ?',
    'ರೇಷನ್ ಕಾರ್ಡ್ ಇಲ್ಲದೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದೇ?',
    'DBT ಗಾಗಿ ಆಧಾರ್ ಅನ್ನು ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಲಿಂಕ್ ಮಾಡುವುದು ಹೇಗೆ?',
    'ಅರ್ಜಿಯ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸುವುದು ಹೇಗೆ?',
  ],
  ml: [
    'അപേക്ഷിക്കാൻ സിഎസ്‌സിയിൽ ഫീസ് നൽകേണ്ടതുണ്ടോ?',
    'റേഷൻ കാർഡില്ലാതെ അപേക്ഷിക്കാൻ സാധിക്കുമോ?',
    'ഡിബിടിക്കായി ആധാർ ബാങ്ക് അക്കൗണ്ടുമായി എങ്ങനെ ബന്ധിപ്പിക്കാം?',
    'അപേക്ഷയുടെ സ്ഥിതി എങ്ങനെ പരിശോധിക്കാം?',
  ],
  mr: [
    'अर्ज करण्यासाठी CSC केंद्रावर शुल्क द्यावे लागेल का?',
    'रेशन कार्ड नसल्यास मी पात्र आहे का?',
    'DBT साठी बँक खाते आधारशी कसे लिंक करावे?',
    'अर्जाची स्थिती कशी तपासावी?',
  ],
  bn: [
    'আবেদনের জন্য সিএসসি সেন্টারে কোনো ফি দিতে হবে?',
    'রেশন কার্ড না থাকলে কি আবেদন করা যাবে?',
    'ডিবিটির জন্য ব্যাঙ্ক অ্যাকাউন্টের সাথে আধার কীভাবে লিঙ্ক করবেন?',
    'আবেদনের বর্তমান স্থিতি কীভাবে ট্র্যাক করবেন?',
  ],
  gu: [
    'અરજી કરવા માટે CSC સેન્ટર પર કોઈ ફી ચૂકવવી પડશે?',
    'જો રેશન કાર્ડ ન હોય તો શું હું પાત્ર છું?',
    'DBT માટે બેંક ખાતા સાથે આધાર કેવી રીતે લિંક કરવું?',
    'અરજીની સ્થિતિ કેવી રીતે તપાસવી?',
  ],
  pa: [
    'ਅਰਜ਼ੀ ਦੇਣ ਲਈ CSC ਸੈਂਟਰ ਤੇ ਕੋਈ ਫੀਸ ਹੈ?',
    'ਕੀ ਰਾਸ਼ਨ ਕਾਰਡ ਤੋਂ ਬਿਨਾਂ ਅਪਲਾਈ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ?',
    'DBT ਲਈ ਬੈਂਕ ਖਾਤੇ ਨਾਲ ਆਧਾਰ ਕਿਵੇਂ ਲਿੰਕ ਕਰਨਾ ਹੈ?',
    'ਅਰਜ਼ੀ ਦੀ ਸਥਿਤੀ ਕਿਵੇਂ ਚੈੱਕ ਕਰੀਏ?',
  ],
  ur: [
    'کیا درخواست کے لیے CSC سنٹر پر کوئی فیس ہے؟',
    'کیا راشن کارڈ کے بغیر درخواست دی جا سکتی ہے؟',
    'DBT کے لیے بینک اکاؤنٹ کو آدھار سے کیسے جوڑیں؟',
    'درخواست کی صورتحال کیسے چیک کریں؟',
  ],
};

export const FollowUpChatModal: React.FC<FollowUpChatModalProps> = ({
  isOpen,
  onClose,
  language,
  profile,
  evaluatedSchemes,
  initialScheme,
  initialQuery,
}) => {
  if (!isOpen) return null;

  const t = UI_TRANSLATIONS[language] || UI_TRANSLATIONS.en;
  const langInfo = getLanguageInfo(language);
  const isRtl = !!langInfo.isRTL;

  const [selectedSchemeId, setSelectedSchemeId] = useState<string>(initialScheme?.id || '');
  const [input, setInput] = useState(initialQuery || '');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-msg',
      sender: 'ai',
      text: (LOCALIZED_GREETINGS[language] || LOCALIZED_GREETINGS.en)(profile),
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Clean up speech synthesis when closing or unmounting
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleSendMessage = async (customMessage?: string) => {
    const textToSend = customMessage || input;
    if (!textToSend.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    if (!customMessage) setInput('');
    setIsLoading(true);

    try {
      const res = await fetch(getApiUrl('/api/chat-scheme'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          schemeId: selectedSchemeId || undefined,
          profile,
          language,
          conversationHistory: messages.slice(-4),
        }),
      });

      const data = await res.json();
      const payload = data.data || data;
      const aiReply: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: payload.reply || (language === 'hi' ? 'उत्तर प्राप्त नहीं हुआ।' : 'Could not retrieve answer.'),
        timestamp: new Date(),
        citedCodes: payload.citedSchemeCodes,
      };

      setMessages(prev => [...prev, aiReply]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text:
            language === 'hi'
              ? 'नेटवर्क त्रुटि के कारण उत्तर प्राप्त नहीं हो सका। कृपया पुनः प्रयास करें।'
              : 'Could not connect to AI advisor. Please try again.',
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSpeak = (msgId: string, text: string) => {
    if (!('speechSynthesis' in window)) return;

    if (speakingMessageId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingMessageId(null);
      return;
    }

    window.speechSynthesis.cancel();
    // Clean markdown bold and bullet chars for clean speech
    const cleanText = text.replace(/[*#_`]/g, '').replace(/•/g, ', ');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = langInfo.bcp47 || 'hi-IN';
    utterance.rate = 0.95;

    utterance.onend = () => {
      setSpeakingMessageId(null);
    };
    utterance.onerror = () => {
      setSpeakingMessageId(null);
    };

    setSpeakingMessageId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = (msgId: string, text: string) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedMessageId(msgId);
      setTimeout(() => setCopiedMessageId(null), 2000);
    }
  };

  const handleResetChat = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingMessageId(null);
    setMessages([
      {
        id: Date.now().toString(),
        sender: 'ai',
        text: (LOCALIZED_GREETINGS[language] || LOCALIZED_GREETINGS.en)(profile),
        timestamp: new Date(),
      },
    ]);
  };

  const quickQuestions = LOCALIZED_QUESTIONS[language] || LOCALIZED_QUESTIONS.en;

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 overflow-hidden bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
    >
      <div className="bg-white w-full max-w-3xl h-[88vh] rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-md">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <span>{t.chatTitle}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Grounded AI
                </span>
              </h3>
              <p className="text-xs text-slate-300 hidden sm:block">
                {language === 'hi'
                  ? 'सरकारी योजनाओं व नियमों पर आधारित विश्वसनीय मार्गदर्शन'
                  : 'Instant answers grounded in official government welfare scheme documentation'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleResetChat}
              title="Reset Chat / नई बातचीत"
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scheme Context Filter Bar */}
        <div className="bg-slate-50 p-3 px-4 border-b border-slate-200 flex items-center gap-2 text-xs shrink-0">
          <span className="font-semibold text-slate-600 shrink-0">
            {language === 'hi' ? 'योजना चुनें:' : 'Focus Scheme:'}
          </span>
          <select
            value={selectedSchemeId}
            onChange={e => setSelectedSchemeId(e.target.value)}
            className="w-full h-8 px-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-medium text-xs focus:ring-1 focus:ring-amber-500"
          >
            <option value="">-- {t.allSchemes || 'All Schemes'} --</option>
            {evaluatedSchemes.map(item => {
              const loc = getLocalizedScheme(item.scheme, language);
              return (
                <option key={item.scheme.id} value={item.scheme.id}>
                  {item.scheme.code}: {loc.name} ({item.matchScore}% {t.matchScoreLabel})
                </option>
              );
            })}
          </select>
        </div>

        {/* Messages Scroll Area */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex items-start space-x-2.5 ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[88%] sm:max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed shadow-2xs ${
                  msg.sender === 'user'
                    ? 'bg-slate-900 text-white rounded-br-xs'
                    : 'bg-white text-slate-800 border border-slate-200/90 rounded-bl-xs'
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>

                {/* Sources Cited tags */}
                {msg.citedCodes && msg.citedCodes.length > 0 && (
                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                    <span className="font-semibold">{t.sourcesCited}</span>
                    {msg.citedCodes.map((code, i) => (
                      <span
                        key={i}
                        className="px-1.5 py-0.5 rounded-sm bg-slate-100 text-slate-700 font-mono font-medium"
                      >
                        {code}
                      </span>
                    ))}
                  </div>
                )}

                {/* Message Action Utilities (Read Aloud, Copy) for AI */}
                {msg.sender === 'ai' && (
                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-end space-x-2 text-[11px] text-slate-400">
                    <button
                      type="button"
                      onClick={() => handleSpeak(msg.id, msg.text)}
                      className={`flex items-center gap-1 px-2 py-0.5 rounded-md hover:bg-slate-100 transition-colors ${
                        speakingMessageId === msg.id ? 'text-amber-600 font-bold bg-amber-50' : 'text-slate-500'
                      }`}
                      title="Read aloud in selected language"
                    >
                      {speakingMessageId === msg.id ? (
                        <span className="flex items-center gap-1">
                          <VolumeX className="w-3.5 h-3.5 animate-pulse" />
                          <span>Stop</span>
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>Listen</span>
                        </span>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopy(msg.id, msg.text)}
                      className="flex items-center gap-1 px-2 py-0.5 rounded-md hover:bg-slate-100 text-slate-500 transition-colors"
                      title="Copy response"
                    >
                      {copiedMessageId === msg.id ? (
                        <span className="flex items-center gap-1 text-emerald-600 font-medium">
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied</span>
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </span>
                      )}
                    </button>
                  </div>
                )}
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-start space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-xs p-3.5 shadow-2xs flex items-center space-x-2 text-xs text-slate-600">
                <Loader2 className="w-4 h-4 animate-spin text-amber-600" />
                <span>{t.aiThinking}</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Question Chips */}
        <div className="p-2.5 px-4 bg-white border-t border-slate-100 flex items-center gap-2 overflow-x-auto scrollbar-none shrink-0">
          <CornerDownRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSendMessage(q)}
              className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 whitespace-nowrap transition-colors cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3.5 sm:p-4 bg-white border-t border-slate-200 shrink-0">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="relative flex items-center"
          >
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={t.chatPlaceholder}
              disabled={isLoading}
              className="w-full h-12 pl-4 pr-14 rounded-2xl border border-slate-300 bg-slate-50 text-slate-900 text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="absolute right-1.5 p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white transition-colors disabled:opacity-40 cursor-pointer"
              title={t.sendBtn}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
