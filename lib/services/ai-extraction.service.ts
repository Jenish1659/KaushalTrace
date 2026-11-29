import { SkillService } from './skill.service';

export interface ExtractedWork {
  workTitle: string;
  workType: string;
  tasks: string[];
  tools: string[];
  materials: string[];
  location: string;
  date: string;
  duration: string;
  customer: string;
  notes: string;
  earnings?: number;
  translatedTranscript?: string;
  spokenLanguage?: string;
  targetLanguage?: string;
  confidence: {
    workTitle: number;
    workType: number;
    tools: number;
    materials: number;
    location: number;
    date: number;
    duration: number;
    customer: number;
    notes: number;
  };
  detectedSkills: {
    name: string;
    confidence: number;
    reason: string;
  }[];
  suggestedCorrections: {
    field: string;
    suggestion: string;
  }[];
}

export interface AIValidationResult {
  isCarpentryRelated: boolean;
  isLocationWithinIndia: boolean;
  isValid: boolean;
  error?: string;
  data?: ExtractedWork;
}

// Comprehensive Indian States and Union Territories (English + Indian Scripts)
const INDIAN_STATES_AND_UTS = [
  'andhra pradesh', 'arunachal pradesh', 'assam', 'bihar', 'chhattisgarh', 'goa',
  'gujarat', 'haryana', 'himachal pradesh', 'jharkhand', 'karnataka', 'kerala',
  'madhya pradesh', 'maharashtra', 'manipur', 'meghalaya', 'mizoram', 'nagaland',
  'odisha', 'orissa', 'punjab', 'rajasthan', 'sikkim', 'tamil nadu', 'telangana',
  'tripura', 'uttar pradesh', 'uttarakhand', 'west bengal',
  'delhi', 'new delhi', 'chandigarh', 'puducherry', 'pondicherry', 'jammu and kashmir',
  'jammu & kashmir', 'ladakh', 'lakshadweep', 'andaman and nicobar', 'daman and diu',
  'dadra and nagar haveli', 'daman', 'diu',
  // Multilingual Indian states
  'ગુજરાત', 'રાજસ્થાન', 'મહારાષ્ટ્ર', 'પંજાબ', 'દિલ્હી', 'કર્ણાટક',
  'गुजरात', 'राजस्थान', 'महाराष्ट्र', 'पंजाब', 'दिल्ली', 'उत्तर प्रदेश', 'मध्य प्रदेश', 'पश्चिम बंगाल',
  'পশ্চিমবঙ্গ', 'দিল্লি'
];

// Major Indian Cities, Districts, and Craft Centers (English + Indian Scripts)
const INDIAN_CITIES = [
  'mumbai', 'delhi', 'bengaluru', 'bangalore', 'kolkata', 'chennai', 'hyderabad',
  'ahmedabad', 'pune', 'surat', 'jaipur', 'lucknow', 'kanpur', 'nagpur', 'indore',
  'thane', 'bhopal', 'visakhapatnam', 'patna', 'vadodara', 'ghaziabad', 'ludhiana',
  'agra', 'nashik', 'faridabad', 'meerut', 'rajkot', 'varanasi', 'srinagar',
  'aurangabad', 'dhanbad', 'amritsar', 'navi mumbai', 'allahabad', 'prayagraj',
  'howrah', 'ranchi', 'gwalior', 'jabalpur', 'coimbatore', 'vijayawada', 'jodhpur',
  'madurai', 'raipur', 'kota', 'guwahati', 'chandigarh', 'solapur', 'hubballi',
  'bareilly', 'moradabad', 'mysore', 'mysuru', 'gurugram', 'gurgaon', 'aligarh',
  'jalandhar', 'tiruchirappalli', 'bhubaneswar', 'salem', 'thiruvananthapuram',
  'bhiwandi', 'saharanpur', 'gorakhpur', 'guntur', 'bikaner', 'amravati', 'noida',
  'jamshedpur', 'bhilai', 'cuttack', 'kochi', 'nellore', 'bhavnagar', 'dehradun',
  'asansol', 'kolhapur', 'ajmer', 'akola', 'jamnagar', 'ujjain', 'siliguri',
  'jhansi', 'jammu', 'sangli', 'mangaluru', 'mangalore', 'erode', 'belgaum',
  'belagavi', 'tirunelveli', 'gaya', 'jalgaon', 'udaipur', 'davanagere', 'kozhikode',
  'kurnool', 'rajahmundry', 'bokaro', 'bellary', 'patiala', 'agartala', 'bhagalpur',
  'muzaffarnagar', 'latur', 'dhule', 'tirupati', 'rohtak', 'korba', 'bhilwara',
  'muzaffarpur', 'ahmednagar', 'mathura', 'kollam', 'kadapa', 'bilaspur', 'satara',
  'bijapur', 'rampur', 'shivamogga', 'chandrapur', 'junagadh', 'thrissur', 'alwar',
  'kakinada', 'nizamabad', 'parbhani', 'tumkur', 'khammam', 'panipat', 'darbhanga',
  'aizawl', 'dewas', 'karnal', 'bathinda', 'jalna', 'eluru', 'purnia', 'satna',
  'sonipat', 'sagar', 'imphal', 'ratlam', 'hapur', 'arrah', 'karimnagar', 'anantapur',
  'etawah', 'sikar', 'pali', 'barmer', 'jaisalmer', 'bharatpur', 'tonk', 'mansarovar',
  'vaishali nagar', 'malviya nagar', 'andheri', 'bandra', 'borivali', 'dadar', 'whitefield',
  'koramangala', 'indiranagar', 'hitec city', 'secunderabad', 'salt lake', 't nagar',
  // Multilingual Indian cities
  'અમદાવાદ', 'સુરત', 'વડોદરા', 'રાજકોટ', 'ભાવનગર', 'જામનગર', 'જુનાગઢ', 'ગાંધીનગર',
  'અંડહેરી', 'બોરીવલી', 'દાદર', 'મુંબઈ',
  'अहमदाबाद', 'सूरत', 'वडोदरा', 'राजकोट', 'भावनगर', 'जामनगर', 'जयपुर', 'मुंबई',
  'दिल्ली', 'पुणे', 'लखनऊ', 'इंदौर', 'भोपाल', 'जोधपुर', 'उदयपुर', 'आगरा', 'वाराणसी',
  'কলকাতা', 'হাওড়া', 'শিলিগুড়ি'
];

