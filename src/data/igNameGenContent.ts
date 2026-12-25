import { IgNameLang } from './igNameGenConfig';

export interface ExampleAccount {
  id: string;
  accountLabel: string;
  badge: string;
  nameInput: string;
  categoryInput: string;
  toneInput: string;
  displayNames: string[];
  usernames: string[];
  whyItWorks: string;
  imageKey?: 'professional' | 'creatorAesthetic' | 'gaming';
}

export interface HowToStepItem {
  number: number;
  title: string;
  description: string;
  example: string;
  iconKey: string;
}

export interface GuideTopicItem {
  number: number;
  heading: string;
  paragraphs: string[];
  examples: string[];
}

export interface FeatureCardItem {
  title: string;
  description: string;
  iconKey: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface ArticleBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface IgNameGenBundle {
  ui: {
    kicker: string;
    h1: string;
    intro: string;
    shortDesc: string;
    freeLabel: string;
    instructions: string;
    langLabel: string;
    diffHeading: string;
    diffNameTitle: string;
    diffNameBody: string;
    diffUsernameTitle: string;
    diffUsernameBody: string;
    nameLabel: string;
    namePlaceholder: string;
    nameHint: string;
    keywordLabel: string;
    keywordPlaceholder: string;
    keywordHint: string;
    accountTypeLabel: string;
    categoryLabel: string;
    genderLabel: string;
    toneLabel: string;
    formatLabel: string;
    specialCharsHeading: string;
    specialCharsHint: string;
    fontStyleLabel: string;
    displaySeparatorLabel: string;
    usernameSepLabel: string;
    usernameSepOptions: { id: 'auto' | 'underscore' | 'period' | 'none'; label: string }[];
    decorativeToggleLabel: string;
    decorativeNote: string;
    emojiToggleLabel: string;
    emojiNote: string;
    emojiSelectedLabel: string;
    clearEmojisLabel: string;
    optionsHeading: string;
    optShort: string;
    optLong: string;
    optNumbers: string;
    optUnderscore: string;
    optPeriod: string;
    optInitials: string;
    optNiche: string;
    optNoName: string;
    optAvoidNumbers: string;
    optAvoidRepeats: string;
    generateBtn: string;
    generateAgainBtn: string;
    clearAllBtn: string;
    displayResultsHeading: string;
    usernameResultsHeading: string;
    copyBtn: string;
    copiedBtn: string;
    copyAllNamesBtn: string;
    copyAllUsernamesBtn: string;
    regenerateNamesBtn: string;
    regenerateUsernamesBtn: string;
    favouriteBtn: string;
    favouritedBtn: string;
    showFavouritesOnly: string;
    savedFavouritesHeading: string;
    clearFavouritesBtn: string;
    filterLabel: string;
    sortLabel: string;
    emptyResultsHint: string;
    noFilterMatch: string;
    validatorHeading: string;
    validatorSubheading: string;
    validatorPlaceholder: string;
    validatorValidLabel: string;
    validatorInvalidLabel: string;
    validatorCharsLabel: string;
    validatorCheckNote: string;
    examplesHeading: string;
    examplesSubheading: string;
    examplesDisclaimer: string;
    examplesDisplayLabel: string;
    examplesUsernameLabel: string;
    examplesWhyLabel: string;
    howToHeading: string;
    howToSubheading: string;
    howToExampleLabel: string;
    guideHeading: string;
    guideSubheading: string;
    guideExamplesLabel: string;
    featuresHeading: string;
    featuresSubheading: string;
    faqHeading: string;
    faqSubheading: string;
    faqSearchPlaceholder: string;
    expandAll: string;
    collapseAll: string;
    showingCount: string;
    noFaqMatch: string;
    disclaimerHeading: string;
    disclaimerText: string;
    relatedHeading: string;
    relatedSubheading: string;
    plannedLabel: string;
    shareDesc: string;
  };
  examples: ExampleAccount[];
  howToSteps: HowToStepItem[];
  guideTopics: GuideTopicItem[];
  features: FeatureCardItem[];
  faqs: FaqEntry[];
  articleSections: ArticleBlock[];
}

export const IG_NAME_GEN_CONTENT: Record<IgNameLang, IgNameGenBundle> = {
  en: {
    ui: {
      kicker: 'Instagram Tools · Free Browser Generator',
      h1: 'Free Instagram Name & Username Generator',
      intro:
        'Create 25 distinct Instagram display names and 25 format-validated @usernames for personal, professional, business, creator, aesthetic, and gaming accounts.',
      shortDesc:
        'Combine your name, niche keyword, tone, and optional styling rules directly in your browser—no sign-up or Instagram login required.',
      freeLabel: 'Free to use · Zero sign-up',
      instructions:
        'Enter an optional name or keyword, choose your account type, category, tone, and format, then click Generate to create 25 display names and 25 usernames at once.',
      langLabel: 'Language',
      diffHeading: 'Instagram Name vs. Username — Know the Difference',
      diffNameTitle: 'Instagram Name (Display Name)',
      diffNameBody:
        'The bold title shown on your profile header. It does not need to be unique and supports spaces, suitable Unicode font styles, decorative symbols, and manually selected emojis.',
      diffUsernameTitle: 'Instagram Username (@handle)',
      diffUsernameBody:
        'Your unique profile handle used in URLs and @mentions. It allows only letters (a–z), numbers (0–9), periods (.), and underscores (_) up to 30 characters—no spaces, emojis, or arbitrary symbols.',
      nameLabel: 'Your Name (Optional)',
      namePlaceholder: 'e.g., Rahul, Priya, Aman Sharma',
      nameHint: 'Enter a first name, full name, or nickname. Leave blank to generate brand or topic ideas.',
      keywordLabel: 'Keyword / Niche (Optional)',
      keywordPlaceholder: 'e.g., photography, fashion, fitness, travel, cooking, gaming',
      keywordHint: 'Add a topic word to shape niche-specific suggestions.',
      accountTypeLabel: 'Account Type',
      categoryLabel: 'Category',
      genderLabel: 'Gender / Audience Style (Optional)',
      toneLabel: 'Primary Tone',
      formatLabel: 'Name Format Style',
      specialCharsHeading: 'Special Characters & Stylish Font Options',
      specialCharsHint:
        'Username separators strictly follow Instagram rules (_ and . only). Decorative symbols and Unicode fonts apply ONLY to display names.',
      fontStyleLabel: 'Display Name Font Style (Display Name only)',
      displaySeparatorLabel: 'Display Name Separator (Display Name only)',
      usernameSepLabel: 'Username Separator (@handle safe)',
      usernameSepOptions: [
        { id: 'auto', label: 'Auto mix' },
        { id: 'underscore', label: 'Underscore ( _ )' },
        { id: 'period', label: 'Period ( . )' },
        { id: 'none', label: 'None' },
      ],
      decorativeToggleLabel: 'Include decorative symbols in Display Names only',
      decorativeNote: 'Never inserted into @usernames.',
      emojiToggleLabel: 'Include Emojis (Display Names only — manual selection)',
      emojiNote:
        'Emojis are never added automatically. Select the exact emojis you want below; they will never be inserted into @usernames.',
      emojiSelectedLabel: 'Selected emojis',
      clearEmojisLabel: 'Clear emojis',
      optionsHeading: 'Additional Options',
      optShort: 'Short usernames',
      optLong: 'Long usernames',
      optNumbers: 'Numbers allowed',
      optUnderscore: 'Underscore (_) allowed',
      optPeriod: 'Period (.) allowed',
      optInitials: 'Include initials',
      optNiche: 'Include niche keyword',
      optNoName: 'Generate without personal name',
      optAvoidNumbers: 'Avoid numbers',
      optAvoidRepeats: 'Avoid repeated characters',
      generateBtn: 'Generate 25 Names & 25 Usernames',
      generateAgainBtn: 'Generate Again',
      clearAllBtn: 'Clear All',
      displayResultsHeading: 'Instagram Display Name Ideas',
      usernameResultsHeading: 'Instagram Username Ideas (@handles)',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      copyAllNamesBtn: 'Copy All Names',
      copyAllUsernamesBtn: 'Copy All Usernames',
      regenerateNamesBtn: 'Regenerate Names',
      regenerateUsernamesBtn: 'Regenerate Usernames',
      favouriteBtn: 'Save',
      favouritedBtn: 'Saved',
      showFavouritesOnly: 'Saved only',
      savedFavouritesHeading: 'Your Saved Favourites',
      clearFavouritesBtn: 'Clear Saved',
      filterLabel: 'Filter results',
      sortLabel: 'Sort by',
      emptyResultsHint: 'Choose your preferences above and click Generate to view 25 display names and 25 format-validated usernames.',
      noFilterMatch: 'No generated results match this filter. Try switching back to All.',
      validatorHeading: 'Username Format Validator',
      validatorSubheading:
        'Click any generated @handle or type your own to check Instagram format rules (length, allowed characters, and period placement).',
      validatorPlaceholder: 'e.g., priya.marketing_hq',
      validatorValidLabel: 'Valid format',
      validatorInvalidLabel: 'Invalid format',
      validatorCharsLabel: 'Characters',
      validatorCheckNote:
        'Username format validation does not guarantee availability. Instagram may already have assigned this username to another account. Check availability directly on Instagram before using it.',
      examplesHeading: 'Real-Life Instagram Name & Username Examples',
      examplesSubheading: 'See how display names and @usernames adapt to different account goals.',
      examplesDisclaimer:
        'Illustrative examples only — these suggestions are not verified or guaranteed to be available on Instagram.',
      examplesDisplayLabel: 'Example Display Names',
      examplesUsernameLabel: 'Example Usernames',
      examplesWhyLabel: 'Why this format works',
      howToHeading: 'How to Use This Instagram Name & Username Generator',
      howToSubheading: 'Follow these 17 practical steps to create clean, memorable Instagram identity ideas.',
      howToExampleLabel: 'Example',
      guideHeading: 'Complete Guide to Instagram Names and Usernames',
      guideSubheading: 'Read the full guide in English or Hindi with practical naming examples.',
      guideExamplesLabel: 'Examples',
      featuresHeading: 'Key Features of This Generator',
      featuresSubheading: 'Everything you need to plan a clean, memorable Instagram profile identity.',
      faqHeading: 'Frequently Asked Questions',
      faqSubheading: 'Clear, accurate answers about Instagram names, usernames, rules, and formatting.',
      faqSearchPlaceholder: 'Search FAQs (e.g., aesthetic, symbols, boys, availability)...',
      expandAll: 'Expand All',
      collapseAll: 'Collapse All',
      showingCount: 'Total FAQs',
      noFaqMatch: 'No matching questions found. Try a different keyword.',
      disclaimerHeading: 'Important Disclaimer',
      disclaimerText:
        'RajSocialBox is an independent third-party tool and is not affiliated with, endorsed by, or officially connected to Instagram or Meta. This tool generates creative name and username suggestions. Generated suggestions are not guaranteed to be available on Instagram. Users should check username availability directly on Instagram and follow Instagram\'s current terms, policies and username requirements.',
      relatedHeading: 'Related Instagram Tools',
      relatedSubheading: 'Continue building your Instagram profile with published RajSocialBox tools.',
      plannedLabel: 'Planned tool (not yet published)',
      shareDesc: 'Share this free Instagram Name & Username Generator with creators, friends, and teammates.',
    },
    examples: [
      {
        id: 'ex-personal',
        accountLabel: 'Example 1: Personal Account',
        badge: 'Personal · Simple',
        nameInput: 'Rahul',
        categoryInput: 'Personal / Lifestyle',
        toneInput: 'Simple',
        displayNames: ['Rahul', 'Rahul | Daily Notes', 'Just Rahul', 'Rahul Official'],
        usernames: ['@rahul.notes', '@justrahul', '@rahul_daily', '@heyrahul'],
        whyItWorks:
          'Clean, recognizable variations let friends and classmates identify you instantly without cluttered numbers or confusing symbols.',
      },
      {
        id: 'ex-professional',
        accountLabel: 'Example 2: Professional Account',
        badge: 'Professional · Marketing',
        nameInput: 'Priya Sharma',
        categoryInput: 'Digital Marketing / Professional Services',
        toneInput: 'Professional',
        displayNames: [
          'Priya Sharma | Digital Marketing',
          'Priya Sharma • Marketing Advisor',
          'Priya Sharma HQ',
          'PS | Growth Notes',
        ],
        usernames: [
          '@priyasharma.dm',
          '@priya_marketing',
          '@priyasharmahq',
          '@by.priyasharma',
        ],
        whyItWorks:
          'Pairing your full name with your profession improves profile search clarity so recruiters, clients, and partners know your expertise right away.',
        imageKey: 'professional',
      },
      {
        id: 'ex-business',
        accountLabel: 'Example 3: Business Account',
        badge: 'Business · Food',
        nameInput: 'Fresh Bites',
        categoryInput: 'Food Business',
        toneInput: 'Premium',
        displayNames: [
          'Fresh Bites Kitchen',
          'Fresh Bites | Artisan Food',
          'House of Fresh Bites',
          'Fresh Bites Co.',
        ],
        usernames: ['@freshbitesco', '@freshbites.kitchen', '@freshbiteshq', '@freshbites_in'],
        whyItWorks:
          'Using concise brand extensions like Co., Kitchen, or HQ builds trust, keeps packaging labels clean, and supports future product expansion.',
      },
      {
        id: 'ex-creator',
        accountLabel: 'Example 4: Creator Account',
        badge: 'Creator · Travel',
        nameInput: 'Aman',
        categoryInput: 'Travel Creator',
        toneInput: 'Creative',
        displayNames: ['Aman | Travel Stories', 'Aman Roams', 'Miles with Aman', 'Aman Atlas'],
        usernames: ['@amanroams', '@aman.atlas', '@milesbyaman', '@aman_travels'],
        whyItWorks:
          'Action verbs like “roams” and niche imagery like “atlas” turn a personal name into a memorable creator brand easy to recall after viewing a Reel.',
      },
      {
        id: 'ex-aesthetic',
        accountLabel: 'Example 5: Aesthetic Account',
        badge: 'Lifestyle · Aesthetic',
        nameInput: 'Ananya',
        categoryInput: 'Lifestyle',
        toneInput: 'Aesthetic',
        displayNames: ['Ananya | Quiet Days', 'Softly Ananya', 'Ananya Journal', 'Ananya Notes'],
        usernames: ['@softly.ananya', '@ananya.journal', '@ananya_archive', '@quietananya'],
        whyItWorks:
          'Soft, editorial words like journal, archive, and softly establish an understated aesthetic vibe without forcing excessive symbols.',
        imageKey: 'creatorAesthetic',
      },
      {
        id: 'ex-gaming',
        accountLabel: 'Example 6: Gaming Account',
        badge: 'Gaming · Bold',
        nameInput: 'Arjun',
        categoryInput: 'Gaming',
        toneInput: 'Bold',
        displayNames: ['Arjun Plays', 'Arjun Arena', 'Clutch by Arjun', 'Arjun Live'],
        usernames: ['@arjunplays', '@arjun_arena', '@arjun.gg', '@arjun_clutch'],
        whyItWorks:
          'Short punchy gaming suffixes (.gg, plays, arena, clutch) are easy for teammates to type in chat and match stream overlays cleanly.',
        imageKey: 'gaming',
      },
    ],
    howToSteps: [
      {
        number: 1,
        title: 'Select your preferred language',
        description: 'Choose English or Hindi from the selector at the top of the generator. All labels, guides, and examples switch immediately.',
        example: 'Switch to Hindi for हिंदी labels or keep English as default.',
        iconKey: 'Globe',
      },
      {
        number: 2,
        title: 'Enter your name or nickname',
        description: 'Type your first name, full name, or preferred nickname. You can also skip this field to brainstorm brand or faceless page names.',
        example: 'Rahul, Priya Sharma, or Aman',
        iconKey: 'User',
      },
      {
        number: 3,
        title: 'Add an optional keyword',
        description: 'Include a niche topic such as photography, fitness, cooking, or gaming so suggestions match your actual content theme.',
        example: 'photography, digital marketing, travel',
        iconKey: 'Search',
      },
      {
        number: 4,
        title: 'Select your account type',
        description: 'Pick from 20 account types including Personal, Business, Professional, Creator, Brand, Photographer, and Gaming.',
        example: 'Choose Professional for a consulting or career profile.',
        iconKey: 'Briefcase',
      },
      {
        number: 5,
        title: 'Choose your category',
        description: 'Select the closest content category from 20+ options or pick Other to keep ideas flexible.',
        example: 'Travel & Adventure or Food & Cooking',
        iconKey: 'Layers',
      },
      {
        number: 6,
        title: 'Select gender or audience style if required',
        description: 'Optionally tailor prefix styles toward Boy, Girl, Unisex, or keep it Not specified for neutral results.',
        example: 'Girl adds soft prefixes like Miss or By when fitting.',
        iconKey: 'Users',
      },
      {
        number: 7,
        title: 'Choose your preferred tone',
        description: 'Select one primary tone out of 21 options such as Aesthetic, Professional, Minimal, Luxury, Bold, or Simple.',
        example: 'Aesthetic for editorial lifestyle creators.',
        iconKey: 'Sparkles',
      },
      {
        number: 8,
        title: 'Select the name format',
        description: 'Keep Auto for maximum variety, or select a specific style like Name + Niche, Initial-Based, Short Name, or Brand-Style.',
        example: 'Name + Profession for Priya Sharma | Marketing',
        iconKey: 'Type',
      },
      {
        number: 9,
        title: 'Choose special characters if required',
        description: 'Open the expandable Special Characters panel to pick username-safe separators (_ or .) and optional display-name fonts or symbols.',
        example: 'Use Period (.) for @priya.notes and ✦ for display names only.',
        iconKey: 'Hash',
      },
      {
        number: 10,
        title: 'Open the emoji option and manually select emojis',
        description: 'Emojis are off by default. Turn on Include Emojis only if you want to hand-pick specific icons for display names (never inserted into @usernames).',
        example: 'Pick 📸 from Photography for a photo page display name.',
        iconKey: 'Smile',
      },
      {
        number: 11,
        title: 'Configure advanced options',
        description: 'Fine-tune short vs. long handles, digits, underscores, periods, initials, niche keywords, and avoiding repeated characters.',
        example: 'Enable Avoid numbers + Short usernames for crisp handles.',
        iconKey: 'SlidersHorizontal',
      },
      {
        number: 12,
        title: 'Click Generate',
        description: 'Press Generate to instantly build two separate lists locally in your browser without waiting or signing in.',
        example: 'Generates 25 Display Names + 25 Usernames immediately.',
        iconKey: 'Zap',
      },
      {
        number: 13,
        title: 'Review 25 display names',
        description: 'Browse the Display Name results, filter by style, sort by length or A–Z, and save favourites you want to compare.',
        example: 'Compare “Priya | Marketing” vs. “Priya Sharma HQ”.',
        iconKey: 'LayoutGrid',
      },
      {
        number: 14,
        title: 'Review 25 usernames',
        description: 'Inspect the 25 @username ideas alongside their character count and valid-format indicator.',
        example: '@priya.marketing (15 / 30 chars · Valid format)',
        iconKey: 'AtSign',
      },
      {
        number: 15,
        title: 'Copy your preferred result',
        description: 'Use individual Copy buttons, Copy All Names, or Copy All Usernames to move your shortlist to your notes or clipboard.',
        example: 'Click Copy on your top 3 picks to test inside Instagram.',
        iconKey: 'Copy',
      },
      {
        number: 16,
        title: 'Validate username format',
        description: 'Paste any custom tweak into the Username Format Validator below the results to confirm it follows Instagram length and symbol rules.',
        example: 'Check that no trailing period (.) or double dot (..) slipped in.',
        iconKey: 'ShieldCheck',
      },
      {
        number: 17,
        title: 'Check actual availability on Instagram',
        description: 'Open Instagram → Edit Profile and type your chosen @username to verify whether it is actually available before finalizing branding.',
        example: 'If taken, try your saved second or third choice.',
        iconKey: 'CheckCircle2',
      },
    ],
    guideTopics: [
      {
        number: 1,
        heading: 'What is an Instagram Name Generator?',
        paragraphs: [
          'An Instagram name generator helps you brainstorm the display name that appears prominently on your profile header. Unlike your @handle, the display name is flexible and does not have to be unique across Instagram.',
          'Because Instagram indexes your display name inside profile search, combining your name with a clear topic or role helps people discover what your page is about.',
        ],
        examples: ['Rahul | Fitness Coach', 'Ananya Journal', 'Fresh Bites Kitchen'],
      },
      {
        number: 2,
        heading: 'What is an Instagram Username Generator?',
        paragraphs: [
          'An Instagram username generator builds unique @handle ideas that strictly conform to Instagram’s technical formatting rules: maximum 30 characters, English letters, digits, periods, and underscores only.',
          'Rather than throwing random numbers at your name, a smart username generator mixes meaningful initials, short forms, category vocabulary, and clean separators.',
        ],
        examples: ['@rahul.fit', '@ananya_notes', '@freshbitesco'],
      },
      {
        number: 3,
        heading: 'Difference Between Instagram Name and Username',
        paragraphs: [
          'Your Instagram Username (@handle) acts as your profile address (instagram.com/username). Two accounts can never hold the exact same username, and spaces, emojis, or decorative fonts are disallowed.',
          'Your Instagram Name (display name) sits directly below your profile photo. It supports spaces, readable Unicode characters, emojis, and keyword phrases that explain your niche.',
        ],
        examples: ['Display Name: Priya Sharma | Digital Marketing', 'Username: @priyasharma.dm'],
      },
      {
        number: 4,
        heading: 'How to Choose a Memorable Instagram Name',
        paragraphs: [
          'Aim for clarity first, style second. Ask whether a new visitor can read your name out loud once and remember it five minutes later.',
          'Stick to one core identity phrase (your name + one role or vibe) instead of stuffing four unrelated keywords into the display line.',
        ],
        examples: ['Aman | Travel Stories', 'Maya Bakes', 'Vikram Studio'],
      },
      {
        number: 5,
        heading: 'How to Create a Professional Instagram Username',
        paragraphs: [
          'For job seekers, consultants, freelancers, and educators, use your real name or a clean initial variation paired with your field if needed.',
          'Avoid slang, random birthdays, or stacked underscores—simple dot-separated handles read far more credibly on resumes and email signatures.',
        ],
        examples: ['@priya.sharma', '@amanverma.design', '@rohan_advisory'],
      },
      {
        number: 6,
        heading: 'How to Choose a Username for a Business Account',
        paragraphs: [
          'Match your Instagram handle as closely as possible to your registered brand name and website domain so customers find you effortlessly across Google, WhatsApp, and Instagram.',
          'If the exact brand name is already claimed, append clean business suffixes like co, hq, official, studio, shop, or your city/country code rather than awkward digits.',
        ],
        examples: ['@freshbitesco', '@freshbiteshq', '@freshbites.india'],
      },
      {
        number: 7,
        heading: 'How Creators Should Select Usernames',
        paragraphs: [
          'Think about how your handle sounds when spoken in a Reel intro or collaboration tag. Short verbs and descriptive nouns help viewers understand your niche instantly.',
          'Choose a handle flexible enough to grow with you—if you start posting coffee reviews today, “@rohan.eats” gives you more breathing room than “@rohan.reviews.lattes.2026”.',
        ],
        examples: ['@amancooks', '@lensbymeera', '@kabircreates'],
      },
      {
        number: 8,
        heading: 'How to Create Aesthetic Instagram Names',
        paragraphs: [
          'Aesthetic profiles rely on calm spacing, restrained word choice, and cohesive imagery. Words like journal, archive, softly, notes, linen, quiet, and diary evoke mood naturally.',
          'If you decorate your display name with Unicode fonts or a symbol, keep it legible—overly ornate characters can break screen readers and make profile search harder.',
        ],
        examples: ['Ananya | Quiet Days', 'Sora Journal', '@softly.ananya'],
      },
      {
        number: 9,
        heading: 'How to Use Your Real Name in a Username',
        paragraphs: [
          'Using your real name builds personal trust and works great for portfolios, creators, and long-term careers. When the exact match is unavailable, try initials, reversed order, or a clean prefix like by, its, or meet.',
        ],
        examples: ['@r.sharma', '@byrahul', '@its.priya', '@sharmarahul'],
      },
      {
        number: 10,
        heading: 'How to Select a Short and Memorable Username',
        paragraphs: [
          'Short usernames (under 14 characters) fit cleanly inside comments, tags, and Story mentions without truncating. Use abbreviations, short nicknames, or concise niche tags like hq, co, gg, lab, or io.',
        ],
        examples: ['@arjun.gg', '@priyahq', '@mayalab', '@amanfit'],
      },
      {
        number: 11,
        heading: 'How to Use Numbers and Permitted Symbols',
        paragraphs: [
          'Instagram permits only periods (.) and underscores (_) as separators inside usernames—no hyphens, spaces, stars, or emojis. A username also cannot begin or end with a period or include double dots (..).',
          'Use numbers only when they carry brand meaning (like Studio 24). Random strings like “_98427” make a handle harder to recall and harder to share aloud.',
        ],
        examples: ['Valid: @studio.24, @rahul_fit', 'Invalid: @rahul..fit, @.rahul, @rahul-fit'],
      },
      {
        number: 12,
        heading: 'How to Avoid Confusing or Difficult Usernames',
        paragraphs: [
          'Watch out for repeated letters where one word ends and the next starts (for example, “@ananyart” or triple underscores). Read the handle aloud and test spelling it once over the phone.',
        ],
        examples: ['Avoid: @rahul___official__99', 'Prefer: @rahul.official'],
      },
      {
        number: 13,
        heading: 'How to Check Instagram Username Availability',
        paragraphs: [
          'No independent website should pretend to guarantee real-time Instagram availability. The most accurate check is inside the official Instagram app: go to Profile → Edit Profile → Username, enter your candidate, and see whether Instagram accepts it.',
          'Also note that inactive or suspended accounts may still lock certain handles even if they do not appear in public search.',
        ],
        examples: ['Instagram App → Profile → Edit Profile → Username'],
      },
      {
        number: 14,
        heading: 'Common Username Mistakes',
        paragraphs: [
          'The most frequent mistakes include copying trendy symbols that Instagram rejects, adding multiple trailing underscores, choosing overly niche words you will outgrow, or leaving spelling mismatches across YouTube, X, and LinkedIn.',
        ],
        examples: ['Too long: @the_official_rahul_sharma_daily_photos_2026', 'Cleaner: @rahulsharma.photos'],
      },
      {
        number: 15,
        heading: 'Tips for Personal Branding',
        paragraphs: [
          'Keep your handle consistent across your primary social platforms, match your display name to your bio positioning, and avoid changing your username frequently—frequent renames break older tags and confuse returning followers.',
        ],
        examples: ['Consistent handle: @priya.marketing on Instagram, LinkedIn, and YouTube'],
      },
    ],
    features: [
      { title: '25 Display Name Suggestions', description: 'Every generation produces 25 genuinely distinct profile display names tailored to your settings.', iconKey: 'Sparkles' },
      { title: '25 Username Suggestions', description: 'Get 25 unique, format-validated @handles at once ready to test directly inside Instagram.', iconKey: 'AtSign' },
      { title: 'Multiple Account Types', description: 'Choose from 20 account profiles including Personal, Business, Professional, Creator, Brand, and Gaming.', iconKey: 'Briefcase' },
      { title: '20+ Categories', description: 'Niche-aware vocabulary spanning Fashion, Beauty, Fitness, Travel, Food, Photography, Tech, and more.', iconKey: 'Layers' },
      { title: 'Multiple Tone Options', description: 'Shape results across 21 tones such as Aesthetic, Professional, Minimal, Luxury, Bold, Cute, and Simple.', iconKey: 'Palette' },
      { title: 'Multiple Name Formats', description: 'Switch between Auto mix and 24 structured formats like Name + Niche, Initial-Based, and Brand Style.', iconKey: 'Type' },
      { title: 'Optional Keyword Input', description: 'Add a niche keyword for focused results or leave it blank for broad creative ideas.', iconKey: 'Search' },
      { title: 'Optional Special Characters', description: 'Clear separation between username-safe separators (_ / .) and display-name decorative symbols.', iconKey: 'Hash' },
      { title: 'Manual Emoji Selection', description: 'Emojis are off by default and appear in display names only when you hand-pick them from 10 categories.', iconKey: 'Smile' },
      { title: 'Hindi and English Interface', description: 'Toggle the entire tool, instructions, guides, and FAQs between English and Hindi instantly.', iconKey: 'Globe' },
      { title: 'Copy Individual Results', description: 'One-click Copy button on every single display name and username card.', iconKey: 'Copy' },
      { title: 'Copy All Results', description: 'Grab all 25 display names or all 25 usernames at once for quick brainstorming docs.', iconKey: 'ClipboardList' },
      { title: 'Favourite Results', description: 'Save your top shortlist locally in your browser so you can compare ideas before picking.', iconKey: 'Heart' },
      { title: 'Regenerate Suggestions', description: 'Refresh just Display Names, just Usernames, or both together without losing your settings.', iconKey: 'RefreshCw' },
      { title: 'Username Format Validation', description: 'Built-in checker enforces Instagram’s 30-character limit, allowed characters, and period rules.', iconKey: 'ShieldCheck' },
      { title: 'Real-Life Examples', description: 'Explore 6 practical account profiles explaining why specific formats work.', iconKey: 'BookOpen' },
      { title: 'Mobile-Friendly Interface', description: 'Clean responsive layout with comfortable touch targets and zero horizontal overflow.', iconKey: 'Smartphone' },
      { title: 'Free to Use', description: 'Runs 100% locally in your browser with no sign-up, paywall, or Instagram login required.', iconKey: 'CheckCircle2' },
    ],
    faqs: [
      {
        question: 'What is an Instagram username generator?',
        answer: 'An Instagram username generator is a free tool that combines your name, niche keywords, account type, and style preferences into valid @handle ideas that follow Instagram’s character and length rules.',
      },
      {
        question: 'How can I generate an Instagram name with my own name?',
        answer: 'Type your first name, full name, or nickname in the Your Name field, optionally add a niche keyword, pick a tone, and click Generate. You will get 25 personalized display names and 25 @usernames built around your name.',
      },
      {
        question: 'How do I generate an aesthetic Instagram username?',
        answer: 'Select the Aesthetic tone, choose a matching category like Lifestyle or Photography, turn on Period (.) or Underscore (_) if desired, and click Generate. Words like journal, archive, softly, and notes are blended naturally into valid handles.',
      },
      {
        question: 'Can I generate an Instagram name for boys?',
        answer: 'Yes. Select Boy under Gender / Audience Style to include fitting male-leaning prefixes and confident tones such as Cool, Bold, Stylish, or Attitude when relevant.',
      },
      {
        question: 'Can I generate an Instagram username for girls?',
        answer: 'Yes. Select Girl under Gender / Audience Style and pair it with tones like Aesthetic, Cute, Elegant, Classy, or Stylish to receive tailored display name and @handle suggestions.',
      },
      {
        question: 'How can I create a stylish Instagram username?',
        answer: 'Keep your @username clean with letters, dots, or underscores, and use the Special Characters & Stylish Font panel to apply tasteful Unicode styles to your Instagram display name (which is where Instagram supports stylized characters).',
      },
      {
        question: 'Can I use symbols in an Instagram username?',
        answer: 'Instagram usernames only allow English letters (a–z), numbers (0–9), periods (.), and underscores (_). Spaces, emojis, hyphens, stars, and decorative Unicode symbols are rejected in @usernames—use those only in your display name.',
      },
      {
        question: 'How do I create a professional Instagram username?',
        answer: 'Select Professional as your Account Type and Tone, enter your full name and field keyword (for example, digital marketing), and choose Avoid numbers. Simple dot-separated formats like @priyasharma.dm look clean and credible.',
      },
      {
        question: 'Can I generate an Instagram username for my business?',
        answer: 'Yes. Select Business or Brand as the Account Type, enter your brand name in Your Name, choose your industry category, and pick a tone such as Premium, Modern, or Minimal to generate clean brand handles.',
      },
      {
        question: 'How do I choose a unique Instagram username?',
        answer: 'Combine two meaningful elements—such as your name plus a short niche term, initials plus a creative word, or a nickname with a clean separator—instead of appending random long numbers.',
      },
      {
        question: 'What is the difference between an Instagram name and username?',
        answer: 'Your Instagram Name (display name) is the profile title that can include spaces, emojis, and non-unique styling. Your Instagram Username (@handle) is your unique account address restricted to 30 characters using letters, numbers, periods, and underscores.',
      },
      {
        question: 'Can I generate Instagram usernames without entering my name?',
        answer: 'Yes. Leave the Your Name field blank or enable Generate without personal name. The generator will craft brand, topic, and faceless page ideas using your selected category, keyword, and tone.',
      },
      {
        question: 'Can I use emojis in my Instagram name?',
        answer: 'Yes, Instagram allows emojis in your display name (not in your @username). In this tool, emojis stay off by default—enable Include Emojis only if you want to manually pick specific icons for your display names.',
      },
      {
        question: 'How do I check whether an Instagram username is available?',
        answer: 'Open the official Instagram app, go to Profile → Edit Profile → Username, and enter your chosen handle. Instagram will confirm live whether that exact username can be claimed.',
      },
      {
        question: 'Are generated Instagram usernames guaranteed to be available?',
        answer: 'No. This tool validates formatting rules locally and does not query private Instagram account availability. Always verify availability directly inside Instagram before finalizing branding.',
      },
      {
        question: 'Can I generate usernames in Hindi?',
        answer: 'Yes. Switch the language selector to Hindi. Display names stay natural for Hindi/English input, while @usernames are automatically transliterated to valid Roman characters (a–z) because Instagram usernames do not support Devanagari script.',
      },
      {
        question: 'How can I create a short Instagram username?',
        answer: 'Enable Short usernames and Avoid numbers inside Additional Options. The generator prioritizes concise handles, initials, nicknames, and short suffixes like hq, co, gg, and lab.',
      },
      {
        question: 'Can I generate multiple Instagram username ideas at once?',
        answer: 'Yes. Every click produces exactly 25 distinct display names and 25 distinct format-validated usernames, and you can regenerate either list anytime for fresh sets.',
      },
    ],
    articleSections: [
      {
        heading: 'Create Your Instagram Name and Username',
        paragraphs: [
          'Your Instagram profile gives visitors a first impression in seconds. Pairing a clear display name for Instagram with a memorable @username makes it easier for followers, clients, and collaborators to discover, tag, and remember your account.',
          'Our free Instagram name generator and Instagram username generator work together so you never mix up display-name formatting with strict @handle rules.',
        ],
      },
      {
        heading: 'How Our Instagram Name Generator Works',
        paragraphs: [
          'Instead of returning generic random strings, this name generator for Instagram builds structured combinations from your optional name, keyword, account type, category, gender/audience style, tone, and format preferences. Every run outputs 25 display names and 25 format-validated usernames locally inside your browser.',
          'You control optional styling completely: stylish Unicode fonts and decorative symbols apply strictly to display names, and emojis are only inserted when you enable them and pick icons manually.',
        ],
      },
      {
        heading: 'Instagram Username Ideas for Different Accounts',
        paragraphs: [
          'Different audiences expect different naming patterns. Personal pages benefit from warmth and simplicity, while creator, business, and gaming profiles benefit from clear niche cues.',
        ],
        bullets: [
          'Instagram username ideas for creators: blend your name with action or storytelling terms like creates, roams, notes, diary, or lens.',
          'Instagram username ideas for gaming: pair short handles with crisp tags such as plays, arena, gg, clutch, or live.',
          'Personal accounts: stay recognizable with clean combinations of your first name, last name, or initials.',
        ],
      },
      {
        heading: 'Professional Instagram Username Ideas',
        paragraphs: [
          'If you are building a portfolio, consultancy, or career presence, Instagram professional username ideas should look polished on resumes, pitch decks, and email signatures. Combining your real name with your specialty—such as marketing, design, or advisory—clarifies your role immediately without cluttering your handle with random digits.',
        ],
      },
      {
        heading: 'Business Instagram Name Ideas',
        paragraphs: [
          'Strong Instagram username ideas for business stay close to your company name and website domain. When an exact handle is already registered, clean suffixes such as co, hq, studio, official, or kitchen preserve brand credibility and make verbal sharing effortless.',
        ],
      },
      {
        heading: 'Aesthetic Instagram Username Ideas',
        paragraphs: [
          'Looking for an Instagram username generator aesthetic or Instagram username generator aesthetic with your name? Choose the Aesthetic tone to blend understated words like journal, softly, archive, quiet, and linen with clean dot or underscore spacing. Keep Unicode styling subtle on your display name so it stays easy to read across Android and iPhone screens.',
        ],
      },
      {
        heading: 'Instagram Names for Boys and Girls',
        paragraphs: [
          'Whether you need an Instagram name generator for boy, a username for Instagram for boy, an Instagram name style for boy, an Instagram name generator for girls, or an Instagram name style for girl, the optional Gender / Audience Style selector gently adapts prefixes and tone pairings without forcing clichés. Leave it on Not specified for completely neutral, unisex naming.',
        ],
      },
      {
        heading: 'How to Choose a Good Instagram Username',
        paragraphs: [
          'Good AI Instagram name ideas and AI Instagram username generator patterns share four traits: they are easy to spell, easy to say aloud, under roughly 15–20 characters when practical, and flexible enough to grow with your content over the next few years.',
        ],
      },
      {
        heading: 'How to Use Special Characters and Emojis',
        paragraphs: [
          'Instagram name generator stylish font options and decorative characters are meant for your display name, while Instagram username generator with symbols features should stick strictly to permitted periods (.) and underscores (_). Always double-check any tweaked @handle with the built-in validator and confirm live availability directly inside Instagram.',
        ],
      },
    ],
  },
  hi: {
    ui: {
      kicker: 'इंस्टाग्राम टूल्स · मुफ़्त ब्राउज़र जनरेटर',
      h1: 'फ़्री इंस्टाग्राम नेम और यूज़रनेम जनरेटर',
      intro:
        'पर्सनल, प्रोफेशनल, बिज़नेस, क्रिएटर, एस्थेटिक और गेमिंग अकाउंट्स के लिए 25 यूनिक इंस्टाग्राम डिस्प्ले नेम और 25 वैलिडेटेड @यूज़रनेम एक साथ बनाएं।',
      shortDesc:
        'अपना नाम, नीश कीवर्ड, टोन और वैकल्पिक स्टाइल सीधे अपने ब्राउज़र में जोड़ें — बिना साइन-अप या इंस्टाग्राम लॉगिन के।',
      freeLabel: 'बिल्कुल मुफ़्त · बिना साइन-अप',
      instructions:
        'वैकल्पिक नाम या कीवर्ड डालें, अकाउंट टाइप, कैटेगरी, टोन और फॉर्मेट चुनें, फिर एक साथ 25 नाम और 25 यूज़रनेम पाने के लिए जनरेट पर क्लिक करें।',
      langLabel: 'भाषा',
      diffHeading: 'इंस्टाग्राम नेम बनाम यूज़रनेम — सही अंतर जानें',
      diffNameTitle: 'इंस्टाग्राम नेम (Display Name)',
      diffNameBody:
        'आपकी प्रोफाइल हेडर पर दिखने वाला मुख्य नाम। यह यूनिक होना ज़रूरी नहीं है और इसमें स्पेस, स्टाइलिश यूनिकोड फॉन्ट, सजावटी चिह्न और मैन्युअल इमोजी उपयोग किए जा सकते हैं।',
      diffUsernameTitle: 'इंस्टाग्राम यूज़रनेम (@handle)',
      diffUsernameBody:
        'आपका यूनिक प्रोफाइल पता (URL व @mention)। इसमें अधिकतम 30 अक्षरों तक केवल अंग्रेज़ी अक्षर (a–z), अंक (0–9), डॉट (.) और अंडरस्कोर (_) ही मान्य हैं।',
      nameLabel: 'आपका नाम (वैकल्पिक)',
      namePlaceholder: 'जैसे: राहुल, प्रिया, अमन शर्मा',
      nameHint: 'पहला नाम, पूरा नाम या निकनेम लिखें। ब्रांड या बिना नाम के आइडिया के लिए खाली छोड़ दें।',
      keywordLabel: 'कीवर्ड / नीश (वैकल्पिक)',
      keywordPlaceholder: 'जैसे: फोटोग्राफी, फ़ैशन, फिटनेस, ट्रैवल, कुकिंग, गेमिंग',
      keywordHint: 'अपने विषय से जुड़े सुझाव पाने के लिए एक शब्द जोड़ें।',
      accountTypeLabel: 'अकाउंट टाइप',
      categoryLabel: 'कैटेगरी',
      genderLabel: 'जेंडर / ऑडियंस स्टाइल (वैकल्पिक)',
      toneLabel: 'मुख्य टोन',
      formatLabel: 'नेम फॉर्मेट स्टाइल',
      specialCharsHeading: 'स्पेशल कैरेक्टर्स और स्टाइलिश फॉन्ट विकल्प',
      specialCharsHint:
        'यूज़रनेम सेपरेटर केवल इंस्टाग्राम नियमों (_ और .) का पालन करते हैं। सजावटी चिह्न और यूनिकोड फॉन्ट केवल डिस्प्ले नेम में लगेंगे।',
      fontStyleLabel: 'डिस्प्ले नेम फॉन्ट स्टाइल (केवल Display Name)',
      displaySeparatorLabel: 'डिस्प्ले नेम सेपरेटर (केवल Display Name)',
      usernameSepLabel: 'यूज़रनेम सेपरेटर (@handle के लिए सुरक्षित)',
      usernameSepOptions: [
        { id: 'auto', label: 'ऑटो मिक्स' },
        { id: 'underscore', label: 'अंडरस्कोर ( _ )' },
        { id: 'period', label: 'डॉट / पीरियड ( . )' },
        { id: 'none', label: 'कोई नहीं' },
      ],
      decorativeToggleLabel: 'डिस्प्ले नेम में सजावटी चिह्न जोड़ें (केवल Display Name)',
      decorativeNote: '@यूज़रनेम में कभी नहीं जोड़े जाते।',
      emojiToggleLabel: 'इमोजी शामिल करें (केवल Display Name — मैन्युअल चयन)',
      emojiNote:
        'इमोजी अपने आप नहीं जुड़ते। नीचे से अपनी पसंद के इमोजी खुद चुनें; ये @यूज़रनेम में कभी नहीं जोड़े जाएंगे।',
      emojiSelectedLabel: 'चुने गए इमोजी',
      clearEmojisLabel: 'इमोजी हटाएं',
      optionsHeading: 'अतिरिक्त विकल्प',
      optShort: 'छोटे यूज़रनेम',
      optLong: 'लंबे यूज़रनेम',
      optNumbers: 'अंक (numbers) अनुमत',
      optUnderscore: 'अंडरस्कोर (_) अनुमत',
      optPeriod: 'डॉट (.) अनुमत',
      optInitials: 'इनिशियल्स शामिल करें',
      optNiche: 'नीश कीवर्ड शामिल करें',
      optNoName: 'बिना व्यक्तिगत नाम के बनाएं',
      optAvoidNumbers: 'अंक (numbers) न लगाएं',
      optAvoidRepeats: 'दोहराए गए अक्षरों से बचें',
      generateBtn: '25 नाम और 25 यूज़रनेम जनरेट करें',
      generateAgainBtn: 'दोबारा जनरेट करें',
      clearAllBtn: 'सभी साफ़ करें',
      displayResultsHeading: 'इंस्टाग्राम डिस्प्ले नेम आइडियाज़',
      usernameResultsHeading: 'इंस्टाग्राम यूज़रनेम आइडियाज़ (@handles)',
      copyBtn: 'कॉपी',
      copiedBtn: 'कॉपी हुआ',
      copyAllNamesBtn: 'सभी नाम कॉपी करें',
      copyAllUsernamesBtn: 'सभी यूज़रनेम कॉपी करें',
      regenerateNamesBtn: 'नाम फिर बनाएं',
      regenerateUsernamesBtn: 'यूज़रनेम फिर बनाएं',
      favouriteBtn: 'सेव',
      favouritedBtn: 'सेव्ड',
      showFavouritesOnly: 'केवल सेव किए गए',
      savedFavouritesHeading: 'आपके पसंदीदा (Saved Favourites)',
      clearFavouritesBtn: 'सेव्ड हटाएं',
      filterLabel: 'परिणाम फ़िल्टर करें',
      sortLabel: 'सॉर्ट करें',
      emptyResultsHint: 'ऊपर अपनी पसंद चुनें और 25 डिस्प्ले नेम व 25 फॉर्मेट-वैलिडेटेड यूज़रनेम पाने के लिए जनरेट पर क्लिक करें।',
      noFilterMatch: 'इस फ़िल्टर से कोई परिणाम मेल नहीं खाता। कृपया "सभी" चुनें।',
      validatorHeading: 'यूज़रनेम फॉर्मेट वैलिडेटर',
      validatorSubheading:
        'किसी भी जनरेट किए गए @हैंडल पर क्लिक करें या अपना यूज़रनेम लिखकर इंस्टाग्राम नियम (लंबाई, मान्य अक्षर और डॉट नियम) जांचें।',
      validatorPlaceholder: 'जैसे: priya.marketing_hq',
      validatorValidLabel: 'मान्य फॉर्मेट',
      validatorInvalidLabel: 'अमान्य फॉर्मेट',
      validatorCharsLabel: 'अक्षर',
      validatorCheckNote:
        'Username format validation does not guarantee availability. Instagram may already have assigned this username to another account. Check availability directly on Instagram before using it.',
      examplesHeading: 'असली जीवन के इंस्टाग्राम नेम और यूज़रनेम उदाहरण',
      examplesSubheading: 'देखें कि अलग-अलग अकाउंट उद्देश्यों के अनुसार नाम और @हैंडल कैसे बनते हैं।',
      examplesDisclaimer:
        'ये केवल उदाहरण हैं — इन यूज़रनेम की इंस्टाग्राम पर उपलब्धता की गारंटी नहीं है।',
      examplesDisplayLabel: 'उदाहरण डिस्प्ले नेम',
      examplesUsernameLabel: 'उदाहरण यूज़रनेम',
      examplesWhyLabel: 'यह फॉर्मेट क्यों काम करता है',
      howToHeading: 'इस इंस्टाग्राम नेम और यूज़रनेम जनरेटर का उपयोग कैसे करें',
      howToSubheading: 'आकर्षक और साफ-सुथरे इंस्टाग्राम नाम बनाने के लिए ये 17 आसान कदम अपनाएं।',
      howToExampleLabel: 'उदाहरण',
      guideHeading: 'Complete Guide to Instagram Names and Usernames',
      guideSubheading: 'हिंदी या अंग्रेज़ी में पूरा गाइड और व्यावहारिक उदाहरण पढ़ें।',
      guideExamplesLabel: 'उदाहरण',
      featuresHeading: 'इस जनरेटर की प्रमुख विशेषताएँ',
      featuresSubheading: 'यादगार और नियम-सम्मत इंस्टाग्राम प्रोफाइल पहचान बनाने के लिए ज़रूरी सभी टूल्स।',
      faqHeading: 'अक्सर पूछे जाने वाले प्रश्न (FAQ)',
      faqSubheading: 'इंस्टाग्राम नाम, यूज़रनेम नियमों और उपलब्धता से जुड़े सही जवाब।',
      faqSearchPlaceholder: 'सवाल खोजें (जैसे: एस्थेटिक, सिंबल, उपलब्धता)...',
      expandAll: 'सभी खोलें',
      collapseAll: 'सभी बंद करें',
      showingCount: 'कुल प्रश्न',
      noFaqMatch: 'कोई मिलता-जुलता प्रश्न नहीं मिला। दूसरा शब्द आज़माएं।',
      disclaimerHeading: 'महत्वपूर्ण अस्वीकरण (Disclaimer)',
      disclaimerText:
        'RajSocialBox एक स्वतंत्र थर्ड-पार्टी टूल है और Instagram या Meta से संबद्ध, समर्थित या आधिकारिक रूप से जुड़ा नहीं है। यह टूल केवल रचनात्मक नाम और यूज़रनेम सुझाव बनाता है। जनरेट किए गए सुझावों की इंस्टाग्राम पर उपलब्धता की गारंटी नहीं है। कृपया उपयोग से पहले सीधे इंस्टाग्राम पर उपलब्धता जांचें और इंस्टाग्राम की वर्तमान नीतियों व नियमों का पालन करें।',
      relatedHeading: 'अन्य उपयोगी इंस्टाग्राम टूल्स',
      relatedSubheading: 'RajSocialBox पर प्रकाशित अन्य इंस्टाग्राम टूल्स का भी उपयोग करें।',
      plannedLabel: 'आगामी टूल (अभी प्रकाशित नहीं)',
      shareDesc: 'इस मुफ़्त इंस्टाग्राम नेम और यूज़रनेम जनरेटर को दोस्तों और क्रिएटर्स के साथ शेयर करें।',
    },
    examples: [
      {
        id: 'ex-personal',
        accountLabel: 'उदाहरण 1: व्यक्तिगत (Personal) अकाउंट',
        badge: 'पर्सनल · सिंपल',
        nameInput: 'राहुल (Rahul)',
        categoryInput: 'Personal / Lifestyle',
        toneInput: 'Simple',
        displayNames: ['राहुल', 'Rahul | Daily Notes', 'Just Rahul', 'Rahul Official'],
        usernames: ['@rahul.notes', '@justrahul', '@rahul_daily', '@heyrahul'],
        whyItWorks: 'साफ और साधारण हैंडल को दोस्त आसानी से पहचान लेते हैं और इसमें उलझाने वाले अंक नहीं होते।',
      },
      {
        id: 'ex-professional',
        accountLabel: 'उदाहरण 2: प्रोफेशनल अकाउंट',
        badge: 'प्रोफेशनल · मार्केटिंग',
        nameInput: 'प्रिया शर्मा (Priya Sharma)',
        categoryInput: 'Digital Marketing',
        toneInput: 'Professional',
        displayNames: ['Priya Sharma | Digital Marketing', 'Priya Sharma • Marketing Advisor', 'Priya Sharma HQ', 'PS | Growth Notes'],
        usernames: ['@priyasharma.dm', '@priya_marketing', '@priyasharmahq', '@by.priyasharma'],
        whyItWorks: 'पूरे नाम के साथ पेशा जोड़ने से क्लाइंट्स और रिक्रूटर्स को आपकी विशेषज्ञता तुरंत समझ आती है।',
        imageKey: 'professional',
      },
      {
        id: 'ex-business',
        accountLabel: 'उदाहरण 3: बिज़नेस अकाउंट',
        badge: 'बिज़नेस · फ़ूड',
        nameInput: 'Fresh Bites',
        categoryInput: 'Food Business',
        toneInput: 'Premium',
        displayNames: ['Fresh Bites Kitchen', 'Fresh Bites | Artisan Food', 'House of Fresh Bites', 'Fresh Bites Co.'],
        usernames: ['@freshbitesco', '@freshbites.kitchen', '@freshbiteshq', '@freshbites_in'],
        whyItWorks: 'Co., Kitchen या HQ जैसे व्यावसायिक शब्द ब्रांड का भरोसा बढ़ाते हैं और पैकेजिंग पर साफ दिखते हैं।',
      },
      {
        id: 'ex-creator',
        accountLabel: 'उदाहरण 4: क्रिएटर अकाउंट',
        badge: 'क्रिएटर · ट्रैवल',
        nameInput: 'अमन (Aman)',
        categoryInput: 'Travel Creator',
        toneInput: 'Creative',
        displayNames: ['Aman | Travel Stories', 'Aman Roams', 'Miles with Aman', 'Aman Atlas'],
        usernames: ['@amanroams', '@aman.atlas', '@milesbyaman', '@aman_travels'],
        whyItWorks: 'क्रिएटिव ट्रैवल शब्द एक सामान्य नाम को यादगार क्रिएटर पहचान में बदल देते हैं।',
      },
      {
        id: 'ex-aesthetic',
        accountLabel: 'उदाहरण 5: एस्थेटिक अकाउंट',
        badge: 'लाइफ़स्टाइल · एस्थेटिक',
        nameInput: 'अनन्या (Ananya)',
        categoryInput: 'Lifestyle',
        toneInput: 'Aesthetic',
        displayNames: ['Ananya | Quiet Days', 'Softly Ananya', 'Ananya Journal', 'Ananya Notes'],
        usernames: ['@softly.ananya', '@ananya.journal', '@ananya_archive', '@quietananya'],
        whyItWorks: 'Journal, archive और softly जैसे शांत शब्द बिना ज़्यादा सिंबल के खूबसूरत एस्थेटिक फील देते हैं।',
        imageKey: 'creatorAesthetic',
      },
      {
        id: 'ex-gaming',
        accountLabel: 'उदाहरण 6: गेमिंग अकाउंट',
        badge: 'गेमिंग · बोल्ड',
        nameInput: 'अर्जुन (Arjun)',
        categoryInput: 'Gaming',
        toneInput: 'Bold',
        displayNames: ['Arjun Plays', 'Arjun Arena', 'Clutch by Arjun', 'Arjun Live'],
        usernames: ['@arjunplays', '@arjun_arena', '@arjun.gg', '@arjun_clutch'],
        whyItWorks: 'छोटे गेमिंग शब्द (.gg, plays, arena) चैट में लिखने आसान होते हैं और स्ट्रीम ओवरले पर अच्छे लगते हैं।',
        imageKey: 'gaming',
      },
    ],
    howToSteps: [
      { number: 1, title: 'अपनी पसंदीदा भाषा चुनें', description: 'ऊपर दिए गए भाषा चयनकर्ता से हिंदी या अंग्रेज़ी चुनें। पूरा टूल और गाइड तुरंत बदल जाएगा।', example: 'हिंदी के लिए "हिंदी" चुनें।', iconKey: 'Globe' },
      { number: 2, title: 'अपना नाम या निकनेम लिखें', description: 'पहला नाम, पूरा नाम या निकनेम दर्ज करें। ब्रांड नाम के लिए इसे खाली भी छोड़ सकते हैं।', example: 'राहुल, प्रिया शर्मा या अमन', iconKey: 'User' },
      { number: 3, title: 'वैकल्पिक कीवर्ड जोड़ें', description: 'फोटोग्राफी, फिटनेस, कुकिंग या गेमिंग जैसा विषय लिखें ताकि सुझाव सटीक हों।', example: 'फोटोग्राफी, ट्रैवल', iconKey: 'Search' },
      { number: 4, title: 'अकाउंट टाइप चुनें', description: '20 विकल्पों में से अपना अकाउंट प्रकार चुनें — Personal, Business, Creator, Gaming आदि।', example: 'कंसल्टिंग प्रोफाइल के लिए Professional चुनें।', iconKey: 'Briefcase' },
      { number: 5, title: 'कैटेगरी चुनें', description: '20+ कैटेगरी में से सबसे उपयुक्त विकल्प चुनें या Other चुनें।', example: 'Travel & Adventure', iconKey: 'Layers' },
      { number: 6, title: 'जेंडर / ऑडियंस स्टाइल चुनें', description: 'आवश्यक हो तो Boy, Girl, Unisex या "निर्दिष्ट नहीं" चुनें।', example: 'लड़कों या लड़कियों के अनुरूप प्रीफ़िक्स।', iconKey: 'Users' },
      { number: 7, title: 'अपनी पसंदीदा टोन चुनें', description: '21 टोन में से एक चुनें जैसे Aesthetic, Professional, Minimal, Bold या Simple।', example: 'एडिटोरियल लुक के लिए Aesthetic।', iconKey: 'Sparkles' },
      { number: 8, title: 'नेम फॉर्मेट चुनें', description: 'मिक्स आइडिया के लिए Auto रखें या Name + Niche, Initial-Based, Short आदि चुनें।', example: 'Name + Profession', iconKey: 'Type' },
      { number: 9, title: 'स्पेशल कैरेक्टर्स चुनें', description: 'सेपरेटर (_ या .) और केवल डिस्प्ले नेम के लिए फॉन्ट या चिह्न चुनें।', example: '@priya.notes के लिए डॉट (.)।', iconKey: 'Hash' },
      { number: 10, title: 'इमोजी विकल्प खोलें और मैन्युअल चुनें', description: 'इमोजी डिफ़ॉल्ट रूप से बंद हैं। यदि चाहें तो खुद इमोजी चुनें; ये @यूज़रनेम में नहीं जुड़ते।', example: 'फोटोग्राफी से 📸 चुनें।', iconKey: 'Smile' },
      { number: 11, title: 'अतिरिक्त विकल्प सेट करें', description: 'छोटे/लंबे यूज़रनेम, अंक, अंडरस्कोर, डॉट और दोहराए गए अक्षरों से बचाव सेट करें।', example: 'अंक हटाएं + छोटे यूज़रनेम।', iconKey: 'SlidersHorizontal' },
      { number: 12, title: 'जनरेट पर क्लिक करें', description: 'बिना लॉगिन के तुरंत 25 डिस्प्ले नेम और 25 यूज़रनेम प्राप्त करें।', example: 'एक क्लिक में 50 कुल सुझाव।', iconKey: 'Zap' },
      { number: 13, title: '25 डिस्प्ले नेम की समीक्षा करें', description: 'फ़िल्टर व सॉर्ट का उपयोग करें और पसंदीदा नाम सेव करें।', example: '“Priya | Marketing” बनाम “Priya HQ”।', iconKey: 'LayoutGrid' },
      { number: 14, title: '25 यूज़रनेम की समीक्षा करें', description: 'प्रत्येक @हैंडल के साथ उसकी लंबाई और फॉर्मेट स्थिति जांचें।', example: '@priya.marketing (15 / 30 अक्षर)', iconKey: 'AtSign' },
      { number: 15, title: 'पसंदीदा परिणाम कॉपी करें', description: 'व्यक्तिगत कॉपी या Copy All बटन से अपने टॉप विकल्प नोट्स में सेव करें।', example: 'अपने टॉप 3 विकल्प कॉपी करें।', iconKey: 'Copy' },
      { number: 16, title: 'यूज़रनेम फॉर्मेट वैलिडेट करें', description: 'किसी भी बदलाव को वैलिडेटर में डालकर नियम जांचें।', example: 'जांचें कि अंत में डॉट (.) या डबल डॉट (..) न हो।', iconKey: 'ShieldCheck' },
      { number: 17, title: 'इंस्टाग्राम पर वास्तविक उपलब्धता जांचें', description: 'Instagram ऐप → Edit Profile में जाकर जांचें कि वह यूज़रनेम उपलब्ध है या नहीं।', example: 'यदि लिया जा चुका है तो अपना दूसरा सेव्ड विकल्प जांचें।', iconKey: 'CheckCircle2' },
    ],
    guideTopics: [
      {
        number: 1,
        heading: 'इंस्टाग्राम नेम जनरेटर क्या होता है?',
        paragraphs: [
          'इंस्टाग्राम नेम जनरेटर आपको प्रोफाइल के मुख्य डिस्प्ले नेम (Display Name) के लिए रचनात्मक सुझाव देता है। @यूज़रनेम के विपरीत डिस्प्ले नेम को यूनिक होना ज़रूरी नहीं होता।',
          'चूंकि इंस्टाग्राम सर्च में डिस्प्ले नेम दिखता है, इसलिए अपने नाम के साथ काम या नीश जोड़ने से सही दर्शक आपकी प्रोफाइल आसानी से खोज सकते हैं।',
        ],
        examples: ['राहुल | फिटनेस कोच', 'Ananya Journal', 'Fresh Bites Kitchen'],
      },
      {
        number: 2,
        heading: 'इंस्टाग्राम यूज़रनेम जनरेटर क्या होता है?',
        paragraphs: [
          'इंस्टाग्राम यूज़रनेम जनरेटर केवल वही @handle बनाता है जो इंस्टाग्राम के तकनीकी नियमों का पालन करते हैं: अधिकतम 30 अक्षर, अंग्रेज़ी अक्षर (a–z), अंक (0–9), डॉट (.) और अंडरस्कोर (_)।',
          'हिंदी नाम डालने पर भी यह टूल उसे साफ अंग्रेज़ी (Roman) अक्षरों में बदलकर वैध @यूज़रनेम तैयार करता है।',
        ],
        examples: ['@rahul.fit', '@ananya_notes', '@freshbitesco'],
      },
      {
        number: 3,
        heading: 'इंस्टाग्राम नेम और यूज़रनेम में अंतर',
        paragraphs: [
          'यूज़रनेम (@handle) आपका यूनिक प्रोफाइल लिंक होता है (instagram.com/username)। दो खातों का एक जैसा यूज़रनेम नहीं हो सकता और इसमें स्पेस या इमोजी नहीं चल सकते।',
          'डिस्प्ले नेम आपकी प्रोफाइल फोटो के नीचे बोल्ड अक्षरों में दिखता है। इसमें स्पेस, हिंदी/अंग्रेज़ी शब्द, सीमित यूनिकोड फॉन्ट और इमोजी लगाए जा सकते हैं।',
        ],
        examples: ['Display Name: प्रिया शर्मा | Digital Marketing', 'Username: @priyasharma.dm'],
      },
      {
        number: 4,
        heading: 'यादगार इंस्टाग्राम नाम कैसे चुनें',
        paragraphs: [
          'स्टाइल से पहले स्पष्टता को प्राथमिकता दें। ऐसा नाम चुनें जिसे पहली बार पढ़ने या सुनने वाला व्यक्ति कुछ ही मिनटों में सही स्पेलिंग के साथ याद रख सके।',
        ],
        examples: ['Aman | Travel Stories', 'Maya Bakes', 'Vikram Studio'],
      },
      {
        number: 5,
        heading: 'प्रोफेशनल इंस्टाग्राम यूज़रनेम कैसे बनाएं',
        paragraphs: [
          'करियर, कंसल्टिंग या फ्रीलांसिंग के लिए अपने असली नाम और प्रोफेशन का साफ संयोजन सबसे विश्वसनीय होता है। अनावश्यक जन्मवर्ष या बहुत सारे अंडरस्कोर से बचें।',
        ],
        examples: ['@priya.sharma', '@amanverma.design', '@rohan_advisory'],
      },
      {
        number: 6,
        heading: 'बिज़नेस अकाउंट के लिए यूज़रनेम कैसे चुनें',
        paragraphs: [
          'अपना हैंडल वेबसाइट डोमेन और दुकान/ब्रांड नाम के जितना संभव हो करीब रखें। यदि सटीक नाम उपलब्ध न हो तो co, hq, studio या official जोड़ें।',
        ],
        examples: ['@freshbitesco', '@freshbiteshq', '@freshbites.india'],
      },
      {
        number: 7,
        heading: 'क्रिएटर्स को यूज़रनेम कैसे चुनना चाहिए',
        paragraphs: [
          'सोचें कि जब आप रील में अपना नाम बोलेंगे या कोई आपको टैग करेगा तो वह कैसा सुनाई देगा। ऐसा हैंडल रखें जो भविष्य में कंटेंट बढ़ने पर भी फिट बैठे।',
        ],
        examples: ['@amancooks', '@lensbymeera', '@kabircreates'],
      },
      {
        number: 8,
        heading: 'एस्थेटिक इंस्टाग्राम नाम कैसे बनाएं',
        paragraphs: [
          'एस्थेटिक प्रोफाइल के लिए शांत और मिनिमल शब्द जैसे journal, archive, softly, notes और quiet बहुत असरदार होते हैं। बहुत अधिक जटिल फॉन्ट पढ़ने में दिक्कत पैदा कर सकते हैं।',
        ],
        examples: ['Ananya | Quiet Days', 'Sora Journal', '@softly.ananya'],
      },
      {
        number: 9,
        heading: 'यूज़रनेम में अपना असली नाम कैसे शामिल करें',
        paragraphs: [
          'सीधा नाम न मिलने पर सरनेम का इनिशियल, उल्टा क्रम या by, its, meet जैसे आसान प्रीफ़िक्स इस्तेमाल करके साफ पहचान बनाई जा सकती है।',
        ],
        examples: ['@r.sharma', '@byrahul', '@its.priya'],
      },
      {
        number: 10,
        heading: 'छोटा और यादगार यूज़रनेम कैसे चुनें',
        paragraphs: [
          '14 अक्षरों से छोटे यूज़रनेम कमेंट, टैग और स्टोरी मेंशन में पूरा दिखते हैं और टाइप करने में आसान होते हैं।',
        ],
        examples: ['@arjun.gg', '@priyahq', '@mayalab', '@amanfit'],
      },
      {
        number: 11,
        heading: 'अंक और मान्य चिह्नों (Symbols) का सही इस्तेमाल',
        paragraphs: [
          'इंस्टाग्राम यूज़रनेम में केवल डॉट (.) और अंडरस्कोर (_) की अनुमति देता है। शुरुआत या अंत में डॉट और लगातार दो डॉट (..) अमान्य होते हैं।',
        ],
        examples: ['मान्य: @studio.24, @rahul_fit', 'अमान्य: @rahul..fit, @.rahul, @rahul-fit'],
      },
      {
        number: 12,
        heading: 'कठिन या भ्रमित करने वाले यूज़रनेम से कैसे बचें',
        paragraphs: [
          'एक के बाद एक दोहराए गए अंडरस्कोर या अजीब अक्षरों से बचें। नाम को एक बार बोलकर देखें ताकि दूसरे लोग बिना गलती के खोज सकें।',
        ],
        examples: ['बचें: @rahul___official__99', 'बेहतर: @rahul.official'],
      },
      {
        number: 13,
        heading: 'इंस्टाग्राम यूज़रनेम उपलब्धता कैसे जांचें',
        paragraphs: [
          'कोई भी थर्ड-पार्टी वेबसाइट बिना आधिकारिक एक्सेस के लाइव उपलब्धता की गारंटी नहीं दे सकती। सबसे सही तरीका है Instagram ऐप खोलें → Edit Profile → Username में जाकर सीधा टेस्ट करें।',
        ],
        examples: ['Instagram App → Profile → Edit Profile → Username'],
      },
      {
        number: 14,
        heading: 'यूज़रनेम चुनते समय सामान्य गलतियाँ',
        paragraphs: [
          'गलत सिंबल चुनना, बहुत लंबा हैंडल बनाना, या यूट्यूब और लिंक्डइन से बिल्कुल अलग नाम रखना — इन आम गलतियों से बचना ज़रूरी है।',
        ],
        examples: ['बहुत लंबा: @the_official_rahul_sharma_daily_photos_2026', 'साफ़: @rahulsharma.photos'],
      },
      {
        number: 15,
        heading: 'पर्सनल ब्रांडिंग के लिए ज़रूरी सुझाव',
        paragraphs: [
          'अपने प्रमुख सोशल मीडिया प्लेटफॉर्म पर एक जैसा हैंडल रखें और बार-बार यूज़रनेम बदलने से बचें ताकि पुराने टैग व फॉलोअर्स आपको न खोएं।',
        ],
        examples: ['एक समान हैंडल: @priya.marketing'],
      },
    ],
    features: [
      { title: '25 डिस्प्ले नेम सुझाव', description: 'हर क्लिक पर 25 बिल्कुल अलग और उपयोगी डिस्प्ले नेम आइडियाज़।', iconKey: 'Sparkles' },
      { title: '25 यूज़रनेम सुझाव', description: 'इंस्टाग्राम फॉर्मेट नियमों के अनुसार वैलिडेट किए गए 25 @हैंडल।', iconKey: 'AtSign' },
      { title: '20 अकाउंट टाइप', description: 'Personal, Business, Professional, Creator, Brand और Gaming सहित 20 विकल्प।', iconKey: 'Briefcase' },
      { title: '20+ कैटेगरी', description: 'फ़ैशन, फ़िटनेस, फ़ूड, ट्रैवल, फोटोग्राफी और टेक के अनुरूप शब्दावली।', iconKey: 'Layers' },
      { title: '21 टोन विकल्प', description: 'Aesthetic, Professional, Minimal, Luxury, Bold और Simple सहित कई टोन।', iconKey: 'Palette' },
      { title: '24+ नेम फॉर्मेट', description: 'Auto मिक्स के अलावा Name + Niche, Initial-Based व Brand-Style फॉर्मेट।', iconKey: 'Type' },
      { title: 'वैकल्पिक कीवर्ड इनपुट', description: 'कीवर्ड डालें या बिना कीवर्ड के क्रिएटिव नाम बनाएं।', iconKey: 'Search' },
      { title: 'स्पेशल कैरेक्टर्स विकल्प', description: 'यूज़रनेम-सेफ़ (_ व .) और डिस्प्ले-नेम सिंबल की साफ अलग व्यवस्था।', iconKey: 'Hash' },
      { title: 'मैन्युअल इमोजी चयन', description: 'इमोजी केवल तभी जुड़ेंगे जब आप खुद 10 कैटेगरी में से चुनेंगे।', iconKey: 'Smile' },
      { title: 'हिंदी और अंग्रेज़ी इंटरफ़ेस', description: 'पूरा टूल, गाइड और FAQ एक क्लिक में हिंदी या अंग्रेज़ी में बदलें।', iconKey: 'Globe' },
      { title: 'व्यक्तिगत कॉपी बटन', description: 'हर नाम और यूज़रनेम के साथ तुरंत कॉपी सुविधा।', iconKey: 'Copy' },
      { title: 'सभी परिणाम एक साथ कॉपी', description: 'Copy All Names और Copy All Usernames से पूरा सेट कॉपी करें।', iconKey: 'ClipboardList' },
      { title: 'फेवरेट सेव सिस्टम', description: 'पसंदीदा सुझाव अपने ब्राउज़र में सेव करके तुलना करें।', iconKey: 'Heart' },
      { title: 'अलग से रीजनरेट करें', description: 'सेटिंग्स बदले बिना केवल नाम, केवल यूज़रनेम या दोनों फिर बनाएं।', iconKey: 'RefreshCw' },
      { title: 'यूज़रनेम फॉर्मेट वैलिडेटर', description: '30-अक्षर सीमा, मान्य अक्षर और डॉट नियम तुरंत जांचें।', iconKey: 'ShieldCheck' },
      { title: 'रियल-लाइफ़ उदाहरण', description: '6 असली-जैसे उदाहरणों से सही फॉर्मेट समझें।', iconKey: 'BookOpen' },
      { title: 'मोबाइल-फ़्रेंडली डिज़ाइन', description: 'फोन और डेस्कटॉप दोनों पर आसान व साफ लेआउट।', iconKey: 'Smartphone' },
      { title: 'बिल्कुल मुफ़्त', description: 'बिना लॉगिन, साइन-अप या शुल्क के सीधे ब्राउज़र में उपयोग करें।', iconKey: 'CheckCircle2' },
    ],
    faqs: [
      { question: 'इंस्टाग्राम यूज़रनेम जनरेटर क्या है?', answer: 'यह एक मुफ़्त ऑनलाइन टूल है जो आपके नाम, कीवर्ड, अकाउंट टाइप और टोन के आधार पर इंस्टाग्राम नियमों के अनुरूप @हैंडल सुझाव बनाता है।' },
      { question: 'मैं अपने नाम से इंस्टाग्राम नाम कैसे बनाऊं?', answer: 'Your Name बॉक्स में अपना पहला नाम, पूरा नाम या निकनेम लिखें, विकल्प चुनें और Generate दबाएं। आपको तुरंत 25 नाम और 25 यूज़रनेम मिलेंगे।' },
      { question: 'एस्थेटिक इंस्टाग्राम यूज़रनेम कैसे बनाएं?', answer: 'टोन में Aesthetic चुनें, अपनी कैटेगरी सेट करें और चाहें तो डॉट (.) या अंडरस्कोर (_) चालू करें। टूल शांत व मिनिमल शब्दों का साफ संयोजन देगा।' },
      { question: 'क्या लड़कों के लिए इंस्टाग्राम नाम जनरेट हो सकते हैं?', answer: 'हाँ। Gender / Audience Style में Boy चुनें और Cool, Bold, Stylish या Attitude टोन के साथ सुझाव प्राप्त करें।' },
      { question: 'क्या लड़कियों के लिए इंस्टाग्राम यूज़रनेम जनरेट हो सकते हैं?', answer: 'हाँ। Girl विकल्प चुनें और Aesthetic, Cute, Elegant या Classy टोन के साथ उपयुक्त सुझाव पाएं।' },
      { question: 'स्टाइलिश इंस्टाग्राम यूज़रनेम कैसे बनाएं?', answer: '@यूज़रनेम को साफ व मान्य रखें (केवल अक्षर, अंक, . और _) और स्टाइलिश यूनिकोड फॉन्ट का प्रयोग केवल डिस्प्ले नेम में करें।' },
      { question: 'क्या इंस्टाग्राम यूज़रनेम में सिंबल इस्तेमाल कर सकते हैं?', answer: 'इंस्टाग्राम यूज़रनेम में केवल डॉट (.) और अंडरस्कोर (_) ही मान्य हैं। स्पेस, इमोजी या सजावटी चिह्न यूज़रनेम में नहीं चलते।' },
      { question: 'प्रोफेशनल इंस्टाग्राम यूज़रनेम कैसे बनाएं?', answer: 'Account Type और Tone में Professional चुनें, पूरा नाम व फील्ड कीवर्ड डालें और Avoid numbers चालू रखें।' },
      { question: 'क्या मैं अपने बिज़नेस के लिए यूज़रनेम जनरेट कर सकता हूँ?', answer: 'हाँ। Business या Brand चुनें और अपना ब्रांड नाम व कैटेगरी भरकर पेशेवर हैंडल आइडियाज़ पाएं।' },
      { question: 'यूनिक इंस्टाग्राम यूज़रनेम कैसे चुनें?', answer: 'लंबी रैंडम संख्याओं की जगह अपने नाम के साथ नीश शब्द, इनिशियल या साफ सेपरेटर जोड़ें।' },
      { question: 'इंस्टाग्राम नेम और यूज़रनेम में क्या अंतर है?', answer: 'डिस्प्ले नेम प्रोफाइल का शीर्षक है जिसमें स्पेस व इमोजी चल सकते हैं। यूज़रनेम (@handle) आपका यूनिक पता है जिसमें अधिकतम 30 अक्षर और केवल a-z, 0-9, . व _ मान्य हैं।' },
      { question: 'क्या बिना अपना नाम डाले यूज़रनेम जनरेट किए जा सकते हैं?', answer: 'हाँ। नाम का बॉक्स खाली छोड़ें या "बिना व्यक्तिगत नाम के बनाएं" विकल्प चालू करें।' },
      { question: 'क्या मैं अपने इंस्टाग्राम नाम में इमोजी लगा सकता हूँ?', answer: 'हाँ, केवल डिस्प्ले नेम में इमोजी अनुमत हैं (@यूज़रनेम में नहीं)। इस टूल में इमोजी मैन्युअल रूप से चुनने पर ही जुड़ते हैं।' },
      { question: 'इंस्टाग्राम यूज़रनेम उपलब्धता कैसे जांचें?', answer: 'आधिकारिक Instagram ऐप → Profile → Edit Profile → Username में जाकर अपना चुना हुआ हैंडल जांचें।' },
      { question: 'क्या जनरेट किए गए यूज़रनेम के उपलब्ध होने की गारंटी है?', answer: 'नहीं। यह टूल केवल फॉर्मेट नियम जांचता है। उपयोग से पहले सीधे इंस्टाग्राम पर उपलब्धता की पुष्टि करें।' },
      { question: 'क्या हिंदी में यूज़रनेम जनरेट किए जा सकते हैं?', answer: 'हाँ। आप हिंदी में इनपुट दे सकते हैं। डिस्प्ले नेम हिंदी/अंग्रेज़ी में बनेंगे और @यूज़रनेम स्वतः वैध अंग्रेज़ी (Roman) अक्षरों में बदल दिए जाएंगे।' },
      { question: 'छोटा इंस्टाग्राम यूज़रनेम कैसे बनाएं?', answer: 'Additional Options में "छोटे यूज़रनेम" और "अंक न लगाएं" विकल्प चालू करें।' },
      { question: 'क्या एक साथ कई यूज़रनेम आइडियाज़ जनरेट हो सकते हैं?', answer: 'हाँ। हर क्लिक पर ठीक 25 डिस्प्ले नेम और 25 यूज़रनेम एक साथ बनते हैं।' },
    ],
    articleSections: [
      {
        heading: 'अपना इंस्टाग्राम नेम और यूज़रनेम बनाएं',
        paragraphs: [
          'इंस्टाग्राम पर आपकी पहली पहचान आपका डिस्प्ले नेम और @यूज़रनेम होता है। साफ और यादगार नाम चुनने से फॉलोअर्स, क्लाइंट्स और ब्रांड आपको आसानी से खोज व टैग कर सकते हैं।',
          'यह टूल दोनों आवश्यकताओं — इंस्टाग्राम नेम जनरेटर और इंस्टाग्राम यूज़रनेम जनरेटर — को एक ही जगह साफ नियमों के साथ पूरा करता है।',
        ],
      },
      {
        heading: 'इंस्टाग्राम नेम और यूज़रनेम जनरेटर कैसे काम करता है',
        paragraphs: [
          'यह टूल आपके नाम, कीवर्ड, अकाउंट टाइप, कैटेगरी, जेंडर स्टाइल, टोन और फॉर्मेट को मिलाकर हर बार 25 अलग डिस्प्ले नेम और 25 फॉर्मेट-वैलिडेटेड @यूज़रनेम बनाता है। सब कुछ सीधे आपके ब्राउज़र में सुरक्षित रूप से चलता है।',
        ],
      },
      {
        heading: 'अलग-अलग अकाउंट्स के लिए यूज़रनेम आइडियाज़',
        paragraphs: [
          'प्रोफेशनल, बिज़नेस, क्रिएटर, एस्थेटिक, लड़कों, लड़कियों और गेमिंग — हर अकाउंट के लिए टोन और शब्दों का चुनाव अलग होता है। ऊपर दिए गए रियल-लाइफ़ उदाहरणों और गाइड की मदद से अपने लिए सबसे उपयुक्त विकल्प चुनें।',
        ],
      },
    ],
  },
};
