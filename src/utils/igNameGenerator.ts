import {
  CategoryId,
  DisplayFontStyleId,
  GeneratedDisplayName,
  GeneratedUsername,
  GeneratorOptions,
  ResultFilterId,
  UsernameValidationResult,
} from '../data/igNameGenConfig';

// Common Devanagari-to-Roman transliteration map so Hindi inputs produce valid @handles
const DEVANAGARI_MAP: Record<string, string> = {
  अ: 'a', आ: 'aa', इ: 'i', ई: 'ee', उ: 'u', ऊ: 'oo', ऋ: 'ri', ए: 'e', ऐ: 'ai', ओ: 'o', औ: 'au',
  क: 'k', ख: 'kh', ग: 'g', घ: 'gh', ङ: 'n',
  च: 'ch', छ: 'chh', ज: 'j', झ: 'jh', ञ: 'n',
  ट: 't', ठ: 'th', ड: 'd', ढ: 'dh', ण: 'n',
  त: 't', थ: 'th', द: 'd', ध: 'dh', न: 'n',
  प: 'p', फ: 'ph', ब: 'b', भ: 'bh', म: 'm',
  य: 'y', र: 'r', ल: 'l', व: 'v', श: 'sh', ष: 'sh', स: 's', ह: 'h',
  ळ: 'l', क़: 'q', ख़: 'kh', ग़: 'g', ज़: 'z', ड़: 'r', ढ़: 'rh', फ़: 'f',
  'ा': 'a', 'ि': 'i', 'ी': 'ee', 'ु': 'u', 'ू': 'oo', 'ृ': 'ri', 'े': 'e', 'ै': 'ai',
  'ो': 'o', 'ौ': 'au', 'ं': 'n', 'ः': 'h', 'ँ': 'n', '्': '',
  '०': '0', '१': '1', '२': '2', '३': '3', '४': '4', '५': '5', '६': '6', '७': '7', '८': '8', '९': '9',
};

const KNOWN_HINDI_WORDS: Record<string, string> = {
  राहुल: 'rahul',
  प्रिया: 'priya',
  अमन: 'aman',
  शर्मा: 'sharma',
  अर्जुन: 'arjun',
  अनन्या: 'ananya',
  वर्मा: 'verma',
  सिंह: 'singh',
  राज: 'raj',
  फोटोग्राफी: 'photography',
  फ़ैशन: 'fashion',
  फैशन: 'fashion',
  फिटनेस: 'fitness',
  ट्रैवल: 'travel',
  कुकिंग: 'cooking',
  गेमिंग: 'gaming',
  ब्यूटी: 'beauty',
  बिज़नेस: 'business',
  बिजनेस: 'business',
  म्यूजिक: 'music',
  टेक: 'tech',
  स्टाइल: 'style',
  क्रिएटर: 'creator',
};

function transliterateForUsername(input: string): string {
  const words = input.trim().split(/\s+/);
  return words
    .map((word) => {
      if (KNOWN_HINDI_WORDS[word]) return KNOWN_HINDI_WORDS[word];
      let out = '';
      for (const ch of word) {
        if (DEVANAGARI_MAP[ch] !== undefined) {
          out += DEVANAGARI_MAP[ch];
        } else {
          out += ch;
        }
      }
      return out;
    })
    .join(' ');
}

export function sanitizeHandlePart(raw: string, avoidRepeated: boolean): string {
  const roman = transliterateForUsername(raw)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  if (!avoidRepeated) return roman;
  return roman.replace(/([a-z0-9])\1{2,}/g, '$1$1');
}

export function validateInstagramUsername(raw: string): UsernameValidationResult {
  const cleaned = raw.trim().replace(/^@+/, '');
  const reasons: string[] = [];

  if (!cleaned) {
    return {
      valid: false,
      normalized: '',
      charCount: 0,
      reasons: ['Username cannot be empty.'],
    };
  }

  if (cleaned.length > 30) {
    reasons.push('Must be 30 characters or fewer.');
  }

  if (/\s/.test(cleaned)) {
    reasons.push('Spaces are not allowed in Instagram usernames.');
  }

  if (/[^a-zA-Z0-9._]/.test(cleaned)) {
    reasons.push('Only English letters (a–z), numbers (0–9), periods (.), and underscores (_) are allowed.');
  }

  if (cleaned.startsWith('.')) {
    reasons.push('Cannot begin with a period (.).');
  }

  if (cleaned.endsWith('.')) {
    reasons.push('Cannot end with a period (.).');
  }

  if (cleaned.includes('..')) {
    reasons.push('Cannot contain consecutive periods (..).');
  }

  const normalized = cleaned.toLowerCase();
  return {
    valid: reasons.length === 0,
    normalized,
    charCount: cleaned.length,
    reasons,
  };
}

// Unicode font converters applied ONLY to ASCII letters in Display Names
const SMALL_CAPS_MAP: Record<string, string> = {
  a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ғ', g: 'ɢ', h: 'ʜ', i: 'ɪ', j: 'ᴊ',
  k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ', s: 's', t: 'ᴛ',
  u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ',
};

const SCRIPT_MAP: Record<string, string> = {
  A: '𝒜', B: 'ℬ', C: '𝒞', D: '𝒟', E: 'ℰ', F: 'ℱ', G: '𝒢', H: 'ℋ', I: 'ℐ', J: '𝒥',
  K: '𝒦', L: 'ℒ', M: 'ℳ', N: '𝒩', O: '𝒪', P: '𝒫', Q: '𝒬', R: 'ℛ', S: '𝒮', T: '𝒯',
  U: '𝒰', V: '𝒱', W: '𝒲', X: '𝒳', Y: '𝒴', Z: '𝒵',
  a: '𝒶', b: '𝒷', c: '𝒸', d: '𝒹', e: 'ℯ', f: '𝒻', g: 'ℊ', h: '𝒽', i: '𝒾', j: '𝒿',
  k: '𝓀', l: '𝓁', m: '𝓂', n: '𝓃', o: 'ℴ', p: '𝓅', q: '𝓆', r: '𝓇', s: '𝓈', t: '𝓉',
  u: '𝓊', v: '𝓋', w: '𝓌', x: '𝓍', y: '𝓎', z: '𝓏',
};