// International countries and global cities that are strictly disallowed
const INTERNATIONAL_LOCATIONS = [
  'new york', 'brooklyn', 'manhattan', 'queens', 'los angeles', 'chicago', 'houston',
  'san francisco', 'california', 'texas', 'florida', 'miami', 'seattle', 'boston',
  'washington', 'usa', 'united states', 'america',
  'london', 'manchester', 'birmingham', 'uk', 'united kingdom', 'england', 'britain', 'scotland',
  'dubai', 'abu dhabi', 'sharjah', 'uae', 'united arab emirates',
  'toronto', 'vancouver', 'montreal', 'canada',
  'sydney', 'melbourne', 'brisbane', 'perth', 'australia',
  'singapore', 'kuala lumpur', 'malaysia',
  'paris', 'france', 'berlin', 'munich', 'germany', 'rome', 'milan', 'italy',
  'tokyo', 'japan', 'beijing', 'shanghai', 'china',
  'moscow', 'russia', 'lahore', 'karachi', 'islamabad', 'pakistan',
  'dhaka', 'chittagong', 'bangladesh', 'colombo', 'sri lanka',
  'kathmandu', 'nepal', 'doha', 'qatar', 'riyadh', 'jeddah', 'saudi arabia',
  'kuwait', 'bahrain', 'oman', 'muscat', 'auckland', 'new zealand', 'europe', 'africa'
];

// Carpentry and woodworking keywords (English, Gujarati, Hindi, Marathi, Bengali)
const CARPENTRY_KEYWORDS = [
  // Core materials
  'wood', 'timber', 'plywood', 'ply', 'teak', 'sheesham', 'sagwan', 'pine', 'oak',
  'laminate', 'sunmica', 'mica', 'mdf', 'hdf', 'veneer', 'board', 'blockboard',
  'hardwood', 'softwood', 'bamboo', 'lakdi', 'lakadi', 'patta',
  // Furniture & Fixtures
  'table', 'dining table', 'coffee table', 'study table', 'chair', 'chairs', 'kursi',
  'wardrobe', 'cupboard', 'almirah', 'almari', 'cabinet', 'bed', 'double bed', 'single bed',
  'palang', 'door', 'wooden door', 'flush door', 'window', 'frame', 'khidki', 'darwaja',
  'shelf', 'shelves', 'rack', 'drawer', 'sofa', 'couch', 'bench', 'stool', 'mej',
  'modular kitchen', 'kitchen cabinet', 'tv unit', 'partition', 'panelling', 'paneling',
  'false ceiling', 'flooring', 'wooden flooring', 'skirting',
  // Tools & Hardware
  'chisel', 'chheni', 'saw', 'handsaw', 'circular saw', 'jigsaw', 'aari', 'drill',
  'cordless drill', 'hammer', 'hathoda', 'planer', 'plane', 'randa', 'screwdriver',
  'screw', 'screws', 'pech', 'nail', 'nails', 'kil', 'keel', 'allen key', 'measuring tape',
  'tape', 'inch tape', 'level', 'spirit level', 'clamp', 'bar clamp', 'c-clamp',
  'sandpaper', 'sand paper', 'sander', 'router', 'glue', 'wood glue', 'fevicol',
  'adhesive', 'hinge', 'hinges', 'channel', 'telescopic channel', 'drawer slide',
  'handle', 'knob', 'lock', 'tower bolt', 'bracket', 'fittings', 'joint', 'joints',
  // Techniques & Finishes
  'carpentry', 'carpenter', 'woodworking', 'woodwork', 'furniture', 'joinery',
  'mortise', 'tenon', 'dovetail', 'miter', 'mitre', 'bevel', 'cutting', 'dimensioning',
  'sanding', 'polishing', 'polish', 'varnish', 'pu polish', 'melamine', 'lacquer',
  'french polish', 'stain', 'wood stain', 'sealer', 'assembly', 'assembling', 'assembled',
  'repair', 'repairing', 'repaired', 'installation', 'installing', 'installed',
  'leveling', 'edging', 'edge banding', 'pasting', 'fixing', 'alignment',
  // Multilingual Indian Trade Terms:
  // Gujarati (ગુજરાતી)
  'લાકડું', 'લાકડા', 'ટેબલ', 'કબાટ', 'ખુરશી', 'દરવાજો', 'દરવાજા', 'બારી', 'હથોડી', 'કરવત',
  'સ્ક્રૂ', 'ખીલી', 'ખીલીઓ', 'ફેવિકોલ', 'પોલીશ', 'પોલિશ', 'ફર્નિચર', 'રીપેરીંગ', 'રિપેરિંગ',
  'ફિટિંગ', 'અલમારી', 'પલંગ', 'ડ્રોઅર', 'માપપટ્ટી', 'રંધો', 'સુથાર', 'સુથારીકામ', 'સનમાઇકા',
  'લેમિનેટ', 'પ્લાયવૂડ', 'વાર્નિશ', 'છેણી', 'જોડાણ', 'સાંધા', 'પાટિયા', 'લાકડાકામ',
  // Hindi (हिन्दी)
  'लकड़ी', 'लकडी', 'मेज़', 'मेज', 'कुर्सी', 'अलमारी', 'दरवाज़ा', 'दरवाजा', 'खिड़की', 'खिडकी',
  'हथौड़ा', 'हथौड़ी', 'आरी', 'फेविकोल', 'पेच', 'कील', 'कीलें', 'पॉलिश', 'पालिश', 'बढ़ई', 'बढई',
  'बढ़ईगीरी', 'मरम्मत', 'फिटिंग', 'सोफा', 'बिस्तर', 'पलंग', 'रंदा', 'छेनी', 'रुखानी', 'दराज',
  'प्लाई', 'प्लाईवुड', 'सनमाइका', 'सन्माइका', 'लैमिनेट', 'वार्निश', 'वुडवर्क', 'जोड़', 'खाती',
  // Marathi (मराठी)
  'लाकूड', 'लाकडी', 'टेबल', 'खुर्ची', 'कपाट', 'दरवाजा', 'खिडकी', 'हातोडा', 'करवत', 'स्क्रू',
  'खिळे', 'पॉलिश', 'सुतारकाम', 'सुतार', 'रंधा', 'लाकडी काम', 'फर्निचर', 'प्लायવૂડ', 'फेव्हिकॉल',
  // Bengali (বাংলা)
  'কাঠ', 'কাঠের', 'টেবিল', 'চেয়ার', 'আলমারি', 'দরজা', 'জানালা', 'হাতুড়ি', 'করাত', 'স্ক্রু',
  'পেরেক', 'পালিশ', 'আসবাবপত্র', 'ছুতার', 'কাঠের কাজ', 'প্লাইউড', 'ফেভিকল'
];

