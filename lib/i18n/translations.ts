export type SupportedLanguage = 'en' | 'hi' | 'gu' | 'mr' | 'bn';

export interface LanguageMeta {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  speechCode: string;
  flag: string;
  greetingSample: string;
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  {
    code: 'gu',
    name: 'Gujarati',
    nativeName: 'ગુજરાતી',
    speechCode: 'gu-IN',
    flag: '🇮🇳',
    greetingSample: 'નમસ્તે, હું સુથારી અને ફર્નિચરનું કામ કરું છું.',
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    speechCode: 'hi-IN',
    flag: '🇮🇳',
    greetingSample: 'नमस्ते, मैं बढ़ई और लकड़ी की कारीगरी का काम करता हूँ।',
  },
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    speechCode: 'en-IN',
    flag: '🇮🇳',
    greetingSample: 'Hello, I specialize in handcrafted carpentry and furniture.',
  },
  {
    code: 'mr',
    name: 'Marathi',
    nativeName: 'मराठी',
    speechCode: 'mr-IN',
    flag: '🇮🇳',
    greetingSample: 'नमस्कार, मी लाकडी सुतारकाम आणि फर्निचर बनवतो.',
  },
  {
    code: 'bn',
    name: 'Bengali',
    nativeName: 'বাংলা',
    speechCode: 'bn-IN',
    flag: '🇮🇳',
    greetingSample: 'নমস্কার, আমি কাঠের আসবাবপত্র ও কাঠের কাজ করি।',
  },
];

export interface FormQuestions {
  fullName: string;
  phone: string;
  email: string;
  passwordNotice: string;
  occupation: string;
  city: string;
  state: string;
  bio: string;
  workTitle: string;
  workType: string;
  customerName: string;
  location: string;
  duration: string;
  materials: string;
  notes: string;
  allDone: string;
}

export interface Translations {
  // Navigation & General
  navHome: string;
  navDashboard: string;
  navAddWork: string;
  navSkillTrace: string;
  navEvidence: string;
  navProfile: string;
  navSettings: string;
  navAdmin: string;
  navSignOut: string;
  navSignIn: string;
  navRegister: string;
  
  // Voice Assistant Controls
  voiceAssistantTitle: string;
  voiceAssistantSubtitle: string;
  startVoiceAssistant: string;
  stopVoiceAssistant: string;
  pause: string;
  resume: string;
  skip: string;
  repeat: string;
  listening: string;
  speaking: string;
  passwordWarning: string;
  dictateVoice: string;
  stopDictation: string;

  // Sign up Form
  signUpHeading: string;
  signUpSubheading: string;
  stepIdentity: string;
  stepTrade: string;
  stepSkills: string;
  stepBio: string;
  lblFullName: string;
  lblPhone: string;
  lblEmail: string;
  lblPassword: string;
  lblConfirmPassword: string;
  lblOccupation: string;
  lblCity: string;
  lblState: string;
  lblExperience: string;
  lblBio: string;
  btnNext: string;
  btnBack: string;
  btnCompleteSignUp: string;
  alreadyHaveAccount: string;

  // Add Work Form
  addWorkHeading: string;
  addWorkSubheading: string;
  voiceToSkillTitle: string;
  voiceToSkillSubtitle: string;
  addManuallyTitle: string;
  addManuallySubtitle: string;
  lblWorkTitle: string;
  lblWorkType: string;
  lblCustomerName: string;
  lblLocation: string;
  lblDate: string;
  lblDuration: string;
  lblMaterials: string;
  lblWorkNotes: string;
  btnProcessAI: string;
  btnSendReview: string;
  btnSaveDraft: string;

  // Review Page
  reviewHeading: string;
  mandatoryPhotos: string;
  btnApproveSkillTrace: string;
  originalVoiceNote: string;

  // Common
  searchPlaceholder: string;
  languageSelectPrompt: string;
  chooseLanguage: string;
  savePreference: string;

  // Conversational Form Questions
  questions: FormQuestions;
}