function mapMathRange(ch: string, upperStart: number, lowerStart: number): string {
  const code = ch.charCodeAt(0);
  if (code >= 65 && code <= 90) return String.fromCodePoint(upperStart + (code - 65));
  if (code >= 97 && code <= 122) return String.fromCodePoint(lowerStart + (code - 97));
  return ch;
}

export function applyDisplayFontStyle(text: string, style: DisplayFontStyleId): string {
  if (style === 'clean') return text;
  let result = '';
  for (const ch of text) {
    switch (style) {
      case 'bold-sans':
        result += mapMathRange(ch, 0x1d5d4, 0x1d5ee);
        break;
      case 'italic-sans':
        result += mapMathRange(ch, 0x1d608, 0x1d622);
        break;
      case 'serif-bold':
        result += mapMathRange(ch, 0x1d400, 0x1d41a);
        break;
      case 'monospace':
        result += mapMathRange(ch, 0x1d670, 0x1d68a);
        break;
      case 'small-caps':
        result += SMALL_CAPS_MAP[ch.toLowerCase()] ?? ch;
        break;
      case 'script':
        result += SCRIPT_MAP[ch] ?? ch;
        break;
      default:
        result += ch;
    }
  }
  return result;
}

const CATEGORY_LEXICON: Record<
  CategoryId,
  { words: string[]; roles: string[]; short: string[]; hiWords: string[]; hiRoles: string[] }