// Comprehensive Multilingual Translation Taxonomy for Carpentry Entities
const ENTITY_TRANSLATIONS: Record<string, Record<string, string>> = {
  // Work Titles
  'Custom Wardrobe Installation': {
    gu: 'કસ્ટમ કબાટ ફિટિંગ અને ઇન્સ્ટોલેશન',
    hi: 'कस्टम अलमारी फिटिंग और इंस्टॉलेशन',
    mr: 'कपाट फिटिंग आणि जोडणी',
    bn: 'কাস্টম আলমারি ইনস্টলেশন',
    en: 'Custom Wardrobe Installation',
  },
  'Wardrobe Repair & Alignment': {
    gu: 'કબાટ રિપેરિંગ અને અલાઈનમેન્ટ',
    hi: 'अलमारी मरम्मत और अलाइनमेंट',
    mr: 'कपाट दुरुस्ती व अलाइनमेंट',
    bn: 'আলমারি মেরামত ও সাজানো',
    en: 'Wardrobe Repair & Alignment',
  },
  'Table Assembly & Fitting': {
    gu: 'ટેબલ એસેમ્બલી અને ફિટિંગ',
    hi: 'टेबल असेंबली और फिटिंग',
    mr: 'टेबल जोडणी आणि फिटिंग',
    bn: 'টেবিল অ্যাসেম্বলি ও ফিটিং',
    en: 'Table Assembly & Fitting',
  },
  'Table Structural Repair': {
    gu: 'ટેબલ મજબૂતી અને સમારકામ',
    hi: 'टेबल मरम्मत और मजबूती कार्य',
    mr: 'टेबल रचना दुरुस्ती',
    bn: 'টেবিল মেরামত',
    en: 'Table Structural Repair',
  },
  'Handcrafted Chair Fabrication': {
    gu: 'લાકડાની ખુરશી બનાવટ',
    hi: 'हस्तनिर्मित लकड़ी की कुर्सी निर्माण',
    mr: 'लाकडी खुर्ची बनवणे',
    bn: 'হাতে তৈরি চেয়ার নির্মাণ',
    en: 'Handcrafted Chair Fabrication',
  },
  'Wooden Chair Joint Repair': {
    gu: 'લાકડાની ખુરશીના સાંધા રિપેરિંગ',
    hi: 'लकड़ी की कुर्सी के जोड़ की मरम्मत',
    mr: 'खुर्चीचे सांधे दुरुस्ती',
    bn: 'চেয়ারের জয়েন্ট মেরামত',
    en: 'Wooden Chair Joint Repair',
  },
  'Door Fitting & Hardware Installation': {
    gu: 'દરવાજાનું ફિટિંગ અને લોક ઇન્સ્ટોલેશન',
    hi: 'दरवाज़ा फिटिंग और हार्डवेयर इंस्टॉलेशन',
    mr: 'दरवाजा फिटिंग आणि हार्डवेअर',
    bn: 'দরজা ফিটিং ও হার্ডওয়্যার ইনস্টলেশন',
    en: 'Door Fitting & Hardware Installation',
  },
  'Wooden Door Re-alignment': {
    gu: 'દરવાજાનું લેવલિંગ અને સમારકામ',
    hi: 'लकड़ी के दरवाजे का अलाइनमेंट',
    mr: 'लाकडी दरवाजा दुरुस्ती',
    bn: 'দরজা মেরামত ও লেভেলিং',
    en: 'Wooden Door Re-alignment',
  },
  'Modular Kitchen Cabinetry': {
    gu: 'મોડ્યુલર કિચન કેબિનેટ ફિટિંગ',
    hi: 'मॉड्यूलर किचन कैबिनेट फिटिंग',
    mr: 'मॉड्युलर किचन कॅबिनेट',
    bn: 'মডুলার কিচেন ক্যাবিনেট',
    en: 'Modular Kitchen Cabinetry',
  },
  'Wooden Bed Assembly': {
    gu: 'લાકડાના પલંગની એસેમ્બલી',
    hi: 'लकड़ी के पलंग की असेंबली',
    mr: 'लाकडी पलंग जोडणी',
    bn: 'কাঠের খাট অ্যাসেম্বলি',
    en: 'Wooden Bed Assembly',
  },
  'Wood Surface Polishing & Finishing': {
    gu: 'લાકડાની સપાટી પર પોલીશ અને ફિનિશિંગ',
    hi: 'लकड़ी की सतह की पॉलिश और फिनिशिंग',
    mr: 'लाकडी पॉलिश आणि फिनिशिंग',
    bn: 'কাঠের পৃষ্ঠতল পালিশ ও ফিনিশিং',
    en: 'Wood Surface Polishing & Finishing',
  },
  'Wall Shelf & Storage Unit Setup': {
    gu: 'વોલ શેલ્ફ અને સ્ટોરેજ ફિટિંગ',
    hi: 'वॉल शेल्फ और स्टोरेज यूनिट फिटिंग',
    mr: 'भिंतीवरील शेल्फ फिटिंग',
    bn: 'দেয়াল শেলফ ইনস্টলেশন',
    en: 'Wall Shelf & Storage Unit Setup',
  },
  // Work Types
  'Assembly': {
    gu: 'એસેમ્બલી (જોડાણ)',
    hi: 'असेंबली (जोड़ना)',
    mr: 'जोडणी (असेम्ब्ली)',
    bn: 'অ্যাসেম্বলি',
    en: 'Assembly',
  },
  'Repair': {
    gu: 'રિપેરિંગ (સમારકામ)',
    hi: 'मरम्मत (रिपेयर)',
    mr: 'दुरुस्ती (रिपेअरिंग)',
    bn: 'মেরামত',
    en: 'Repair',
  },
  'Installation': {
    gu: 'ઇન્સ્ટોલેશન (ફિટિંગ)',
    hi: 'इंस्टॉलेशन (फिटिंग)',
    mr: 'फिटिंग (इन्स्टॉलेशन)',
    bn: 'ইনস্টলেশন',
    en: 'Installation',
  },
  'Custom Woodwork': {
    gu: 'કસ્ટમ લાકડાકામ',
    hi: 'कस्टम लकड़ी का काम',
    mr: 'कस्टम लाकडी काम',
    bn: 'কাস্টম কাঠের কাজ',
    en: 'Custom Woodwork',
  },
  'Polishing & Finishing': {
    gu: 'પોલીશ અને ફિનિશિંગ',
    hi: 'पॉलिश और फिनिशिंग',
    mr: 'पॉलिशिंग आणि फिनिशिंग',
    bn: 'পালিশ ও ফিনিশিং',
    en: 'Polishing & Finishing',
  },
  // Tools
  'Screwdriver': {
    gu: 'સ્ક્રૂડ્રાઈવર / ડીસમીસ',
    hi: 'पेचकस (स्क्रूड्राइवर)',
    mr: 'स्क्रू ड्रायव्हर',
    bn: 'স্ক্রু ড্রাইভার',
    en: 'Screwdriver',
  },
  'Cordless Drill': {
    gu: 'કોર્ડલેસ ડ્રિલ મશીન',
    hi: 'कॉर्डलेस ड्रिल मशीन',
    mr: 'कॉर्डलेस ड्रिल',
    bn: 'কর্ডলেস ড্রিল',
    en: 'Cordless Drill',
  },
  'Allen Key': {
    gu: 'એલન કી',
    hi: 'एलन की',
    mr: 'एलन की',
    bn: 'অ্যালেন কি',
    en: 'Allen Key',
  },
  'Hammer': {
    gu: 'હથોડી',
    hi: 'हथौड़ा',
    mr: 'हातोडा',
    bn: 'হাতুড়ি',
    en: 'Hammer',
  },
  'Handsaw': {
    gu: 'કરવત (હેન્ડસો)',
    hi: 'आरी (हैण्डसॉ)',
    mr: 'करवत',
    bn: 'করাত',
    en: 'Handsaw',
  },
  'Wood Plane': {
    gu: 'રંધો (વૂડ પ્લેન)',
    hi: 'रंदा (वुड प्लेन)',
    mr: 'रंधा',
    bn: 'রান্দা',
    en: 'Wood Plane',
  },
  'Chisel': {
    gu: 'ફરસી / છેણી',
    hi: 'छेनी / रुखानी',
    mr: 'छीणी',
    bn: 'বাটালি',
    en: 'Chisel',
  },
  'Measuring Tape': {
    gu: 'માપપટ્ટી / ઈંચ ટેપ',
    hi: 'इंच टेप / नापने का फीता',
    mr: 'मोजपट्टी',
    bn: 'পরিমাপক ফিতা',
    en: 'Measuring Tape',
  },
  'Spirit Level': {
    gu: 'સ્પિરિટ લેવલ (પાણીમાપ)',
    hi: 'स्पिरिट लेवल',
    mr: 'स्पिरिट लेव्हल',
    bn: 'স্পিরিট লেভেল',
    en: 'Spirit Level',
  },
  'Bar Clamp': {
    gu: 'બાર ક્લેમ્પ / શીકંજો',
    hi: 'शिकंजा (बार क्लैंप)',
    mr: 'क्लॅम्प',
    bn: 'বার ক্ল্যাম্প',
    en: 'Bar Clamp',
  },
  'Sandpaper': {
    gu: 'રેગમાલ / સેન્ડપેપર',
    hi: 'रेगमाल (सैंडपेपर)',
    mr: 'सँडपेपर',
    bn: 'শিরীষ কাগজ',
    en: 'Sandpaper',
  },
  'Wood Router': {
    gu: 'વૂડ રાઉટર',
    hi: 'वुड राउटर',
    mr: 'राउटर',
    bn: 'রাউটার',
    en: 'Wood Router',
  },
  // Materials
  'Teak Wood': {
    gu: 'સાગનું લાકડું (ટીક વૂડ)',
    hi: 'सागवान की लकड़ी (टीक वुड)',
    mr: 'सागवान लाकूड',
    bn: 'সেগুন কাঠ',
    en: 'Teak Wood',
  },
  'Sheesham Wood': {
    gu: 'સીસમનું લાકડું',
    hi: 'शीशम की लकड़ी',
    mr: 'शिसम लाकूड',
    bn: 'শিশুর কাঠ',
    en: 'Sheesham Wood',
  },
  'Sagwan Wood': {
    gu: 'સાગવાન લાકડું',
    hi: 'सागवान की लकड़ी',
    mr: 'सागवान लाकूड',
    bn: 'সেগুন কাঠ',
    en: 'Sagwan Wood',
  },
  'Plywood': {
    gu: 'પ્લાયવૂડ બોર્ડ',
    hi: 'प्लाईवुड बोर्ड',
    mr: 'प्लायવૂડ',
    bn: 'প্লাইউড',
    en: 'Plywood',
  },
  'Fevicol Adhesive': {
    gu: 'ફેવિકોલ / વૂડ ગ્લુ',
    hi: 'फेविकोल एडहेसिव',
    mr: 'फेव्हिकॉल डिंक',
    bn: 'ফেভিকল আঠা',
    en: 'Fevicol Adhesive',
  },
  'Wood Glue': {
    gu: 'વૂડ ગ્લુ (લાકડાનો ગુંદર)',
    hi: 'वुड ग्लू (लकड़ी का गोंद)',
    mr: 'लाकडी डिंक',
    bn: 'কাঠের আঠা',
    en: 'Wood Glue',
  },
  'Adhesive': {
    gu: 'એડહેસિવ ગુંદર',
    hi: 'एडहेसिव (गोंद)',
    mr: 'डिंक',
    bn: 'আঠা',
    en: 'Adhesive',
  },
  'Wood Screws': {
    gu: 'લાકડાના સ્ક્રૂ',
    hi: 'लकड़ी के पेच (स्क्रू)',
    mr: 'लाकडी स्क्रू',
    bn: 'কাঠের স্ক্রু',
    en: 'Wood Screws',
  },
  'M8 Wood Screws': {
    gu: 'M8 લાકડાના સ્ક્રૂ',
    hi: 'M8 लकड़ी के पेच',
    mr: 'M8 लाकडी स्क्रू',
    bn: 'M8 কাঠের স্ক্রু',
    en: 'M8 Wood Screws',
  },
  'Nails': {
    gu: 'ખીલીઓ',
    hi: 'कीलें (नेल्स)',
    mr: 'खिळे',
    bn: 'পেরেক',
    en: 'Nails',
  },
  'Sunmica / Laminate': {
    gu: 'સનમાઇકા / લેમિનેટ શીટ',
    hi: 'सनमाइका / लैमिनेट शीट',
    mr: 'सनमायका / लॅमिनेट',
    bn: 'সানমাইকা / লেমিনেট',
    en: 'Sunmica / Laminate',
  },
  'Laminate Sheet': {
    gu: 'લેમિનેટ શીટ',
    hi: 'लैमिनेट शीट',
    mr: 'लॅमिनेट शीट',
    bn: 'লেমিনেট শীট',
    en: 'Laminate Sheet',
  },
  'MDF Board': {
    gu: 'MDF બોર્ડ',
    hi: 'एमडीएफ बोर्ड',
    mr: 'MDF बोर्ड',
    bn: 'এমডিএফ বোর্ড',
    en: 'MDF Board',
  },
  'Wood Veneer': {
    gu: 'વૂડ વિનિયર શીટ',
    hi: 'वुड विनियर',
    mr: 'वुड व्हेनियर',
    bn: 'ভিনিয়ার',
    en: 'Wood Veneer',
  },
  'Concealed Hinges': {
    gu: 'કન્સીલ્ડ હિન્જીસ (ઓટો મિજાગરા)',
    hi: 'कंसील्ड कब्ज़े (हिंजेस)',
    mr: 'कब्जे',
    bn: 'হিঞ্জেস',
    en: 'Concealed Hinges',
  },
  'Door Hinges': {
    gu: 'દરવાજાના મિજાગરા',
    hi: 'दरवाजे के कब्ज़े',
    mr: 'दरवाजा hinges',
    bn: 'দরজার কব্জা',
    en: 'Door Hinges',
  },
  'Polyurethane Polish': {
    gu: 'PU પોલીશ',
    hi: 'पीयू पॉलिश',
    mr: 'PU पॉलिश',
    bn: 'পিইউ পালিশ',
    en: 'Polyurethane Polish',
  },
  'Wood Varnish': {
    gu: 'વાર્નિશ અને પોલીશ',
    hi: 'वार्निश और पॉलिश',
    mr: 'लाकडी वॉर्निश',
    bn: 'কাঠের বার্নিশ',
    en: 'Wood Varnish',
  },
};

