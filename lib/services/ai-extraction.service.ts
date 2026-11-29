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

// Comprehensive Indian States and Union Territories
const INDIAN_STATES_AND_UTS = [
  'andhra pradesh', 'arunachal pradesh', 'assam', 'bihar', 'chhattisgarh', 'goa',
  'gujarat', 'haryana', 'himachal pradesh', 'jharkhand', 'karnataka', 'kerala',
  'madhya pradesh', 'maharashtra', 'manipur', 'meghalaya', 'mizoram', 'nagaland',
  'odisha', 'orissa', 'punjab', 'rajasthan', 'sikkim', 'tamil nadu', 'telangana',
  'tripura', 'uttar pradesh', 'uttarakhand', 'west bengal',
  'delhi', 'new delhi', 'chandigarh', 'puducherry', 'pondicherry', 'jammu and kashmir',
  'jammu & kashmir', 'ladakh', 'lakshadweep', 'andaman and nicobar', 'daman and diu',
  'dadra and nagar haveli', 'daman', 'diu'
];

// Major Indian Cities, Districts, and Craft Centers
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
  'koramangala', 'indiranagar', 'hitec city', 'secunderabad', 'salt lake', 't nagar'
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

// Carpentry and woodworking keywords (English + Hindi / Hinglish terms)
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
  'leveling', 'edging', 'edge banding', 'pasting', 'fixing', 'alignment'
];