export const TRANSLATIONS: Record<SupportedLanguage, Translations> = {
  // GUJARATI (ગુજરાતી)
  gu: {
    navHome: 'મુખ્ય પૃષ્ઠ',
    navDashboard: 'ડેશબોર્ડ',
    navAddWork: 'કામ ઉમેરો',
    navSkillTrace: 'કૌશલ્ય ટ્રેસ',
    navEvidence: 'પુરાવા તિજોરી',
    navProfile: 'મારી પ્રોફાઇલ',
    navSettings: 'સેટિંગ્સ',
    navAdmin: 'એડમિન પેનલ',
    navSignOut: 'સાઇન આઉટ',
    navSignIn: 'સાઇન ઇન',
    navRegister: 'નવું ખાતું ખોલો',

    voiceAssistantTitle: 'બોલીને ફોર્મ ભરો (AI વૉઇસ આસિસ્ટન્ટ)',
    voiceAssistantSubtitle: 'AI પ્રશ્ન પૂછશે, તમે બોલો અને ફોર્મ આપમેળે ભરાશે',
    startVoiceAssistant: 'વૉઇસ આસિસ્ટન્ટ શરૂ કરો 🎙️',
    stopVoiceAssistant: 'બંધ કરો',
    pause: 'થોભો',
    resume: 'ચાલુ રાખો',
    skip: 'આગળ વધો (સ્કીપ)',
    repeat: 'ફરીથી બોલો',
    listening: 'તમારો અવાજ સાંભળી રહ્યા છીએ...',
    speaking: 'આસિસ્ટન્ટ પ્રશ્ન પૂછી રહ્યો છે...',
    passwordWarning: 'સુરક્ષા માટે, પાસવર્ડ કીબોર્ડથી ટાઇપ કરો',
    dictateVoice: 'અહીં બોલીને લખાવો',
    stopDictation: 'રેકોર્ડિંગ બંધ કરો',

    signUpHeading: 'કારીગર તરીકે નોંધણી કરો',
    signUpSubheading: 'તમારા સુથારી અને કારીગરી કૌશલ્યનું પ્રમાણિત ડિજિટલ પ્રોફાઇલ બનાવો',
    stepIdentity: 'ઓળખ અને ખાતું',
    stepTrade: 'વ્યવસાય અને સ્થળ',
    stepSkills: 'કારીગરી કૌશલ્યો',
    stepBio: 'પરિચય અને વિગત',
    lblFullName: 'પૂરું નામ',
    lblPhone: 'મોબાઇલ નંબર (10 આંકડા)',
    lblEmail: 'ઇમેઇલ એડ્રેસ',
    lblPassword: 'પાસવર્ડ (કીબોર્ડથી લખો)',
    lblConfirmPassword: 'પાસવર્ડ ફરીથી લખો',
    lblOccupation: 'મુખ્ય વ્યવસાય',
    lblCity: 'શહેર / ગામ',
    lblState: 'રાજ્ય',
    lblExperience: 'કામનો અનુભવ',
    lblBio: 'તમારા કામ વિશે ટૂંકમાં જણાવો',
    btnNext: 'આગળ વધો',
    btnBack: 'પાછળ જાઓ',
    btnCompleteSignUp: 'ખાતું બનાવો અને વેરિફિકેશન માટે મોકલો',
    alreadyHaveAccount: 'પહેલેથી ખાતું છે? લૉગિન કરો',

    addWorkHeading: 'નવું કામ ઉમેરો',
    addWorkSubheading: 'બોલીને અથવા લખીને તમારા પૂર્ણ થયેલા સુથારી કામની નોંધ કરો',
    voiceToSkillTitle: 'અવાજથી કૌશલ્ય નોંધણી',
    voiceToSkillSubtitle: 'આજે તમે જે કામ કર્યું તે વિગતવાર બોલો',
    addManuallyTitle: 'લખીને કામ ઉમેરો',
    addManuallySubtitle: 'જો બોલવું ન હોય તો વિગતો અહીં લખો અથવા બોલીને ભરાવો',
    lblWorkTitle: 'કામનું નામ / શીર્ષક',
    lblWorkType: 'કામનો પ્રકાર',
    lblCustomerName: 'ગ્રાહક / ક્લાયન્ટનું નામ',
    lblLocation: 'કામનું સ્થળ (ભારતમાં)',
    lblDate: 'કામ પૂરું કર્યાની તારીખ',
    lblDuration: 'કામમાં લાગેલો સમય',
    lblMaterials: 'વાપરેલી સામગ્રી (જેમ કે સાગ, ફેવિકોલ, સ્ક્રૂ)',
    lblWorkNotes: 'કામની વિગતવાર નોંધ',
    btnProcessAI: 'AI દ્વારા તપાસો',
    btnSendReview: 'AI રિવ્યૂ માટે મોકલો',
    btnSaveDraft: 'ડ્રાફ્ટ સાચવો',

    reviewHeading: 'AI ચકાસણી અને મંજૂરી',
    mandatoryPhotos: 'કામના ફોટા (ઓછામાં ઓછા ૩ ફોટા ફરજિયાત છે)',
    btnApproveSkillTrace: 'મંજૂર કરો અને કૌશલ્ય ટ્રેસમાં સાચવો',
    originalVoiceNote: 'મૂળ ઑડિયો રેકોર્ડિંગ',

    searchPlaceholder: 'શોધો...',
    languageSelectPrompt: 'તમારી મનપસંદ ભાષા પસંદ કરો',
    chooseLanguage: 'ભાષા પસંદ કરો',
    savePreference: 'પસંદગી સાચવો',

    questions: {
      fullName: 'તમારું પૂરું નામ શું છે?',
      phone: 'તમારો 10 આંકડાનો મોબાઇલ નંબર શું છે?',
      email: 'તમારું ઇમેઇલ એડ્રેસ શું છે?',
      passwordNotice: 'સુરક્ષા માટે, કૃપા કરીને તમારો પાસવર્ડ કીબોર્ડથી ટાઇપ કરો.',
      occupation: 'તમારો મુખ્ય વ્યવસાય અથવા કામ શું છે?',
      city: 'તમે કયા શહેરમાં કામ કરો છો?',
      state: 'તમે કયા રાજ્યમાં કામ કરો છો?',
      bio: 'કૃપા કરીને તમારા કામ અને કારીગરીનો પરિચય આપો.',
      workTitle: 'તમે જે સુથારી કામ પૂરું કર્યું તેનું નામ શું છે?',
      workType: 'આ કયા પ્રકારનું સુથારી કામ હતું? એસેમ્બલી, રિપેરિંગ, કે ફિટિંગ?',
      customerName: 'આ કામના ગ્રાહક અથવા ક્લાયન્ટ કોણ હતા?',
      location: 'આ કામ ભારતના કયા શહેરમાં કરવામાં આવ્યું હતું?',
      duration: 'આ કામ પૂરું કરવામાં કેટલો સમય લાગ્યો?',
      materials: 'તમે કઈ સામગ્રી વાપરી? જેમ કે સાગનું લાકડું, ફેવિકોલ કે સ્ક્રૂ.',
      notes: 'કૃપા કરીને તમારા સુથારી કામ અને ફિનિશિંગની વિગતો આપો.',
      allDone: 'બધા પ્રશ્નો પૂરા થયા! તમે ફોર્મ ચકાસીને સબમિટ કરી શકો છો.',
    },
  },

  // HINDI (हिन्दी)
  hi: {
    navHome: 'होम',
    navDashboard: 'डैशबोर्ड',
    navAddWork: 'काम जोड़ें',
    navSkillTrace: 'स्किल ट्रेस',
    navEvidence: 'प्रमाण वॉल्ट',
    navProfile: 'मेरी प्रोफाइल',
    navSettings: 'सेटिंग्स',
    navAdmin: 'एडमिन पैनल',
    navSignOut: 'साइन आउट',
    navSignIn: 'साइन इन',
    navRegister: 'नया खाता बनाएं',

    voiceAssistantTitle: 'बोलकर फॉर्म भरें (AI वॉइस असिस्टेंट)',
    voiceAssistantSubtitle: 'AI सवाल पूछेगा, आप बोलें और फॉर्म अपने आप भर जाएगा',
    startVoiceAssistant: 'वॉइस असिस्टेंट शुरू करें 🎙️',
    stopVoiceAssistant: 'रोकें',
    pause: 'पॉज',
    resume: 'फिर शुरू करें',
    skip: 'छोड़ें (स्किप)',
    repeat: 'दोहराएं',
    listening: 'आपकी आवाज सुन रहे हैं...',
    speaking: 'असिस्टेंट सवाल पूछ रहा है...',
    passwordWarning: 'सुरक्षा के लिए, पासवर्ड कीबोर्ड से टाइप करें',
    dictateVoice: 'यहाँ बोलकर लिखें',
    stopDictation: 'रिकॉर्डिंग रोकें',

    signUpHeading: 'कारीगर के रूप में पंजीकरण करें',
    signUpSubheading: 'अपनी बढ़ईगीरी और शिल्प कौशल का सत्यापित डिजिटल प्रोफाइल बनाएं',
    stepIdentity: 'पहचान और खाता',
    stepTrade: 'व्यवसाय और स्थान',
    stepSkills: 'कारीगरी कौशल',
    stepBio: 'परिचय और विवरण',
    lblFullName: 'पूरा नाम',
    lblPhone: 'मोबाइल नंबर (10 अंक)',
    lblEmail: 'ईमेल पता',
    lblPassword: 'पासवर्ड (कीबोर्ड से लिखें)',
    lblConfirmPassword: 'पासवर्ड दोबारा लिखें',
    lblOccupation: 'मुख्य व्यवसाय',
    lblCity: 'शहर / कस्बा',
    lblState: 'राज्य',
    lblExperience: 'काम का अनुभव',
    lblBio: 'अपने काम के बारे में संक्षेप में बताएं',
    btnNext: 'आगे बढ़ें',
    btnBack: 'पीछे जाएं',
    btnCompleteSignUp: 'खाता बनाएं और सत्यापन के लिए भेजें',
    alreadyHaveAccount: 'पहले से खाता है? लॉगिन करें',

    addWorkHeading: 'नया काम जोड़ें',
    addWorkSubheading: 'बोलकर या लिखकर अपने बढ़ई काम का विवरण दर्ज करें',
    voiceToSkillTitle: 'आवाज से कौशल दर्ज करें',
    voiceToSkillSubtitle: 'आज आपने जो काम किया उसे स्पष्ट रूप से बोलें',
    addManuallyTitle: 'मैन्युअल विवरण दर्ज करें',
    addManuallySubtitle: 'यदि बोलना नहीं चाहते तो विवरण यहाँ लिखें या बोलकर भरें',
    lblWorkTitle: 'काम का शीर्षक / नाम',
    lblWorkType: 'काम का प्रकार',
    lblCustomerName: 'ग्राहक / क्लाइंट का नाम',
    lblLocation: 'काम का स्थान (भारत में)',
    lblDate: 'काम पूरा होने की तारीख',
    lblDuration: 'काम में लगा समय',
    lblMaterials: 'उपयोग की गई सामग्री (सागौन, फेविकोल, स्क्रू)',
    lblWorkNotes: 'काम का विस्तृत विवरण',
    btnProcessAI: 'AI से जांचें',
    btnSendReview: 'AI समीक्षा के लिए भेजें',
    btnSaveDraft: 'ड्राफ्ट सहेजें',

    reviewHeading: 'AI समीक्षा और सत्यापन',
    mandatoryPhotos: 'काम की तस्वीरें (कम से कम 3 तस्वीरें अनिवार्य हैं)',
    btnApproveSkillTrace: 'स्वीकृत करें और स्किल ट्रेस में जोड़ें',
    originalVoiceNote: 'मूल ऑडियो रिकॉर्डिंग',

    searchPlaceholder: 'खोजें...',
    languageSelectPrompt: 'अपनी पसंदीदा भाषा चुनें',
    chooseLanguage: 'भाषा चुनें',
    savePreference: 'पसंद सहेजें',

    questions: {
      fullName: 'आपका पूरा नाम क्या है?',
      phone: 'आपका 10 अंकों का मोबाइल नंबर क्या है?',
      email: 'आपका ईमेल एड्रेस क्या है?',
      passwordNotice: 'सुरक्षा के लिए, कृपया अपना पासवर्ड कीबोर्ड से टाइप करें।',
      occupation: 'आपका मुख्य व्यवसाय या शिल्प क्या है?',
      city: 'आप किस शहर या कस्बे में काम करते हैं?',
      state: 'आप भारत के किस राज्य में काम करते हैं?',
      bio: 'कृपया अपने बढ़ई काम और अनुभव के बारे में बताएं।',
      workTitle: 'आपने जो काम पूरा किया उसका नाम या शीर्षक क्या है?',
      workType: 'यह किस प्रकार का काम था? असेंबली, मरम्मत, या फिटिंग?',
      customerName: 'इस काम के ग्राहक या क्लाइंट कौन थे?',
      location: 'यह काम भारत के किस शहर में किया गया था?',
      duration: 'इस काम को पूरा करने में कितना समय लगा?',
      materials: 'आपने कौन-सी सामग्री का उपयोग किया? जैसे सागौन, फेविकोल या स्क्रू।',
      notes: 'कृपया अपने काम और फिनिशिंग का विस्तृत विवरण दें।',
      allDone: 'सभी सवाल पूरे हुए! आप फॉर्म की जांच करके सबमिट कर सकते हैं।',
    },
  },

  // ENGLISH (English)
  en: {
    navHome: 'Home',
    navDashboard: 'Dashboard',
    navAddWork: 'Add Work',
    navSkillTrace: 'SkillTrace',
    navEvidence: 'Evidence Vault',
    navProfile: 'My Profile',
    navSettings: 'Settings',
    navAdmin: 'Admin Console',
    navSignOut: 'Sign Out',
    navSignIn: 'Sign In',
    navRegister: 'Create Account',

    voiceAssistantTitle: 'Fill with Voice Assistant (AI Guided)',
    voiceAssistantSubtitle: 'The AI will ask questions aloud; speak to fill fields automatically',
    startVoiceAssistant: 'Start Voice Assistant 🎙️',
    stopVoiceAssistant: 'Stop',
    pause: 'Pause',
    resume: 'Resume',
    skip: 'Skip',
    repeat: 'Repeat',
    listening: 'Listening to your voice...',
    speaking: 'Assistant is asking a question...',
    passwordWarning: 'For security, please type your password on your keyboard',
    dictateVoice: 'Dictate into this field',
    stopDictation: 'Stop dictation',

    signUpHeading: 'Register as an Artisan',
    signUpSubheading: 'Build your verified digital carpentry credential on KaushalTrace',
    stepIdentity: 'Identity & Credentials',
    stepTrade: 'Trade & Location',
    stepSkills: 'Craft Skills',
    stepBio: 'Profile Bio',
    lblFullName: 'Full Name',
    lblPhone: 'Mobile Phone (10 digits)',
    lblEmail: 'Email Address',
    lblPassword: 'Password (Type manually)',
    lblConfirmPassword: 'Confirm Password',
    lblOccupation: 'Primary Occupation',
    lblCity: 'City / District',
    lblState: 'State',
    lblExperience: 'Years of Experience',
    lblBio: 'Brief Craftsmanship Bio',
    btnNext: 'Next Step',
    btnBack: 'Go Back',
    btnCompleteSignUp: 'Create Account & Submit for Verification',
    alreadyHaveAccount: 'Already have an account? Sign In',

    addWorkHeading: 'Add Work Record',
    addWorkSubheading: 'Record your completed carpentry craftsmanship by speaking or typing',
    voiceToSkillTitle: 'Voice to Skill',
    voiceToSkillSubtitle: 'Speak naturally about the carpentry work you completed today',
    addManuallyTitle: 'Add Manually',
    addManuallySubtitle: 'Type work details directly or fill using the voice assistant',
    lblWorkTitle: 'Work Title',
    lblWorkType: 'Work Type',
    lblCustomerName: 'Customer / Client Name',
    lblLocation: 'Location (Within India)',
    lblDate: 'Completion Date',
    lblDuration: 'Time Spent',
    lblMaterials: 'Materials Used (e.g. Teak Wood, Fevicol, Screws)',
    lblWorkNotes: 'Detailed Work Description',
    btnProcessAI: 'Process with AI',
    btnSendReview: 'Send for AI Review & Confirm',
    btnSaveDraft: 'Save Draft',

    reviewHeading: 'AI Review & Confirmation',
    mandatoryPhotos: 'Work Photos (Minimum 3 Photos Required)',
    btnApproveSkillTrace: 'Approve & Save to SkillTrace',
    originalVoiceNote: 'Original Audio Recording',

    searchPlaceholder: 'Search workers, skills, or records...',
    languageSelectPrompt: 'Choose Your Preferred Language',
    chooseLanguage: 'Select Language',
    savePreference: 'Save Preference',

    questions: {
      fullName: 'What is your full name?',
      phone: 'What is your 10-digit mobile number?',
      email: 'What is your email address?',
      passwordNotice: 'For your security, please type your password manually on your keyboard.',
      occupation: 'What is your primary craft or occupation?',
      city: 'Which city or district do you work in?',
      state: 'Which state in India are you based in?',
      bio: 'Please share a brief summary of your carpentry experience.',
      workTitle: 'What is the title of the work you completed?',
      workType: 'What type of carpentry work was this? Assembly, Repair, or Installation?',
      customerName: 'Who was the customer or client for this work?',
      location: 'In which city or place in India was this work done?',
      duration: 'How much time did you spend completing this work?',
      materials: 'What materials did you use? For example, Teak Wood, Fevicol, or Screws.',
      notes: 'Please describe the carpentry tasks, joinery, and finishing details.',
      allDone: 'All questions completed! Please review your form and submit.',
    },
  },

  // MARATHI (मराठी)
  mr: {
    navHome: 'मुख्यपृष्ठ',
    navDashboard: 'डॅशबोर्ड',
    navAddWork: 'काम जोडा',
    navSkillTrace: 'कौशल्य ट्रेस',
    navEvidence: 'पुरावा वॉल्ट',
    navProfile: 'माझी प्रोफाइल',
    navSettings: 'सेटिंग्ज',
    navAdmin: 'प्रशासक पॅनेल',
    navSignOut: 'साइन आउट',
    navSignIn: 'साइन इन',
    navRegister: 'नवीन खाते तयार करा',

    voiceAssistantTitle: 'बोलून फॉर्म भरा (AI व्हॉइस असिस्टंट)',
    voiceAssistantSubtitle: 'AI प्रश्न विचारेल, तुम्ही बोला आणि फॉर्म आपोआप भरला जाईल',
    startVoiceAssistant: 'व्हॉइस असिस्टंट सुरू करा 🎙️',
    stopVoiceAssistant: 'थांबवा',
    pause: 'विराम',
    resume: 'पुन्हा सुरू करा',
    skip: 'पुढचा प्रश्न (वगळा)',
    repeat: 'पुन्हा सांगा',
    listening: 'तुमचा आवाज ऐकत आहोत...',
    speaking: 'असिस्टंट प्रश्न विचारत आहे...',
    passwordWarning: 'सुरक्षिततेसाठी, पासवर्ड कीबोर्डने टाइप करा',
    dictateVoice: 'येथे बोलून लिहा',
    stopDictation: 'रेकॉर्डिंग थांबवा',

    signUpHeading: 'कारागीर म्हणून नोंदणी करा',
    signUpSubheading: 'आपल्या सुतारकाम आणि हस्तकलेचे प्रमाणित डिजिटल प्रोफाइल तयार करा',
    stepIdentity: 'ओळख आणि खाते',
    stepTrade: 'व्यवसाय आणि ठिकाण',
    stepSkills: 'कारागिरी कौशल्ये',
    stepBio: 'परिचय आणि माहिती',
    lblFullName: 'पूर्ण नाव',
    lblPhone: 'मोबाईल नंबर (10 अंक)',
    lblEmail: 'ईमेल पत्ता',
    lblPassword: 'पासवर्ड (कीबोर्डने टाइप करा)',
    lblConfirmPassword: 'पासवर्ड पुन्हा टाका',
    lblOccupation: 'मुख्य व्यवसाय',
    lblCity: 'शहर / गाव',
    lblState: 'राज्य',
    lblExperience: 'कामाचा अनुभव',
    lblBio: 'आपल्या कामाबद्दल थोडक्यात सांगा',
    btnNext: 'पुढे जा',
    btnBack: 'मागे जा',
    btnCompleteSignUp: 'खाते तयार करा आणि पडताळणीसाठी पाठवा',
    alreadyHaveAccount: 'आधीच खाते आहे? लॉगिन करा',

    addWorkHeading: 'नवीन काम जोडा',
    addWorkSubheading: 'बोलून किंवा लिहून पूर्ण केलेल्या सुतारकामाची नोंद करा',
    voiceToSkillTitle: 'आवाजाद्वारे कौशल्य नोंदणी',
    voiceToSkillSubtitle: 'आज आपण कोणते काम केले ते सविस्तर बोला',
    addManuallyTitle: 'लिहून काम जोडा',
    addManuallySubtitle: 'जर बोलायचे नसेल तर तपशील येथे लिहा किंवा बोलून भरा',
    lblWorkTitle: 'कामाचे नाव / शीर्षक',
    lblWorkType: 'कामाचा प्रकार',
    lblCustomerName: 'ग्राहक / क्लायंटचे नाव',
    lblLocation: 'कामाचे ठिकाण (भारतात)',
    lblDate: 'काम पूर्ण झाल्याची तारीख',
    lblDuration: 'कामासाठी लागलेला वेळ',
    lblMaterials: 'वापरलेले साहित्य (सागवान, फेविकॉल, स्क्रू)',
    lblWorkNotes: 'कामाचा सविस्तर तपशील',
    btnProcessAI: 'AI द्वारे तपासा',
    btnSendReview: 'AI पुनरावलोकनासाठी पाठवा',
    btnSaveDraft: 'मसुदा जतन करा',

    reviewHeading: 'AI पुनरावलोकन आणि पुष्टीकरण',
    mandatoryPhotos: 'कामाचे फोटो (किमान ३ फोटो अनिवार्य आहेत)',
    btnApproveSkillTrace: 'मंजूर करा आणि कौशल्य ट्रेसमध्ये जोडा',
    originalVoiceNote: 'मूळ ऑडिओ रेकॉर्डिंग',

    searchPlaceholder: 'शोधा...',
    languageSelectPrompt: 'तुमची पसंतीची भाषा निवडा',
    chooseLanguage: 'भाषा निवडा',
    savePreference: 'पसंती जतन करा',

    questions: {
      fullName: 'तुमचे पूर्ण नाव काय आहे?',
      phone: 'तुमचा 10 अंकी मोबाइल नंबर काय आहे?',
      email: 'तुमचा ईमेल पत्ता काय आहे?',
      passwordNotice: 'सुरक्षिततेसाठी, कृपया तुमचा पासवर्ड कीबोर्डवरून टाइप करा.',
      occupation: 'तुमचा मुख्य व्यवसाय किंवा काम काय आहे?',
      city: 'तुम्ही कोणत्या शहरात काम करता?',
      state: 'तुम्ही भारतातील कोणत्या राज्यात काम करता?',
      bio: 'कृपया तुमच्या सुतारकामाबद्दल आणि अनुभवाबद्दल सांगा.',
      workTitle: 'तुम्ही पूर्ण केलेल्या कामाचे नाव काय आहे?',
      workType: 'हे कोणत्या प्रकारचे सुतारकाम होते? असेंब्ली, दुरुस्ती की फिटिंग?',
      customerName: 'या कामाचे ग्राहक किंवा क्लायंट कोण होते?',
      location: 'हे काम भारतातील कोणत्या शहरात केले होते?',
      duration: 'हे काम पूर्ण करण्यासाठी किती वेळ लागला?',
      materials: 'तुम्ही कोणते साहित्य वापरले? जसे सागवान लाकूड, फेविकॉल किंवा स्क्रू.',
      notes: 'कृपया तुमच्या कामाचे आणि फिनिशिंगचे सविस्तर वर्णन करा.',
      allDone: 'सर्व प्रश्न पूर्ण झाले! तुम्ही फॉर्म तपासून सबमिट करू शकता.',
    },
  },

  // BENGALI (বাংলা)
  bn: {
    navHome: 'হোম',
    navDashboard: 'ড্যাশবোর্ড',
    navAddWork: 'কাজ যোগ করুন',
    navSkillTrace: 'স্কিল ট্রেস',
    navEvidence: 'প্রমাণ ভল্ট',
    navProfile: 'আমার প্রোফাইল',
    navSettings: 'সেটিংস',
    navAdmin: 'অ্যাডমিন প্যানেল',
    navSignOut: 'সাইন আউট',
    navSignIn: 'সাইন ইন',
    navRegister: 'নতুন অ্যাকাউন্ট তৈরি করুন',

    voiceAssistantTitle: 'মুখে বলে ফর্ম পূরণ করুন (AI ভয়েস সহকারী)',
    voiceAssistantSubtitle: 'AI প্রশ্ন করবে, আপনি বলুন এবং ফর্মটি স্বয়ংক্রিয়ভাবে পূরণ হবে',
    startVoiceAssistant: 'ভয়েস সহকারী শুরু করুন 🎙️',
    stopVoiceAssistant: 'বন্ধ করুন',
    pause: 'বিরতি',
    resume: 'চালিয়ে যান',
    skip: 'এড়িয়ে যান',
    repeat: 'পুনরাবৃত্তি করুন',
    listening: 'আপনার কথা শুনছি...',
    speaking: 'সহকারী প্রশ্ন জিজ্ঞাসা করছে...',
    passwordWarning: 'নিরাপত্তার জন্য, কীবোর্ড দিয়ে পাসওয়ার্ড টাইপ করুন',
    dictateVoice: 'এখানে মুখে বলে লিখুন',
    stopDictation: 'রেকর্ডিং বন্ধ করুন',

    signUpHeading: 'কারিগর হিসেবে নিবন্ধন করুন',
    signUpSubheading: 'আপনার কাঠের কাজের যাচাইকৃত ডিজিটাল প্রোফাইল তৈরি করুন',
    stepIdentity: 'পরিচয় ও অ্যাকাউন্ট',
    stepTrade: 'পেশা ও অবস্থান',
    stepSkills: 'দক্ষতা সমূহ',
    stepBio: 'পরিচিতি',
    lblFullName: 'পুরো নাম',
    lblPhone: 'মোবাইল নম্বর (১০ সংখ্যা)',
    lblEmail: 'ইমেল ঠিকানা',
    lblPassword: 'পাসওয়ার্ড (কীবোর্ড দিয়ে টাইপ করুন)',
    lblConfirmPassword: 'পাসওয়ার্ড নিশ্চিত করুন',
    lblOccupation: 'প্রধান পেশা',
    lblCity: 'শহর / জেলা',
    lblState: 'রাজ্য',
    lblExperience: 'কাজের অভিজ্ঞতা',
    lblBio: 'আপনার কাজ সম্পর্কে সংক্ষেপে লিখুন',
    btnNext: 'পরবর্তী',
    btnBack: 'পূর্ববর্তী',
    btnCompleteSignUp: 'অ্যাকাউন্ট তৈরি করুন ও যাচাইয়ের জন্য পাঠান',
    alreadyHaveAccount: 'ইতিমধ্যে অ্যাকাউন্ট আছে? সাইন ইন করুন',

    addWorkHeading: 'নতুন কাজ যোগ করুন',
    addWorkSubheading: 'মুখে বলে বা টাইপ করে আপনার সম্পন্ন কাজের বিবরণ যোগ করুন',
    voiceToSkillTitle: 'ভয়েস থেকে স্কিল',
    voiceToSkillSubtitle: 'আজ আপনি যে কাজ করেছেন তা স্পষ্ট করে বলুন',
    addManuallyTitle: 'ম্যানুয়ালি কাজ যোগ করুন',
    addManuallySubtitle: 'কথা না বলতে চাইলে এখানে লিখে বিবরণ দিন',
    lblWorkTitle: 'কাজের নাম / শিরোনাম',
    lblWorkType: 'কাজের ধরন',
    lblCustomerName: 'গ্রাহকের নাম',
    lblLocation: 'কাজের স্থান (ভারতে)',
    lblDate: 'কাজ সমাপ্তির তারিখ',
    lblDuration: 'কাজে লাগা সময়',
    lblMaterials: 'ব্যবহৃত উপকরণ (যেমন সেগুন কাঠ, ফেভিকল, স্ক্রু)',
    lblWorkNotes: 'কাজের বিস্তারিত বিবরণ',
    btnProcessAI: 'AI দিয়ে পরীক্ষা করুন',
    btnSendReview: 'AI পর্যালোচনার জন্য পাঠান',
    btnSaveDraft: 'ড্রাফট সংরক্ষণ করুন',

    reviewHeading: 'AI পর্যালোচনা ও নিশ্চিতকরণ',
    mandatoryPhotos: 'কাজের ছবি (কমপক্ষে ৩টি ছবি বাধ্যতামূলক)',
    btnApproveSkillTrace: 'অনুমোদন করুন ও স্কিল ট্রেসে যোগ করুন',
    originalVoiceNote: 'মূল অডিও রেকর্ডিং',

    searchPlaceholder: 'অনুসন্ধান করুন...',
    languageSelectPrompt: 'আপনার পছন্দের ভাষা নির্বাচন করুন',
    chooseLanguage: 'ভাষা নির্বাচন করুন',
    savePreference: 'সংরক্ষণ করুন',

    questions: {
      fullName: 'আপনার পুরো নাম কি?',
      phone: 'আপনার ১০ সংখ্যার মোবাইল নম্বর কি?',
      email: 'আপনার ইমেল ঠিকানা কি?',
      passwordNotice: 'নিরাপত্তার স্বার্থে, দয়া করে আপনার পাসওয়ার্ডটি কীবোর্ড দিয়ে টাইপ করুন।',
      occupation: 'আপনার প্রধান পেশা বা কাজ কি?',
      city: 'আপনি কোন শহরে কাজ করেন?',
      state: 'আপনি ভারতের কোন রাজ্যে কাজ করেন?',
      bio: 'দয়া করে আপনার কাঠের কাজ এবং অভিজ্ঞতা সম্পর্কে বলুন।',
      workTitle: 'আপনি যে কাজটি সম্পন্ন করেছেন তার নাম কি?',
      workType: 'এটি কী ধরনের কাজ ছিল? অ্যাসেম্বলি, মেরামত, নাকি ফিটিং?',
      customerName: 'এই কাজের গ্রাহক বা ক্লায়েন্ট কে ছিলেন?',
      location: 'ভারতের কোন শহরে এই কাজটি করা হয়েছিল?',
      duration: 'এই কাজটি সম্পন্ন করতে কত সময় লেগেছে?',
      materials: 'আপনি কী কী উপকরণ ব্যবহার করেছেন? যেমন সেগুন কাঠ, ফেভিকল বা স্ক্রু।',
      notes: 'দয়া করে আপনার কাজ এবং ফিনিশিং সম্পর্কে বিস্তারিত বলুন।',
      allDone: 'সব প্রশ্ন শেষ হয়েছে! আপনি ফর্মটি পর্যালোচনা করে জমা দিতে পারেন।',
    },
  },
};