> = {
  'fashion-style': {
    words: ['style', 'atelier', 'wardrobe', 'closet', 'chic', 'looks', 'threads', 'vogue', 'edit', 'mode'],
    roles: ['Stylist', 'Fashion', 'Style Edit', 'Curator'],
    short: ['fit', 'chic', 'mod', 'sty'],
    hiWords: ['स्टाइल', 'फ़ैशन', 'लुक्स', 'ट्रेंड्स', 'एडिट'],
    hiRoles: ['स्टाइलिस्ट', 'फ़ैशन क्रिएटर'],
  },
  'beauty-makeup': {
    words: ['glow', 'beauty', 'glam', 'skin', 'bloom', 'radiance', 'velvet', 'muse', 'tint', 'blush'],
    roles: ['Beauty', 'MUA', 'Skincare', 'Glow Edit'],
    short: ['glam', 'glow', 'mua', 'hue'],
    hiWords: ['ग्लो', 'ब्यूटी', 'ग्लैम', 'स्किनकेयर'],
    hiRoles: ['ब्यूटी क्रिएटर', 'मेकअप आर्टिस्ट'],
  },
  'fitness-gym': {
    words: ['fit', 'strength', 'iron', 'motion', 'pulse', 'train', 'active', 'core', 'endure', 'coach'],
    roles: ['Fitness', 'Coach', 'Athlete', 'Trainer'],
    short: ['fit', 'rep', 'pro', 'gym'],
    hiWords: ['फिटनेस', 'वर्कआउट', 'ताक़त', 'जिम'],
    hiRoles: ['फिटनेस कोच', 'ट्रेनर'],
  },
  'travel-adventure': {
    words: ['roam', 'wander', 'atlas', 'miles', 'horizon', 'drift', 'trail', 'voyage', 'nomad', 'compass'],
    roles: ['Traveler', 'Explorer', 'Travel Notes', 'Nomad'],
    short: ['trip', 'map', 'go', 'roam'],
    hiWords: ['सफ़र', 'ट्रैवल', 'यात्रा', 'एक्सप्लोर'],
    hiRoles: ['ट्रैवल क्रिएटर', 'यात्री'],
  },
  photography: {
    words: ['lens', 'frames', 'shutter', 'focus', 'aperture', 'prism', 'light', 'still', 'visuals', 'captures'],
    roles: ['Photographer', 'Visuals', 'Frames', 'Studio'],
    short: ['lens', 'raw', 'cam', 'pix'],
    hiWords: ['फ्रेम्स', 'लेंस', 'फ़ोटो', 'विज़ुअल्स'],
    hiRoles: ['फोटोग्राफर', 'विज़ुअल आर्टिस्ट'],
  },
  'food-cooking': {
    words: ['kitchen', 'bites', 'table', 'spice', 'flavor', 'crave', 'bistro', 'plated', 'pantry', 'taste'],
    roles: ['Kitchen', 'Foodie', 'Chef', 'Recipes'],
    short: ['bite', 'yum', 'eat', 'wok'],
    hiWords: ['किचन', 'स्वाद', 'रेसिपी', 'फ़ूड'],
    hiRoles: ['फ़ूड क्रिएटर', 'रेसिपी शेफ़'],
  },
  'education-learning': {
    words: ['learn', 'notes', 'study', 'clarity', 'desk', 'academy', 'guide', 'brief', 'insight', 'tutor'],
    roles: ['Educator', 'Mentor', 'Study Desk', 'Coach'],
    short: ['edu', 'lab', 'tip', 'hub'],
    hiWords: ['लर्निंग', 'नोट्स', 'ज्ञान', 'गाइड'],
    hiRoles: ['एजुकेटर', 'मेंटर'],
  },
  gaming: {
    words: ['play', 'arena', 'quest', 'clutch', 'nexus', 'strike', 'pixel', 'squad', 'respawn', 'gg'],
    roles: ['Gamer', 'Streamer', 'Esports', 'Player'],
    short: ['gg', 'fps', 'op', 'xp'],
    hiWords: ['गेमिंग', 'एरीना', 'क्वेस्ट', 'प्ले'],
    hiRoles: ['गेमर', 'स्ट्रीमर्स'],
  },
  'business-startup': {
    words: ['ventures', 'co', 'works', 'group', 'hq', 'studio', 'house', 'labs', 'found', 'collective'],
    roles: ['Founder', 'Ventures', 'Consulting', 'HQ'],
    short: ['hq', 'co', 'inc', 'biz'],
    hiWords: ['वेंचर्स', 'स्टूडियो', 'ब्रांड', 'ग्रुप'],
    hiRoles: ['फ़ाउंडर', 'बिज़नेस लीड'],
  },
  'digital-creator': {
    words: ['creates', 'studio', 'media', 'daily', 'diary', 'journal', 'edits', 'vibe', 'craft', 'works'],
    roles: ['Creator', 'Digital Studio', 'Media', 'Reels'],
    short: ['hub', 'lab', 'irl', 'log'],
    hiWords: ['क्रिएटिव', 'स्टूडियो', 'मीडिया', 'डायरी'],
    hiRoles: ['डिजिटल क्रिएटर', 'कंटेंट क्रिएटर'],
  },
  lifestyle: {
    words: ['living', 'days', 'notes', 'journal', 'space', 'corner', 'moments', 'chapter', 'story', 'calm'],
    roles: ['Lifestyle', 'Journal', 'Daily Notes', 'Living'],
    short: ['day', 'life', 'zen', 'cozy'],
    hiWords: ['लाइफ़स्टाइल', 'पल', 'कहानी', 'डायरी'],
    hiRoles: ['लाइफ़स्टाइल क्रिएटर', 'ब्लॉगर'],
  },
  'art-design': {
    words: ['sketch', 'canvas', 'studio', 'craft', 'palette', 'form', 'atelier', 'type', 'drawn', 'grid'],
    roles: ['Designer', 'Artist', 'Studio', 'Illustrator'],
    short: ['art', 'ink', 'ux', 'ui'],
    hiWords: ['आर्ट', 'डिज़ाइन', 'कैनवास', 'स्केच'],
    hiRoles: ['आर्टिस्ट', 'डिज़ाइनर'],
  },
  music: {
    words: ['sound', 'beats', 'tones', 'melody', 'vinyl', 'audio', 'rhythm', 'chord', 'wave', 'studio'],
    roles: ['Musician', 'Artist', 'Sound', 'Producer'],
    short: ['fm', 'wav', 'mic', 'mix'],
    hiWords: ['म्यूजिक', 'सुर', 'बीट्स', 'साउंड'],
    hiRoles: ['म्यूज़िशियन', 'सिंगर'],
  },
  motivation: {
    words: ['mindset', 'rise', 'spark', 'focus', 'grit', 'clarity', 'purpose', 'drive', 'forward', 'daily'],
    roles: ['Mindset', 'Coach', 'Speaker', 'Daily Focus'],
    short: ['up', 'aim', 'win', 'zen'],
    hiWords: ['प्रेरणा', 'लक्ष्य', 'फ़ोकस', 'सोच'],
    hiRoles: ['मोटिवेशनल क्रिएटर', 'कोच'],
  },
  'personal-branding': {
    words: ['official', 'HQ', 'desk', 'notes', 'brand', 'voice', 'profile', 'works', 'journal', 'media'],
    roles: ['Official', 'Personal Brand', 'Advisor', 'Creator'],
    short: ['hq', 'id', 'co', 'pro'],
    hiWords: ['ऑफ़िशियल', 'ब्रांड', 'पहचान', 'नोट्स'],
    hiRoles: ['पर्सनल ब्रांड', 'सलाहकार'],
  },
  technology: {
    words: ['tech', 'stack', 'byte', 'grid', 'dev', 'code', 'signal', 'labs', 'build', 'system'],
    roles: ['Tech', 'Builder', 'Developer', 'Tech Desk'],
    short: ['dev', 'io', 'sys', 'bit'],
    hiWords: ['टेक', 'डिजिटल', 'कोड', 'लैब्स'],
    hiRoles: ['टेक क्रिएटर', 'डेवलपर'],
  },
  'comedy-entertainment': {
    words: ['laughs', 'skits', 'reels', 'vibes', 'show', 'banter', 'clips', 'scene', 'stage', 'fun'],
    roles: ['Comedy', 'Entertainer', 'Skits', 'Creator'],
    short: ['lol', 'tv', 'fun', 'gig'],
    hiWords: ['कॉमेडी', 'मस्ती', 'शो', 'रील्स'],
    hiRoles: ['कॉमेडी क्रिएटर', 'एंटरटेनर'],
  },
  sports: {
    words: ['arena', 'field', 'match', 'club', 'track', 'sprint', 'goal', 'play', 'league', 'athlete'],
    roles: ['Athlete', 'Sports', 'Coach', 'Player'],
    short: ['fc', 'pro', 'run', 'win'],
    hiWords: ['स्पोर्ट्स', 'टीम', 'खिलाड़ी', 'मैच'],
    hiRoles: ['एथलीट', 'स्पोर्ट्स कोच'],
  },
  nature: {
    words: ['wild', 'earth', 'leaf', 'green', 'flora', 'meadow', 'ridge', 'sky', 'bloom', 'outdoors'],
    roles: ['Nature', 'Outdoors', 'Field Notes', 'Earth'],
    short: ['eco', 'oak', 'sky', 'wild'],
    hiWords: ['प्रकृति', 'हरियाली', 'धरती', 'वन'],
    hiRoles: ['नेचर क्रिएटर', 'एक्सप्लोरर'],
  },
  'professional-services': {
    words: ['advisory', 'desk', 'consult', 'studio', 'partners', 'practice', 'solutions', 'office', 'group', 'works'],
    roles: ['Consultant', 'Advisory', 'Specialist', 'Services'],
    short: ['co', 'hq', 'pro', 'ops'],
    hiWords: ['सलाह', 'सर्विसेज़', 'एडवाइज़री', 'डेस्क'],
    hiRoles: ['कंसल्टेंट', 'विशेषज्ञ'],
  },
  other: {
    words: ['studio', 'journal', 'collective', 'space', 'notes', 'hub', 'club', 'works', 'daily', 'corner'],
    roles: ['Official', 'Creator', 'Studio', 'Notes'],
    short: ['hq', 'co', 'hub', 'id'],
    hiWords: ['स्टूडियो', 'डायरी', 'स्पेस', 'हब'],
    hiRoles: ['क्रिएटर', 'ऑफ़िशियल'],
  },
};

