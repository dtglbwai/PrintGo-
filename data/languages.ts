export interface LanguageOption {
  code: string;
  name: string;
  nativeName: string;
  script: string;
  region: string;
  ttsCode: string;
  greeting: string;
  welcomeMessage: string;
}

export const INDIAN_LANGUAGES: LanguageOption[] = [
  {
    code: "en",
    name: "English",
    nativeName: "English",
    script: "Latin",
    region: "Pan-India / Central",
    ttsCode: "en-IN",
    greeting: "Welcome to PrintGo Retail Hub & State Services",
    welcomeMessage: "Select any Central or State Government citizen certificate, land record, or smart PVC card.",
  },
  {
    code: "kn",
    name: "Kannada",
    nativeName: "ಕನ್ನಡ",
    script: "Kannada",
    region: "Karnataka (ಸೇವಾ ಸಿಂಧು / ನಾಡಕಚೇರಿ / ಭೂಮಿ)",
    ttsCode: "kn-IN",
    greeting: "ಪ್ರಿಂಟ್‌ಗೋ ಸೇವಾ ಕೇಂದ್ರಕ್ಕೆ ಸುಸ್ವಾಗತ",
    welcomeMessage: "ಎಲ್ಲಾ ರಾಜ್ಯ ಮತ್ತು ಕೇಂದ್ರ ಸರ್ಕಾರದ ಸೇವೆಗಳು, ಸೇವಾ ಸಿಂಧು, ನಾಡಕಚೇರಿ ಪ್ರಮಾಣಪತ್ರಗಳು ಮತ್ತು ಸ್ಮಾರ್ಟ್ ಕಾರ್ಡ್‌ಗಳು ಲಭ್ಯವಿದೆ.",
  },
  {
    code: "hi",
    name: "Hindi",
    nativeName: "हिन्दी",
    script: "Devanagari",
    region: "National / UP, MP, Bihar, Rajasthan, Delhi",
    ttsCode: "hi-IN",
    greeting: "प्रिंटगो नागरिक सेवा केंद्र में आपका स्वागत है",
    welcomeMessage: "सभी राज्य एवं केंद्र सरकार के प्रमाण पत्र, ई-डिस्ट्रिक्ट सेवाएं, भूलेख खतौनी और पीवीसी स्मार्ट कार्ड प्रिंटिंग।",
  },
  {
    code: "te",
    name: "Telugu",
    nativeName: "తెలుగు",
    script: "Telugu",
    region: "Andhra Pradesh & Telangana (మీసేవ / ధరణి)",
    ttsCode: "te-IN",
    greeting: "ప్రింట్‌గో పౌర సేవా కేంద్రానికి స్వాగతం",
    welcomeMessage: "అన్ని రాష్ట్ర మరియు కేంద్ర ప్రభుత్వ ధృవీకరణ పత్రాలు, మీసేవ, ధరణి పట్టాదారు పాస్‌బుక్ మరియు స్మార్ట్ కార్డులు.",
  },
  {
    code: "ta",
    name: "Tamil",
    nativeName: "தமிழ்",
    script: "Tamil",
    region: "Tamil Nadu (இ-சேவை / பட்டா சிட்டா)",
    ttsCode: "ta-IN",
    greeting: "பிரிண்ட்கோ இ-சேவை மையத்திற்கு நல்வரவு",
    welcomeMessage: "அனைத்து அரசு சான்றிதழ்கள், இ-சேவை, பட்டா சிட்டா மற்றும் பிவிசி ஸ்மார்ட் கார்டு அச்சிடுதல்.",
  },
  {
    code: "mr",
    name: "Marathi",
    nativeName: "मराठी",
    script: "Devanagari",
    region: "Maharashtra (आपले सरकार / ७/१२ महाभूलेख)",
    ttsCode: "mr-IN",
    greeting: "प्रिंटगो नागरी सेवा केंद्रात आपले स्वागत आहे",
    welcomeMessage: "आपले सरकार, महाभूलेख ७/१२, जात/उत्पन्न प्रमाणपत्र व सर्व पीव्हीसी स्मार्ट कार्ड तात्काळ उपलब्ध.",
  },
  {
    code: "bn",
    name: "Bengali",
    nativeName: "বাংলা",
    script: "Bengali",
    region: "West Bengal (দুয়ারে সরকার / বাংলারভূমি)",
    ttsCode: "bn-IN",
    greeting: "প্রিন্টগো নাগরিক পরিষেবা কেন্দ্রে স্বাগতম",
    welcomeMessage: "দুয়ারে সরকার, ই-ডিস্ট্রিক্ট, বাংলারভূমি খতিয়ান এবং পিভিসি স্মার্ট কার্ড প্রিন্টিং সেবা।",
  },
  {
    code: "gu",
    name: "Gujarati",
    nativeName: "ગુજરાતી",
    script: "Gujarati",
    region: "Gujarat (ડિજિટલ ગુજરાત / AnyRoR ૭/૧૨)",
    ttsCode: "gu-IN",
    greeting: "પ્રિન્ટગો નાગરિક સેવા કેન્દ્રમાં આપનું સ્વાગત છે",
    welcomeMessage: "ડિજિટલ ગુજરાત, ૭/૧૨ એનીઆરઓઆર, આવક-જાતિ પ્રમાણપત્ર અને સ્માર્ટ પીવીસી કાર્ડ સેવાઓ.",
  },
  {
    code: "ml",
    name: "Malayalam",
    nativeName: "മലയാളം",
    script: "Malayalam",
    region: "Kerala (അക്ഷയ / ഇ-ഡിസ്ട്രിക്റ്റ്)",
    ttsCode: "ml-IN",
    greeting: "പ്രിന്റ്ഗോ അക്ഷയ സേവാ കേന്ദ്രത്തിലേക്ക് സ്വാഗതം",
    welcomeMessage: "എല്ലാ സർക്കാർ സർട്ടിഫിക്കറ്റുകളും, ഇ-ഡിസ്ട്രിക്റ്റ് സേവനങ്ങളും, പിവിസി സ്മാർട്ട് കാർഡുകളും ലഭ്യമാണ്.",
  },
  {
    code: "pa",
    name: "Punjabi",
    nativeName: "ਪੰਜਾਬੀ",
    script: "Gurmukhi",
    region: "Punjab (ਸੇਵਾ ਕੇਂਦਰ / ਜਮ੍ਹਾਂਬੰਦੀ)",
    ttsCode: "pa-IN",
    greeting: "ਪ੍ਰਿੰਟਗੋ ਸੇਵਾ ਕੇਂਦਰ ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ",
    welcomeMessage: "ਸਾਰੇ ਸਰਕਾਰੀ ਸਰਟੀਫਿਕੇਟ, ਸੇਵਾ ਕੇਂਦਰ, ਜਮ੍ਹਾਂਬੰਦੀ ਫ਼ਰਦ ਅਤੇ ਸਮਾਰਟ ਪੀਵੀਸੀ ਕਾਰਡ ਪ੍ਰਿੰਟਿੰਗ।",
  },
  {
    code: "or",
    name: "Odia",
    nativeName: "ଓଡ଼ିଆ",
    script: "Odia",
    region: "Odisha (ଓଡ଼ିଶା ୱାନ / ଭୂଲେଖ)",
    ttsCode: "or-IN",
    greeting: "ପ୍ରିଣ୍ଟଗୋ ନାଗରିକ ସେବା କେନ୍ଦ୍ରକୁ ସ୍ୱାଗତ",
    welcomeMessage: "ସମସ୍ତ ରାଜ୍ୟ ଓ କେନ୍ଦ୍ର ସରକାରୀ ପ୍ରମାଣପତ୍ର, ଓଡ଼ିଶା ୱାନ ଓ ଭୂଲେଖ ସେବା ଉପଲବ୍ଧ।",
  },
  {
    code: "as",
    name: "Assamese",
    nativeName: "অসমীয়া",
    script: "Bengali-Assamese",
    region: "Assam (সেৱা সেতু / ধৰিত্ৰী)",
    ttsCode: "as-IN",
    greeting: "প্ৰিণ্টগ’ নাগৰিক সেৱা কেন্দ্ৰলৈ স্বাগতম",
    welcomeMessage: "সকলো চৰকাৰী প্ৰমাণপত্ৰ, সেৱা সেতু আৰু পিভিচি স্মাৰ্ট কাৰ্ড সেৱা উপলব্ধ।",
  },
  {
    code: "ur",
    name: "Urdu",
    nativeName: "اردو",
    script: "Perso-Arabic",
    region: "National / Telangana, UP, J&K, Bihar",
    ttsCode: "ur-IN",
    greeting: "پرنٹ گو شہری خدمت مرکز میں خوش آمدید",
    welcomeMessage: "تمام ریاستی و مرکزی سرکاری سرٹیفکیٹ، زمین کے کاغذات اور اسمارٹ پی وی سی کارڈز۔",
  },
];

