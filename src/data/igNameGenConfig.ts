export type IgNameLang = 'en' | 'hi';

export type AccountTypeId =
  | 'personal'
  | 'business'
  | 'professional'
  | 'creator'
  | 'influencer'
  | 'brand'
  | 'artist'
  | 'photographer'
  | 'blogger'
  | 'entrepreneur'
  | 'gaming'
  | 'education'
  | 'fitness'
  | 'fashion'
  | 'travel'
  | 'food'
  | 'beauty'
  | 'technology'
  | 'music'
  | 'other';

export type CategoryId =
  | 'fashion-style'
  | 'beauty-makeup'
  | 'fitness-gym'
  | 'travel-adventure'
  | 'photography'
  | 'food-cooking'
  | 'education-learning'
  | 'gaming'
  | 'business-startup'
  | 'digital-creator'
  | 'lifestyle'
  | 'art-design'
  | 'music'
  | 'motivation'
  | 'personal-branding'
  | 'technology'
  | 'comedy-entertainment'
  | 'sports'
  | 'nature'
  | 'professional-services'
  | 'other';

export type GenderStyleId = 'boy' | 'girl' | 'unisex' | 'unspecified';

export type ToneId =
  | 'professional'
  | 'formal'
  | 'stylish'
  | 'aesthetic'
  | 'creative'
  | 'unique'
  | 'modern'
  | 'minimal'
  | 'elegant'
  | 'classy'
  | 'cool'
  | 'attitude'
  | 'cute'
  | 'funny'
  | 'luxury'
  | 'premium'
  | 'bold'
  | 'simple'
  | 'friendly'
  | 'trendy'
  | 'personal-branding';

export type NameFormatId =
  | 'auto'
  | 'simple'
  | 'professional'
  | 'formal'
  | 'stylish'
  | 'aesthetic'
  | 'minimal'
  | 'modern'
  | 'creative'
  | 'classy'
  | 'luxury'
  | 'cute'
  | 'attitude'
  | 'short'
  | 'name-niche'
  | 'name-profession'
  | 'name-numbers'
  | 'initial-based'
  | 'brand-style'
  | 'creator-style'
  | 'gaming-style'
  | 'word-combo'
  | 'abbreviated'
  | 'nickname'
  | 'personal-brand';

export type DisplayFontStyleId =
  | 'clean'
  | 'bold-sans'
  | 'italic-sans'
  | 'serif-bold'
  | 'small-caps'
  | 'script'
  | 'monospace';

export type ResultFilterId =
  | 'all'
  | 'professional'
  | 'formal'
  | 'stylish'
  | 'aesthetic'
  | 'short'
  | 'creative'
  | 'unique'
  | 'minimal'
  | 'brand-style'
  | 'creator-style';

export type SortOrderId = 'recent' | 'shortest' | 'longest' | 'alphabetical';

export type EmojiCategoryId =
  | 'lifestyle'
  | 'fashion'
  | 'business'
  | 'photography'
  | 'travel'
  | 'fitness'
  | 'beauty'
  | 'food'
  | 'gaming'
  | 'creative';

export interface BilingualOption<T extends string> {
  id: T;
  en: string;
  hi: string;
}

export interface GeneratorOptions {
  language: IgNameLang;
  name: string;
  keyword: string;
  accountType: AccountTypeId;
  category: CategoryId;
  gender: GenderStyleId;
  tone: ToneId;
  format: NameFormatId;
  displayFontStyle: DisplayFontStyleId;
  displaySeparator: string;
  usernameSeparatorPref: 'auto' | 'underscore' | 'period' | 'none';
  includeDecorativeSymbols: boolean;
  selectedDisplaySymbols: string[];
  includeEmojis: boolean;
  selectedEmojis: string[];
  shortUsernames: boolean;
  longUsernames: boolean;
  numbersAllowed: boolean;
  underscoreAllowed: boolean;
  periodAllowed: boolean;
  includeInitials: boolean;
  includeNicheKeyword: boolean;
  withoutPersonalName: boolean;
  avoidNumbers: boolean;
  avoidRepeatedChars: boolean;
}

export interface UsernameValidationResult {
  valid: boolean;
  normalized: string;
  charCount: number;
  reasons: string[];
}

export interface GeneratedDisplayName {
  id: string;
  text: string;
  styleNote: string;
  tags: Exclude<ResultFilterId, 'all'>[];
  createdOrder: number;
}