const TONE_WORDS: Record<string, string[]> = {
  professional: ['pro', 'advisory', 'desk', 'official', 'studio', 'works', 'consult', 'media'],
  formal: ['office', 'group', 'associates', 'official', 'profile', 'desk', 'global', 'press'],
  stylish: ['luxe', 'flair', 'mode', 'edit', 'chic', 'icon', 'vibe', 'era'],
  aesthetic: ['soft', 'linen', 'mist', 'archive', 'diary', 'muse', 'bloom', 'quiet'],
  creative: ['craft', 'spark', 'canvas', 'lab', 'studio', 'atelier', 'make', 'ink'],
  unique: ['nova', 'rare', 'odd', 'echo', 'koda', 'verve', 'aura', 'solis'],
  modern: ['next', 'grid', 'loop', 'line', 'now', 'mono', 'flux', 'core'],
  minimal: ['plain', 'pure', 'bare', 'still', 'lite', 'zero', 'mono', 'one'],
  elegant: ['maison', 'grace', 'silk', 'pearl', 'poise', 'atelier', 'ivory', 'velvet'],
  classy: ['noir', 'classic', 'fine', 'crest', 'sovereign', 'estate', 'tailor', 'noble'],
  cool: ['chill', 'drift', 'edge', 'wave', 'haze', 'flow', 'vibe', 'jet'],
  attitude: ['prime', 'reign', 'apex', 'unstoppable', 'own', 'ruler', 'sigma', 'real'],
  cute: ['cozy', 'sunny', 'peachy', 'honey', 'mini', 'doodle', 'daisy', 'cloud'],
  funny: ['oops', 'chuckle', 'giggle', 'witty', 'snark', 'banter', 'meme', 'quips'],
  luxury: ['maison', 'reserve', 'gilded', 'privé', 'atelier', 'elite', 'aurelia', 'crest'],
  premium: ['select', 'signature', 'prime', 'curated', 'edition', 'studio', 'house', 'gold'],
  bold: ['iron', 'strike', 'flare', 'forge', 'titan', 'vanguard', 'storm', 'pulse'],
  simple: ['simple', 'just', 'real', 'true', 'daily', 'here', 'note', 'page'],
  friendly: ['hey', 'hello', 'with', 'chat', 'meet', 'smile', 'daily', 'buddy'],
  trendy: ['pop', 'viral', 'drop', 'edit', 'now', 'mood', 'era', 'feed'],
  'personal-branding': ['official', 'voice', 'journal', 'hq', 'media', 'brand', 'desk', 'talks'],
};

const GENDER_PREFIXES = {
  boy: ['mr', 'king', 'bro', 'guy', 'alpha', 'prince', 'sir', 'its'],
  girl: ['miss', 'she', 'her', 'queen', 'lady', 'rose', 'elle', 'its'],
  unisex: ['the', 'its', 'hey', 'real', 'just', 'by', 'hi', 'meet'],
  unspecified: ['the', 'its', 'hey', 'real', 'by', 'my', 'just', 'we'],
};

const GENDER_DISPLAY_LABELS = {
  boy: ['Mr.', 'The', 'By', 'Real', 'Its', 'Official'],
  girl: ['Miss', 'By', 'The', 'Softly', 'Dear', 'Its'],
  unisex: ['The', 'By', 'Just', 'Meet', 'Its', 'Real'],
  unspecified: ['The', 'By', 'Just', 'Meet', 'Its', 'Real'],
};

const GENERIC_BASE_NAMES = [
  'Nova', 'Aura', 'Echo', 'Sol', 'Verve', 'Koda', 'Lumen', 'Milo', 'Zuri', 'Sora',
  'Reno', 'Lina', 'Kai', 'Mira', 'Nori', 'Taro', 'Veda', 'Aris', 'Juno', 'Enzo',
];