export const TRANSLATIONS: Record<string, Record<string, string>> = {
  // Common Navigation & Hub Titles
  hubTitle: {
    en: "Govt KYC & State Services Fulfillment Hub",
    kn: "ಸರ್ಕಾರಿ ಕೆವೈಸಿ & ರಾಜ್ಯ ಸೇವೆಗಳ ವಿತರಣಾ ಕೇಂದ್ರ",
    hi: "सरकारी केवाईसी एवं राज्य सेवा पूर्ति केंद्र",
    te: "ప్రభుత్వ కేవైసీ & రాష్ట్ర సేవల కేంద్రం",
    ta: "அரசு கேஒய்சி & மாநில சேவை மையம்",
    mr: "शासकीय केवायसी व राज्य सेवा पूर्तता केंद्र",
    bn: "সরকারি কেওয়াইসি এবং রাজ্য পরিষেবা কেন্দ্র",
    gu: "સરકારી કેવાયસી અને રાજ્ય સેવા પૂર્તિ કેન્દ્ર",
    ml: "സർക്കാർ കെവൈസി & സംസ്ഥാന സേവന കേന്ദ്രം",
    pa: "ਸਰਕਾਰੀ ਕੇਵਾਈਸੀ ਅਤੇ ਰਾਜ ਸੇਵਾਵਾਂ ਕੇਂਦਰ",
    or: "ସରକାରୀ କେୱାଇସି ଓ ରାଜ୍ୟ ସେବା କେନ୍ଦ୍ର",
    as: "চৰকাৰী কেৱাইচি আৰু ৰাজ্যিক সেৱা কেন্দ্ৰ",
    ur: "سرکاری کے وائی سی اور ریاستی خدمات مرکز",
  },
  searchPlaceholder: {
    en: "Search any service, certificate, portal, state or department (e.g. Seva Sindhu, Life Certificate, 7/12, EWS)...",
    kn: "ಯಾವುದೇ ಸೇವೆ, ಪ್ರಮಾಣಪತ್ರ, ಪೋರ್ಟಲ್, ರಾಜ್ಯ ಅಥವಾ ಇಲಾಖೆ ಹುಡುಕಿ (ಉದಾ: ಸೇವಾ ಸಿಂಧು, ಜೀವನ್ ಪ್ರಮಾಣ, 7/12, ಇಡಬ್ಲ್ಯೂಎಸ್)...",
    hi: "कोई भी सेवा, प्रमाण पत्र, पोर्टल, राज्य या विभाग खोजें (उदा. ई-डिस्ट्रिक्ट, जीवन प्रमाण, 7/12, ईडब्ल्यूएस)...",
    te: "ఏదైనా సేవ, ధృవీకరణ పత్రం, పోర్టల్ లేదా విభాగాన్ని వెతకండి (ఉదా: మీసేవ, లైఫ్ సర్టిఫికెట్, ధరణి, ఈడబ్ల్యూఎస్)...",
    ta: "ஏதேனும் சேவை, சான்றிதழ், போர்டல் அல்லது துறையைத் தேடுங்கள் (எ.கா: இ-சேவை, பட்டா சிட்டா, ஈடபிள்யூஎஸ்)...",
    mr: "कोणतीही सेवा, प्रमाणपत्र, पोर्टल किंवा विभाग शोधा (उदा. आपले सरकार, ७/१२, जीवन प्रमाण, ईडब्ल्यूएस)...",
    bn: "যেকোনো পরিষেবা, শংসাপত্র, পোর্টাল বা বিভাগ অনুসন্ধান করুন (যেমন: দুয়ারে সরকার, খতিয়ান, ইডব্লিউএস)...",
    gu: "કોઈપણ સેવા, પ્રમાણપત્ર, પોર્ટલ અથવા વિભાગ શોધો (દા.ત. ડિજિટલ ગુજરાત, ૭/૧૨, ઈડબલ્યુએસ)...",
    ml: "ഏതെങ്കിലും സേവനം, സർട്ടിഫിക്കറ്റ് അല്ലെങ്കിൽ പോർട്ടൽ തിരയുക (ഉദാ: അക്ഷയ, ഇ-ഡിസ്ട്രിക്റ്റ്)...",
    pa: "ਕੋਈ ਵੀ ਸੇਵਾ, ਸਰਟੀਫਿਕੇਟ ਜਾਂ ਪੋਰਟਲ ਖੋਜੋ (ਜਿਵੇਂ: ਸੇਵਾ ਕੇਂਦਰ, ਜਮ੍ਹਾਂਬੰਦੀ, ਈਡਬਲਯੂਐਸ)...",
    or: "ଯେକୌଣସି ସେବା, ପ୍ରମାଣପତ୍ର କିମ୍ବା ପୋର୍ଟାଲ ଖୋଜନ୍ତୁ (ଯଥା: ଓଡ଼ିଶା ୱାନ, ଭୂଲେଖ)...",
    as: "যিকোনো সেৱা, প্ৰমাণপত্ৰ বা পৰ্টেল সন্ধান কৰক (যেনে: সেৱা সেতু, ধৰিত্ৰী)...",
    ur: "کوئی بھی سروس، سرٹیفکیٹ، پورٹل یا محکمہ تلاش کریں...",
  },
  allServices: {
    en: "All Services",
    kn: "ಎಲ್ಲಾ ಸೇವೆಗಳು",
    hi: "सभी सेवाएं",
    te: "అన్ని సేవలు",
    ta: "அனைத்து சேவைகள்",
    mr: "सर्व सेवा",
    bn: "সকল পরিষেবা",
    gu: "બધી સેવાઓ",
    ml: "എല്ലാ സേവനങ്ങളും",
    pa: "ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ",
    or: "ସମସ୍ତ ସେବା",
    as: "সকলো সেৱা",
    ur: "تمام خدمات",
  },
  officialCertificates: {
    en: "Official Certificates",
    kn: "ಅಧಿಕೃತ ಪ್ರಮಾಣಪತ್ರಗಳು",
    hi: "अधिकारिक प्रमाण पत्र",
    te: "అధికారిక ధృవీకరణ పత్రాలు",
    ta: "அதிகாரப்பூர்வ சான்றிதழ்கள்",
    mr: "अधिकृत प्रमाणपत्रे",
    bn: "অফিসিয়াল সার্টিফিকেট",
    gu: "સત્તાવાર પ્રમાણપત્રો",
    ml: "ഔദ്യോഗിക സർട്ടിഫിക്കറ്റുകൾ",
    pa: "ਅਧਿਕਾਰਤ ਸਰਟੀਫਿਕੇਟ",
    or: "ସରକାରୀ ପ୍ରମାଣପତ୍ର",
    as: "চৰকাৰী প্ৰমাণপত্ৰ",
    ur: "سرکاری سرٹیفکیٹس",
  },
  smartPvcCards: {
    en: "Smart PVC Cards",
    kn: "ಸ್ಮಾರ್ಟ್ ಪಿವಿಸಿ ಕಾರ್ಡ್‌ಗಳು",
    hi: "स्मार्ट पीवीसी कार्ड",
    te: "స్మార్ట్ పీవీసీ కార్డులు",
    ta: "ஸ்மார்ட் பிவிசி கார்டுகள்",
    mr: "स्मार्ट पीव्हीसी कार्ड",
    bn: "স্মার্ট পিভিসি কার্ড",
    gu: "સ્માર્ટ પીવીસી કાર્ડ",
    ml: "സ്മാർട്ട് പിവിസി കാർഡുകൾ",
    pa: "ਸਮਾਰਟ ਪੀਵੀਸੀ ਕਾਰਡ",
    or: "ସ୍ମାର୍ଟ ପିଭିସି କାର୍ଡ",
    as: "স্মাৰ্ট পিভিচি কাৰ্ড",
    ur: "اسمارٹ پی وی سی کارڈز",
  },
  stateGovtServices: {
    en: "State Govt Platforms",
    kn: "ರಾಜ್ಯ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳು",
    hi: "राज्य स्तरीय पोर्टल",
    te: "రాష్ట్ర స్థాయి పోర్టల్స్",
    ta: "மாநில அரசு இணையதளங்கள்",
    mr: "राज्यस्तरीय शासकीय पोर्टल्स",
    bn: "রাজ্য সরকারি পোর্টাল",
    gu: "રાજ્ય સ્તરીય પોર્ટલ",
    ml: "സംസ്ഥാന സർക്കാർ പോർട്ടലുകൾ",
    pa: "ਰਾਜ ਸਰਕਾਰੀ ਪੋਰਟਲ",
    or: "ରାଜ୍ୟ ସରକାରୀ ପୋର୍ଟାଲ",
    as: "ৰাজ্যিক চৰকাৰী পৰ্টেল",
    ur: "ریاستی سرکاری پورٹلز",
  },
  centralGovtServices: {
    en: "Central Govt Services",
    kn: "ಕೇಂದ್ರ ಸರ್ಕಾರದ ಸೇವೆಗಳು",
    hi: "केंद्र सरकार सेवाएं",
    te: "కేంద్ర ప్రభుత్వ సేవలు",
    ta: "மத்திய அரசு சேவைகள்",
    mr: "केंद्र शासन सेवा",
    bn: "কেন্দ্রীয় সরকারি পরিষেবা",
    gu: "કેન્દ્ર સરકાર સેવાઓ",
    ml: "കേന്ദ്ര സർക്കാർ സേവനങ്ങൾ",
    pa: "ਕੇਂਦਰ ਸਰਕਾਰ ਸੇਵਾਵਾਂ",
    or: "କେନ୍ଦ୍ର ସରକାରୀ ସେବା",
    as: "কেন্দ্ৰীয় চৰকাৰী সেৱা",
    ur: "مرکزی سرکاری خدمات",
  },
  verifyAndPrint: {
    en: "Verify & Print Document",
    kn: "ಪರಿಶೀಲಿಸಿ & ಪ್ರಿಂಟ್ ಪಡೆಯಿರಿ",
    hi: "सत्यापित करें एवं प्रिंट निकालें",
    te: "ధృవీకరించి ప్రింట్ తీసుకోండి",
    ta: "சரிபார்த்து அச்சிடவும்",
    mr: "पडताळणी करा आणि प्रिंट काढा",
    bn: "যাচাই করুন এবং প্রিন্ট নিন",
    gu: "ચકાસો અને પ્રિન્ટ મેળવો",
    ml: "സ്ഥിരീകരിച്ച് പ്രിന്റ് എടുക്കുക",
    pa: "ਤਸਦੀਕ ਕਰੋ ਅਤੇ ਪ੍ਰਿੰਟ ਪ੍ਰਾਪਤ ਕਰੋ",
    or: "ଯାଞ୍ଚ କରନ୍ତୁ ଏବଂ ପ୍ରିଣ୍ଟ ନିଅନ୍ତୁ",
    as: "পৰীক্ষা কৰক আৰু প্ৰিণ্ট লওক",
    ur: "تصدیق کریں اور پرنٹ حاصل کریں",
  },
  spoolToPrinter: {
    en: "Spool to Print Agent",
    kn: "ಪ್ರಿಂಟರ್‌ಗೆ ಕಳುಹಿಸಿ",
    hi: "प्रिंटर को भेजें",
    te: "ప్రింటర్‌కు పంపండి",
    ta: "பிரிண்டருக்கு அனுப்புங்கள்",
    mr: "प्रिंटरला पाठवा",
    bn: "প্রিন্টারে পাঠান",
    gu: "પ્રિન્ટર પર મોકલો",
    ml: "പ്രിന്ററിലേക്ക് അയക്കുക",
    pa: "ਪ੍ਰਿੰਟਰ ਨੂੰ ਭੇਜੋ",
    or: "ପ୍ରିଣ୍ଟରକୁ ପଠାନ୍ତୁ",
    as: "প্ৰিণ্টাৰলৈ পঠিয়াওক",
    ur: "پرنٹر پر بھیجیں",
  },
  cameraStudio: {
    en: "Live Camera Studio",
    kn: "ಲೈವ್ ಕ್ಯಾಮೆರಾ ಸ್ಟುಡಿಯೋ",
    hi: "लाइव कैमरा स्टूडियो",
    te: "లైవ్ కెమెరా స్టూడియో",
    ta: "நேரலை கேமரா ஸ்டுடியோ",
    mr: "थेट कॅमेरा स्टुडिओ",
    bn: "লাইভ ক্যামেরা স্টুডিও",
    gu: "લાઇવ કેમેરા સ્ટુડિયો",
    ml: "ലൈവ് ക്യാമറ സ്റ്റുഡിയോ",
    pa: "ਲਾਈਵ ਕੈਮਰਾ ਸਟੂਡੀਓ",
    or: "ଲାଇଭ୍ କ୍ୟାମେରା ଷ୍ଟୁଡିଓ",
    as: "লাইভ কেমেৰা ষ্টুডিঅ’",
    ur: "لائیو کیمرہ اسٹوڈیو",
  },
  biometricAuth: {
    en: "STQC Biometric RD",
    kn: "ಬಯೋಮೆಟ್ರಿಕ್ ಫಿಂಗರ್‌ಪ್ರಿಂಟ್",
    hi: "बायोमेट्रिक फिंगरप्रिंट",
    te: "బయోమెట్రిక్ వేలిముద్ర",
    ta: "பயோமெட்ரிக் கைரேகை",
    mr: "बायोमेट्रिक फिंगरप्रिंट",
    bn: "বায়োমেট্রিক ফিঙ্গারপ্রিন্ট",
    gu: "બાયોમેટ્રિક ફિંગરપ્રિન્ટ",
    ml: "ബയോമെട്രിക് ഫിംഗർപ്രിന്റ്",
    pa: "ਬਾਇਓਮੈਟ੍ਰਿਕ ਫਿੰਗਰਪ੍ਰਿੰਟ",
    or: "ବାୟୋମେଟ୍ରିକ ଫିଙ୍ଗରପ୍ରିଣ୍ଟ",
    as: "বায়’মেট্ৰিক ফিংগাৰপ্ৰিণ্ট",
    ur: "بائیومیٹرک فنگر پرنٹ",
  },
  instantSoundbox: {
    en: "UPI DigiPay Soundbox",
    kn: "ಯುಪಿಐ ಧ್ವನಿಪೆಟ್ಟಿಗೆ (Soundbox)",
    hi: "यूपीआई साउंडबॉक्स",
    te: "యూపీఐ సౌండ్‌బాక్స్",
    ta: "யுபிஐ சவுண்ட்பாக்ஸ்",
    mr: "युपीआय साऊंडबॉक्स",
    bn: "ইউপিআই সাউন্ডবক্স",
    gu: "યુપીઆઈ સાઉન્ડબોક્સ",
    ml: "യുപിഐ സൗണ്ട്ബോക്സ്",
    pa: "ਯੂਪੀਆਈ ਸਾਊਂਡਬੌਕਸ",
    or: "ୟୁପିଆଇ ସାଉଣ୍ଡବକ୍ସ",
    as: "ইউপিআই ছাউণ্ডবক্স",
    ur: "یو پی آئی ساؤنڈ باکس",
  },
  selectedLanguageNotice: {
    en: "Language set to English (All Central & State portals active)",
    kn: "ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಹೊಂದಿಸಲಾಗಿದೆ (ಕರ್ನಾಟಕ ಹಾಗೂ ಎಲ್ಲಾ ರಾಜ್ಯ ಪೋರ್ಟಲ್‌ಗಳು ಸಕ್ರಿಯ)",
    hi: "भाषा हिन्दी पर सेट है (सभी राज्य व केंद्रीय सेवाएं सक्रिय)",
    te: "భాష తెలుగుకు మార్చబడింది (అన్ని రాష్ట్ర పోర్టల్స్ అందుబాటులో ఉన్నాయి)",
    ta: "மொழி தமிழுக்கு மாற்றப்பட்டது (அனைத்து மாநில சேவைகளும் தயார்)",
    mr: "भाषा मराठी निवडली आहे (आपले सरकार व सर्व राज्य पोर्टल्स सक्रिय)",
    bn: "ভাষা বাংলায় পরিবর্তন করা হয়েছে (পশ্চিমবঙ্গ ও অন্যান্য রাজ্য সক্রিয়)",
    gu: "ભાષા ગુજરાતી પસંદ કરેલ છે (ડિજિટલ ગુજરાત અને તમામ સેવાઓ સક્રિય)",
    ml: "ഭാഷ മലയാളത്തിലേക്ക് മാറ്റി (അക്ഷയ & സംസ്ഥാന പോർട്ടലുകൾ സജീവം)",
    pa: "ਭਾਸ਼ਾ ਪੰਜਾਬੀ ਵਿੱਚ ਚੁਣੀ ਗਈ ਹੈ (ਸੇਵਾ ਕੇਂਦਰ ਅਤੇ ਸਾਰੇ ਪੋਰਟਲ ਸਰਗਰਮ)",
    or: "ଭାଷା ଓଡ଼ିଆରେ ସେଟ୍ ହୋଇଛି (ଓଡ଼ିଶା ୱାନ ଏବଂ ସମସ୍ତ ପୋର୍ଟାଲ ସକ୍ରିୟ)",
    as: "ভাষা অসমীয়ালৈ নিৰ্বাচন কৰা হৈছে (সেৱা সেতু আৰু সকলো পৰ্টেল সক্ৰিয়)",
    ur: "زبان اردو منتخب کی گئی ہے (تمام ریاستی و مرکزی پورٹلز فعال ہیں)",
  },
};

export function getTranslation(key: string, langCode: string = "en"): string {
  const table = TRANSLATIONS[key];
  if (!table) return key;
  return table[langCode] || table["en"] || key;
}

/**
 * Text-to-Speech announcer in any selected Indian language
 */
export function playIndianLanguageVoiceAnnouncement(text: string, langCode: string = "en") {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const langObj = INDIAN_LANGUAGES.find((l) => l.code === langCode) || INDIAN_LANGUAGES[0];
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langObj.ttsCode;
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    
    // Pick best matching voice if available
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find(
      (v) => v.lang === langObj.ttsCode || v.lang.startsWith(langObj.code)
    );
    if (match) utterance.voice = match;

    window.speechSynthesis.speak(utterance);
  } catch (e) {
    console.warn("TTS playback warning:", e);
  }
}