export interface GeneratedUsername {
  id: string;
  handle: string; // without leading @
  displayHandle: string; // with leading @
  styleNote: string;
  tags: Exclude<ResultFilterId, 'all'>[];
  charCount: number;
  validation: UsernameValidationResult;
  createdOrder: number;
}

export const IG_NAME_GEN_IMAGES = {
  hero: '/src/assets/images/ig_name_gen_hero_1798222654115.jpg',
  nameVsUsername: '/src/assets/images/ig_name_vs_username_1798222656137.jpg',
  professional: '/src/assets/images/ig_account_professional_1798222656593.jpg',
  creatorAesthetic: '/src/assets/images/ig_account_creator_aesthetic_1798222658307.jpg',
  gaming: '/src/assets/images/ig_account_gaming_1798222658191.jpg',
  mistakes: '/src/assets/images/ig_common_mistakes_guide_1798222658969.jpg',
};

export const ACCOUNT_TYPES: BilingualOption<AccountTypeId>[] = [
  { id: 'personal', en: 'Personal', hi: 'व्यक्तिगत (Personal)' },
  { id: 'business', en: 'Business', hi: 'व्यवसाय (Business)' },
  { id: 'professional', en: 'Professional', hi: 'प्रोफेशनल' },
  { id: 'creator', en: 'Creator', hi: 'क्रिएटर (Creator)' },
  { id: 'influencer', en: 'Influencer', hi: 'इन्फ्लुएंसर' },
  { id: 'brand', en: 'Brand', hi: 'ब्रांड (Brand)' },
  { id: 'artist', en: 'Artist', hi: 'कलाकार (Artist)' },
  { id: 'photographer', en: 'Photographer', hi: 'फोटोग्राफर' },
  { id: 'blogger', en: 'Blogger', hi: 'ब्लॉगर (Blogger)' },
  { id: 'entrepreneur', en: 'Entrepreneur', hi: 'उद्यमी (Entrepreneur)' },
  { id: 'gaming', en: 'Gaming', hi: 'गेमिंग (Gaming)' },
  { id: 'education', en: 'Education', hi: 'शिक्षा (Education)' },
  { id: 'fitness', en: 'Fitness', hi: 'फिटनेस (Fitness)' },
  { id: 'fashion', en: 'Fashion', hi: 'फ़ैशन (Fashion)' },
  { id: 'travel', en: 'Travel', hi: 'ट्रैवल (Travel)' },
  { id: 'food', en: 'Food', hi: 'फ़ूड (Food)' },
  { id: 'beauty', en: 'Beauty', hi: 'ब्यूटी (Beauty)' },
  { id: 'technology', en: 'Technology', hi: 'टेक्नोलॉजी' },
  { id: 'music', en: 'Music', hi: 'संगीत (Music)' },
  { id: 'other', en: 'Other', hi: 'अन्य (Other)' },
];

export const CATEGORIES: BilingualOption<CategoryId>[] = [
  { id: 'fashion-style', en: 'Fashion & Style', hi: 'फ़ैशन और स्टाइल' },
  { id: 'beauty-makeup', en: 'Beauty & Makeup', hi: 'ब्यूटी और मेकअप' },
  { id: 'fitness-gym', en: 'Fitness & Gym', hi: 'फिटनेस और जिम' },
  { id: 'travel-adventure', en: 'Travel & Adventure', hi: 'ट्रैवल और एडवेंचर' },
  { id: 'photography', en: 'Photography', hi: 'फोटोग्राफी' },
  { id: 'food-cooking', en: 'Food & Cooking', hi: 'फ़ूड और कुकिंग' },
  { id: 'education-learning', en: 'Education & Learning', hi: 'शिक्षा और लर्निंग' },
  { id: 'gaming', en: 'Gaming', hi: 'गेमिंग' },
  { id: 'business-startup', en: 'Business & Startup', hi: 'बिज़नेस और स्टार्टअप' },
  { id: 'digital-creator', en: 'Digital Creator', hi: 'डिजिटल क्रिएटर' },
  { id: 'lifestyle', en: 'Lifestyle', hi: 'लाइफ़स्टाइल' },
  { id: 'art-design', en: 'Art & Design', hi: 'आर्ट और डिज़ाइन' },
  { id: 'music', en: 'Music', hi: 'संगीत' },
  { id: 'motivation', en: 'Motivation', hi: 'मोटिवेशन' },
  { id: 'personal-branding', en: 'Personal Branding', hi: 'पर्सनल ब्रांडिंग' },
  { id: 'technology', en: 'Technology', hi: 'टेक्नोलॉजी' },
  { id: 'comedy-entertainment', en: 'Comedy & Entertainment', hi: 'कॉमेडी और मनोरंजन' },
  { id: 'sports', en: 'Sports', hi: 'स्पोर्ट्स' },
  { id: 'nature', en: 'Nature', hi: 'प्रकृति (Nature)' },
  { id: 'professional-services', en: 'Professional Services', hi: 'प्रोफेशनल सेवाएं' },
  { id: 'other', en: 'Other', hi: 'अन्य (Other)' },
];