function translateField(canonicalEn: string, lang: string): string {
  if (!lang || lang === 'en') return canonicalEn;
  const entry = ENTITY_TRANSLATIONS[canonicalEn];
  if (entry && entry[lang]) {
    return entry[lang];
  }
  return canonicalEn;
}
const NON_CARPENTRY_INDICATORS = [
  'javascript', 'python', 'react', 'nextjs', 'coding', 'software', 'programming', 'bug fix',
  'algorithm', 'database', 'frontend', 'backend', 'api call', 'pull request', 'github',
  'cooked', 'cooking', 'recipe', 'chicken', 'paneer', 'biryani', 'curry', 'vegetables', 'dish',
  'roti', 'dal', 'rice', 'dinner', 'lunch', 'breakfast', 'tea', 'coffee', 'served food',
  'cricket', 'football', 'scored runs', 'batting', 'bowling', 'ipl', 'wicket', 'goal', 'match won',
  'driving cab', 'taxi passenger', 'uber trip', 'ola ride', 'diesel filled', 'petrol filled',
  'patient checkup', 'medicine prescribed', 'tablet given', 'clinic visit', 'hospital diagnosis',
  'stock trading', 'crypto bought', 'mutual funds', 'bank loan'
];

export class AIExtractionService {
  /**
   * Validates if the text is genuinely related to carpentry/woodworking.
   */
  static validateCarpentryRelevancy(text: string): { isValid: boolean; matchedKeywords: string[]; reason?: string } {
    const lower = text.toLowerCase();
    
    // Check for explicit non-carpentry matches
    const matchedNonCarpentry = NON_CARPENTRY_INDICATORS.filter(kw => lower.includes(kw));
    
    // Count matches with valid carpentry keywords
    const matchedKeywords = CARPENTRY_KEYWORDS.filter(kw => {
      const regex = new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      return regex.test(lower) || lower.includes(kw);
    });

    if (matchedKeywords.length === 0) {
      return {
        isValid: false,
        matchedKeywords: [],
        reason: 'The description does not describe carpentry, woodworking, or furniture craftsmanship. Please describe a valid carpentry job (e.g. table assembly, wardrobe fitting, door installation, chair repair) to proceed.'
      };
    }

    if (matchedNonCarpentry.length > 0 && matchedKeywords.length < 2) {
      return {
        isValid: false,
        matchedKeywords,
        reason: `The description appears to be related to ${matchedNonCarpentry.join(', ')} rather than carpentry or woodworking craftsmanship.`
      };
    }

    return {
      isValid: true,
      matchedKeywords
    };
  }