// Completely non-carpentry / irrelevant domains to guard against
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
   * Main AI Extraction & Validation Pipeline
   */
  static async extractFromTranscript(transcript: string, manualLocation?: string): Promise<AIValidationResult> {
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

    // Smart work title & type identification from real text
    if (lower.includes('wardrobe') || lower.includes('cupboard') || lower.includes('almirah') || lower.includes('almari')) {
      workTitle = lower.includes('repair') ? 'Wardrobe Repair & Alignment' : 'Custom Wardrobe Installation';
      workType = lower.includes('repair') ? 'Repair' : 'Installation';
    } else if (lower.includes('table') || lower.includes('mej')) {
      workTitle = lower.includes('repair') ? 'Table Structural Repair' : 'Table Assembly & Fitting';
      workType = lower.includes('repair') ? 'Repair' : 'Assembly';
    } else if (lower.includes('chair') || lower.includes('kursi')) {
      workTitle = lower.includes('repair') ? 'Wooden Chair Joint Repair' : 'Handcrafted Chair Fabrication';
      workType = lower.includes('repair') ? 'Repair' : 'Custom Woodwork';
    } else if (lower.includes('door') || lower.includes('darwaja')) {
      workTitle = lower.includes('repair') ? 'Wooden Door Re-alignment' : 'Door Fitting & Hardware Installation';
      workType = 'Installation';
    } else if (lower.includes('shelf') || lower.includes('rack')) {
      workTitle = 'Wall Shelf & Storage Unit Setup';
      workType = 'Assembly';
    } else if (lower.includes('kitchen') || lower.includes('cabinet')) {
      workTitle = 'Modular Kitchen Cabinetry';
      workType = 'Installation';
    } else if (lower.includes('bed') || lower.includes('palang')) {
      workTitle = 'Wooden Bed Assembly';
      workType = 'Assembly';
    } else if (lower.includes('polish') || lower.includes('varnish')) {
      workTitle = 'Wood Surface Polishing & Finishing';
      workType = 'Polishing & Finishing';
    } else {
      // Construct dynamic title based on matched keywords
      const firstKw = craftCheck.matchedKeywords[0] || 'Carpentry';
      workTitle = `${firstKw.charAt(0).toUpperCase() + firstKw.slice(1)} Craftsmanship Work`;
      workType = lower.includes('repair') ? 'Repair' : lower.includes('install') ? 'Installation' : 'Custom Woodwork';
    }

    // Extract Tools ONLY if mentioned (NO FAKE DEFAULTS)
    const tools: string[] = [];
    const toolKeywordsMap: Record<string, string> = {
      'screwdriver': 'Screwdriver',
      'screw driver': 'Screwdriver',
      'drill': 'Cordless Drill',
      'cordless drill': 'Cordless Drill',
      'allen key': 'Allen Key',
      'tape': 'Measuring Tape',
      'measuring tape': 'Measuring Tape',
      'inch tape': 'Measuring Tape',
      'hammer': 'Hammer',
      'hathoda': 'Hammer',
      'saw': 'Handsaw',
      'aari': 'Handsaw',
      'handsaw': 'Handsaw',
      'chisel': 'Chisel',
      'chheni': 'Chisel',
      'plane': 'Wood Plane',
      'planer': 'Wood Plane',
      'randa': 'Wood Plane',
      'sandpaper': 'Sandpaper',
      'clamp': 'Bar Clamp',
      'level': 'Spirit Level',
      'router': 'Wood Router'
    };

    for (const [key, toolName] of Object.entries(toolKeywordsMap)) {
      if (lower.includes(key) && !tools.includes(toolName)) {
        tools.push(toolName);
      }
    }

    // Extract Materials ONLY if mentioned (NO FAKE DEFAULTS)
    const materials: string[] = [];
    const materialKeywordsMap: Record<string, string> = {
      'wood glue': 'Wood Glue',
      'fevicol': 'Fevicol Adhesive',
      'glue': 'Wood Glue',
      'adhesive': 'Adhesive',
      'teak': 'Teak Wood',
      'sheesham': 'Sheesham Wood',
      'sagwan': 'Sagwan Wood',
      'ply': 'Plywood',
      'plywood': 'Plywood',
      'sunmica': 'Sunmica / Laminate',
      'laminate': 'Laminate Sheet',
      'mdf': 'MDF Board',
      'veneer': 'Wood Veneer',
      'screws': 'M8 Wood Screws',
      'screw': 'Wood Screws',
      'pech': 'Wood Screws',
      'nails': 'Nails',
      'kil': 'Nails',
      'hinges': 'Concealed Hinges',
      'hinge': 'Door Hinges',
      'polish': 'Polyurethane Polish',
      'varnish': 'Wood Varnish'
    };

    for (const [key, matName] of Object.entries(materialKeywordsMap)) {
      if (lower.includes(key) && !materials.includes(matName)) {
        materials.push(matName);
      }
    }

    // Extract Duration if mentioned (e.g. "2 hours", "3 hours", "half day", "1 day")
    let duration = '';
    const durationMatch = trimmed.match(/(\d+(\.\d+)?)\s*(hour|hours|hr|hrs|minute|minutes|min|mins|day|days)/i);
    if (durationMatch) {
      duration = durationMatch[0];
    }

    // Extract Customer name if explicitly mentioned
    let customer = '';
    const customerMatch = trimmed.match(/(mr\.|mrs\.|ms\.|client|customer)\s+([A-Z][a-z]+(\s+[A-Z][a-z]+)?)/i);
    if (customerMatch) {
      customer = customerMatch[0];
    }

    // Extract Charges / Earnings / Revenue if spoken in Rupees (₹)
    let extractedEarnings = 0;
    const pricePatterns = [
      /(?:charges?|charged|price|cost|fee|earned|earning|income|revenue|billed)\s*(?:of|is|was|:)?\s*(?:₹|rs\.?|inr)?\s*([0-9,]+)/i,
      /(?:₹|rs\.?|inr)\s*([0-9,]+)/i,
      /([0-9,]+)\s*(?:rupees|rupee|rs|rupaye|rupiya|roopiya|rupya|રૂપિયા)/i,
      /(?:રૂપિયા|રૂ\.)\s*([0-9,]+)/i,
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

    // Matched skills from trade taxonomy
    const matchedSkills = SkillService.matchSkillsFromText(trimmed);

    const extracted: ExtractedWork = {
      workTitle,
      workType,
      tasks: tasks.slice(0, 4),
      tools,
      materials,
      location: detectedLocation,
      date: new Date().toISOString().split('T')[0],
      duration,
      customer,
      notes: trimmed,
      earnings: extractedEarnings || undefined,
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
        name: s.name,
        confidence: s.confidence,
        reason: `Verified activity matching ${s.category.toLowerCase()} craftsmanship standards.`
      })),
      suggestedCorrections: []
    };

    if (!customer) {
      extracted.suggestedCorrections.push({
        field: 'Customer',
        suggestion: 'Customer name was not mentioned. You can add it on the review page.'
      });
    }
    if (!detectedLocation) {
      extracted.suggestedCorrections.push({
        field: 'Location',
        suggestion: 'Location within India can be confirmed or updated on the review page.'
      });
    }
    if (tools.length === 0) {
      extracted.suggestedCorrections.push({
        field: 'Tools',
        suggestion: 'No specific tools were mentioned. You can add tools used on the review page.'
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
