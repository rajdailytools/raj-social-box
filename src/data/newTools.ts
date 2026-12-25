import type { ToolDefinition } from './tools';
import { ALL_COUNTRY_SLUGS } from './countries';

export const NEW_TOOLS: ToolDefinition[] = [
  {
    id: 'instagram-video-downloader',
    slug: 'instagram-video-downloader',
    name: 'Instagram Video Downloader',
    shortTitle: 'IG Downloader',
    description:
      'Validate and download supported public Instagram Reels, Stories, Videos, Photos, and Carousel posts directly in your browser.',
    metaTitle: 'Instagram Video Downloader – Download Reels, Stories & Photos in HD',
    metaDescription:
      'Download Instagram Reels, Stories, Videos and Photos online in HD. Preview supported media and save content easily with our free Instagram downloader.',
    primaryCategory: 'instagram-tools',
    categories: ['instagram-tools', 'reels-shorts-tools', 'video-creator-tools', 'social-media-productivity-tools'],
    badgeLabel: 'INSTAGRAM',
    accentColor: 'pink',
    iconName: 'Instagram',
    featured: true,
    popular: true,
    recentlyAdded: true,
    status: 'published',
    platforms: ['Instagram'],
    filterCategories: ['Image and Design Utilities'],
    toolType: 'Converters',
    contentTypes: ['Reels', 'Stories', 'Videos', 'Posts'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: [
      'instagram video downloader',
      'instagram reels downloader',
      'instagram story downloader',
      'instagram photo downloader',
      'instagram carousel downloader',
      'download instagram mp4',
      'save instagram reels',
    ],
    howToSteps: [
      'Copy the link of a public Instagram Reel, Story, Video, Photo, or Carousel post.',
      'Select the matching media tab (Reels, Stories, Videos, Photos, or Carousel).',
      'Paste the link using Paste Link or Ctrl+V and click Download.',
      'Preview the returned media and save the available file directly to your device.',
    ],
    examples: [
      {
        title: 'Save a Public Reel Backup',
        inputSummary: 'Tab: Reels · URL: https://www.instagram.com/reel/EXAMPLECODE/',
        outputSummary: 'Validated Reel link ready for server-side media lookup, preview player, and MP4 download when provider API is configured.',
      },
    ],
    seoSections: [
      {
        heading: 'Save Supported Public Instagram Media Responsibly',
        paragraphs: [
          'The Instagram Video Downloader validates public Reel, Story, Video, Photo, and Carousel URLs directly in your browser without requiring your Instagram login.',
          'Always use this tool only for your own content or publicly accessible media you have permission to save.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need to log into my Instagram account?',
        answer:
          'No. RajSocialBox never asks for your Instagram password or private session tokens.',
      },
    ],
    relatedToolSlugs: [
      'instagram-caption-generator',
      'instagram-username-generator',
      'instagram-engagement-rate-calculator',
      'instagram-reel-idea-generator',
    ],
    relatedArticleSlugs: [
      'how-to-write-better-instagram-captions',
      'how-to-generate-relevant-instagram-hashtags',
      'how-to-improve-social-media-engagement',
      'what-is-instagram-engagement-rate',
    ],
  },
  {
    id: 'instagram-name-username-generator',
    slug: 'instagram-name-username-generator',
    name: 'Instagram Name & Username Generator',
    shortTitle: 'IG Name & Handle',
    description:
      'Generate 25 distinct Instagram display names and 25 format-validated @usernames for personal, professional, business, creator, aesthetic, and gaming accounts.',
    metaTitle: 'Instagram Name & Username Generator – Create 25 Unique Ideas Free',
    metaDescription:
      'Generate 25 Instagram names and 25 usernames instantly. Create stylish, aesthetic, professional and business Instagram name ideas with our free generator.',
    primaryCategory: 'instagram-tools',
    categories: ['instagram-tools', 'profile-bio-tools', 'social-media-content-tools'],
    badgeLabel: 'INSTAGRAM',
    accentColor: 'pink',
    iconName: 'AtSign',
    featured: true,
    popular: true,
    recentlyAdded: true,
    status: 'published',
    platforms: ['Instagram'],
    filterCategories: ['Username Tools', 'Bio Tools'],
    toolType: 'Generators',
    contentTypes: ['Profiles'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: [
      'instagram name generator',
      'instagram username generator',
      'instagram username ideas',
      'instagram name ideas',
      'aesthetic instagram username',
      'instagram name style for boy',
      'instagram name style for girl',
      'professional instagram username',
      'business instagram username',
    ],
    howToSteps: [
      'Choose English or Hindi and optionally enter your name and niche keyword.',
      'Select account type, category, gender/audience style, tone, and format.',
      'Configure optional special characters, manual emojis, or username rules.',
      'Generate 25 display names and 25 format-validated @usernames, copy favourites, and verify live availability inside Instagram.',
    ],
    examples: [
      {
        title: 'Professional Creator Profile',
        inputSummary: 'Name: Priya Sharma · Keyword: marketing · Tone: Professional',
        outputSummary: 'Display: Priya Sharma | Digital Marketing · Username: @priyasharma.dm (illustrative example)',
      },
    ],
    seoSections: [
      {
        heading: 'Generate Display Names & Valid @Handles Together',
        paragraphs: [
          'Separate Instagram Display Name styling from strict @username rules so every generated handle follows Instagram character, period, and 30-character limits.',
          'Always verify real-time availability directly inside the Instagram app before finalizing branding.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are generated Instagram usernames guaranteed to be available?',
        answer:
          'No. Format validation checks Instagram length and symbol rules locally; confirm live availability directly inside Instagram.',
      },
    ],
    relatedToolSlugs: [
      'social-media-bio-generator',
      'instagram-caption-generator',
      'hashtag-generator',
      'instagram-username-generator',
      'instagram-video-downloader',
    ],
    relatedArticleSlugs: [
      'how-to-create-an-effective-social-media-bio',
      'how-to-write-better-instagram-captions',
    ],
  },
  {
    id: 'youtube-channel-name-generator',
    slug: 'youtube-channel-name-generator',
    name: 'YouTube Channel Name Generator',
    shortTitle: 'YT Channel Names',
    description:
      'Generate memorable YouTube channel name ideas with instant @handle previews across Creator, Authority, Tech, and Minimal styles.',
    metaTitle: 'YouTube Channel Name Generator – Brand & Handle Ideas | RajSocialBox',
    metaDescription:
      'Brainstorm clean YouTube channel names and @handle previews by keyword, niche, and style right in your browser.',
    primaryCategory: 'youtube-tools',
    categories: ['youtube-tools', 'social-media-content-tools'],
    badgeLabel: 'YOUTUBE',
    accentColor: 'pink',
    iconName: 'PlaySquare',
    featured: false,
    popular: true,
    recentlyAdded: true,
    status: 'published',
    platforms: ['YouTube'],
    filterCategories: ['Username Tools', 'YouTube SEO Tools'],
    toolType: 'Generators',
    contentTypes: ['Profiles', 'Videos'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['youtube channel name', 'youtube handle', 'channel branding', 'creator name'],
    howToSteps: [
      'Enter a core brand word, topic, or creator name.',
      'Add a secondary niche keyword such as Tech, Travel, Finance, or Tutorials.',
      'Pick a channel style and generate instant name + @handle previews.',
      'Copy your shortlist and confirm live handle availability inside YouTube Studio.',
    ],
    examples: [
      {
        title: 'Tech Tutorial Channel',
        inputSummary: 'Keyword: Focus · Niche: Code · Style: Tech',
        outputSummary: 'Focus Stack (@focusstack), Focus Explained (@focusexplained), FocusHQ (@focushq)',
      },
    ],
    seoSections: [
      {
        heading: 'Choosing a Memorable YouTube Channel Name',
        paragraphs: [
          'A clear channel name sets expectations before viewers tap your first video. Short names that are easy to pronounce and spell tend to stick in memory across podcasts, Shorts, and search results.',
          'Always verify live handle availability and trademarks inside YouTube Studio before creating logos or banners.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does this check real-time YouTube handle availability?',
        answer:
          'No. RajSocialBox generates structured naming ideas locally and never spoofs live availability checks. Confirm availability directly inside YouTube Studio.',
      },
    ],
    relatedToolSlugs: ['youtube-title-generator', 'youtube-description-generator', 'youtube-tag-generator', 'instagram-username-generator'],
    relatedArticleSlugs: [],
  },
  {
    id: 'youtube-watch-time-calculator',
    slug: 'youtube-watch-time-calculator',
    name: 'YouTube Watch Time Calculator',
    shortTitle: 'Watch Time Calc',
    description:
      'Convert video views and average view duration into total watch hours, minutes, and progress toward your 4,000-hour goal.',
    metaTitle: 'YouTube Watch Time Calculator – 4,000-Hour Progress Math | RajSocialBox',
    metaDescription:
      'Calculate total YouTube watch time hours and estimate views needed to reach your watch-hour milestone with transparent math.',
    primaryCategory: 'youtube-tools',
    categories: ['youtube-tools', 'social-media-analytics'],
    badgeLabel: 'YOUTUBE',
    accentColor: 'cyan',
    iconName: 'Timer',
    featured: false,
    popular: true,
    recentlyAdded: true,
    status: 'published',
    platforms: ['YouTube'],
    filterCategories: ['Social Media Analytics', 'Growth Calculators', 'YouTube SEO Tools'],
    toolType: 'Calculators',
    contentTypes: ['Videos'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['youtube watch time', '4000 hours', 'average view duration', 'ypp calculator'],
    howToSteps: [
      'Enter your total valid video views.',
      'Enter average view duration in minutes and seconds from YouTube Studio.',
      'Set your target watch-hour milestone (defaults to 4,000 hours).',
      'Review watch hours, equivalent days, remaining hours, and copy the summary.',
    ],
    examples: [
      {
        title: 'Channel Audit Example',
        inputSummary: 'Views: 12,000 · Avg Duration: 4m 30s · Goal: 4,000 hrs',
        outputSummary: 'Total Watch Time: 900.00 hrs (22.5% of 4,000 hrs goal).',
      },
    ],
    seoSections: [
      {
        heading: 'How Watch Time Hours Are Calculated',
        paragraphs: [
          'Total watch time equals total views multiplied by average view duration converted to hours: (Views × (Minutes + Seconds ÷ 60)) ÷ 60.',
          'Note that YouTube Partner Program eligibility counts valid public long-form watch hours inside a rolling 12-month window; Shorts views are tracked separately.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do Shorts views count toward the 4,000 watch hours goal?',
        answer:
          'No. YouTube evaluates public long-form video watch hours separately from Shorts feed views for monetization eligibility.',
      },
    ],
    relatedToolSlugs: ['youtube-revenue-estimator', 'social-media-growth-calculator', 'youtube-title-generator', 'youtube-thumbnail-size-checker'],
    relatedArticleSlugs: [],
  },
  {
    id: 'youtube-revenue-estimator',
    slug: 'youtube-revenue-estimator',
    name: 'YouTube Revenue Estimator',
    shortTitle: 'Revenue Estimator',
    description:
      'Estimate daily, monthly, and yearly YouTube earnings ranges from views and RPM with local currency formatting for 10 countries.',
    metaTitle: 'YouTube Revenue Estimator – RPM Range Calculator (10 Currencies) | RajSocialBox',
    metaDescription:
      'Estimate YouTube earnings ranges from daily views and RPM with approximate INR, USD, GBP, CAD, AUD, EUR, AED, SGD, and JPY display.',
    primaryCategory: 'youtube-tools',
    categories: ['youtube-tools', 'social-media-analytics'],
    badgeLabel: 'YOUTUBE',
    accentColor: 'purple',
    iconName: 'DollarSign',
    featured: false,
    popular: true,
    recentlyAdded: true,
    status: 'published',
    platforms: ['YouTube'],
    filterCategories: ['Social Media Analytics', 'Growth Calculators'],
    toolType: 'Calculators',
    contentTypes: ['Videos', 'Shorts'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['youtube revenue', 'rpm calculator', 'adsense estimate', 'inr', 'usd', 'gbp', 'eur'],
    howToSteps: [
      'Enter your estimated daily video views.',
      'Set realistic Low and High RPM values (USD per 1,000 views) based on your niche and audience.',
      'Choose your preferred display currency across 10 countries.',
      'Review illustrative daily, monthly, and yearly earnings ranges.',
    ],
    examples: [
      {
        title: '5,000 Daily Views Scenario',
        inputSummary: 'Daily Views: 5,000 · RPM: $1.50 – $4.50 · Currency: USD',
        outputSummary: 'Est. Monthly: $225.00 – $675.00 (mathematical estimate only).',
      },
    ],
    seoSections: [
      {
        heading: 'Important Estimate & Currency Notice',
        paragraphs: [
          'This estimator multiplies views ÷ 1,000 by your entered RPM range. Actual YouTube monetization payouts fluctuate significantly by viewer geography, ad formats, advertiser seasonality, and monetization eligibility.',
          'Local currency values use fixed reference exchange rates strictly for convenient rough comparison.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are these guaranteed YouTube earnings?',
        answer:
          'No. Figures are purely mathematical illustrations based on your manual RPM assumptions and do not reflect live AdSense bids or account payouts.',
      },
    ],
    relatedToolSlugs: ['youtube-watch-time-calculator', 'social-media-growth-calculator', 'youtube-description-generator', 'social-media-campaign-planner'],
    relatedArticleSlugs: [],
  },
  {
    id: 'instagram-reel-idea-generator',
    slug: 'instagram-reel-idea-generator',
    name: 'Instagram Reel Idea Generator',
    shortTitle: 'Reel Idea Generator',
    description:
      'Generate structured Instagram Reel and Shorts storyboards with opening hooks, scene breakdowns, and goal-matched CTAs.',
    metaTitle: 'Instagram Reel Idea Generator – Hooks & Storyboards | RajSocialBox',
    metaDescription:
      'Create practical Instagram Reel and YouTube Shorts ideas with 3-second hooks, timed scene steps, and call-to-action prompts.',
    primaryCategory: 'instagram-tools',
    categories: ['instagram-tools', 'social-media-content-tools'],
    badgeLabel: 'INSTAGRAM',
    accentColor: 'pink',
    iconName: 'Film',
    featured: false,
    popular: true,
    recentlyAdded: true,
    status: 'published',
    platforms: ['Instagram', 'YouTube', 'TikTok'],
    filterCategories: ['Content Idea Generators'],
    toolType: 'Generators',
    contentTypes: ['Reels', 'Shorts', 'Videos'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['reel ideas', 'instagram reels', 'short video storyboard', 'hooks', 'shorts ideas'],
    howToSteps: [
      'Enter your Reel topic or creator niche.',
      'Choose a video format (Tutorial, Behind the Scenes, Myth Busting, or Comparison).',
      'Select your primary goal (Saves, Comments, Shares, or Follows).',
      'Generate 4 timed storyboards and copy your favorite brief.',
    ],
    examples: [
      {
        title: 'Save-Focused Reel',
        inputSummary: 'Topic: smartphone photography · Format: Tutorial · Goal: Saves',
        outputSummary: 'Timed 0–3s hook, 3–18s step walkthrough, 18–25s checklist frame + save CTA.',
      },
    ],
    seoSections: [
      {
        heading: 'Structuring Short Videos for Completion Rate',
        paragraphs: [
          'The first three seconds establish whether a viewer pauses or keeps swiping. Pairing a clear visual outcome with a concise hook and rapid jump cuts keeps short-form storytelling focused without unnecessary filler.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I use these storyboards for YouTube Shorts or TikTok?',
        answer:
          'Yes. Every generated structure uses clean vertical short-form timing (20–30 seconds) adaptable for Instagram Reels, YouTube Shorts, and TikTok.',
      },
    ],
    relatedToolSlugs: ['instagram-caption-generator', 'hashtag-generator', 'social-media-post-idea-generator', 'instagram-engagement-rate-calculator'],
    relatedArticleSlugs: [],
  },
  {
    id: 'facebook-engagement-calculator',
    slug: 'facebook-engagement-calculator',
    name: 'Facebook Page Engagement Calculator',
    shortTitle: 'FB Engagement Calc',
    description:
      'Calculate Facebook Page engagement rate by followers and post reach using reactions, comments, and shares with transparent formulas.',
    metaTitle: 'Facebook Page Engagement Calculator – Formula Breakdown | RajSocialBox',
    metaDescription:
      'Measure Facebook Page engagement rate accurately from reactions, comments, shares, followers, and optional reach.',
    primaryCategory: 'facebook-tools',
    categories: ['facebook-tools', 'social-media-analytics'],
    badgeLabel: 'FACEBOOK',
    accentColor: 'cyan',
    iconName: 'Calculator',
    featured: false,
    popular: false,
    recentlyAdded: true,
    status: 'published',
    platforms: ['Facebook'],
    filterCategories: ['Engagement Calculators', 'Social Media Analytics'],
    toolType: 'Calculators',
    contentTypes: ['Posts', 'Profiles'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['facebook engagement', 'page engagement rate', 'reactions', 'shares', 'reach'],
    howToSteps: [
      'Enter your Facebook Page follower count.',
      'Input reactions/likes, comments, and shares from your post or Page Insights.',
      'Optionally add post reach to calculate Engagement Rate by Reach.',
      'Copy the formula-backed summary for reports or client updates.',
    ],
    examples: [
      {
        title: 'Local Business Page Post',
        inputSummary: 'Followers: 8,500 · Reactions: 190 · Comments: 34 · Shares: 22',
        outputSummary: 'Total Interactions: 246 · ER by Followers: 2.89%.',
      },
    ],
    seoSections: [
      {
        heading: 'Measuring Facebook Interactions Without Login',
        paragraphs: [
          'Use figures directly from Meta Business Suite or public post counts. Comparing ER by Reach alongside ER by Followers separates distribution swings from true content relevance.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does this connect to my Facebook Page?',
        answer:
          'No. Everything calculates strictly from the numbers you enter locally in your browser.',
      },
    ],
    relatedToolSlugs: ['facebook-post-formatter', 'instagram-engagement-rate-calculator', 'social-media-growth-calculator', 'social-media-link-generator'],
    relatedArticleSlugs: [],
  },
  {
    id: 'tiktok-caption-generator',
    slug: 'tiktok-caption-generator',
    name: 'TikTok Caption Generator',
    shortTitle: 'TikTok Captions',
    description:
      'Write concise, searchable TikTok captions with curiosity, educational, or casual hooks and a live 4,000-character meter.',
    metaTitle: 'TikTok Caption Generator – Hook & Keyword Drafts | RajSocialBox',
    metaDescription:
      'Generate editable TikTok captions with keyword hashtags and real-time 4,000-character validation directly in your browser.',
    primaryCategory: 'tiktok-tools',
    categories: ['tiktok-tools', 'hashtag-caption-tools'],
    badgeLabel: 'TIKTOK',
    accentColor: 'cyan',
    iconName: 'MessageSquareQuote',
    featured: false,
    popular: true,
    recentlyAdded: true,
    status: 'published',
    platforms: ['TikTok'],
    filterCategories: ['Caption Tools'],
    toolType: 'Generators',
    contentTypes: ['Captions', 'Videos'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['tiktok caption', 'tiktok hook', 'short video caption', 'tiktok seo'],
    howToSteps: [
      'Describe your TikTok video topic.',
      'Optionally add comma-separated focus keywords to format clean hashtags.',
      'Select Curiosity, Educational, or Casual tone.',
      'Edit any generated draft inline and copy with one click.',
    ],
    examples: [
      {
        title: 'Quick Desk Setup Clip',
        inputSummary: 'Topic: desk cable management · Keywords: desksetup, tech · Tone: Educational',
        outputSummary: 'Quick breakdown: how to get better results with desk cable management in 3 steps. #desksetup #tech',
      },
    ],
    seoSections: [
      {
        heading: 'Short Hooks + Clear Search Context on TikTok',
        paragraphs: [
          'TikTok captions support up to 4,000 characters, giving creators space to include natural topic keywords while keeping the opening line tight so it does not crowd the video frame.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does this guarantee viral reach or trending status?',
        answer:
          'No. Suggestions are clean writing frameworks with no fabricated trend promises.',
      },
    ],
    relatedToolSlugs: ['tiktok-username-generator', 'tiktok-engagement-calculator', 'hashtag-generator', 'social-media-character-counter'],
    relatedArticleSlugs: [],
  },
  {
    id: 'tiktok-username-generator',
    slug: 'tiktok-username-generator',
    name: 'TikTok Username Generator',
    shortTitle: 'TikTok Usernames',
    description:
      'Generate rule-validated TikTok username ideas constrained strictly to the 24-character limit with instant copy.',
    metaTitle: 'TikTok Username Generator – 24-Char Validated Handles | RajSocialBox',
    metaDescription:
      'Create catchy, valid TikTok @handles under 24 characters using letters, digits, underscores, and periods.',
    primaryCategory: 'tiktok-tools',
    categories: ['tiktok-tools', 'social-media-content-tools'],
    badgeLabel: 'TIKTOK',
    accentColor: 'purple',
    iconName: 'AtSign',
    featured: false,
    popular: false,
    recentlyAdded: true,
    status: 'published',
    platforms: ['TikTok'],
    filterCategories: ['Username Tools'],
    toolType: 'Generators',
    contentTypes: ['Profiles'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['tiktok username', 'tiktok handle', '24 characters', 'handle generator'],
    howToSteps: [
      'Enter your name, creator word, or brand keyword.',
      'Optionally add a short niche word.',
      'Choose a handle style and generate rule-validated suggestions.',
      'Copy favorites and verify availability inside TikTok.',
    ],
    examples: [
      {
        title: 'Creator Handle Ideas',
        inputSummary: 'Name: maya · Niche: bake · Style: Creator',
        outputSummary: '@mayabake, @maya.bake, @maya_daily, @itsmaya, @mayacreates',
      },
    ],
    seoSections: [
      {
        heading: 'TikTok Username Rules',
        paragraphs: [
          'TikTok usernames allow up to 24 characters consisting of letters, numbers, underscores, and periods (no trailing periods). Always verify live availability inside the app.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can this verify if a TikTok username is taken?',
        answer:
          'No. We validate formatting rules locally and recommend checking final availability inside TikTok.',
      },
    ],
    relatedToolSlugs: ['tiktok-caption-generator', 'instagram-username-generator', 'social-media-bio-generator', 'tiktok-engagement-calculator'],
    relatedArticleSlugs: [],
  },
  {
    id: 'tiktok-engagement-calculator',
    slug: 'tiktok-engagement-calculator',
    name: 'TikTok Engagement Rate Calculator',
    shortTitle: 'TikTok ER Calc',
    description:
      'Calculate TikTok engagement rate by views and by followers using likes, comments, shares, and bookmarks.',
    metaTitle: 'TikTok Engagement Rate Calculator – Views & Followers | RajSocialBox',
    metaDescription:
      'Measure TikTok video engagement rate from likes, comments, shares, bookmarks, views, and followers with transparent formulas.',
    primaryCategory: 'tiktok-tools',
    categories: ['tiktok-tools', 'social-media-analytics'],
    badgeLabel: 'TIKTOK',
    accentColor: 'cyan',
    iconName: 'Percent',
    featured: false,
    popular: false,
    recentlyAdded: true,
    status: 'published',
    platforms: ['TikTok'],
    filterCategories: ['Engagement Calculators', 'Social Media Analytics'],
    toolType: 'Calculators',
    contentTypes: ['Videos', 'Profiles'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['tiktok engagement rate', 'er by views', 'bookmarks', 'tiktok analytics'],
    howToSteps: [
      'Enter video views and/or follower count.',
      'Add likes, comments, shares, and bookmarks/saves.',
      'Review ER by Views and ER by Followers instantly and copy the breakdown.',
    ],
    examples: [
      {
        title: 'Short Video Check',
        inputSummary: 'Views: 25,000 · Likes: 1,850 · Comments: 92 · Shares: 140 · Saves: 210',
        outputSummary: 'Total: 2,292 · ER by Views: 9.17%.',
      },
    ],
    seoSections: [
      {
        heading: 'Why ER by Views Matters on TikTok',
        paragraphs: [
          'Because TikTok distributes videos heavily to non-followers via the For You feed, comparing total interactions against video views often reflects content quality more accurately than follower count alone.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does this pull live TikTok account stats?',
        answer:
          'No. Enter your verified figures from TikTok Analytics manually for accurate local math.',
      },
    ],
    relatedToolSlugs: ['instagram-engagement-rate-calculator', 'facebook-engagement-calculator', 'tiktok-caption-generator', 'social-media-growth-calculator'],
    relatedArticleSlugs: [],
  },
  {
    id: 'linkedin-headline-generator',
    slug: 'linkedin-headline-generator',
    name: 'LinkedIn Headline Generator',
    shortTitle: 'LinkedIn Headlines',
    description:
      'Build crisp, editable 220-character LinkedIn headlines combining your role, audience served, core outcome, and specialty keywords.',
    metaTitle: 'LinkedIn Headline Generator – 220-Char Profile Builder | RajSocialBox',
    metaDescription:
      'Draft sharp LinkedIn profile headlines tailored to your role, audience, and measurable outcomes with a live 220-character limit.',
    primaryCategory: 'linkedin-tools',
    categories: ['linkedin-tools', 'social-media-content-tools'],
    badgeLabel: 'LINKEDIN',
    accentColor: 'purple',
    iconName: 'Briefcase',
    featured: false,
    popular: true,
    recentlyAdded: true,
    status: 'published',
    platforms: ['LinkedIn'],
    filterCategories: ['Bio Tools'],
    toolType: 'Generators',
    contentTypes: ['Profiles'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['linkedin headline', 'linkedin bio', 'professional headline', '220 chars'],
    howToSteps: [
      'Enter your current role or specialty title.',
      'Specify the audience or customers you serve.',
      'Optionally add the outcome you help achieve and 1–3 specialty keywords.',
      'Edit any draft directly with live 220-character counting and copy.',
    ],
    examples: [
      {
        title: 'Product Designer Profile',
        inputSummary: 'Role: Product Designer · Audience: SaaS teams · Outcome: simplify onboarding',
        outputSummary: 'Product Designer | Helping SaaS teams simplify onboarding | UX Research',
      },
    ],
    seoSections: [
      {
        heading: 'Structuring a Searchable LinkedIn Headline',
        paragraphs: [
          'Your headline travels everywhere with your name—in search results, connection requests, and comments. Naming your role and the audience you serve communicates value far more clearly than a single generic job title.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the LinkedIn headline character limit?',
        answer: 'LinkedIn allows up to 220 characters in your profile headline.',
      },
    ],
    relatedToolSlugs: ['linkedin-post-generator', 'social-media-bio-generator', 'social-media-character-counter', 'hashtag-generator'],
    relatedArticleSlugs: [],
  },
  {
    id: 'linkedin-post-generator',
    slug: 'linkedin-post-generator',
    name: 'LinkedIn Post Generator',
    shortTitle: 'LinkedIn Posts',
    description:
      'Draft structured LinkedIn posts using Lessons Learned, How-To Framework, or Short Insight layouts with a live 210-character fold preview.',
    metaTitle: 'LinkedIn Post Generator – Structured Drafts & Fold Preview | RajSocialBox',
    metaDescription:
      'Write clean, editable LinkedIn posts with Lessons Learned and How-To templates plus live "...see more" preview and 3,000-char counter.',
    primaryCategory: 'linkedin-tools',
    categories: ['linkedin-tools', 'hashtag-caption-tools'],
    badgeLabel: 'LINKEDIN',
    accentColor: 'purple',
    iconName: 'FileText',
    featured: false,
    popular: false,
    recentlyAdded: true,
    status: 'published',
    platforms: ['LinkedIn'],
    filterCategories: ['Caption Tools', 'Content Idea Generators'],
    toolType: 'Generators',
    contentTypes: ['Posts'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['linkedin post', 'thought leadership', 'see more preview', 'linkedin copy'],
    howToSteps: [
      'Enter your core LinkedIn post topic.',
      'Add an optional personal takeaway or key lesson.',
      'Pick a post structure and generate an editable draft.',
      'Check the ~210-character "...see more" preview before copying.',
    ],
    examples: [
      {
        title: 'Team Workflow Post',
        inputSummary: 'Topic: remote team onboarding · Format: Lessons Learned',
        outputSummary: 'Numbered 3-lesson draft with crisp white space and discussion prompt.',
      },
    ],
    seoSections: [
      {
        heading: 'Checking the LinkedIn Fold Before Posting',
        paragraphs: [
          'Only the opening ~210 characters appear before readers tap "...see more". Keeping your opening hook crisp and free of filler makes professional posts far easier to scan on mobile.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I edit the generated post directly?',
        answer:
          'Yes. The editor tracks live characters against LinkedIn’s 3,000-character limit and updates the preview live.',
      },
    ],
    relatedToolSlugs: ['linkedin-headline-generator', 'facebook-post-formatter', 'social-media-character-counter', 'social-media-post-idea-generator'],
    relatedArticleSlugs: [],
  },
  {
    id: 'pinterest-pin-generator',
    slug: 'pinterest-pin-generator',
    name: 'Pinterest Pin Title & Description Generator',
    shortTitle: 'Pinterest Pin Copy',
    description:
      'Generate keyword-aware Pinterest Pin titles (100 chars) and descriptions (500 chars) with editable fields and one-click copy.',
    metaTitle: 'Pinterest Pin Title & Description Generator – SEO Copy | RajSocialBox',
    metaDescription:
      'Draft crisp Pinterest Pin titles and 500-character descriptions tailored to your search keyword and target audience.',
    primaryCategory: 'pinterest-tools',
    categories: ['pinterest-tools', 'social-media-content-tools'],
    badgeLabel: 'PINTEREST',
    accentColor: 'pink',
    iconName: 'Pin',
    featured: false,
    popular: false,
    recentlyAdded: true,
    status: 'published',
    platforms: ['Pinterest'],
    filterCategories: ['Caption Tools', 'Content Idea Generators'],
    toolType: 'Generators',
    contentTypes: ['Posts'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['pinterest title', 'pinterest description', 'pin seo', '500 chars'],
    howToSteps: [
      'Enter your Pin topic and primary search keyword.',
      'Add your target audience (e.g., beginners, small business owners).',
      'Generate 3 editable title + description pairs sized to Pinterest limits.',
      'Copy titles and descriptions directly into Pinterest.',
    ],
    examples: [
      {
        title: 'Home Office Pin',
        inputSummary: 'Topic: Small Home Office Layout · Keyword: desk setup ideas',
        outputSummary: 'Title (<=100 chars) paired with natural keyword description (<=500 chars).',
      },
    ],
    seoSections: [
      {
        heading: 'Writing Helpful Pinterest Pin Copy',
        paragraphs: [
          'Pinterest functions as a visual search engine. Clear, descriptive titles under 100 characters paired with natural 500-character descriptions help both people and search indexing understand what your Pin links to.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What are Pinterest’s official title and description limits?',
        answer: 'Pin titles allow up to 100 characters and descriptions allow up to 500 characters.',
      },
    ],
    relatedToolSlugs: ['social-media-image-resizer', 'social-media-link-generator', 'social-media-character-counter', 'social-media-post-idea-generator'],
    relatedArticleSlugs: [],
  },
  {
    id: 'social-media-posting-time-planner',
    slug: 'social-media-posting-time-planner',
    name: 'Social Media Posting Time Planner',
    shortTitle: 'Posting Time Planner',
    description:
      'Convert any planned publishing date and time across all 10 supported international countries with DST-aware time zone accuracy.',
    metaTitle: 'Social Media Posting Time Planner – 10-Country Time Zone Tool | RajSocialBox',
    metaDescription:
      'Plan international social media posts by converting your exact publishing slot across India, USA, UK, Canada, Australia, Germany, France, UAE, Singapore, and Japan.',
    primaryCategory: 'content-planning-tools',
    categories: ['content-planning-tools', 'social-media-marketing-tools'],
    badgeLabel: 'PLANNING',
    accentColor: 'cyan',
    iconName: 'Globe',
    featured: true,
    popular: true,
    recentlyAdded: true,
    status: 'published',
    platforms: ['Instagram', 'YouTube', 'Facebook', 'TikTok', 'X / Twitter', 'LinkedIn', 'Pinterest', 'Threads', 'Snapchat', 'WhatsApp'],
    filterCategories: ['Content Calendar Tools', 'Campaign Planning Tools'],
    toolType: 'Planners',
    contentTypes: ['Posts', 'Reels', 'Shorts', 'Stories', 'Videos', 'Campaigns'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['posting time planner', 'timezone converter', 'ist', 'est', 'gmt', 'jst', 'gst', 'sgt', 'international scheduling'],
    howToSteps: [
      'Select your reference country / time zone.',
      'Choose your planned publishing date and local time.',
      'Inspect the exact DST-aware local time across all 10 international markets.',
      'Copy the complete schedule into your team brief or content calendar.',
    ],
    examples: [
      {
        title: 'Global Launch Post',
        inputSummary: 'Reference: India (IST) · 18:00',
        outputSummary: 'Instant DST-aware conversion for USA, UK, Canada, Australia, Germany, France, UAE, Singapore, and Japan.',
      },
    ],
    seoSections: [
      {
        heading: 'Honest Time Zone Planning Without Fake “Best Time” Myths',
        paragraphs: [
          'Every audience behaves differently—no generic tool can magically predict the single best minute for your followers without your own Insights. Instead, this planner gives you exact, DST-aware conversions across 10 major global markets so you can coordinate launches accurately after checking your native analytics.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does this account for Daylight Saving Time (DST)?',
        answer:
          'Yes. It uses the browser’s native Intl.DateTimeFormat IANA time zone database so DST shifts in the US, UK, Canada, Australia, Germany, and France are applied accurately for the selected date.',
      },
    ],
    relatedToolSlugs: ['social-media-content-calendar', 'social-media-post-scheduler', 'social-media-campaign-planner', 'social-media-link-generator'],
    relatedArticleSlugs: [],
  },
  {
    id: 'influencer-rate-estimator',
    slug: 'influencer-rate-estimator',
    name: 'Influencer Rate Estimator',
    shortTitle: 'Rate Estimator',
    description:
      'Estimate sponsorship rate ranges from average views, engagement rate, CPM assumptions, and deliverables in 10 currencies.',
    metaTitle: 'Influencer Rate Estimator – Sponsorship CPM Calculator | RajSocialBox',
    metaDescription:
      'Calculate transparent influencer sponsorship fee ranges using your average views, engagement rate, CPM range, and deliverable count.',
    primaryCategory: 'influencer-marketing-tools',
    categories: ['influencer-marketing-tools', 'social-media-analytics'],
    badgeLabel: 'MARKETING',
    accentColor: 'pink',
    iconName: 'DollarSign',
    featured: true,
    popular: true,
    recentlyAdded: true,
    status: 'published',
    platforms: ['Instagram', 'YouTube', 'TikTok', 'Facebook', 'LinkedIn'],
    filterCategories: ['Social Media Analytics', 'Campaign Planning Tools'],
    toolType: 'Calculators',
    contentTypes: ['Campaigns', 'Reels', 'Videos', 'Posts'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['influencer rate', 'sponsorship calculator', 'cpm estimator', 'creator pricing', 'brand deal'],
    howToSteps: [
      'Select the sponsored deliverable platform.',
      'Enter your average views per post and manual engagement rate percentage.',
      'Set realistic Low and High CPM assumptions in USD and select deliverable count.',
      'Switch display currency across 10 countries and copy the formatted rate sheet.',
    ],
    examples: [
      {
        title: 'Sponsored Instagram Reel',
        inputSummary: 'Views: 18,000 · Engagement: 4.2% · CPM: $15–$35 · Qty: 1',
        outputSummary: 'Transparent midpoint & range calculated directly from CPM × engagement modifier.',
      },
    ],
    seoSections: [
      {
        heading: 'Honest Pricing Math Without Fake Market Guarantees',
        paragraphs: [
          'Sponsorship pricing varies widely by niche, usage rights, exclusivity, and buyer geography. This estimator applies transparent CPM arithmetic to your entered assumptions so creators and marketers can anchor negotiations clearly.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are these guaranteed brand deal rates?',
        answer: 'No. Rates are mathematical estimates based solely on your entered CPM and view counts.',
      },
    ],
    relatedToolSlugs: ['social-media-roi-calculator', 'social-media-campaign-planner', 'instagram-engagement-rate-calculator', 'youtube-revenue-estimator'],
    relatedArticleSlugs: [],
  },
  {
    id: 'social-media-roi-calculator',
    slug: 'social-media-roi-calculator',
    name: 'Social Media Marketing ROI Calculator',
    shortTitle: 'ROI Calculator',
    description:
      'Calculate campaign ROI %, ROAS, net profit, CPC, CPA, and conversion rate from your actual spend and revenue figures.',
    metaTitle: 'Social Media Marketing ROI Calculator – ROAS, CPC & CPA | RajSocialBox',
    metaDescription:
      'Measure social media marketing ROI, return on ad spend (ROAS), net profit, cost per click, and cost per acquisition transparently.',
    primaryCategory: 'influencer-marketing-tools',
    categories: ['influencer-marketing-tools', 'social-media-analytics'],
    badgeLabel: 'ANALYTICS',
    accentColor: 'cyan',
    iconName: 'TrendingUp',
    featured: false,
    popular: true,
    recentlyAdded: true,
    status: 'published',
    platforms: ['Instagram', 'Facebook', 'YouTube', 'TikTok', 'LinkedIn', 'Pinterest', 'X / Twitter'],
    filterCategories: ['Social Media Analytics', 'Campaign Planning Tools'],
    toolType: 'Calculators',
    contentTypes: ['Campaigns'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['roi calculator', 'roas', 'social media roi', 'cpc', 'cpa', 'marketing analytics'],
    howToSteps: [
      'Choose your reporting currency.',
      'Enter ad spend, production/creator cost, and attributed campaign revenue.',
      'Add total link clicks and conversions to unlock CPC, CPA, and conversion rate.',
      'Copy the summarized ROI breakdown for client or team reports.',
    ],
    examples: [
      {
        title: 'Paid Social Launch',
        inputSummary: 'Ad Spend: $500 · Production: $250 · Revenue: $2,100',
        outputSummary: 'Total Cost: $750 · Net Profit: $1,350 · ROI: 180.0% · ROAS: 4.20×.',
      },
    ],
    seoSections: [
      {
        heading: 'ROI vs. ROAS Explained',
        paragraphs: [
          'ROAS divides attributed revenue by ad spend alone, whereas ROI factors in production and creator fees to reveal true net campaign profitability.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does this connect to Meta or Google Ads?',
        answer: 'No. Enter your verified spend and revenue manually for private local calculation.',
      },
    ],
    relatedToolSlugs: ['influencer-rate-estimator', 'social-media-campaign-planner', 'social-media-growth-calculator', 'social-media-link-generator'],
    relatedArticleSlugs: [],
  },
  {
    id: 'video-aspect-ratio-calculator',
    slug: 'video-aspect-ratio-calculator',
    name: 'Video Aspect Ratio & Size Calculator',
    shortTitle: 'Video Aspect Calc',
    description:
      'Reduce pixel dimensions into exact aspect ratios, preview framing, and estimate video file sizes from duration and bitrate.',
    metaTitle: 'Video Aspect Ratio & File Size Calculator – 9:16, 16:9, 4:5 | RajSocialBox',
    metaDescription:
      'Calculate exact video aspect ratios (9:16, 16:9, 1:1, 4:5) and estimate MP4 file sizes from duration, video bitrate, and audio bitrate.',
    primaryCategory: 'video-creator-tools',
    categories: ['video-creator-tools', 'social-media-design-tools', 'reels-shorts-tools'],
    badgeLabel: 'VIDEO',
    accentColor: 'cyan',
    iconName: 'Video',
    featured: false,
    popular: true,
    recentlyAdded: true,
    status: 'published',
    platforms: ['YouTube', 'Instagram', 'TikTok', 'Facebook', 'LinkedIn', 'Pinterest'],
    filterCategories: ['Image and Design Utilities', 'YouTube SEO Tools'],
    toolType: 'Calculators',
    contentTypes: ['Videos', 'Reels', 'Shorts'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['aspect ratio calculator', 'video file size', 'bitrate calculator', '9:16', '16:9', 'reels specs'],
    howToSteps: [
      'Click a preset or type your custom pixel width and height.',
      'Enter video duration in seconds plus approximate video (Mbps) and audio (kbps) bitrates.',
      'Inspect the live ratio preview, simplified ratio, and estimated MiB/GB file size.',
    ],
    examples: [
      {
        title: '45-Second Vertical Reel',
        inputSummary: '1080×1920 · 45s · 8 Mbps video · 192 kbps audio',
        outputSummary: 'Aspect Ratio: 9:16 · Total Bitrate: 8.19 Mbps · Est. File Size: ~46.1 MB.',
      },
    ],
    seoSections: [
      {
        heading: 'How Bitrate Determines Export Size',
        paragraphs: [
          'Estimated file size equals total megabits per second multiplied by duration in seconds, divided by 8 to convert bits to bytes. Actual MP4 sizes vary slightly depending on variable bitrate compression.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is this accurate for VBR exports?',
        answer: 'It provides a close mathematical baseline for average bitrate (ABR/CBR) planning.',
      },
    ],
    relatedToolSlugs: ['social-media-image-resizer', 'youtube-thumbnail-size-checker', 'youtube-watch-time-calculator', 'instagram-reel-idea-generator'],
    relatedArticleSlugs: [],
  },
  {
    id: 'social-media-content-checklist',
    slug: 'social-media-content-checklist',
    name: 'Social Media Content Checklist',
    shortTitle: 'Content Checklist',
    description:
      'Interactive browser-saved pre-publish checklist for Reels, Shorts, YouTube videos, posts, and campaigns with Markdown export.',
    metaTitle: 'Social Media Content Checklist – Pre-Publish QA Tool | RajSocialBox',
    metaDescription:
      'Verify hooks, aspect ratios, captions, hashtags, links, and timezones before publishing with an interactive local checklist.',
    primaryCategory: 'social-media-productivity-tools',
    categories: ['social-media-productivity-tools', 'scheduling-planning-tools', 'reels-shorts-tools'],
    badgeLabel: 'PRODUCTIVITY',
    accentColor: 'cyan',
    iconName: 'CheckSquare',
    featured: false,
    popular: false,
    recentlyAdded: true,
    status: 'published',
    platforms: ['Instagram', 'YouTube', 'Facebook', 'TikTok', 'LinkedIn', 'Pinterest', 'X / Twitter'],
    filterCategories: ['Content Calendar Tools', 'Campaign Planning Tools'],
    toolType: 'Planners',
    contentTypes: ['Posts', 'Reels', 'Shorts', 'Videos', 'Campaigns'],
    countries: ALL_COUNTRY_SLUGS,
    keywords: ['content checklist', 'pre-publish checklist', 'social media qa', 'creator workflow', 'task planner'],
    howToSteps: [
      'Check off standard quality checks before publishing your post or video.',
      'Add custom tasks tailored to your brand or client workflow.',
      'Copy the completed list as clean Markdown for team notes or briefs.',
    ],
    examples: [
      {
        title: 'Pre-Upload Reel QA',
        inputSummary: 'Check hook, 9:16 framing, captions, hashtags, timezone, and links',
        outputSummary: 'Progress bar tracks completion locally inside localStorage.',
      },
    ],
    seoSections: [
      {
        heading: 'Catching Publishing Mistakes Early',
        paragraphs: [
          'A consistent 30-second pre-publish review prevents broken links, cropped text, typos in opening hooks, and timezone mistakes across international campaigns.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are my checklist items saved between visits?',
        answer: 'Yes. Tasks save privately in your browser’s localStorage until you reset or clear them.',
      },
    ],
    relatedToolSlugs: ['social-media-content-calendar', 'social-media-post-scheduler', 'social-media-character-counter', 'social-media-posting-time-planner'],
    relatedArticleSlugs: [],
  },
];