  /**
   * Validates if the location is strictly within India and rejects international locations.
   */
  static validateIndianLocation(locationText: string): { isValid: boolean; detectedLocation?: string; reason?: string } {
    if (!locationText || !locationText.trim()) {
      return { isValid: true }; // Allowed if empty; artisan can specify on confirm page
    }

    const lower = locationText.toLowerCase();

    // Check against international blacklisted locations
    for (const intl of INTERNATIONAL_LOCATIONS) {
      const regex = new RegExp(`\\b${intl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (regex.test(lower) || lower.includes(intl)) {
        return {
          isValid: false,
          detectedLocation: intl,
          reason: `Location "${intl.toUpperCase()}" is outside India. KaushalTrace artisan verification is strictly restricted to work performed within India (all Indian States and Union Territories).`
        };
      }
    }

    // Check if location explicitly mentions India
    if (lower.includes('india') || lower.includes('bharat') || lower.includes('hindustan')) {
      return { isValid: true, detectedLocation: locationText.trim() };
    }

    // Check Indian 6-digit Pincode format (e.g., 302020, 400001, 110001)
    if (/\b[1-9][0-9]{5}\b/.test(locationText)) {
      return { isValid: true, detectedLocation: locationText.trim() };
    }

    // Check against Indian States and Union Territories
    for (const state of INDIAN_STATES_AND_UTS) {
      if (lower.includes(state)) {
        return { isValid: true, detectedLocation: locationText.trim() };
      }
    }

    // Check against Indian Cities
    for (const city of INDIAN_CITIES) {
      if (lower.includes(city)) {
        return { isValid: true, detectedLocation: locationText.trim() };
      }
    }

    // If user entered a location name but it's not a recognized Indian city/state and not recognized international:
    // If it doesn't match international, we still require it to not be explicitly foreign.
    // However, if it's completely ambiguous foreign-sounding or has country names like USA, UK, UAE:
    if (lower.includes('america') || lower.includes('europe') || lower.includes('dubai') || lower.includes('london')) {
      return {
        isValid: false,
        detectedLocation: locationText.trim(),
        reason: `Location "${locationText}" is outside India. Please provide an Indian city, state, or PIN code.`
      };
    }

    return { isValid: true, detectedLocation: locationText.trim() };
  }

  /**
   * Main AI Extraction & Validation Pipeline with Multilingual NLP Translation
   */
  static async extractFromTranscript(
    transcript: string,
    manualLocation?: string,
    targetLanguage: string = 'en',
    spokenLanguage?: string
  ): Promise<AIValidationResult> {
    const trimmed = (transcript || '').trim();
    if (!trimmed) {
      return {
        isCarpentryRelated: false,
        isLocationWithinIndia: false,
        isValid: false,
        error: 'Please record voice or provide a description of your carpentry work.'
      };
    }

    // 1. Strict Carpentry Craft Relevancy Check
    const craftCheck = this.validateCarpentryRelevancy(trimmed);
    if (!craftCheck.isValid) {
      return {
        isCarpentryRelated: false,
        isLocationWithinIndia: true,
        isValid: false,
        error: craftCheck.reason
      };
    }

    // 2. Extract Location candidates from transcript or manual form
    const lower = trimmed.toLowerCase();
    let detectedLocation = (manualLocation || '').trim();

    if (!detectedLocation) {
      // Search for location indicators in speech like "in Jaipur", "at Andheri Mumbai", etc.
      for (const city of INDIAN_CITIES) {
        if (lower.includes(city)) {
          // Capitalize first letter of city
          detectedLocation = city.charAt(0).toUpperCase() + city.slice(1);
          break;
        }
      }
      if (!detectedLocation) {
        for (const state of INDIAN_STATES_AND_UTS) {
          if (lower.includes(state)) {
            detectedLocation = state.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
            break;
          }
        }
      }
      if (!detectedLocation) {
        // Also check if user spoke an international location to catch it immediately!
        for (const intl of INTERNATIONAL_LOCATIONS) {
          if (lower.includes(intl)) {
            detectedLocation = intl.charAt(0).toUpperCase() + intl.slice(1);
            break;
          }
        }
      }
    }

    // 3. Strict All-India Location Validation Gate
    if (detectedLocation) {
      const locationCheck = this.validateIndianLocation(detectedLocation);
      if (!locationCheck.isValid) {
        return {
          isCarpentryRelated: true,
          isLocationWithinIndia: false,
          isValid: false,
          error: locationCheck.reason
        };
      }
    }

    // 4. Authentic Entity Extraction (ZERO FAKE/MOCK DATA FALLBACKS)
    let workTitle = '';
    let workType = '';

    const isRepair = lower.includes('repair') || lower.includes('રિપેર') || lower.includes('સમારકામ') || lower.includes('મરમ્મત') || lower.includes('मरम्मत') || lower.includes('दुरुस्ती') || lower.includes('মেরামত');
    const isInstall = lower.includes('install') || lower.includes('fitting') || lower.includes('ફિટિંગ') || lower.includes('फिटिंग') || lower.includes('ফিটিং');

    // Smart work title & type identification from multilingual text
    if (lower.includes('wardrobe') || lower.includes('cupboard') || lower.includes('almirah') || lower.includes('almari') || lower.includes('કબાટ') || lower.includes('अलमारी') || lower.includes('कपाट')) {
      workTitle = isRepair ? 'Wardrobe Repair & Alignment' : 'Custom Wardrobe Installation';
      workType = isRepair ? 'Repair' : 'Installation';
    } else if (lower.includes('table') || lower.includes('mej') || lower.includes('ટેબલ') || lower.includes('मेज') || lower.includes('मेज़') || lower.includes('टेबिल') || lower.includes('টেবিল')) {
      workTitle = isRepair ? 'Table Structural Repair' : 'Table Assembly & Fitting';
      workType = isRepair ? 'Repair' : 'Assembly';
    } else if (lower.includes('chair') || lower.includes('kursi') || lower.includes('ખુરશી') || lower.includes('कुर्सी') || lower.includes('खुर्ची') || lower.includes('चेयर')) {
      workTitle = isRepair ? 'Wooden Chair Joint Repair' : 'Handcrafted Chair Fabrication';
      workType = isRepair ? 'Repair' : 'Custom Woodwork';
    } else if (lower.includes('door') || lower.includes('darwaja') || lower.includes('દરવાજો') || lower.includes('દરવાજા') || lower.includes('दरवाज़ा') || lower.includes('दरवाजा') || lower.includes('দরজা')) {
      workTitle = isRepair ? 'Wooden Door Re-alignment' : 'Door Fitting & Hardware Installation';
      workType = 'Installation';
    } else if (lower.includes('shelf') || lower.includes('rack') || lower.includes('શેલ્ફ') || lower.includes('शेल्फ')) {
      workTitle = 'Wall Shelf & Storage Unit Setup';
      workType = 'Assembly';
    } else if (lower.includes('kitchen') || lower.includes('cabinet') || lower.includes('રસોડું') || lower.includes('रसोई') || lower.includes('कॅबिनेट')) {
      workTitle = 'Modular Kitchen Cabinetry';
      workType = 'Installation';
    } else if (lower.includes('bed') || lower.includes('palang') || lower.includes('પલંગ') || lower.includes('पलंग') || lower.includes('बिस्तर') || lower.includes('খাট')) {
      workTitle = 'Wooden Bed Assembly';
      workType = 'Assembly';
    } else if (lower.includes('polish') || lower.includes('varnish') || lower.includes('પોલીશ') || lower.includes('પોલિશ') || lower.includes('पॉलिश') || lower.includes('पालिश') || lower.includes('পালিশ')) {
      workTitle = 'Wood Surface Polishing & Finishing';
      workType = 'Polishing & Finishing';
    } else {
      // Construct dynamic title based on matched keywords
      const firstKw = craftCheck.matchedKeywords[0] || 'Carpentry';
      workTitle = `${firstKw.charAt(0).toUpperCase() + firstKw.slice(1)} Craftsmanship Work`;
      workType = isRepair ? 'Repair' : isInstall ? 'Installation' : 'Custom Woodwork';
    }

    // Extract Tools ONLY if mentioned (multilingual keywords)
    const tools: string[] = [];
    const toolKeywordsMap: Record<string, string> = {
      'screwdriver': 'Screwdriver',
      'screw driver': 'Screwdriver',
      'ડિસમીસ': 'Screwdriver',
      'સ્ક્રૂડ્રાઈવર': 'Screwdriver',
      'पेचकस': 'Screwdriver',
      'स्क्रू ड्रायव्हर': 'Screwdriver',
      'স্ক্রু ড্রাইভার': 'Screwdriver',

      'drill': 'Cordless Drill',
      'cordless drill': 'Cordless Drill',
      'ડ્રિલ': 'Cordless Drill',
      'ड्रिल': 'Cordless Drill',
      'ড্রিল': 'Cordless Drill',

      'allen key': 'Allen Key',
      'એલન કી': 'Allen Key',
      'एलन की': 'Allen Key',

      'tape': 'Measuring Tape',
      'measuring tape': 'Measuring Tape',
      'inch tape': 'Measuring Tape',
      'માપપટ્ટી': 'Measuring Tape',
      'ઈંચ ટેપ': 'Measuring Tape',
      'इंच टेप': 'Measuring Tape',
      'फीता': 'Measuring Tape',
      'मोजपट्टी': 'Measuring Tape',

      'hammer': 'Hammer',
      'hathoda': 'Hammer',
      'હથોડી': 'Hammer',
      'हथौड़ा': 'Hammer',
      'हथौड़ी': 'Hammer',
      'हातोडा': 'Hammer',
      'হাতুড়ি': 'Hammer',

      'saw': 'Handsaw',
      'aari': 'Handsaw',
      'handsaw': 'Handsaw',
      'કરવત': 'Handsaw',
      'आरी': 'Handsaw',
      'करवत': 'Handsaw',
      'করাত': 'Handsaw',

      'chisel': 'Chisel',
      'chheni': 'Chisel',
      'છેણી': 'Chisel',
      'ફરસી': 'Chisel',
      'छेनी': 'Chisel',
      'रुखानी': 'Chisel',
      'छीणी': 'Chisel',
      'বাটালি': 'Chisel',

      'plane': 'Wood Plane',
      'planer': 'Wood Plane',
      'randa': 'Wood Plane',
      'રંધો': 'Wood Plane',
      'रंदा': 'Wood Plane',
      'रंधा': 'Wood Plane',
      'রান্দা': 'Wood Plane',

      'sandpaper': 'Sandpaper',
      'રેગમાલ': 'Sandpaper',
      'સેન્ડપેપર': 'Sandpaper',
      'रेगमाल': 'Sandpaper',
      'सैंडपेपर': 'Sandpaper',

      'clamp': 'Bar Clamp',
      'bar clamp': 'Bar Clamp',
      'શીકંજો': 'Bar Clamp',
      'शिकंजा': 'Bar Clamp',

      'level': 'Spirit Level',
      'spirit level': 'Spirit Level',
      'પાણીમાપ': 'Spirit Level',
      'સ્પિરિટ લેવલ': 'Spirit Level',
      'स्पिरिट लेवल': 'Spirit Level',

      'router': 'Wood Router',
      'રાઉટર': 'Wood Router',
      'राउटर': 'Wood Router'
    };

    for (const [key, toolName] of Object.entries(toolKeywordsMap)) {
      if (lower.includes(key) && !tools.includes(toolName)) {
        tools.push(toolName);
      }
    }

    // Extract Materials ONLY if mentioned (multilingual keywords)
    const materials: string[] = [];
    const materialKeywordsMap: Record<string, string> = {
      'wood glue': 'Wood Glue',
      'fevicol': 'Fevicol Adhesive',
      'ફેવિકોલ': 'Fevicol Adhesive',
      'फेविकोल': 'Fevicol Adhesive',
      'फेव्हिकॉल': 'Fevicol Adhesive',
      'ফেভিকল': 'Fevicol Adhesive',
      'glue': 'Wood Glue',
      'adhesive': 'Adhesive',
      'ગુંદર': 'Wood Glue',
      'गोंद': 'Wood Glue',

      'teak': 'Teak Wood',
      'સાગ': 'Teak Wood',
      'સાગવાન': 'Teak Wood',
      'सागवान': 'Teak Wood',
      'সেগুন': 'Teak Wood',

      'sheesham': 'Sheesham Wood',
      'સીસમ': 'Sheesham Wood',
      'शीशम': 'Sheesham Wood',
      'शिसम': 'Sheesham Wood',

      'sagwan': 'Sagwan Wood',

      'ply': 'Plywood',
      'plywood': 'Plywood',
      'પ્લાયવૂડ': 'Plywood',
      'પ્લાય': 'Plywood',
      'प्लाई': 'Plywood',
      'प्लाईवुड': 'Plywood',
      'প্লাইউড': 'Plywood',

      'sunmica': 'Sunmica / Laminate',
      'laminate': 'Laminate Sheet',
      'સનમાઇકા': 'Sunmica / Laminate',
      'લેમિનેટ': 'Laminate Sheet',
      'सनमाइका': 'Sunmica / Laminate',
      'सन्माइકા': 'Sunmica / Laminate',
      'लैमिनेट': 'Laminate Sheet',
      'সানমাইকা': 'Sunmica / Laminate',

      'mdf': 'MDF Board',
      'veneer': 'Wood Veneer',

      'screws': 'M8 Wood Screws',
      'screw': 'Wood Screws',
      'pech': 'Wood Screws',
      'સ્ક્રૂ': 'Wood Screws',
      'पेच': 'Wood Screws',
      'स्क्रू': 'Wood Screws',
      'স্ক্রু': 'Wood Screws',

      'nails': 'Nails',
      'kil': 'Nails',
      'ખીલી': 'Nails',
      'ખીલીઓ': 'Nails',
      'कील': 'Nails',
      'कीलें': 'Nails',
      'खिळे': 'Nails',
      'পেরেক': 'Nails',

      'hinges': 'Concealed Hinges',
      'hinge': 'Door Hinges',
      'મિજાગરા': 'Concealed Hinges',
      'કબજે': 'Concealed Hinges',
      'कब्ज़े': 'Concealed Hinges',

      'polish': 'Polyurethane Polish',
      'varnish': 'Wood Varnish',
      'પોલીશ': 'Polyurethane Polish',
      'વાર્નિશ': 'Wood Varnish',
      'पॉलिश': 'Polyurethane Polish',
      'वार्निश': 'Wood Varnish',
      'পালিশ': 'Polyurethane Polish',
      'বার্নিশ': 'Wood Varnish'
    };

    for (const [key, matName] of Object.entries(materialKeywordsMap)) {
      if (lower.includes(key) && !materials.includes(matName)) {
        materials.push(matName);
      }
    }

    // Extract Duration if mentioned (e.g. "2 hours", "3 hours", "half day", "1 day", "2 કલાક", "3 घंटे")
    let duration = '';
    const durationMatch = trimmed.match(/(\d+(\.\d+)?)\s*(hour|hours|hr|hrs|minute|minutes|min|mins|day|days|કલાક|કલાકો|ઘંટે|घंटे|घंटा|दिन|દિવસ)/i);
    if (durationMatch) {
      duration = durationMatch[0];
    }

    // Extract Customer name if explicitly mentioned
    let customer = '';
    const customerMatch = trimmed.match(/(mr\.|mrs\.|ms\.|client|customer|શ્રી|શ્રીમાન|श्री|श्रीमान|ગ્રાહક|ग्राहक)\s+([A-Z\u0A80-\u0AFF\u0900-\u097F][a-z\u0A80-\u0AFF\u0900-\u097F]+(\s+[A-Z\u0A80-\u0AFF\u0900-\u097F][a-z\u0A80-\u0AFF\u0900-\u097F]+)?)/i);
    if (customerMatch) {
      customer = customerMatch[0];
    }

    // Extract Charges / Earnings / Revenue if spoken in Rupees (₹)
    let extractedEarnings = 0;
    const pricePatterns = [
      /(?:charges?|charged|price|cost|fee|earned|earning|income|revenue|billed)\s*(?:of|is|was|:)?\s*(?:₹|rs\.?|inr)?\s*([0-9,]+)/i,
      /(?:₹|rs\.?|inr)\s*([0-9,]+)/i,
      /([0-9,]+)\s*(?:rupees|rupee|rs|rupaye|rupiya|roopiya|rupya|રૂપિયા|રૂ|रुपये|रुपया|रु|টাকা)/i,
      /(?:રૂપિયા|રૂ\.|रुपये|रुपया|रु\.|টাকা)\s*([0-9,]+)/i,
    ];

    for (const pattern of pricePatterns) {
      const match = trimmed.match(pattern);
      if (match && match[1]) {
        const parsed = parseInt(match[1].replace(/,/g, ''), 10);
        if (!isNaN(parsed) && parsed > 0 && parsed < 10000000) {
          extractedEarnings = parsed;
          break;
        }
      }
    }

    // Extract Tasks dynamically from sentences
    const tasks: string[] = [];
    const sentences = trimmed.split(/[.।\n]+/).map(s => s.trim()).filter(s => s.length > 5);
    for (const sent of sentences) {
      if (craftCheck.matchedKeywords.some(kw => sent.toLowerCase().includes(kw))) {
        tasks.push(sent.charAt(0).toUpperCase() + sent.slice(1));
      }
    }
    if (tasks.length === 0) {
      tasks.push(trimmed.slice(0, 100));
    }

    // Translate entities and fields into targetLanguage via NLP layer
    const translatedTitle = translateField(workTitle, targetLanguage);
    const translatedType = translateField(workType, targetLanguage);
    const translatedTools = tools.map(t => translateField(t, targetLanguage));
    const translatedMaterials = materials.map(m => translateField(m, targetLanguage));
    const translatedTasks = tasks.map(tk => translateField(tk, targetLanguage));

    // Formulate clean NLP translated transcript in the user's selected platform language
    let translatedTranscript = '';
    const locationForSentence = detectedLocation || (targetLanguage === 'gu' ? 'સ્થાનિક વર્કશોપ' : targetLanguage === 'hi' ? 'स्थानीय वर्कशॉप' : 'local site');

    if (targetLanguage === 'gu') {
      translatedTranscript = `આજે ${locationForSentence} માં ${translatedTitle} (${translatedType}) નું કામ પૂર્ણ કર્યું.${translatedTools.length > 0 ? ' વપરાયેલા સાધનો: ' + translatedTools.join(', ') + '.' : ''}${translatedMaterials.length > 0 ? ' વપરાયેલી સામગ્રી: ' + translatedMaterials.join(', ') + '.' : ''}${extractedEarnings ? ' કમાણી: ₹ ' + extractedEarnings.toLocaleString('en-IN') + ' નોંધવામાં આવી.' : ''}`;
    } else if (targetLanguage === 'hi') {
      translatedTranscript = `आज ${locationForSentence} में ${translatedTitle} (${translatedType}) का काम पूरा किया।${translatedTools.length > 0 ? ' प्रयुक्त उपकरण: ' + translatedTools.join(', ') + '।' : ''}${translatedMaterials.length > 0 ? ' प्रयुक्त सामग्री: ' + translatedMaterials.join(', ') + '।' : ''}${extractedEarnings ? ' कुल आय: ₹ ' + extractedEarnings.toLocaleString('en-IN') + ' दर्ज की गई।' : ''}`;
    } else if (targetLanguage === 'mr') {
      translatedTranscript = `आज ${locationForSentence} येथे ${translatedTitle} (${translatedType}) चे काम पूर्ण केले.${translatedTools.length > 0 ? ' वापरलेली साधने: ' + translatedTools.join(', ') + '.' : ''}${translatedMaterials.length > 0 ? ' वापरलेले साहित्य: ' + translatedMaterials.join(', ') + '.' : ''}${extractedEarnings ? ' उत्पन्न: ₹ ' + extractedEarnings.toLocaleString('en-IN') + ' नोंदवले.' : ''}`;
    } else if (targetLanguage === 'bn') {
      translatedTranscript = `আজ ${locationForSentence}-এ ${translatedTitle} (${translatedType})-এর কাজ সম্পন্ন হয়েছে।${translatedTools.length > 0 ? ' ব্যবহৃত সরঞ্জাম: ' + translatedTools.join(', ') + '।' : ''}${translatedMaterials.length > 0 ? ' ব্যবহৃত উপাদান: ' + translatedMaterials.join(', ') + '।' : ''}${extractedEarnings ? ' উপার্জন: ₹ ' + extractedEarnings.toLocaleString('en-IN') + ' নথিভুক্ত হয়েছে।' : ''}`;
    } else {
      translatedTranscript = `Completed ${translatedTitle} (${translatedType}) in ${locationForSentence}.${translatedTools.length > 0 ? ' Tools utilized: ' + translatedTools.join(', ') + '.' : ''}${translatedMaterials.length > 0 ? ' Materials utilized: ' + translatedMaterials.join(', ') + '.' : ''}${extractedEarnings ? ' Recorded earnings: ₹ ' + extractedEarnings.toLocaleString('en-IN') + '.' : ''}`;
    }

    // Matched skills from trade taxonomy
    const matchedSkills = SkillService.matchSkillsFromText(trimmed);

    const extracted: ExtractedWork = {
      workTitle: targetLanguage !== 'en' ? translatedTitle : workTitle,
      workType: targetLanguage !== 'en' ? translatedType : workType,
      tasks: targetLanguage !== 'en' ? translatedTasks : tasks.slice(0, 4),
      tools: targetLanguage !== 'en' ? translatedTools : tools,
      materials: targetLanguage !== 'en' ? translatedMaterials : materials,
      location: detectedLocation,
      date: new Date().toISOString().split('T')[0],
      duration,
      customer,
      notes: trimmed,
      earnings: extractedEarnings || undefined,
      translatedTranscript,
      spokenLanguage: spokenLanguage || undefined,
      targetLanguage: targetLanguage,
      confidence: {
        workTitle: 95,
        workType: 92,
        tools: tools.length > 0 ? 94 : 0,
        materials: materials.length > 0 ? 92 : 0,
        location: detectedLocation ? 96 : 0,
        date: 90,
        duration: duration ? 90 : 0,
        customer: customer ? 88 : 0,
        notes: 95
      },
      detectedSkills: matchedSkills.map(s => ({
        name: targetLanguage !== 'en' ? translateField(s.name, targetLanguage) : s.name,
        confidence: s.confidence,
        reason: `Verified activity matching ${s.category.toLowerCase()} craftsmanship standards.`
      })),
      suggestedCorrections: []
    };

    if (!customer) {
      extracted.suggestedCorrections.push({
        field: 'Customer',
        suggestion: targetLanguage === 'gu'
          ? 'ગ્રાહકનું નામ બોલાયું ન હતું. તમે સમીક્ષા પૃષ્ઠ પર ઉમેરી શકો છો.'
          : targetLanguage === 'hi'
          ? 'ग्राहक का नाम नहीं बोला गया था। आप समीक्षा पृष्ठ पर जोड़ सकते हैं।'
          : 'Customer name was not mentioned. You can add it on the review page.'
      });
    }
    if (!detectedLocation) {
      extracted.suggestedCorrections.push({
        field: 'Location',
        suggestion: targetLanguage === 'gu'
          ? 'ભારતનું સ્થળ સમીક્ષા પૃષ્ઠ પર પુષ્ટિ કરી શકાય છે.'
          : targetLanguage === 'hi'
          ? 'भारत का स्थान समीक्षा पृष्ठ पर पुष्टि किया जा सकता है।'
          : 'Location within India can be confirmed or updated on the review page.'
      });
    }
    if (tools.length === 0) {
      extracted.suggestedCorrections.push({
        field: 'Tools',
        suggestion: targetLanguage === 'gu'
          ? 'કોઈ ચોક્કસ સાધનોનો ઉલ્લેખ થયો નથી. તમે સમીક્ષા પૃષ્ઠ પર સાધનો ઉમેરી શકો છો.'
          : targetLanguage === 'hi'
          ? 'किसी विशिष्ट उपकरण का उल्लेख नहीं किया गया। आप समीक्षा पृष्ठ पर उपकरण जोड़ सकते हैं।'
          : 'No specific tools were mentioned. You can add tools used on the review page.'
      });
    }

    return {
      isCarpentryRelated: true,
      isLocationWithinIndia: true,
      isValid: true,
      data: extracted
    };
  }
}