export const GENDER_STYLES: BilingualOption<GenderStyleId>[] = [
  { id: 'unspecified', en: 'Not specified', hi: 'निर्दिष्ट नहीं' },
  { id: 'boy', en: 'Boy', hi: 'लड़के (Boy)' },
  { id: 'girl', en: 'Girl', hi: 'लड़कियां (Girl)' },
  { id: 'unisex', en: 'Unisex', hi: 'यूनिसेक्स (Unisex)' },
];

export const TONES: BilingualOption<ToneId>[] = [
  { id: 'professional', en: 'Professional', hi: 'प्रोफेशनल' },
  { id: 'formal', en: 'Formal', hi: 'फ़ॉर्मल' },
  { id: 'stylish', en: 'Stylish', hi: 'स्टाइलिश' },
  { id: 'aesthetic', en: 'Aesthetic', hi: 'एस्थेटिक' },
  { id: 'creative', en: 'Creative', hi: 'क्रिएटिव' },
  { id: 'unique', en: 'Unique', hi: 'यूनिक' },
  { id: 'modern', en: 'Modern', hi: 'मॉडर्न' },
  { id: 'minimal', en: 'Minimal', hi: 'मिनिमल' },
  { id: 'elegant', en: 'Elegant', hi: 'एलिगेंट' },
  { id: 'classy', en: 'Classy', hi: 'क्लासी' },
  { id: 'cool', en: 'Cool', hi: 'कूल' },
  { id: 'attitude', en: 'Attitude', hi: 'एटीट्यूड' },
  { id: 'cute', en: 'Cute', hi: 'क्यूट' },
  { id: 'funny', en: 'Funny', hi: 'फ़नी' },
  { id: 'luxury', en: 'Luxury', hi: 'लक्ज़री' },
  { id: 'premium', en: 'Premium', hi: 'प्रीमियम' },
  { id: 'bold', en: 'Bold', hi: 'बोल्ड' },
  { id: 'simple', en: 'Simple', hi: 'सिंपल' },
  { id: 'friendly', en: 'Friendly', hi: 'फ्रेंडली' },
  { id: 'trendy', en: 'Trendy', hi: 'ट्रेंडी' },
  { id: 'personal-branding', en: 'Personal Branding', hi: 'पर्सनल ब्रांडिंग' },
];