function seededRand(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

function titleCase(str: string): string {
  return str
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}

function rotate<T>(arr: T[], offset: number): T[] {
  if (arr.length === 0) return arr;
  const n = ((offset % arr.length) + arr.length) % arr.length;
  return [...arr.slice(n), ...arr.slice(0, n)];
}

function pickSep(options: GeneratorOptions, idx: number): string {
  const allowed: string[] = [''];
  if (options.underscoreAllowed) allowed.push('_');
  if (options.periodAllowed) allowed.push('.');

  if (options.usernameSeparatorPref === 'none') return '';
  if (options.usernameSeparatorPref === 'underscore' && options.underscoreAllowed) return '_';
  if (options.usernameSeparatorPref === 'period' && options.periodAllowed) return '.';
  return allowed[idx % allowed.length];
}

function cleanHandle(raw: string, options: GeneratorOptions): string {
  let s = raw.toLowerCase().replace(/[^a-z0-9._]/g, '');
  if (!options.underscoreAllowed) s = s.replace(/_/g, '');
  if (!options.periodAllowed) s = s.replace(/\./g, '');
  if (options.avoidNumbers) s = s.replace(/[0-9]/g, '');
  if (options.avoidRepeatedChars) {
    s = s.replace(/([a-z0-9])\1{2,}/g, '$1');
    s = s.replace(/__+/g, '_');
  }
  // Enforce Instagram period rules
  s = s.replace(/\.{2,}/g, '.');
  s = s.replace(/^\.+|\.+$/g, '');
  if (s.length > 30) {
    s = s.slice(0, 30).replace(/\.+$/g, '');
  }
  return s;
}

function inferTags(
  text: string,
  options: GeneratorOptions,
  kind: 'name' | 'username'
): Exclude<ResultFilterId, 'all'>[] {
  const tags = new Set<Exclude<ResultFilterId, 'all'>>();
  const lower = text.toLowerCase();
  const limitShort = kind === 'username' ? 13 : 18;
  if (text.length <= limitShort) tags.add('short');

  if (['professional', 'personal-branding'].includes(options.tone) || ['professional', 'entrepreneur'].includes(options.accountType) || /hq|official|consult|advis|pro|desk|coach|mentor|ceo|founder/.test(lower)) {
    tags.add('professional');
  }
  if (options.tone === 'formal' || /official|group|associates|office|profile|mr|miss|dr/.test(lower)) {
    tags.add('formal');
  }
  if (['stylish', 'trendy', 'cool', 'classy', 'luxury', 'premium'].includes(options.tone) || /luxe|chic|mode|edit|flair|atelier|maison|noir|vibe/.test(lower)) {
    tags.add('stylish');
  }
  if (['aesthetic', 'cute', 'elegant'].includes(options.tone) || /soft|muse|bloom|linen|mist|diary|archive|quiet|calm|aura|sol|✦|✧|✿/.test(lower)) {
    tags.add('aesthetic');
  }
  if (['creative', 'funny', 'bold'].includes(options.tone) || /craft|studio|lab|spark|ink|sketch|canvas|make|edit/.test(lower)) {
    tags.add('creative');
  }
  if (['unique', 'attitude'].includes(options.tone) || /echo|nova|verve|koda|zen|rare|solis|apex/.test(lower)) {
    tags.add('unique');
  }
  if (options.tone === 'minimal' || options.format === 'minimal' || (text.length <= (kind === 'username' ? 11 : 14) && !/[|•—✦✧]/.test(text))) {
    tags.add('minimal');
  }
  if (['business', 'brand', 'entrepreneur'].includes(options.accountType) || /co|hq|house|labs|collective|group|ventures|studio/.test(lower)) {
    tags.add('brand-style');
  }
  if (['creator', 'influencer', 'blogger', 'photographer', 'artist', 'gaming', 'music'].includes(options.accountType) || /creates|diary|journal|notes|daily|reels|frames|lens|plays/.test(lower)) {
    tags.add('creator-style');
  }

  if (tags.size === 0) tags.add('unique');
  return Array.from(tags);
}

function decorateDisplayName(base: string, options: GeneratorOptions, idx: number): string {
  let out = base;
  // Apply optional font style (only transforms ASCII letters; Hindi stays readable!)
  if (options.displayFontStyle !== 'clean') {
    out = applyDisplayFontStyle(out, options.displayFontStyle);
  }
  // Apply user-selected decorative symbols ONLY if enabled and chosen
  if (options.includeDecorativeSymbols && options.selectedDisplaySymbols.length > 0 && idx % 2 === 0) {
    const sym = options.selectedDisplaySymbols[idx % options.selectedDisplaySymbols.length];
    out = idx % 4 === 0 ? `${sym} ${out} ${sym}` : `${out} ${sym}`;
  }
  // Apply user-selected emojis ONLY if enabled AND manually selected
  if (options.includeEmojis && options.selectedEmojis.length > 0) {
    const emoji = options.selectedEmojis[idx % options.selectedEmojis.length];
    out = idx % 2 === 0 ? `${out} ${emoji}` : `${emoji} ${out}`;
  }
  return out.trim();
}

export interface GeneratorOutput {
  displayNames: GeneratedDisplayName[];
  usernames: GeneratedUsername[];
}

export function buildDisplayNames(options: GeneratorOptions, seed: number): GeneratedDisplayName[] {
  const rand = seededRand(seed + 17);
  const offset = Math.floor(rand() * 100);
  const isHi = options.language === 'hi';
  const catData = CATEGORY_LEXICON[options.category] ?? CATEGORY_LEXICON.other;

  const rawName = options.withoutPersonalName ? '' : options.name.trim();
  const nameParts = rawName.split(/\s+/).filter(Boolean);
  const firstDisplay = nameParts[0] ? (isHi && /[^\x00-\x7F]/.test(nameParts[0]) ? nameParts[0] : titleCase(nameParts[0])) : '';
  const lastDisplay = nameParts.length > 1 ? (isHi && /[^\x00-\x7F]/.test(nameParts[nameParts.length - 1]) ? nameParts[nameParts.length - 1] : titleCase(nameParts[nameParts.length - 1])) : '';
  const fullDisplay = rawName
    ? /[^\x00-\x7F]/.test(rawName)
      ? rawName
      : titleCase(rawName)
    : '';
  const initials = nameParts.map((p) => p.charAt(0).toUpperCase()).join('');
  const shortNick = firstDisplay && firstDisplay.length > 4 ? firstDisplay.slice(0, 4) : firstDisplay;

  const kwRaw = options.includeNicheKeyword ? options.keyword.trim() : '';
  const kwDisplay = kwRaw ? (/[^\x00-\x7F]/.test(kwRaw) ? kwRaw : titleCase(kwRaw)) : '';

  const sep = options.displaySeparator || ' | ';
  const rolePool = rotate(isHi ? catData.hiRoles : catData.roles, offset);
  const wordPool = rotate(isHi ? catData.hiWords : catData.words.map(titleCase), offset);
  const tonePool = rotate((TONE_WORDS[options.tone] ?? TONE_WORDS.modern).map(titleCase), offset);
  const gLabels = rotate(GENDER_DISPLAY_LABELS[options.gender] ?? GENDER_DISPLAY_LABELS.unspecified, offset);
  const genericPool = rotate(GENERIC_BASE_NAMES, offset);

  const kw = kwDisplay || wordPool[0] || (isHi ? 'क्रिएटिव' : 'Studio');
  const role = rolePool[0] || (isHi ? 'क्रिएटर' : 'Creator');
  const baseName = fullDisplay || genericPool[0];
  const primaryWord = firstDisplay || genericPool[0];
  const numTag = !options.avoidNumbers && options.numbersAllowed ? `${(seed % 89) + 10}` : '';

  const candidates: { text: string; note: string }[] = [];

  if (options.withoutPersonalName || !rawName) {
    // Brand / Topic / Faceless patterns
    const b1 = kwDisplay || wordPool[0];
    candidates.push(
      { text: `${b1} ${wordPool[1]}`, note: 'Word Combination' },
      { text: `${wordPool[0]}${sep}${role}`, note: 'Brand + Role' },
      { text: `${tonePool[0]} ${b1}`, note: 'Tone + Niche' },
      { text: `The ${b1} ${wordPool[2]}`, note: 'Editorial Brand' },
      { text: `${b1} Studio`, note: 'Studio Identity' },
      { text: `${b1} Collective`, note: 'Collective Style' },
      { text: `${genericPool[1]} ${b1}`, note: 'Modern Brand' },
      { text: `${b1} Daily`, note: 'Creator Feed' },
      { text: `${b1} Journal`, note: 'Journal Style' },
      { text: `${tonePool[1]}${sep}${b1}`, note: 'Aesthetic Pair' },
      { text: `${b1} HQ`, note: 'Brand HQ' },
      { text: `${genericPool[2]}${sep}${rolePool[1] || role}`, note: 'Signature Brand' },
      { text: `${b1} Archive`, note: 'Minimal Archive' },
      { text: `${tonePool[2]} ${wordPool[3] || wordPool[0]}`, note: 'Creative Combo' },
      { text: `${b1} Notes`, note: 'Simple Notes' },
      { text: `${b1} & Co.`, note: 'Classic Brand' },
      { text: `House of ${b1}`, note: 'Luxury Brand' },
      { text: `${b1} Space`, note: 'Modern Space' },
      { text: `${genericPool[3]} ${wordPool[4] || wordPool[1]}`, note: 'Unique Concept' },
      { text: `${b1} Club`, note: 'Community Brand' },
      { text: `${tonePool[3]} ${b1} Lab`, note: 'Creator Lab' },
      { text: `${b1}${numTag ? ` ${numTag}` : ' Edit'}`, note: 'Clean Edition' },
      { text: `${wordPool[5] || wordPool[0]} by ${genericPool[4]}`, note: 'Curated Line' },
      { text: `${b1} Official`, note: 'Official Page' },
      { text: `Inside ${b1}`, note: 'Storytelling Brand' },
      { text: `${genericPool[5]} ${tonePool[4] || tonePool[0]}`, note: 'Short Brand' },
      { text: `${b1} Guide`, note: 'Helpful Hub' },
      { text: `${tonePool[5] || tonePool[1]} ${rolePool[2] || role}`, note: 'Role Focus' },
      { text: `${b1} Desk`, note: 'Professional Desk' },
      { text: `${genericPool[6]} ${b1} Studio`, note: 'Expanded Brand' }
    );
  } else {
    // Personalized patterns covering format styles, initials, nicknames, profession & niche
    const formatNote =
      options.format === 'auto'
        ? 'Varied Style'
        : options.format.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    candidates.push(
      { text: `${baseName}`, note: 'Simple Clean' },
      { text: `${baseName}${sep}${role}`, note: options.format === 'auto' ? 'Name + Profession' : formatNote },
      { text: `${baseName}${sep}${kw}`, note: 'Name + Niche' },
      { text: `${primaryWord} ${wordPool[0]}`, note: 'Creator Pair' },
      { text: `${gLabels[0]} ${baseName}`, note: 'Identity Style' },
      { text: `${primaryWord}${sep}${tonePool[0]}`, note: 'Tone Blend' },
      { text: `${baseName} Official`, note: 'Official Profile' },
      { text: `${initials ? `${initials}${sep}${kw}` : `${primaryWord}${sep}${kw}`}`, note: 'Initial-Based' },
      { text: `${firstDisplay} ${lastDisplay ? `${lastDisplay.charAt(0)}.` : wordPool[1]}`, note: 'Minimal Name' },
      { text: `${primaryWord}'s ${wordPool[1]}`, note: 'Personal Journal' },
      { text: `${tonePool[1]} ${primaryWord}`, note: 'Aesthetic Prefix' },
      { text: `${primaryWord} Creates`, note: 'Creator Style' },
      { text: `By ${baseName}`, note: 'Editorial Signature' },
      { text: `${baseName} Studio`, note: 'Studio Brand' },
      { text: `${shortNick || primaryWord}${sep}${rolePool[1] || role}`, note: 'Short Nickname' },
      { text: `${primaryWord} & ${kw}`, note: 'Modern Pairing' },
      { text: `${tonePool[2]} ${baseName}`, note: 'Stylish Frame' },
      { text: `Notes by ${primaryWord}`, note: 'Blog & Diary' },
      { text: `${baseName} HQ`, note: 'Personal Brand HQ' },
      { text: `${primaryWord} ${tonePool[3] || tonePool[0]}`, note: 'Signature Combo' },
      { text: `${baseName}${sep}${wordPool[2]} ${wordPool[3] || ''}`.trim(), note: 'Descriptive Niche' },
      { text: `${initials ? `${initials} ${wordPool[0]}` : `The ${primaryWord}`}`, note: 'Abbreviated Brand' },
      { text: `${primaryWord} Daily`, note: 'Daily Series' },
      { text: `${baseName} Collective`, note: 'Group Brand' },
      { text: `${tonePool[4] || tonePool[0]}${sep}${primaryWord}`, note: 'Creative Lead' },
      { text: `${primaryWord} ${kw}${numTag ? ` ${numTag}` : ''}`, note: 'Name + Niche' },
      { text: `${primaryWord} Desk`, note: 'Formal Desk' },
      { text: `${primaryWord} Live`, note: 'Gaming / Media' },
      { text: `${gLabels[1]} ${primaryWord} ${wordPool[4] || wordPool[0]}`, note: 'Audience Styled' },
      { text: `House of ${primaryWord}`, note: 'Luxury Identity' },
      { text: `${baseName}${sep}${rolePool[2] || role}`, note: 'Role Title' },
      { text: `${primaryWord} Journal`, note: 'Minimal Journal' }
    );
  }

  // Rotate slightly by seed for fresh results on regenerate
  const ordered = rotate(candidates, offset % Math.max(1, candidates.length));

  const seen = new Set<string>();
  const results: GeneratedDisplayName[] = [];

  for (let i = 0; i < ordered.length && results.length < 25; i++) {
    const decorated = decorateDisplayName(ordered[i].text, options, i);
    const key = decorated.toLowerCase();
    if (!decorated || seen.has(key)) continue;
    seen.add(key);
    results.push({
      id: `dn-${seed}-${results.length}`,
      text: decorated,
      styleNote: ordered[i].note,
      tags: inferTags(decorated, options, 'name'),
      createdOrder: results.length,
    });
  }

  // Guarantee exact count of 25
  let fallbackIdx = 1;
  while (results.length < 25) {
    const extraWord = wordPool[fallbackIdx % wordPool.length] || 'Studio';
    const candidate = decorateDisplayName(
      `${baseName} ${extraWord} ${fallbackIdx}`,
      options,
      results.length
    );
    if (!seen.has(candidate.toLowerCase())) {
      seen.add(candidate.toLowerCase());
      results.push({
        id: `dn-${seed}-${results.length}`,
        text: candidate,
        styleNote: 'Creative Variant',
        tags: inferTags(candidate, options, 'name'),
        createdOrder: results.length,
      });
    }
    fallbackIdx++;
  }

  return results;
}

export function buildUsernames(options: GeneratorOptions, seed: number): GeneratedUsername[] {
  const rand = seededRand(seed + 99);
  const offset = Math.floor(rand() * 100);
  const catData = CATEGORY_LEXICON[options.category] ?? CATEGORY_LEXICON.other;

  const rawName = options.withoutPersonalName ? '' : options.name.trim();
  const nameTokens = rawName
    .split(/\s+/)
    .map((t) => sanitizeHandlePart(t, options.avoidRepeatedChars))
    .filter(Boolean);

  const first = nameTokens[0] || '';
  const last = nameTokens.length > 1 ? nameTokens[nameTokens.length - 1] : '';
  const initials = nameTokens.map((t) => t.charAt(0)).join('');
  const shortName = first.length > 4 ? first.slice(0, 4) : first;

  const kwClean = options.includeNicheKeyword
    ? sanitizeHandlePart(options.keyword, options.avoidRepeatedChars)
    : '';

  const wordPool = rotate(catData.words, offset);
  const shortPool = rotate(catData.short, offset);
  const tonePool = rotate(TONE_WORDS[options.tone] ?? TONE_WORDS.modern, offset);
  const gPool = rotate(GENDER_PREFIXES[options.gender] ?? GENDER_PREFIXES.unspecified, offset);
  const genericPool = rotate(GENERIC_BASE_NAMES.map((g) => g.toLowerCase()), offset);

  const n1 = !options.avoidNumbers && options.numbersAllowed ? String(((seed * 7) % 89) + 11) : '';
  const n2 = !options.avoidNumbers && options.numbersAllowed ? String(((seed * 3) % 9) + 1) : '';
  const year2 = !options.avoidNumbers && options.numbersAllowed ? '26' : '';

  const coreBase = first || kwClean || genericPool[0];
  const kw = kwClean || (options.shortUsernames ? shortPool[0] : wordPool[0]);

  const rawPatterns: { make: (s: string) => string; note: string }[] = [];

  if (options.withoutPersonalName || !first) {
    const b = kwClean || wordPool[0];
    rawPatterns.push(
      { make: (s) => `${b}${s}${wordPool[1]}`, note: 'Word Combo' },
      { make: (s) => `${tonePool[0]}${s}${b}`, note: 'Tone + Niche' },
      { make: (s) => `the${s}${b}${s}${shortPool[0]}`, note: 'Editorial Handle' },
      { make: (s) => `${b}${s}studio`, note: 'Studio Handle' },
      { make: (s) => `${b}${s}hq`, note: 'Brand HQ' },
      { make: (s) => `${genericPool[1]}${s}${b}`, note: 'Unique Brand' },
      { make: (s) => `${b}${s}daily`, note: 'Daily Page' },
      { make: (s) => `${b}${s}notes`, note: 'Notes Style' },
      { make: (s) => `${b}${s}journal`, note: 'Journal Handle' },
      { make: (s) => `${tonePool[1]}${s}${wordPool[2]}`, note: 'Aesthetic Combo' },
      { make: (s) => `${b}${s}club`, note: 'Community' },
      { make: (s) => `${b}${s}co`, note: 'Business Co' },
      { make: (s) => `${shortPool[1]}${s}${b}`, note: 'Short Handle' },
      { make: (s) => `${b}${s}archive`, note: 'Archive Style' },
      { make: (s) => `${b}${s}lab`, note: 'Creator Lab' },
      { make: (s) => `by${s}${b}`, note: 'Curated Style' },
      { make: (s) => `${genericPool[2]}${s}${tonePool[2]}`, note: 'Modern Name' },
      { make: (s) => `${b}${s}edits`, note: 'Creator Edits' },
      { make: (s) => `${b}${s}space`, note: 'Minimal Space' },
      { make: (s) => `${wordPool[3]}${s}${b}`, note: 'Niche Blend' },
      { make: (s) => `${b}${s}official`, note: 'Official Brand' },
      { make: (s) => `${b}${s}collective`, note: 'Brand Group' },
      { make: (s) => `${tonePool[3]}${s}${b}${s}hub`, note: 'Long Niche' },
      { make: (s) => `${genericPool[3]}${s}${wordPool[4]}`, note: 'Original Combo' },
      { make: (s) => `${b}${s}desk`, note: 'Professional Desk' },
      { make: (s) => `${b}${s}world`, note: 'Broad Handle' },
      { make: (s) => `${b}${n1 || `${s}${shortPool[2]}`}`, note: n1 ? 'With Numbers' : 'Short Combo' },
      { make: (s) => `${tonePool[4]}${s}${shortPool[0]}${s}${b}`, note: 'Distinct Trio' },
      { make: (s) => `${b}${s}live`, note: 'Live / Media' },
      { make: (s) => `${b}${s}press`, note: 'Editorial Press' }
    );
  } else {
    rawPatterns.push(
      { make: (s) => `${first}${last ? `${s}${last}` : ''}`, note: 'Clean Name' },
      { make: (s) => `${first}${s}${kw}`, note: 'Name + Niche' },
      { make: (s) => `${gPool[0]}${s}${first}`, note: 'Audience Prefix' },
      { make: (s) => `${first}${s}${tonePool[0]}`, note: 'Tone Styled' },
      { make: (s) => `${first}${s}${wordPool[0]}`, note: 'Category Blend' },
      { make: (s) => `${first}${last ? `${s}${last.charAt(0)}` : `${s}${shortPool[0]}`}`, note: 'Short Initial' },
      { make: (s) => `${initials}${s}${kw}`, note: 'Initials + Niche' },
      { make: (s) => `${first}${s}creates`, note: 'Creator Style' },
      { make: (s) => `by${s}${first}${last ? `${s}${last}` : ''}`, note: 'Editorial By' },
      { make: (s) => `${first}${s}studio`, note: 'Studio Brand' },
      { make: (s) => `${first}${s}official`, note: 'Official Handle' },
      { make: (s) => `${shortName}${s}${tonePool[1]}`, note: 'Short Nickname' },
      { make: (s) => `${first}${s}hq`, note: 'Personal HQ' },
      { make: (s) => `${tonePool[2]}${s}${first}`, note: 'Aesthetic Prefix' },
      { make: (s) => `${first}${s}notes`, note: 'Notes Style' },
      { make: (s) => `${first}${s}daily`, note: 'Daily Series' },
      { make: (s) => `${first}${s}${wordPool[1]}${s}co`, note: 'Brand Style' },
      { make: (s) => `${last ? `${last}${s}${first}` : `${kw}${s}${first}`}`, note: 'Reversed Name' },
      { make: (s) => `${first}${s}diary`, note: 'Personal Diary' },
      { make: (s) => `${first}${s}journal`, note: 'Long Journal' },
      { make: (s) => `${first}${s}desk`, note: 'Formal Desk' },
      { make: (s) => `${first}${s}media`, note: 'Creator Media' },
      { make: (s) => `iam${s}${first}`, note: 'Personal Intro' },
      { make: (s) => `meet${s}${first}`, note: 'Friendly Intro' },
      { make: (s) => `${first}${s}${tonePool[3]}${s}${shortPool[1]}`, note: 'Long Descriptive' },
      { make: (s) => `${first}${s}${kw}${s}hq`, note: 'Personal Brand' },
      { make: (s) => `${first}${s}plays`, note: 'Gaming Style' },
      { make: (s) => `${first}${s}works`, note: 'Portfolio Style' },
      { make: (s) => `${first}${n1 || `${s}${wordPool[2]}`}`, note: n1 ? 'With Numbers' : 'Niche Variant' },
      { make: (s) => `${first}${s}${shortPool[2]}${year2 || ''}`, note: year2 ? 'Year Suffix' : 'Short Tag' },
      { make: (s) => `${gPool[1]}${s}${first}${s}${shortPool[0]}`, note: 'Styled Handle' },
      { make: (s) => `${first}${s}archive`, note: 'Aesthetic Archive' },
      { make: (s) => `${initials}${s}${first}${s}${wordPool[3]}`, note: 'Initial Combo' },
      { make: (s) => `${first}${s}${tonePool[4]}${n2}`, note: 'Fresh Variant' }
    );
  }

  // Prefer short or long patterns when those options are selected
  const decoratedCandidates = rawPatterns.map((p, idx) => {
    const sep = pickSep(options, idx);
    let handle = cleanHandle(p.make(sep), options);
    // Keep meaningful min length
    if (handle.length < 3) {
      handle = cleanHandle(`${coreBase}${wordPool[idx % wordPool.length]}`, options);
    }
    return { handle, note: p.note };
  });

  if (options.shortUsernames && !options.longUsernames) {
    decoratedCandidates.sort((a, b) => a.handle.length - b.handle.length);
  } else if (options.longUsernames && !options.shortUsernames) {
    decoratedCandidates.sort((a, b) => b.handle.length - a.handle.length);
  } else {
    const rot = rotate(decoratedCandidates, offset % Math.max(1, decoratedCandidates.length));
    decoratedCandidates.splice(0, decoratedCandidates.length, ...rot);
  }

  const seen = new Set<string>();
  const results: GeneratedUsername[] = [];

  for (const item of decoratedCandidates) {
    if (results.length >= 25) break;
    const validation = validateInstagramUsername(item.handle);
    if (!validation.valid) continue;
    if (seen.has(validation.normalized)) continue;
    seen.add(validation.normalized);
    results.push({
      id: `un-${seed}-${results.length}`,
      handle: validation.normalized,
      displayHandle: `@${validation.normalized}`,
      styleNote: item.note,
      tags: inferTags(validation.normalized, options, 'username'),
      charCount: validation.charCount,
      validation,
      createdOrder: results.length,
    });
  }

  // Guarantee exact count of 25 valid distinct usernames
  let idx = 0;
  const extras = [...wordPool, ...tonePool, ...shortPool, ...genericPool];
  while (results.length < 25 && idx < 200) {
    const sep = pickSep(options, idx);
    const tail = extras[idx % extras.length];
    const suffix = !options.avoidNumbers && options.numbersAllowed && idx > extras.length ? String(idx) : '';
    const attempt = cleanHandle(`${coreBase}${sep}${tail}${suffix}`, options);
    const validation = validateInstagramUsername(attempt);
    if (validation.valid && !seen.has(validation.normalized)) {
      seen.add(validation.normalized);
      results.push({
        id: `un-${seed}-${results.length}`,
        handle: validation.normalized,
        displayHandle: `@${validation.normalized}`,
        styleNote: 'Creative Variant',
        tags: inferTags(validation.normalized, options, 'username'),
        charCount: validation.charCount,
        validation,
        createdOrder: results.length,
      });
    }
    idx++;
  }

  return results;
}

export function generateInstagramIdentity(options: GeneratorOptions, seed: number): GeneratorOutput {
  return {
    displayNames: buildDisplayNames(options, seed),
    usernames: buildUsernames(options, seed),
  };
}