export const NAME_FORMATS: BilingualOption<NameFormatId>[] = [
  { id: 'auto', en: 'Auto (Mixed Variety)', hi: 'ऑटो (मिक्स वैरायटी)' },
  { id: 'simple', en: 'Simple Name', hi: 'सिंपल नेम' },
  { id: 'professional', en: 'Professional Name', hi: 'प्रोफेशनल नेम' },
  { id: 'formal', en: 'Formal Name', hi: 'फ़ॉर्मल नेम' },
  { id: 'stylish', en: 'Stylish Name', hi: 'स्टाइलिश नेम' },
  { id: 'aesthetic', en: 'Aesthetic Name', hi: 'एस्थेटिक नेम' },
  { id: 'minimal', en: 'Minimal Name', hi: 'मिनिमल नेम' },
  { id: 'modern', en: 'Modern Name', hi: 'मॉडर्न नेम' },
  { id: 'creative', en: 'Creative Name', hi: 'क्रिएटिव नेम' },
  { id: 'classy', en: 'Classy Name', hi: 'क्लासी नेम' },
  { id: 'luxury', en: 'Luxury Name', hi: 'लक्ज़री नेम' },
  { id: 'cute', en: 'Cute Name', hi: 'क्यूट नेम' },
  { id: 'attitude', en: 'Attitude Name', hi: 'एटीट्यूड नेम' },
  { id: 'short', en: 'Short Name', hi: 'शॉर्ट नेम' },
  { id: 'name-niche', en: 'Name + Niche', hi: 'नाम + नीश' },
  { id: 'name-profession', en: 'Name + Profession', hi: 'नाम + प्रोफेशन' },
  { id: 'name-numbers', en: 'Name + Numbers', hi: 'नाम + नंबर' },
  { id: 'initial-based', en: 'Initial-Based Name', hi: 'इनिशियल आधारित नाम' },
  { id: 'brand-style', en: 'Brand-Style Name', hi: 'ब्रांड-स्टाइल नेम' },
  { id: 'creator-style', en: 'Creator-Style Name', hi: 'क्रिएटर-स्टाइल नेम' },
  { id: 'gaming-style', en: 'Gaming-Style Name', hi: 'गेमिंग-स्टाइल नेम' },
  { id: 'word-combo', en: 'Word Combination', hi: 'वर्ड कॉम्बिनेशन' },
  { id: 'abbreviated', en: 'Abbreviated Name', hi: 'शॉर्ट फॉर्म नाम' },
  { id: 'nickname', en: 'Nickname Style', hi: 'निकनेम स्टाइल' },
  { id: 'personal-brand', en: 'Personal Brand Style', hi: 'पर्सनल ब्रांड स्टाइल' },
];

export const DISPLAY_FONT_STYLES: { id: DisplayFontStyleId; en: string; hi: string; preview: string }[] = [
  { id: 'clean', en: 'Clean Standard', hi: 'क्लीन स्टैंडर्ड', preview: 'Alex Rivera' },
  { id: 'bold-sans', en: 'Bold Sans', hi: 'बोल्ड सैन्स', preview: '𝗔𝗹𝗲𝘅 𝗥𝗶𝘃𝗲𝗿𝗮' },
  { id: 'italic-sans', en: 'Italic Sans', hi: 'इटैलिक सैन्स', preview: '𝘈𝘭𝘦𝘹 𝘙𝘪𝘷𝘦𝘳𝘢' },
  { id: 'serif-bold', en: 'Editorial Serif', hi: 'एडिटोरियल सेरिफ़', preview: '𝐀𝐥𝐞𝐱 𝐑𝐢𝐯𝐞𝐫𝐚' },
  { id: 'small-caps', en: 'Small Caps', hi: 'स्मॉल कैप्स', preview: 'ᴀʟᴇx ʀɪᴠᴇʀᴀ' },
  { id: 'script', en: 'Script Aesthetic', hi: 'स्क्रिप्ट एस्थेटिक', preview: '𝒜𝓁ℯ𝓍 ℛ𝒾𝓋ℯ𝓇𝒶' },
  { id: 'monospace', en: 'Clean Mono', hi: 'क्लीन मोनो', preview: '𝙰𝚕𝚎𝚡 𝚁𝚒𝚟𝚎𝚛𝚊' },
];

export const DISPLAY_NAME_SEPARATORS: { value: string; labelEn: string; labelHi: string }[] = [
  { value: ' | ', labelEn: 'Bar ( | )', labelHi: 'बार ( | )' },
  { value: ' • ', labelEn: 'Dot ( • )', labelHi: 'डॉट ( • )' },
  { value: ' · ', labelEn: 'Middle dot ( · )', labelHi: 'मिडल डॉट ( · )' },
  { value: ' — ', labelEn: 'Dash ( — )', labelHi: 'डैश ( — )' },
  { value: ' ✦ ', labelEn: 'Star ( ✦ )', labelHi: 'स्टार ( ✦ )' },
  { value: ' ', labelEn: 'Space only', labelHi: 'सिर्फ़ स्पेस' },
];

export const DISPLAY_DECORATIVE_SYMBOLS = [
  '✦',
  '✧',
  '•',
  '·',
  '★',
  '☆',
  '❖',
  '♛',
  '✿',
  '❀',
  '⚡',
  '◈',
];

export const RESULT_FILTERS: BilingualOption<ResultFilterId>[] = [
  { id: 'all', en: 'All', hi: 'सभी' },
  { id: 'professional', en: 'Professional', hi: 'प्रोफेशनल' },
  { id: 'formal', en: 'Formal', hi: 'फ़ॉर्मल' },
  { id: 'stylish', en: 'Stylish', hi: 'स्टाइलिश' },
  { id: 'aesthetic', en: 'Aesthetic', hi: 'एस्थेटिक' },
  { id: 'short', en: 'Short', hi: 'शॉर्ट' },
  { id: 'creative', en: 'Creative', hi: 'क्रिएटिव' },
  { id: 'unique', en: 'Unique', hi: 'यूनिक' },
  { id: 'minimal', en: 'Minimal', hi: 'मिनिमल' },
  { id: 'brand-style', en: 'Brand Style', hi: 'ब्रांड स्टाइल' },
  { id: 'creator-style', en: 'Creator Style', hi: 'क्रिएटर स्टाइल' },
];

export const SORT_OPTIONS: BilingualOption<SortOrderId>[] = [
  { id: 'recent', en: 'Recently Generated', hi: 'हाल ही में जनरेटेड' },
  { id: 'shortest', en: 'Shortest First', hi: 'सबसे छोटा पहले' },
  { id: 'longest', en: 'Longest First', hi: 'सबसे लंबा पहले' },
  { id: 'alphabetical', en: 'Alphabetical', hi: 'वर्णानुक्रम (A–Z)' },
];

export const EMOJI_CATEGORIES: {
  id: EmojiCategoryId;
  en: string;
  hi: string;
  emojis: string[];
}[] = [
  {
    id: 'lifestyle',
    en: 'Lifestyle',
    hi: 'लाइफ़स्टाइल',
    emojis: ['✨', '🌿', '☕', '🕊️', '🌙', '🤍', '🏡', '☀️'],
  },
  {
    id: 'fashion',
    en: 'Fashion',
    hi: 'फ़ैशन',
    emojis: ['👗', '👠', '🕶️', '👜', '🧵', '💎', '🤍', '🎀'],
  },
  {
    id: 'business',
    en: 'Business',
    hi: 'बिज़नेस',
    emojis: ['💼', '📈', '🚀', '🏛️', '🤝', '💡', '📊', '🌐'],
  },
  {
    id: 'photography',
    en: 'Photography',
    hi: 'फोटोग्राफी',
    emojis: ['📸', '📷', '🎞️', '🎬', '🖼️', '🌅', '🔭', '✨'],
  },
  {
    id: 'travel',
    en: 'Travel',
    hi: 'ट्रैवल',
    emojis: ['✈️', '🌍', '🧭', '🗺️', '🏔️', '🏝️', '🎒', '🚂'],
  },
  {
    id: 'fitness',
    en: 'Fitness',
    hi: 'फिटनेस',
    emojis: ['💪', '🏋️', '🏃', '🔥', '🥇', '⚡', '🥗', '🧘'],
  },
  {
    id: 'beauty',
    en: 'Beauty',
    hi: 'ब्यूटी',
    emojis: ['💄', '🌸', '🪞', '💅', '🧴', '🌺', '🦋', '💖'],
  },
  {
    id: 'food',
    en: 'Food',
    hi: 'फ़ूड',
    emojis: ['🍽️', '🍳', '🧁', '🍜', '☕', '🍕', '🥑', '🌶️'],
  },
  {
    id: 'gaming',
    en: 'Gaming',
    hi: 'गेमिंग',
    emojis: ['🎮', '🕹️', '⚔️', '🏆', '🔥', '⚡', '🎧', '🎯'],
  },
  {
    id: 'creative',
    en: 'Creative',
    hi: 'क्रिएटिव',
    emojis: ['🎨', '✍️', '🎵', '🎧', '🪄', '🌟', '📐', '💡'],
  },
];

export const DEFAULT_GENERATOR_OPTIONS: GeneratorOptions = {
  language: 'en',
  name: '',
  keyword: '',
  accountType: 'creator',
  category: 'digital-creator',
  gender: 'unspecified',
  tone: 'aesthetic',
  format: 'auto',
  displayFontStyle: 'clean',
  displaySeparator: ' | ',
  usernameSeparatorPref: 'auto',
  includeDecorativeSymbols: false,
  selectedDisplaySymbols: [],
  includeEmojis: false,
  selectedEmojis: [],
  shortUsernames: false,
  longUsernames: false,
  numbersAllowed: true,
  underscoreAllowed: true,
  periodAllowed: true,
  includeInitials: true,
  includeNicheKeyword: true,
  withoutPersonalName: false,
  avoidNumbers: false,
  avoidRepeatedChars: true,
};
