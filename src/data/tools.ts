import { ALL_COUNTRY_SLUGS, CountrySlug } from './countries';
import {
  ContentType,
  EXISTING_TOOL_TAXONOMY,
  SocialPlatform,
  ToolFilterCategory,
  ToolStatus,
  ToolType,
} from './toolTaxonomy';
import { NEW_TOOLS } from './newTools';

export type { ContentType, SocialPlatform, ToolFilterCategory, ToolStatus, ToolType };

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolExample {
  title: string;
  inputSummary: string;
  outputSummary: string;
}

export interface ToolReferenceRow {
  label: string;
  value: string;
  notes: string;
}

export interface ToolDefinition {
  id: string;
  slug: string;
  name: string;
  shortTitle: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  primaryCategory: string;
  categories: string[];
  badgeLabel: string;
  accentColor: 'purple' | 'pink' | 'cyan';
  iconName:
    | 'UserSquare2'
    | 'MessageSquareQuote'
    | 'Hash'
    | 'AtSign'
    | 'Lightbulb'
    | 'CalendarDays'
    | 'Clock'
    | 'Image'
    | 'AlignLeft'
    | 'Percent'
    | 'TrendingUp'
    | 'Youtube'
    | 'FileText'
    | 'Tags'
    | 'ScanSearch'
    | 'Type'
    | 'Link2'
    | 'ClipboardList'
    | 'Film'
    | 'Timer'
    | 'DollarSign'
    | 'Briefcase'
    | 'Pin'
    | 'Globe'
    | 'PlaySquare'
    | 'Calculator'
    | 'Video'
    | 'CheckSquare'
    | 'Instagram'
    | 'Download';
  featured: boolean;
  popular: boolean;
  recentlyAdded: boolean;
  status?: ToolStatus;
  platforms?: SocialPlatform[];
  filterCategories?: ToolFilterCategory[];
  toolType?: ToolType;
  contentTypes?: ContentType[];
  countries?: CountrySlug[];
  keywords?: string[];
  externalGuideUrl?: string;
  howToSteps: string[];
  examples: ToolExample[];
  referenceTitle?: string;
  referenceColumns?: [string, string, string];
  referenceRows?: ToolReferenceRow[];
  seoSections: {
    heading: string;
    paragraphs: string[];
  }[];
  faqs: ToolFaq[];
  relatedToolSlugs: string[];
  relatedArticleSlugs: string[];
}

const RAW_EXISTING_TOOLS: ToolDefinition[] = [
  {
    id: 'social-media-bio-generator',
    slug: 'social-media-bio-generator',
    name: 'Social Media Bio Generator',
    shortTitle: 'Bio Generator',
    description:
      'Generate crisp, editable social media bios tailored to your platform, account type, niche, and exact character limit.',
    metaTitle: 'Social Media Bio Generator – Free Profile Bio Creator | RajSocialBox',
    metaDescription:
      'Create clear, editable bios for Instagram, X, LinkedIn, TikTok, Facebook, and YouTube with real-time character limits and instant copy.',
    primaryCategory: 'social-media-content-tools',
    categories: ['social-media-content-tools', 'instagram-tools'],
    badgeLabel: 'CONTENT',
    accentColor: 'purple',
    iconName: 'UserSquare2',
    featured: true,
    popular: true,
    recentlyAdded: false,
    howToSteps: [
      'Choose your target social platform so the tool displays accurate character limit guidance.',
      'Select your account type (Creator, Business, Educator, Personal Brand, Agency, or Community) and tone.',
      'Enter your core topic, niche interests, value proposition, and optional call-to-action.',
      'Generate multiple structured bio concepts, edit any line directly inside the result card, and copy with one click.',
    ],
    examples: [
      {
        title: 'Instagram Creator Profile',
        inputSummary: 'Platform: Instagram · Type: Creator · Interests: Minimalist desk setups, productivity workflows',
        outputSummary: 'Minimalist desk setups & calm workflows | Practical systems for focused creators | Free templates below',
      },
      {
        title: 'Small Business Profile',
        inputSummary: 'Platform: LinkedIn · Type: Business · Interests: Sustainable specialty coffee roastery',
        outputSummary: 'Small-batch specialty coffee roasted weekly in small lots. Direct-trade beans shipped nationwide for home brewers & cafes.',
      },
    ],
    referenceTitle: 'Platform Bio Character Limits Reference',
    referenceColumns: ['Platform', 'Bio Limit', 'Recommended Structure'],
    referenceRows: [
      { label: 'Instagram', value: '150 characters', notes: 'Role/Niche + Value + Clear CTA in 3 short lines' },
      { label: 'X (Twitter)', value: '160 characters', notes: 'Headline value proposition + topic keywords + link note' },
      { label: 'TikTok', value: '80 characters', notes: 'Ultra-concise hook + posting theme' },
      { label: 'LinkedIn Headline', value: '220 characters', notes: 'Role + Audience served + Measurable outcome' },
      { label: 'Facebook Intro', value: '101 characters', notes: 'Core business offer + location or website prompt' },
      { label: 'YouTube About', value: '1,000 characters', notes: 'First 150 characters appear above the fold in search' },
    ],
    seoSections: [
      {
        heading: 'Why Your Social Media Bio Matters More Than Ever',
        paragraphs: [
          'Your profile bio acts as a compact landing page for every visitor who taps your username after seeing a post, Reel, Short, or reply. Within three seconds, new visitors decide whether your account is relevant to their goals and worth following.',
          'An effective bio removes guesswork by clearly naming who you help, what type of content or products you share, and what action visitors should take next. Instead of vague buzzwords, specific niche terms also help platform search features surface your profile to interested audiences.',
        ],
      },
      {
        heading: 'How to Adapt One Bio Across Multiple Platforms',
        paragraphs: [
          'Different networks enforce very different bio limits—from 80 characters on TikTok to 150 on Instagram and 220 in a LinkedIn headline. Copying the same paragraph everywhere leads to awkward truncation.',
          'Use RajSocialBox to draft platform-sized variations from a single core identity so your messaging stays consistent without cutting off your call-to-action.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How does the RajSocialBox Bio Generator work?',
        answer:
          'It runs entirely inside your browser using a structured editorial template engine that combines your platform rules, account type, interests, tone, and call-to-action into editable variations with live character validation.',
      },
      {
        question: 'Can I edit the generated bios before copying them?',
        answer:
          'Yes. Every generated suggestion sits inside an editable text box with a live character counter so you can fine-tune wording before copying.',
      },
      {
        question: 'Does this tool connect to or modify my social media accounts?',
        answer:
          'No. RajSocialBox is 100% browser-based and never asks for your social media passwords or account permissions. You copy your finalized bio and paste it into your profile manually.',
      },
    ],
    relatedToolSlugs: [
      'instagram-username-generator',
      'instagram-caption-generator',
      'social-media-character-counter',
      'social-media-post-idea-generator',
    ],
    relatedArticleSlugs: [
      'how-to-create-an-effective-social-media-bio',
      'how-to-create-consistent-brand-content',
    ],
  },
  {
    id: 'instagram-caption-generator',
    slug: 'instagram-caption-generator',
    name: 'Instagram Caption Generator',
    shortTitle: 'Caption Generator',
    description:
      'Draft engaging, editable Instagram captions with strong opening hooks, customizable tone, and clear calls to action.',
    metaTitle: 'Instagram Caption Generator – Free Caption Writing Tool | RajSocialBox',
    metaDescription:
      'Generate editable Instagram caption drafts by topic, tone, and length. Includes hook frameworks, character count, and one-click copy.',
    primaryCategory: 'hashtag-caption-tools',
    categories: ['instagram-tools', 'hashtag-caption-tools', 'social-media-content-tools'],
    badgeLabel: 'INSTAGRAM',
    accentColor: 'pink',
    iconName: 'MessageSquareQuote',
    featured: true,
    popular: true,
    recentlyAdded: false,
    howToSteps: [
      'Describe your photo, carousel, or Reel topic clearly in the topic input field.',
      'Select a brand tone (Engaging, Educational, Storytelling, Minimalist, Promotional, or Witty).',
      'Choose your preferred caption length (Short, Medium, or Long) and toggle call-to-action or emojis.',
      'Click Generate Captions, customize any draft directly in place, and copy it to your clipboard.',
    ],
    examples: [
      {
        title: 'Educational Carousel Caption',
        inputSummary: 'Topic: 5 smartphone lighting tips for indoor videos · Tone: Educational · Length: Medium',
        outputSummary: 'Good lighting fixes 80% of grainy indoor videos—even on an older phone. Swipe through these 5 quick setup tweaks and save this checklist for your next shoot.',
      },
      {
        title: 'Product Launch Caption',
        inputSummary: 'Topic: Launching our ceramic pour-over dripper · Tone: Storytelling · Length: Short',
        outputSummary: 'Six months of clay tests led to this morning ritual. Meet our handcrafted ceramic pour-over dripper—built for cleaner, sweeter cups.',
      },
    ],
    referenceTitle: 'Instagram Caption Formatting Guidelines',
    referenceColumns: ['Element', 'Target Range', 'Purpose'],
    referenceRows: [
      { label: 'Opening Hook', value: 'First 125 chars', notes: 'Displays before the "...more" fold on mobile feeds' },
      { label: 'Short Caption', value: '50–150 chars', notes: 'Best for strong visuals, quotes, and quick Reels' },
      { label: 'Medium Caption', value: '150–450 chars', notes: 'Ideal balance of context, story, and conversation prompt' },
      { label: 'Maximum Limit', value: '2,200 chars', notes: 'Hard platform cap including spaces and hashtags' },
    ],
    seoSections: [
      {
        heading: 'How to Structure High-Retention Instagram Captions',
        paragraphs: [
          'Strong visuals stop a user from scrolling, while strong captions turn passive viewers into saves, shares, and meaningful comments. Because Instagram truncates longer captions after roughly 125 characters on mobile, your opening sentence must spark curiosity or state a clear benefit immediately.',
          'After the hook, break body copy into short 1–2 sentence paragraphs for easy scanning. Close with a single low-friction call to action—such as asking a specific opinion question or reminding readers to save a tutorial for later.',
        ],
      },
      {
        heading: 'Independent Creator Utility Notice',
        paragraphs: [
          'RajSocialBox is an independent browser-based writing tool created to speed up content drafting. It is not affiliated with, endorsed by, or officially connected to Instagram or Meta Platforms, Inc.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the maximum character limit for Instagram captions?',
        answer:
          'Instagram supports up to 2,200 characters per caption, though only the first ~125 characters are visible before users tap "more" in the main feed.',
      },
      {
        question: 'Should I edit generated captions before posting?',
        answer:
          'Yes. Treat generated captions as structured starting drafts—adding your personal story, specific numbers, or local context makes your post sound authentic to your audience.',
      },
      {
        question: 'Is RajSocialBox affiliated with Instagram?',
        answer:
          'No. RajSocialBox is an independent web utility within the RajToolBox Network and has no official affiliation with Instagram or Meta.',
      },
    ],
    relatedToolSlugs: [
      'hashtag-generator',
      'social-media-bio-generator',
      'social-media-character-counter',
      'instagram-engagement-rate-calculator',
    ],
    relatedArticleSlugs: [
      'how-to-write-better-instagram-captions',
      'how-to-improve-social-media-engagement',
    ],
  },
  {
    id: 'hashtag-generator',
    slug: 'hashtag-generator',
    name: 'Hashtag Generator',
    shortTitle: 'Hashtag Generator',
    description:
      'Generate relevant, well-organized hashtag groups by keyword and platform with click-to-select curation and honest sourcing.',
    metaTitle: 'Hashtag Generator – Curated Social Media Hashtag Builder | RajSocialBox',
    metaDescription:
      'Generate relevant hashtags for Instagram, TikTok, LinkedIn, YouTube, X, and Facebook. Pick individual tags and copy cleanly without fake trend scores.',
    primaryCategory: 'hashtag-caption-tools',
    categories: ['hashtag-caption-tools', 'instagram-tools', 'social-media-marketing-tools'],
    badgeLabel: 'HASHTAGS',
    accentColor: 'purple',
    iconName: 'Hash',
    featured: true,
    popular: true,
    recentlyAdded: false,
    howToSteps: [
      'Enter one or more topic keywords describing your post (for example: "home fitness" or "travel photography").',
      'Select your target platform to see practical hashtag count guidance.',
      'Choose a grouping mix (Balanced Mix, Niche Community, or Campaign/Discovery).',
      'Click individual hashtags to toggle selection, then copy your curated set with one click.',
    ],
    examples: [
      {
        title: 'Fitness Creator Post',
        inputSummary: 'Keyword: home workout · Platform: Instagram · Mix: Balanced',
        outputSummary: '#homeworkout #homefitness #bodyweighttraining #dailyfitness #workoutathome #fitnessroutine #fitnesstips',
      },
      {
        title: 'B2B Marketing Article Share',
        inputSummary: 'Keyword: content marketing · Platform: LinkedIn · Mix: Niche Community',
        outputSummary: '#ContentMarketing #B2BMarketing #ContentStrategy #DigitalMarketing #MarketingTips',
      },
    ],
    referenceTitle: 'Recommended Hashtag Count by Platform',
    referenceColumns: ['Platform', 'Suggested Count', 'Practical Guidance'],
    referenceRows: [
      { label: 'Instagram', value: '3–10 relevant tags', notes: 'Focus on specific topic & community tags (platform hard cap: 30)' },
      { label: 'LinkedIn', value: '3–5 tags', notes: 'Use clean CamelCase tags at the bottom of your post' },
      { label: 'YouTube', value: '3–5 tags', notes: 'First 3 description hashtags can display above the video title' },
      { label: 'X (Twitter)', value: '1–2 tags', notes: 'Keep text concise; integrate naturally into sentences' },
      { label: 'TikTok', value: '3–6 tags', notes: 'Pair 1–2 broad niche tags with 2–4 specific topic tags' },
      { label: 'Facebook', value: '1–3 tags', notes: 'Use sparingly to categorize campaign or community posts' },
    ],
    seoSections: [
      {
        heading: 'How Our Transparent Hashtag Engine Works',
        paragraphs: [
          'Many online hashtag tools display fabricated "live search volumes" or made-up popularity percentages. RajSocialBox takes an honest approach: our generator combines a curated multi-niche topic taxonomy with deterministic lexical expansion (intent modifiers, format terms, and community suffixes) right in your browser.',
          'Because these suggestions are generated algorithmically rather than scraped from private platform APIs, we never invent fake post counts or artificial trending rankings. Instead, you get clean, contextually relevant groups ready to review and pair with your own niche research.',
        ],
      },
      {
        heading: 'Building a Balanced Hashtag Strategy',
        paragraphs: [
          'Relying solely on ultra-broad tags like #love or #business buries your post in seconds. Mixing medium-specificity niche tags, audience-identity tags, and content-format descriptors gives algorithms clearer topic signals about who should see your post.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do these hashtags show live Instagram or TikTok search volume?',
        answer:
          'No. RajSocialBox explicitly avoids fabricating popularity numbers or scraping private platform data. Tags are created through curated niche taxonomies and keyword-combination rules.',
      },
      {
        question: 'Why does the tool format some hashtags in CamelCase?',
        answer:
          'Capitalizing the first letter of each word (e.g., #ContentStrategy) improves readability for humans and helps screen readers pronounce multi-word hashtags accurately for accessibility.',
      },
      {
        question: 'Can I pick only specific hashtags to copy?',
        answer:
          'Yes. Click any generated tag chip to select or deselect it, or use the Select All / Clear buttons before copying.',
      },
    ],
    relatedToolSlugs: [
      'instagram-caption-generator',
      'youtube-tag-generator',
      'social-media-post-idea-generator',
      'social-media-character-counter',
    ],
    relatedArticleSlugs: [
      'how-to-generate-relevant-instagram-hashtags',
      'how-to-write-better-instagram-captions',
    ],
  },
  {
    id: 'instagram-username-generator',
    slug: 'instagram-username-generator',
    name: 'Instagram Username Generator',
    shortTitle: 'Username Generator',
    description:
      'Brainstorm memorable, rule-validated Instagram handle ideas across multiple styles with strict 30-character validation.',
    metaTitle: 'Instagram Username Generator – Valid Handle Ideas | RajSocialBox',
    metaDescription:
      'Generate creative Instagram username ideas by keyword and style with instant 30-character and formatting validation. Copy handles in one click.',
    primaryCategory: 'instagram-tools',
    categories: ['instagram-tools', 'social-media-content-tools'],
    badgeLabel: 'INSTAGRAM',
    accentColor: 'pink',
    iconName: 'AtSign',
    featured: false,
    popular: true,
    recentlyAdded: false,
    howToSteps: [
      'Enter your name, brand word, or niche keyword (for example: "maya", "pixel", or "craftcoffee").',
      'Select a handle style such as Minimalist, Aesthetic, Brand/Studio, Creator/Vlog, Playful, or Professional.',
      'Choose separator preferences (underscores, dots, or clean concatenated words).',
      'Review rule-validated handle suggestions, check length badges, and copy favorites to test inside Instagram.',
    ],
    examples: [
      {
        title: 'Minimalist Creator Handle',
        inputSummary: 'Keyword: arya · Niche: design · Style: Minimalist',
        outputSummary: '@arya.studio, @byarya, @aryadesigns, @helloyarya, @arya.creative',
      },
      {
        title: 'Brand Account Handle',
        inputSummary: 'Keyword: greenleaf · Niche: skincare · Style: Brand / Studio',
        outputSummary: '@greenleafhq, @shopgreenleaf, @greenleaflab, @thegreenleafco',
      },
    ],
    referenceTitle: 'Instagram Username Formatting Rules',
    referenceColumns: ['Rule', 'Requirement', 'Validation Status'],
    referenceRows: [
      { label: 'Maximum Length', value: '30 characters', notes: 'Checked automatically on every suggestion' },
      { label: 'Allowed Characters', value: 'a-z, 0-9, . , _', notes: 'Spaces and special symbols are removed' },
      { label: 'Period Rules', value: 'No leading/trailing/double dots', notes: 'Cannot start/end with "." or contain ".."' },
      { label: 'Live Availability', value: 'Check inside Instagram', notes: 'We do not guess or spoof live availability' },
    ],
    seoSections: [
      {
        heading: 'What Makes a Strong, Memorable Social Handle',
        paragraphs: [
          'The best usernames pass the "radio test": if someone hears your handle on a podcast or video, they can type it accurately on the first try. Short handles without long strings of random digits look more credible and fit cleanly on business cards, video watermarks, and email signatures.',
          'When your exact name is already taken, adding a clear descriptor—such as "studio", "hq", "daily", "creates", or "official"—keeps your brand recognizable without confusing followers.',
        ],
      },
      {
        heading: 'Honest Notice on Username Availability',
        paragraphs: [
          'Instagram does not offer an open public API for bulk real-time username availability checks. Rather than showing misleading green checkmarks, RajSocialBox validates every idea strictly against Instagram character and syntax rules and reminds you to confirm final availability inside the official Instagram app.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does this tool check if a username is currently available on Instagram?',
        answer:
          'No. Because Instagram restricts automated availability scraping, we validate all character and formatting rules locally and recommend checking live availability directly in Instagram before finalizing.',
      },
      {
        question: 'What characters are allowed in an Instagram username?',
        answer:
          'Instagram allows letters (A–Z, case-insensitive), numbers (0–9), periods (.), and underscores (_), up to 30 characters total, with no consecutive or trailing periods.',
      },
    ],
    relatedToolSlugs: [
      'social-media-bio-generator',
      'instagram-caption-generator',
      'instagram-engagement-rate-calculator',
      'social-media-link-generator',
    ],
    relatedArticleSlugs: [
      'how-to-create-an-effective-social-media-bio',
      'how-to-create-consistent-brand-content',
    ],
  },
  {
    id: 'social-media-post-idea-generator',
    slug: 'social-media-post-idea-generator',
    name: 'Social Media Post Idea Generator',
    shortTitle: 'Post Idea Generator',
    description:
      'Overcome blank-page syndrome with editable post concepts organized by industry, platform, and content format.',
    metaTitle: 'Social Media Post Idea Generator – Unlimited Content Angles | RajSocialBox',
    metaDescription:
      'Generate practical, editable social media post ideas by industry, platform, and content format including Reels, Carousels, Tutorials, and Polls.',
    primaryCategory: 'social-media-content-tools',
    categories: ['social-media-content-tools', 'content-planning-tools'],
    badgeLabel: 'CONTENT',
    accentColor: 'purple',
    iconName: 'Lightbulb',
    featured: true,
    popular: true,
    recentlyAdded: false,
    howToSteps: [
      'Select your industry or enter a custom niche focus.',
      'Pick your target platform (Instagram, YouTube, LinkedIn, Facebook, X, or Pinterest).',
      'Choose a content format such as Educational Carousel, Short Video/Reel, Behind-the-Scenes, Comparison, or Q&A.',
      'Generate structured post briefs with hook ideas and outlines, edit them inline, or copy them into your calendar.',
    ],
    examples: [
      {
        title: 'Small Business Carousel Idea',
        inputSummary: 'Industry: E-Commerce & Retail · Platform: Instagram · Format: Tutorial / How-To',
        outputSummary: 'Hook: "3 mistakes people make when caring for handmade leather" · Outline: Problem slide, 3 visual tips, care checklist CTA.',
      },
      {
        title: 'Creator Short Video Idea',
        inputSummary: 'Industry: Tech & Productivity · Platform: YouTube · Format: Myth Busting',
        outputSummary: 'Hook: "You do not need 10 apps to stay organized" · Outline: Show simplified 2-tool daily workflow in under 45 seconds.',
      },
    ],
    seoSections: [
      {
        heading: 'Turning Content Pillars into Consistent Weekly Posts',
        paragraphs: [
          'Running out of ideas usually happens when creators stare at a blank screen without structured content pillars. Dividing your publishing mix into Education, Proof/Case Studies, Behind-the-Scenes, Opinion/Myth-Busting, and Community Questions lets you spin one core topic into a full month of varied posts.',
          'Each suggestion in RajSocialBox includes an opening angle, suggested outline, and format note so you can move directly from brainstorming into production or add the concept straight into our Content Calendar.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I customize the generated post ideas for my exact audience?',
        answer:
          'Yes. Every idea card has an editable notes field so you can adapt hooks, products, and examples, then copy individual briefs or export the full list.',
      },
      {
        question: 'Which platforms are supported?',
        answer:
          'You can tailor formats for Instagram, YouTube, LinkedIn, Facebook, X, TikTok, and Pinterest.',
      },
    ],
    relatedToolSlugs: [
      'social-media-content-calendar',
      'instagram-caption-generator',
      'youtube-title-generator',
      'social-media-campaign-planner',
    ],
    relatedArticleSlugs: [
      'social-media-content-ideas-for-beginners',
      'how-to-build-a-content-strategy',
    ],
  },
  {
    id: 'social-media-content-calendar',
    slug: 'social-media-content-calendar',
    name: 'Social Media Content Calendar',
    shortTitle: 'Content Calendar',
    description:
      'Plan monthly and weekly social media content, assign platforms, manage statuses, and export your calendar to CSV or JSON.',
    metaTitle: 'Social Media Content Calendar – Free Monthly & Weekly Planner | RajSocialBox',
    metaDescription:
      'Organize social media posts in monthly or weekly views. Add ideas, assign platforms, track progress locally in your browser, and export CSV or JSON.',
    primaryCategory: 'content-planning-tools',
    categories: ['content-planning-tools', 'social-media-marketing-tools'],
    badgeLabel: 'PLANNING',
    accentColor: 'purple',
    iconName: 'CalendarDays',
    featured: true,
    popular: true,
    recentlyAdded: false,
    howToSteps: [
      'Switch between Monthly Grid view and Weekly Agenda view depending on your planning horizon.',
      'Add a new content item with title, platform, publishing date, format, status, and production notes.',
      'Click any scheduled item to edit details, update status from Idea to Published, or delete it.',
      'Your entries save automatically in your browser local storage, and you can export the full calendar as CSV or JSON anytime.',
    ],
    examples: [
      {
        title: 'Weekly Multi-Platform Sprint',
        inputSummary: 'Mon: Instagram Reel · Wed: YouTube Tutorial · Fri: LinkedIn Case Study',
        outputSummary: 'Color-coded calendar entries with platform filters and one-click CSV spreadsheet export.',
      },
    ],
    seoSections: [
      {
        heading: 'Why a Visual Content Calendar Improves Consistency',
        paragraphs: [
          'Posting sporadically makes it difficult to build audience habits or evaluate which topics actually resonate. Seeing your week or month laid out visually helps you balance promotional posts with educational and community-driven content.',
          'RajSocialBox stores your calendar privately inside your browser storage so you can plan immediately with zero sign-up walls, and export standard CSV files whenever you want to open your schedule in Excel or Google Sheets.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Where is my content calendar data stored?',
        answer:
          'All calendar items are saved locally in your browser via localStorage. Nothing is uploaded to a remote server, and you can export backups as CSV or JSON files at any time.',
      },
      {
        question: 'Does the calendar automatically post to my social accounts?',
        answer:
          'No. This is a browser-based planning and organization calendar. Once your content is marked ready, you publish it through your preferred platform or authorized publishing tool.',
      },
    ],
    relatedToolSlugs: [
      'social-media-post-scheduler',
      'social-media-campaign-planner',
      'social-media-post-idea-generator',
      'social-media-image-resizer',
    ],
    relatedArticleSlugs: [
      'how-to-create-a-monthly-content-calendar',
      'social-media-content-planning-guide',
    ],
  },
  {
    id: 'social-media-post-scheduler',
    slug: 'social-media-post-scheduler',
    name: 'Social Media Post Scheduler',
    shortTitle: 'Post Scheduler',
    description:
      'Prepare your publishing queue, organize drafts with dates and times, track statuses, and export calendar reminders.',
    metaTitle: 'Social Media Post Scheduler – Publishing Queue & Draft Planner | RajSocialBox',
    metaDescription:
      'Organize social media post drafts by date, time, and platform. Track schedule statuses locally and export ICS reminders or CSV publishing queues.',
    primaryCategory: 'content-planning-tools',
    categories: ['content-planning-tools', 'social-media-marketing-tools'],
    badgeLabel: 'PLANNING',
    accentColor: 'cyan',
    iconName: 'Clock',
    featured: false,
    popular: false,
    recentlyAdded: true,
    howToSteps: [
      'Compose your post draft including platform, target publish date, exact time, caption text, and media asset notes.',
      'Assign a workflow status (Draft, Scheduled in Queue, Ready to Publish, or Published).',
      'Sort and filter your chronological queue, update statuses as you go, or duplicate drafts for cross-posting.',
      'Download an .ics calendar reminder file or CSV export so you never miss a publishing slot.',
    ],
    examples: [
      {
        title: 'Product Launch Queue',
        inputSummary: '3 timed posts across Instagram, X, and LinkedIn for launch morning at 09:00, 11:30, and 14:00',
        outputSummary: 'Sorted chronological queue with status tracking and downloadable ICS reminder file.',
      },
    ],
    seoSections: [
      {
        heading: 'Honest Local Publishing Workflow vs. API Auto-Publishing',
        paragraphs: [
          'Automatic background publishing to Instagram, Facebook, YouTube, or LinkedIn requires official OAuth app verification, account permissions, and server-side token storage. Because RajSocialBox runs 100% privately in your browser without requiring account logins, this tool is designed as a clean, reliable publishing queue and draft organizer—not an automated posting bot.',
          'Use it to batch-write captions, lock in exact dates and times, review character limits, and export calendar reminders (.ics) or spreadsheets (.csv) for smooth manual publishing or handoff to native schedulers like Meta Business Suite or YouTube Studio.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Will RajSocialBox automatically publish posts to my Instagram or Facebook?',
        answer:
          'No. RajSocialBox does not connect to or auto-publish on your social accounts. It helps you prepare, time, organize, and export your publishing schedule transparently.',
      },
      {
        question: 'What is the ICS export feature for?',
        answer:
          'Exporting an .ics file lets you import your planned publishing slot directly into Google Calendar, Apple Calendar, or Outlook so you get a timely reminder when it is time to post.',
      },
    ],
    relatedToolSlugs: [
      'social-media-content-calendar',
      'social-media-campaign-planner',
      'facebook-post-formatter',
      'social-media-character-counter',
    ],
    relatedArticleSlugs: [
      'social-media-scheduling-explained',
      'complete-social-media-content-workflow',
    ],
  },
  {
    id: 'social-media-image-resizer',
    slug: 'social-media-image-resizer',
    name: 'Social Media Image Resizer',
    shortTitle: 'Image Resizer',
    description:
      'Crop and resize images directly in your browser to exact Instagram, YouTube, Facebook, LinkedIn, X, and Pinterest dimensions.',
    metaTitle: 'Social Media Image Resizer – Free Browser Crop & Resize Tool | RajSocialBox',
    metaDescription:
      'Upload, crop, resize, and download images for Instagram, Facebook, YouTube, X, LinkedIn, and Pinterest right in your browser with zero server uploads.',
    primaryCategory: 'social-media-content-tools',
    categories: ['social-media-content-tools', 'instagram-tools', 'facebook-tools'],
    badgeLabel: 'CONTENT',
    accentColor: 'cyan',
    iconName: 'Image',
    featured: true,
    popular: true,
    recentlyAdded: false,
    howToSteps: [
      'Upload any JPG, PNG, or WebP image from your device (processing stays 100% on your device).',
      'Select a ready-made platform dimension preset (such as Instagram Portrait 1080×1350 or YouTube Thumbnail 1280×720) or enter custom pixels.',
      'Choose Cover (smart crop with focal alignment), Contain (fit with custom background color), or Stretch mode.',
      'Pick JPEG, PNG, or WebP output format, inspect the live preview and size stats, and download your resized file.',
    ],
    examples: [
      {
        title: 'Landscape Photo to Instagram Portrait',
        inputSummary: 'Original: 1920×1080 JPEG · Target: Instagram Portrait (1080×1350) · Mode: Cover Center',
        outputSummary: 'Crisp 1080×1350 JPEG ready for maximum vertical screen presence on Instagram feeds.',
      },
      {
        title: 'Blog Banner to YouTube Thumbnail',
        inputSummary: 'Original: 2000×1200 PNG · Target: YouTube Thumbnail (1280×720) · Format: JPEG 90%',
        outputSummary: 'Exact 16:9 1280×720 JPEG well under YouTube’s 2 MB upload limit.',
      },
    ],
    referenceTitle: 'Standard Social Media Image Dimensions',
    referenceColumns: ['Platform & Placement', 'Dimensions (px)', 'Aspect Ratio'],
    referenceRows: [
      { label: 'Instagram Square Post', value: '1080 × 1080', notes: '1:1 classic grid format' },
      { label: 'Instagram Portrait Post', value: '1080 × 1350', notes: '4:5 recommended for higher feed visibility' },
      { label: 'Instagram / TikTok Story & Reel', value: '1080 × 1920', notes: '9:16 full-screen vertical format' },
      { label: 'YouTube Video Thumbnail', value: '1280 × 720', notes: '16:9 widescreen, keep under 2 MB' },
      { label: 'Facebook Feed Link / Post', value: '1200 × 630', notes: '1.91:1 landscape display' },
      { label: 'Facebook Page Cover', value: '820 × 312', notes: 'Desktop safe area center framing' },
      { label: 'LinkedIn Feed Post', value: '1200 × 627', notes: '1.91:1 crisp landscape share' },
      { label: 'X (Twitter) Single Image', value: '1600 × 900', notes: '16:9 timeline preview' },
      { label: 'Pinterest Standard Pin', value: '1000 × 1500', notes: '2:3 vertical discovery pin' },
    ],
    seoSections: [
      {
        heading: 'Real Client-Side Image Resizing with HTML5 Canvas',
        paragraphs: [
          'Uploading photos to random third-party servers slows you down and raises privacy concerns for unreleased client campaigns. RajSocialBox processes every resize and crop locally inside your browser using native HTML5 Canvas rendering.',
          'Because images never leave your device, conversion is virtually instantaneous and works reliably for JPEG, PNG, and modern WebP exports.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are my uploaded images sent to a server?',
        answer:
          'No. All image reading, cropping, resizing, and encoding happen strictly inside your browser memory on your own device.',
      },
      {
        question: 'What is the difference between Cover and Contain mode?',
        answer:
          'Cover fills the entire target frame cleanly by cropping excess edges based on your chosen anchor point. Contain fits your entire original photo inside the frame and fills any remaining border space with your selected background color.',
      },
    ],
    relatedToolSlugs: [
      'youtube-thumbnail-size-checker',
      'instagram-caption-generator',
      'facebook-post-formatter',
      'social-media-content-calendar',
    ],
    relatedArticleSlugs: [
      'social-media-image-sizes-explained',
      'how-to-resize-images-for-social-media',
    ],
  },
  {
    id: 'social-media-character-counter',
    slug: 'social-media-character-counter',
    name: 'Social Media Character Counter',
    shortTitle: 'Character Counter',
    description:
      'Count characters, words, sentences, hashtags, and remaining limits across Instagram, X, LinkedIn, Facebook, YouTube, and TikTok.',
    metaTitle: 'Social Media Character Counter – Platform Limit Checker | RajSocialBox',
    metaDescription:
      'Instantly count characters, words, and remaining limits for Instagram, X, Facebook, LinkedIn, YouTube, TikTok, and Pinterest posts and bios.',
    primaryCategory: 'social-media-content-tools',
    categories: ['social-media-content-tools', 'hashtag-caption-tools'],
    badgeLabel: 'CONTENT',
    accentColor: 'purple',
    iconName: 'AlignLeft',
    featured: false,
    popular: true,
    recentlyAdded: false,
    howToSteps: [
      'Paste or write your post draft, bio, video title, or ad copy in the editor box.',
      'Inspect instant metrics for total characters, characters without spaces, words, lines, hashtags, and mentions.',
      'Review the live platform limit bars below to see exact remaining characters or over-limit warnings.',
      'Use quick cleanup buttons (Trim Extra Spaces, Copy Text, Clear) before pasting into your social platform.',
    ],
    examples: [
      {
        title: 'Multi-Platform Announcement Check',
        inputSummary: '264-character launch update with 2 hashtags',
        outputSummary: 'Fits X (16 chars left), Instagram Caption (1,936 left), LinkedIn Post (2,736 left); exceeds Instagram Bio by 114 chars.',
      },
    ],
    referenceTitle: 'Verified Platform Character Limit Reference',
    referenceColumns: ['Platform & Field', 'Official Limit', 'Display Note'],
    referenceRows: [
      { label: 'X (Twitter) Standard Post', value: '280 chars', notes: 'URLs count as 23 chars via t.co wrapping' },
      { label: 'Instagram Caption', value: '2,200 chars', notes: 'Truncates after ~125 chars in feed view' },
      { label: 'Instagram Bio', value: '150 chars', notes: 'Applies to main profile bio field' },
      { label: 'LinkedIn Feed Post', value: '3,000 chars', notes: 'Truncates around ~210 chars before "see more"' },
      { label: 'YouTube Video Title', value: '100 chars', notes: 'Keep key words within first 60–70 chars' },
      { label: 'YouTube Description', value: '5,000 chars', notes: 'First ~150 chars display in search previews' },
      { label: 'TikTok Video Caption', value: '4,000 chars', notes: 'Expanded caption limit for searchable context' },
      { label: 'Pinterest Pin Description', value: '500 chars', notes: 'First 50–60 chars visible in feed cards' },
      { label: 'Facebook Post', value: '63,206 chars', notes: 'Shorter 40–120 char posts often scan fastest' },
    ],
    seoSections: [
      {
        heading: 'Why Character Counts Affect Readability and Click-Through Rates',
        paragraphs: [
          'Even on platforms with generous upper limits—like Facebook or YouTube descriptions—mobile apps fold long text behind a "See more" prompt after just one to three lines. Monitoring both the hard ceiling and the visible preview threshold ensures your key hook is never cut off mid-sentence.',
          'Checking limits beforehand also helps teams cross-post cleanly from LinkedIn to X without accidentally dropping links or calls to action.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do spaces and emojis count as characters?',
        answer:
          'Yes. Social platforms count spaces and punctuation toward character limits, and some complex emojis count as 2 characters in UTF-16 encoding (which this counter tracks transparently).',
      },
      {
        question: 'Are platform character limits subject to change?',
        answer:
          'Yes. Platforms periodically adjust limits for standard and paid tiers. We keep standard free-tier limits up to date and note display truncation thresholds alongside hard limits.',
      },
    ],
    relatedToolSlugs: [
      'social-media-bio-generator',
      'instagram-caption-generator',
      'facebook-post-formatter',
      'youtube-title-generator',
    ],
    relatedArticleSlugs: [
      'how-to-write-better-instagram-captions',
      'facebook-post-formatting-guide',
    ],
  },
  {
    id: 'instagram-engagement-rate-calculator',
    slug: 'instagram-engagement-rate-calculator',
    name: 'Instagram Engagement Rate Calculator',
    shortTitle: 'Engagement Calculator',
    description:
      'Calculate Instagram engagement rate by followers or reach using transparent formulas with step-by-step math breakdown.',
    metaTitle: 'Instagram Engagement Rate Calculator – Transparent Formula | RajSocialBox',
    metaDescription:
      'Calculate Instagram engagement rate from followers, likes, comments, saves, shares, and reach. Clear formula breakdown with zero account login needed.',
    primaryCategory: 'social-media-analytics',
    categories: ['social-media-analytics', 'instagram-tools'],
    badgeLabel: 'ANALYTICS',
    accentColor: 'cyan',
    iconName: 'Percent',
    featured: true,
    popular: true,
    recentlyAdded: false,
    howToSteps: [
      'Enter your total follower count (must be greater than zero).',
      'Enter likes and comments—either from a single post or averaged across your last 5–10 posts.',
      'Optionally add saves, shares, and post reach to unlock Engagement Rate by Reach (ERR).',
      'Review the exact formula, step-by-step math breakdown, and benchmark context, then copy the report.',
    ],
    examples: [
      {
        title: 'Micro-Creator Single Post Audit',
        inputSummary: 'Followers: 12,500 · Likes: 420 · Comments: 35 · Saves: 85 · Shares: 40',
        outputSummary: 'Total Engagements: 580 · Engagement Rate by Followers: 4.64% ((580 ÷ 12,500) × 100).',
      },
    ],
    referenceTitle: 'Standard Engagement Rate Formulas',
    referenceColumns: ['Metric', 'Formula', 'When to Use'],
    referenceRows: [
      { label: 'ER by Followers (Basic)', value: '((Likes + Comments) ÷ Followers) × 100', notes: 'Best when comparing public post metrics' },
      { label: 'ER by Followers (Full)', value: '((Likes + Comments + Saves + Shares) ÷ Followers) × 100', notes: 'Most accurate for creators with Insights access' },
      { label: 'ER by Reach (ERR)', value: '(Total Engagements ÷ Post Reach) × 100', notes: 'Best measure of content resonance regardless of reach swings' },
    ],
    seoSections: [
      {
        heading: 'How Instagram Engagement Rate Is Calculated',
        paragraphs: [
          'Engagement rate measures how actively an audience interacts with your content relative to account size or reach. Rather than relying on raw like counts—which naturally look larger for big accounts—engagement rate lets a 5,000-follower creator compare performance fairly against a 100,000-follower brand.',
          'RajSocialBox never scrapes private Instagram profiles or fabricates account analytics. You enter verified numbers directly from your Instagram Insights or public post totals, and the calculator displays the exact mathematical formula behind every result.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does this calculator pull data automatically from my Instagram account?',
        answer:
          'No. To respect platform rules and user privacy, RajSocialBox does not scrape private accounts or request your login. Enter figures from your native Instagram Insights for accurate calculations.',
      },
      {
        question: 'Should I include saves and shares in engagement rate?',
        answer:
          'Yes, if you have access to Insights for your own account. Saves and shares are strong signals of high-value content. Leave them at 0 if you are evaluating public likes and comments only.',
      },
    ],
    relatedToolSlugs: [
      'social-media-growth-calculator',
      'instagram-caption-generator',
      'hashtag-generator',
      'social-media-campaign-planner',
    ],
    relatedArticleSlugs: [
      'what-is-instagram-engagement-rate',
      'how-to-improve-social-media-engagement',
    ],
  },
  {
    id: 'social-media-growth-calculator',
    slug: 'social-media-growth-calculator',
    name: 'Social Media Growth Calculator',
    shortTitle: 'Growth Calculator',
    description:
      'Measure net follower growth, percentage change, average daily gain, and compound growth rate across any timeframe.',
    metaTitle: 'Social Media Growth Calculator – Follower Growth & Daily Rate | RajSocialBox',
    metaDescription:
      'Calculate net follower growth, percentage growth rate, average daily gain, and milestone projections for Instagram, YouTube, TikTok, and LinkedIn.',
    primaryCategory: 'social-media-analytics',
    categories: ['social-media-analytics', 'social-media-marketing-tools'],
    badgeLabel: 'ANALYTICS',
    accentColor: 'cyan',
    iconName: 'TrendingUp',
    featured: false,
    popular: true,
    recentlyAdded: false,
    howToSteps: [
      'Enter your starting follower count at the beginning of the measurement window.',
      'Enter your ending follower count at the close of the window.',
      'Specify the exact time period in days, weeks, or months.',
      'Review net change, percentage growth, average daily/weekly/monthly pace, and linear milestone projections.',
    ],
    examples: [
      {
        title: '30-Day Creator Sprint',
        inputSummary: 'Start: 4,200 · End: 5,040 · Period: 30 days',
        outputSummary: 'Net Growth: +840 · Growth Rate: +20.00% · Average Daily Gain: +28.0 followers/day.',
      },
    ],
    referenceTitle: 'Growth Formulas Used',
    referenceColumns: ['Metric', 'Formula', 'Meaning'],
    referenceRows: [
      { label: 'Net Growth', value: 'Ending − Starting', notes: 'Total followers gained (or lost if negative)' },
      { label: 'Growth Percentage', value: '((End − Start) ÷ Start) × 100', notes: 'Relative percentage change over the period' },
      { label: 'Average Daily Growth', value: 'Net Growth ÷ Total Days', notes: 'Average net followers added per day' },
      { label: 'Compound Daily Rate', value: '((End ÷ Start)^(1/Days) − 1) × 100', notes: 'Steady daily compounding growth percentage' },
    ],
    seoSections: [
      {
        heading: 'Tracking Sustainable Follower Growth Over Time',
        paragraphs: [
          'Comparing raw follower gains across accounts of different sizes can be misleading. Gaining 200 followers in 30 days represents a 20% surge for a 1,000-follower channel, while representing 0.2% for a 100,000-follower page.',
          'Tracking both net daily gain and percentage growth side by side helps creators and marketing teams set realistic quarterly goals and spot which content formats actually drive sustained audience expansion.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can this calculator handle follower declines?',
        answer:
          'Yes. If your ending count is lower than your starting count, the calculator accurately reports negative net growth and negative percentage change so you can audit churn honestly.',
      },
      {
        question: 'Are the 30/90/180-day projections guaranteed?',
        answer:
          'No. Projections are simple mathematical extrapolations assuming your measured average daily pace stays constant. Real-world growth fluctuates with content consistency and audience demand.',
      },
    ],
    relatedToolSlugs: [
      'instagram-engagement-rate-calculator',
      'social-media-campaign-planner',
      'social-media-content-calendar',
      'social-media-post-idea-generator',
    ],
    relatedArticleSlugs: [
      'how-to-calculate-follower-growth',
      'organic-social-media-growth-strategies',
    ],
  },
  {
    id: 'youtube-title-generator',
    slug: 'youtube-title-generator',
    name: 'YouTube Title Generator',
    shortTitle: 'YouTube Titles',
    description:
      'Generate clear, click-worthy YouTube video title variations with real-time character length checks and tone controls.',
    metaTitle: 'YouTube Title Generator – High-Clarity Video Titles | RajSocialBox',
    metaDescription:
      'Create editable YouTube video title ideas by topic and tone. Includes 100-character limit validation and mobile preview length indicators.',
    primaryCategory: 'youtube-tools',
    categories: ['youtube-tools', 'social-media-content-tools'],
    badgeLabel: 'YOUTUBE',
    accentColor: 'pink',
    iconName: 'Youtube',
    featured: true,
    popular: true,
    recentlyAdded: false,
    howToSteps: [
      'Enter your core video topic or primary search keyword.',
      'Select a title tone (How-To Tutorial, Curiosity, Listicle, Review/Comparison, Authority, or Story/Vlog).',
      'Optionally add a target audience or year modifier to sharpen relevance.',
      'Review generated titles with mobile truncation indicators (60 chars) and YouTube’s 100-char hard limit, edit inline, and copy.',
    ],
    examples: [
      {
        title: 'Tutorial Video Title',
        inputSummary: 'Topic: Notion weekly planner setup · Tone: How-To Tutorial · Audience: Students',
        outputSummary: 'How to Build a Clean Notion Weekly Planner for Students (Step-by-Step) — 70 chars',
      },
    ],
    referenceTitle: 'YouTube Title Length Benchmarks',
    referenceColumns: ['Length Zone', 'Character Count', 'Display Behavior'],
    referenceRows: [
      { label: 'Sweet Spot', value: '45–65 characters', notes: 'Displays fully on most mobile and desktop browse feeds' },
      { label: 'Caution Zone', value: '66–100 characters', notes: 'Valid, but ending words may truncate with "..." on mobile' },
      { label: 'Platform Ceiling', value: '100 characters max', notes: 'YouTube Studio rejects titles longer than 100 characters' },
    ],
    seoSections: [
      {
        heading: 'Balancing Search Clarity with Human Curiosity',
        paragraphs: [
          'A strong YouTube title works hand-in-hand with your thumbnail to set a clear expectation that your video genuinely fulfills. Putting your primary topic near the start of the title helps viewers scan quickly on mobile screens while signaling topic relevance for YouTube search.',
          'Avoid deceptive clickbait—high clicks followed by immediate viewer drop-off hurt watch time and long-term recommendations.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the ideal length for a YouTube video title?',
        answer:
          'YouTube allows up to 100 characters, but keeping the core promise within 55–65 characters prevents key words from getting cut off on mobile screens.',
      },
      {
        question: 'Can I edit the generated titles directly?',
        answer:
          'Yes. Every title card is editable inline with a real-time character counter and one-click copy button.',
      },
    ],
    relatedToolSlugs: [
      'youtube-description-generator',
      'youtube-tag-generator',
      'youtube-thumbnail-size-checker',
      'social-media-character-counter',
    ],
    relatedArticleSlugs: [
      'youtube-title-writing-guide',
      'how-to-design-better-youtube-thumbnails',
    ],
  },
  {
    id: 'youtube-description-generator',
    slug: 'youtube-description-generator',
    name: 'YouTube Description Generator',
    shortTitle: 'YT Descriptions',
    description:
      'Build cleanly structured, editable YouTube descriptions with above-the-fold summaries, chapter timestamps, links, and channel info.',
    metaTitle: 'YouTube Description Generator – Structured Video Descriptions | RajSocialBox',
    metaDescription:
      'Create organized YouTube video descriptions with opening hooks, keyword context, timestamps, links, and channel bio. Editable output with 5,000-char counter.',
    primaryCategory: 'youtube-tools',
    categories: ['youtube-tools', 'social-media-content-tools'],
    badgeLabel: 'YOUTUBE',
    accentColor: 'pink',
    iconName: 'FileText',
    featured: false,
    popular: true,
    recentlyAdded: true,
    howToSteps: [
      'Enter your video topic and primary keywords naturally.',
      'Add optional chapter topics, your channel name, short channel bio, and website/social links.',
      'Generate a cleanly formatted description with an above-the-fold summary, chapter template, resources block, and hashtags.',
      'Edit directly in the live text box (with 5,000-character tracking) and copy or download as a .txt file.',
    ],
    examples: [
      {
        title: 'Educational Channel Video',
        inputSummary: 'Topic: Beginner DSLR Settings · Keywords: aperture, shutter speed, ISO · Channel: FocusFrame',
        outputSummary: 'Structured 6-section description with 150-char search hook, chapter timestamps, resources list, channel bio, and 3 clean hashtags.',
      },
    ],
    seoSections: [
      {
        heading: 'Structuring YouTube Descriptions for Viewers and Search',
        paragraphs: [
          'The first 120–150 characters of your YouTube description appear directly in search snippets and above the "Show more" fold under your video. Opening with a clear, natural summary containing your core topic helps both readers and search systems understand what the video delivers.',
          'Adding chapter timestamps starting at 00:00 also enables interactive video chapters on YouTube, improving navigation for tutorials and long-form guides.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long can a YouTube video description be?',
        answer:
          'YouTube allows up to 5,000 characters in a video description. Aim for 200–1,000 characters of clear, helpful information rather than stuffing repetitive keywords.',
      },
      {
        question: 'How do YouTube chapters work in descriptions?',
        answer:
          'Include at least three timestamps in ascending order starting with 00:00, with each chapter lasting at least 10 seconds.',
      },
    ],
    relatedToolSlugs: [
      'youtube-title-generator',
      'youtube-tag-generator',
      'youtube-thumbnail-size-checker',
      'social-media-link-generator',
    ],
    relatedArticleSlugs: [
      'how-to-write-youtube-descriptions',
      'youtube-title-writing-guide',
    ],
  },
  {
    id: 'youtube-tag-generator',
    slug: 'youtube-tag-generator',
    name: 'YouTube Tag Generator',
    shortTitle: 'YouTube Tags',
    description:
      'Generate categorized YouTube keyword tag suggestions with a live 500-character YouTube Studio budget meter and one-click copy.',
    metaTitle: 'YouTube Tag Generator – 500-Character Tag Box Builder | RajSocialBox',
    metaDescription:
      'Build clean, comma-separated YouTube video tags by topic with live 500-character counter and transparent keyword generation.',
    primaryCategory: 'youtube-tools',
    categories: ['youtube-tools', 'hashtag-caption-tools'],
    badgeLabel: 'YOUTUBE',
    accentColor: 'purple',
    iconName: 'Tags',
    featured: false,
    popular: false,
    recentlyAdded: true,
    howToSteps: [
      'Type your main video topic or exact search phrase into the topic input.',
      'Optionally select your video category or add a secondary focus keyword.',
      'Click Generate Tags to produce Primary, Long-Tail, and Supporting tag suggestions.',
      'Toggle tags on or off while watching the 500-character YouTube tag box bar, then copy comma-separated tags directly into YouTube Studio.',
    ],
    examples: [
      {
        title: 'How-To Tech Video',
        inputSummary: 'Topic: excel pivot tables · Category: Tutorial',
        outputSummary: 'excel pivot tables, how to use excel pivot tables, excel pivot table tutorial, pivot tables for beginners, spreadsheet tips (118 / 500 chars)',
      },
    ],
    seoSections: [
      {
        heading: 'How YouTube Tags Fit Into Modern Video Discovery',
        paragraphs: [
          'YouTube’s official documentation notes that titles, thumbnails, and descriptions play a much larger role in discovery than tags. However, tags remain useful for spelling variations, phrasing synonyms, and clarifying niche terminology within YouTube’s 500-character tag box.',
          'Transparency note: RajSocialBox generates structured keyword suggestions algorithmically from your input and topic patterns. These suggestions are editorial keyword ideas—not verified search-volume metrics from a paid keyword API.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do these tags include verified YouTube search volume data?',
        answer:
          'No. We clearly label all suggestions as heuristic keyword combinations rather than verified search-volume metrics so you can make honest decisions without fabricated scores.',
      },
      {
        question: 'Why does the counter cap at 500 characters?',
        answer:
          'YouTube Studio enforces a 500-character combined limit across all tags added to a video, including commas between tags.',
      },
    ],
    relatedToolSlugs: [
      'youtube-title-generator',
      'youtube-description-generator',
      'hashtag-generator',
      'youtube-thumbnail-size-checker',
    ],
    relatedArticleSlugs: [
      'youtube-tags-explained',
      'how-to-write-youtube-descriptions',
    ],
  },
  {
    id: 'youtube-thumbnail-size-checker',
    slug: 'youtube-thumbnail-size-checker',
    name: 'YouTube Thumbnail Size Checker',
    shortTitle: 'Thumbnail Checker',
    description:
      'Inspect thumbnail dimensions, aspect ratio, file size, and readability against YouTube specifications—plus one-click 1280×720 export.',
    metaTitle: 'YouTube Thumbnail Size Checker – Validate 1280×720 & 2MB Spec | RajSocialBox',
    metaDescription:
      'Upload a YouTube thumbnail to check dimensions, 16:9 ratio, 2MB limit, and mobile readability locally in your browser. Optimize and download 1280×720.',
    primaryCategory: 'youtube-tools',
    categories: ['youtube-tools', 'social-media-content-tools'],
    badgeLabel: 'YOUTUBE',
    accentColor: 'cyan',
    iconName: 'ScanSearch',
    featured: false,
    popular: true,
    recentlyAdded: true,
    howToSteps: [
      'Upload or drop your custom thumbnail image (JPG, PNG, GIF, or WebP).',
      'Instantly inspect exact pixel dimensions, calculated aspect ratio, file format, and file size against YouTube’s published specs.',
      'Preview how your thumbnail looks at Desktop Browse, Mobile Feed, and Compact Sidebar sizes—including YouTube’s bottom-right timestamp overlay.',
      'If your image is oversized or not 1280×720, click Optimize & Download 1280×720 JPEG to fix it right in your browser.',
    ],
    examples: [
      {
        title: 'Pre-Upload Validation',
        inputSummary: 'Uploaded: 2560×1440 PNG (3.4 MB)',
        outputSummary: 'Aspect ratio Pass (16:9), File Size Fail (> 2 MB). One-click browser export produces a crisp 1280×720 JPEG at ~190 KB.',
      },
    ],
    referenceTitle: 'Official YouTube Custom Thumbnail Specifications',
    referenceColumns: ['Specification', 'Published Requirement', 'Best Practice'],
    referenceRows: [
      { label: 'Recommended Resolution', value: '1280 × 720 px', notes: 'Minimum width accepted by YouTube is 640 px' },
      { label: 'Aspect Ratio', value: '16:9', notes: 'Prevents black bars or unintended cropping' },
      { label: 'Maximum File Size', value: 'Under 2 MB', notes: 'For videos (10 MB for podcast playlists)' },
      { label: 'Supported Formats', value: 'JPG, GIF, PNG', notes: 'Export optimized JPG or PNG for sharpest clarity' },
    ],
    seoSections: [
      {
        heading: 'Why Small-Screen Thumbnail Previewing Prevents Costly Mistakes',
        paragraphs: [
          'A thumbnail that looks impressive full-screen on a 27-inch monitor often becomes unreadable when shrunk to 168 pixels wide in YouTube’s sidebar or covered in the bottom-right corner by the video duration badge.',
          'Our checker inspects both technical compliance (resolution, 16:9 ratio, under 2 MB) and visual readability across real-world display scales, running 100% locally in your browser.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does YouTube accept WebP files for custom thumbnails?',
        answer:
          'YouTube officially recommends JPG, GIF, or PNG formats under 2 MB. If your file is WebP or exceeds 2 MB, use our built-in Export 1280×720 JPEG button.',
      },
      {
        question: 'Is my thumbnail uploaded anywhere when I check it?',
        answer:
          'No. The file is read locally via the browser FileReader and Canvas APIs so unreleased thumbnails stay private on your device.',
      },
    ],
    relatedToolSlugs: [
      'social-media-image-resizer',
      'youtube-title-generator',
      'youtube-description-generator',
      'youtube-tag-generator',
    ],
    relatedArticleSlugs: [
      'how-to-design-better-youtube-thumbnails',
      'social-media-image-sizes-explained',
    ],
  },
  {
    id: 'facebook-post-formatter',
    slug: 'facebook-post-formatter',
    name: 'Facebook Post Formatter',
    shortTitle: 'FB Post Formatter',
    description:
      'Format Facebook posts with bold/italic Unicode emphasis, clean paragraph spacing, bullets, emojis, and live feed preview.',
    metaTitle: 'Facebook Post Formatter – Clean Spacing, Bold Text & Preview | RajSocialBox',
    metaDescription:
      'Format readable Facebook posts with bold/italic Unicode styles, clean paragraph breaks, emoji picker, character counter, and live preview.',
    primaryCategory: 'facebook-tools',
    categories: ['facebook-tools', 'social-media-content-tools'],
    badgeLabel: 'FACEBOOK',
    accentColor: 'cyan',
    iconName: 'Type',
    featured: false,
    popular: false,
    recentlyAdded: true,
    howToSteps: [
      'Write or paste your Facebook post draft into the editor.',
      'Highlight specific words or headings and click Bold, Italic, Bold Italic, Monospace, or Strikethrough to style them cleanly.',
      'Use Bullet List, Clean Paragraph Spacing, or quick emoji buttons to improve visual scannability.',
      'Inspect the live Facebook post preview (including "See more" truncation check) and copy your formatted text.',
    ],
    examples: [
      {
        title: 'Community Announcement Post',
        inputSummary: 'Plain text paragraph with event time, location, and registration reminder',
        outputSummary: 'Bold headline, spaced bullet list for date/time/location, and clean CTA ready to paste into Facebook.',
      },
    ],
    seoSections: [
      {
        heading: 'Making Long Facebook Posts Easy to Scan',
        paragraphs: [
          'Facebook does not provide a native rich-text toolbar for standard profile or Page updates. Dense walls of text cause readers to scroll past before reaching your main point.',
          'Using concise paragraphs, clear bullet lists, and restrained Unicode bold headings creates visual rhythm. Note that stylized Unicode characters should be used sparingly (mainly for short headings or key phrases) to preserve screen-reader accessibility and searchability.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How does bold and italic text work on Facebook?',
        answer:
          'This formatter converts standard Latin letters into Mathematical Alphanumeric Unicode characters that render as bold or italic across Facebook, LinkedIn, Instagram, and X.',
      },
      {
        question: 'Should I format my entire post in Unicode bold?',
        answer:
          'No. Screen readers may skip or spell out stylized Unicode characters, so it is best to reserve bold/italic styling for short headings or emphasis and keep main body paragraphs in standard plain text.',
      },
    ],
    relatedToolSlugs: [
      'social-media-character-counter',
      'social-media-link-generator',
      'social-media-image-resizer',
      'social-media-post-scheduler',
    ],
    relatedArticleSlugs: [
      'facebook-post-formatting-guide',
      'instagram-vs-facebook-for-business',
    ],
  },
  {
    id: 'social-media-link-generator',
    slug: 'social-media-link-generator',
    name: 'Social Media Link Generator',
    shortTitle: 'Share Link Generator',
    description:
      'Generate validated, properly URL-encoded social sharing links for Facebook, X, LinkedIn, WhatsApp, Telegram, Pinterest, Reddit, and UTM tracking.',
    metaTitle: 'Social Media Link Generator – Free Share URL & UTM Builder | RajSocialBox',
    metaDescription:
      'Create valid share links for Facebook, X, LinkedIn, WhatsApp, Telegram, Pinterest, Reddit, and Email with automatic URL validation and encoding.',
    primaryCategory: 'social-media-marketing-tools',
    categories: ['social-media-marketing-tools', 'facebook-tools'],
    badgeLabel: 'MARKETING',
    accentColor: 'purple',
    iconName: 'Link2',
    featured: false,
    popular: false,
    recentlyAdded: true,
    howToSteps: [
      'Select your destination platform (Facebook, X/Twitter, LinkedIn, WhatsApp, Telegram, Pinterest, Reddit, Email, or UTM Tracking Link).',
      'Enter the target URL starting with https:// (validated automatically for syntax accuracy).',
      'Add optional share message text, hashtags, image URL (for Pinterest), or UTM source/medium/campaign fields.',
      'Copy the properly encoded share link or test it directly in a new tab.',
    ],
    examples: [
      {
        title: 'Newsletter One-Click X Share Link',
        inputSummary: 'Platform: X (Twitter) · URL: https://rajsocialbox.online/ · Text: Free browser social media tools',
        outputSummary: 'https://twitter.com/intent/tweet?url=https%3A%2F%2Frajsocialbox.online%2F&text=Free%20browser%20social%20media%20tools',
      },
    ],
    seoSections: [
      {
        heading: 'Why Properly Encoded Share Links Increase Reader Sharing',
        paragraphs: [
          'Adding direct one-click share links inside blog articles, email newsletters, and digital downloads removes friction for readers who want to share your content. Manually typing query parameters often breaks when URLs include spaces, ampersands, or special punctuation.',
          'Our link generator validates your target URL with the native browser URL parser and applies proper percent-encoding to every query parameter automatically.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does this tool shorten links through a third-party tracker?',
        answer:
          'No. It builds clean, transparent, standard platform share intent URLs directly in your browser without inserting third-party redirect domains or tracking pixels.',
      },
      {
        question: 'Can I add UTM parameters for Google Analytics tracking?',
        answer:
          'Yes. You can either use the dedicated UTM Campaign Link mode or append optional UTM tags before encoding your social share URL.',
      },
    ],
    relatedToolSlugs: [
      'social-media-campaign-planner',
      'facebook-post-formatter',
      'social-media-character-counter',
      'social-media-bio-generator',
    ],
    relatedArticleSlugs: [
      'social-media-marketing-for-small-businesses',
      'social-media-analytics-explained',
    ],
  },
  {
    id: 'social-media-campaign-planner',
    slug: 'social-media-campaign-planner',
    name: 'Social Media Campaign Planner',
    shortTitle: 'Campaign Planner',
    description:
      'Plan end-to-end social media campaigns with objectives, dates, deliverables, budget allocation, and clean Markdown/CSV/JSON export.',
    metaTitle: 'Social Media Campaign Planner – Budget & Content Brief Tool | RajSocialBox',
    metaDescription:
      'Build complete social media campaign plans with target platforms, dates, deliverables, and budget breakdowns. Save locally and export briefs instantly.',
    primaryCategory: 'social-media-marketing-tools',
    categories: ['social-media-marketing-tools', 'content-planning-tools'],
    badgeLabel: 'MARKETING',
    accentColor: 'pink',
    iconName: 'ClipboardList',
    featured: false,
    popular: true,
    recentlyAdded: true,
    howToSteps: [
      'Enter your campaign name, select one or more target platforms, choose your campaign objective, and set start/end dates.',
      'Fill in your planned budget across Production, Paid Media, Creator Partnerships, and Tools to view automatic totals and daily spend.',
      'Add specific content deliverables with owner/platform, due dates, and statuses.',
      'Your campaign saves automatically in your browser, and you can export the full brief as Markdown, CSV, or JSON.',
    ],
    examples: [
      {
        title: 'Seasonal Product Launch Campaign',
        inputSummary: 'Platforms: Instagram, YouTube, Email · Duration: 21 days · Budget: $1,500 across 4 categories · 6 deliverables',
        outputSummary: 'Structured campaign brief with $71.43/day budget pace, 4-bucket allocation chart, deliverable checklist, and downloadable brief.',
      },
    ],
    seoSections: [
      {
        heading: 'From Loose Ideas to a Measurable Social Campaign Brief',
        paragraphs: [
          'Successful social media campaigns align four pillars before a single graphic is designed: a single clear objective, defined timeline, realistic budget split, and concrete list of deliverables. Without a written brief, teams often overspend on production while forgetting follow-up posts and measurement checkpoints.',
          'RajSocialBox gives solo creators, small businesses, and agencies a fast, private campaign blueprint builder that exports cleanly for client approvals or team wikis.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I save my campaign plan and come back later?',
        answer:
          'Yes. Changes are saved automatically in your browser local storage, and you can also export a JSON or Markdown backup anytime.',
      },
      {
        question: 'Does this tool process real ad spend or connect to ad accounts?',
        answer:
          'No. All budget numbers are planning inputs to help you organize allocation percentages and daily spend pacing before launching ads in native platforms.',
      },
    ],
    relatedToolSlugs: [
      'social-media-content-calendar',
      'social-media-post-scheduler',
      'social-media-link-generator',
      'social-media-growth-calculator',
    ],
    relatedArticleSlugs: [
      'social-media-campaign-planning-guide',
      'how-to-build-a-content-strategy',
    ],
  },
];

const ENRICHED_EXISTING_TOOLS: ToolDefinition[] = RAW_EXISTING_TOOLS.map((tool) => {
  const tax = EXISTING_TOOL_TAXONOMY[tool.slug];
  return {
    ...tool,
    status: tax?.status ?? 'published',
    platforms: tax?.platforms ?? ['Instagram'],
    filterCategories: tax?.filterCategories ?? [],
    toolType: tax?.toolType ?? 'Generators',
    contentTypes: tax?.contentTypes ?? ['Posts'],
    countries: tax?.countries ?? ALL_COUNTRY_SLUGS,
    keywords: tax?.keywords ?? [],
    externalGuideUrl: tax?.externalGuideUrl,
  };
});

/**
 * Canonical mapping of every published tool slug to the 15 main categories
 * so zero category pages are empty and shared tools appear consistently.
 */
const TOOL_15_CATEGORIES: Record<string, { primary: string; categories: string[] }> = {
  'instagram-video-downloader': {
    primary: 'instagram-tools',
    categories: ['instagram-tools', 'reels-shorts-tools', 'video-creator-tools', 'social-media-productivity-tools'],
  },
  'social-media-bio-generator': {
    primary: 'profile-bio-tools',
    categories: ['profile-bio-tools', 'instagram-tools', 'social-media-content-creation'],
  },
  'instagram-caption-generator': {
    primary: 'caption-hashtag-tools',
    categories: ['caption-hashtag-tools', 'instagram-tools', 'social-media-content-creation'],
  },
  'hashtag-generator': {
    primary: 'caption-hashtag-tools',
    categories: ['caption-hashtag-tools', 'instagram-tools', 'tiktok-tools', 'social-media-seo-tools'],
  },
  'instagram-username-generator': {
    primary: 'profile-bio-tools',
    categories: ['profile-bio-tools', 'instagram-tools'],
  },
  'social-media-post-idea-generator': {
    primary: 'social-media-content-creation',
    categories: ['social-media-content-creation', 'reels-shorts-tools', 'scheduling-planning-tools'],
  },
  'social-media-content-calendar': {
    primary: 'scheduling-planning-tools',
    categories: ['scheduling-planning-tools', 'social-media-content-creation', 'social-media-productivity-tools'],
  },
  'social-media-post-scheduler': {
    primary: 'scheduling-planning-tools',
    categories: ['scheduling-planning-tools', 'social-media-productivity-tools'],
  },
  'social-media-image-resizer': {
    primary: 'social-media-design-tools',
    categories: ['social-media-design-tools', 'instagram-tools', 'facebook-tools'],
  },
  'social-media-character-counter': {
    primary: 'social-media-productivity-tools',
    categories: ['social-media-productivity-tools', 'caption-hashtag-tools', 'profile-bio-tools', 'facebook-tools'],
  },
  'instagram-engagement-rate-calculator': {
    primary: 'social-media-analytics',
    categories: ['social-media-analytics', 'instagram-tools', 'influencer-marketing-tools'],
  },
  'social-media-growth-calculator': {
    primary: 'social-media-analytics',
    categories: ['social-media-analytics', 'influencer-marketing-tools'],
  },
  'youtube-title-generator': {
    primary: 'youtube-creator-tools',
    categories: ['youtube-creator-tools', 'social-media-seo-tools', 'video-creator-tools'],
  },
  'youtube-description-generator': {
    primary: 'youtube-creator-tools',
    categories: ['youtube-creator-tools', 'social-media-seo-tools', 'video-creator-tools'],
  },
  'youtube-tag-generator': {
    primary: 'youtube-creator-tools',
    categories: ['youtube-creator-tools', 'social-media-seo-tools'],
  },
  'youtube-thumbnail-size-checker': {
    primary: 'social-media-design-tools',
    categories: ['social-media-design-tools', 'youtube-creator-tools', 'video-creator-tools'],
  },
  'facebook-post-formatter': {
    primary: 'facebook-tools',
    categories: ['facebook-tools', 'social-media-productivity-tools'],
  },
  'social-media-link-generator': {
    primary: 'social-media-productivity-tools',
    categories: ['social-media-productivity-tools', 'profile-bio-tools', 'facebook-tools', 'influencer-marketing-tools'],
  },
  'social-media-campaign-planner': {
    primary: 'influencer-marketing-tools',
    categories: ['influencer-marketing-tools', 'scheduling-planning-tools', 'social-media-content-creation'],
  },
  'youtube-channel-name-generator': {
    primary: 'youtube-creator-tools',
    categories: ['youtube-creator-tools', 'profile-bio-tools'],
  },
  'youtube-watch-time-calculator': {
    primary: 'youtube-creator-tools',
    categories: ['youtube-creator-tools', 'video-creator-tools', 'social-media-analytics'],
  },
  'youtube-revenue-estimator': {
    primary: 'youtube-creator-tools',
    categories: ['youtube-creator-tools', 'social-media-analytics', 'influencer-marketing-tools'],
  },
  'instagram-reel-idea-generator': {
    primary: 'reels-shorts-tools',
    categories: ['reels-shorts-tools', 'instagram-tools', 'social-media-content-creation', 'video-creator-tools'],
  },
  'facebook-engagement-calculator': {
    primary: 'facebook-tools',
    categories: ['facebook-tools', 'social-media-analytics'],
  },
  'tiktok-caption-generator': {
    primary: 'tiktok-tools',
    categories: ['tiktok-tools', 'caption-hashtag-tools', 'reels-shorts-tools'],
  },
  'tiktok-username-generator': {
    primary: 'tiktok-tools',
    categories: ['tiktok-tools', 'profile-bio-tools'],
  },
  'tiktok-engagement-calculator': {
    primary: 'tiktok-tools',
    categories: ['tiktok-tools', 'social-media-analytics'],
  },
  'linkedin-headline-generator': {
    primary: 'profile-bio-tools',
    categories: ['profile-bio-tools', 'social-media-content-creation'],
  },
  'linkedin-post-generator': {
    primary: 'caption-hashtag-tools',
    categories: ['caption-hashtag-tools', 'social-media-content-creation'],
  },
  'pinterest-pin-generator': {
    primary: 'social-media-seo-tools',
    categories: ['social-media-seo-tools', 'social-media-content-creation'],
  },
  'social-media-posting-time-planner': {
    primary: 'scheduling-planning-tools',
    categories: ['scheduling-planning-tools', 'social-media-productivity-tools'],
  },
  'influencer-rate-estimator': {
    primary: 'influencer-marketing-tools',
    categories: ['influencer-marketing-tools', 'social-media-analytics'],
  },
  'social-media-roi-calculator': {
    primary: 'influencer-marketing-tools',
    categories: ['influencer-marketing-tools', 'social-media-analytics'],
  },
  'video-aspect-ratio-calculator': {
    primary: 'video-creator-tools',
    categories: ['video-creator-tools', 'social-media-design-tools', 'reels-shorts-tools'],
  },
  'social-media-content-checklist': {
    primary: 'social-media-productivity-tools',
    categories: ['social-media-productivity-tools', 'scheduling-planning-tools', 'reels-shorts-tools'],
  },
};

const COMBINED_TOOLS = [...ENRICHED_EXISTING_TOOLS, ...NEW_TOOLS].map((tool) => {
  const mapped = TOOL_15_CATEGORIES[tool.slug];
  if (!mapped) return tool;
  return {
    ...tool,
    primaryCategory: mapped.primary,
    categories: mapped.categories,
  };
});

// Keep Instagram Video Downloader first in the Instagram Tools category & default ordering
export const ALL_TOOLS: ToolDefinition[] = [
  ...COMBINED_TOOLS.filter((t) => t.slug === 'instagram-video-downloader'),
  ...COMBINED_TOOLS.filter((t) => t.slug !== 'instagram-video-downloader'),
];

/**
 * Only published tools are exposed publicly across listings, search, and sitemap.
 */
export const TOOLS: ToolDefinition[] = ALL_TOOLS.filter((t) => (t.status ?? 'published') === 'published');

export type ToolSortOption = 'relevant' | 'recent' | 'alphabetical';

export interface ToolFilterParams {
  query?: string;
  country?: CountrySlug | 'all';
  platform?: SocialPlatform | 'all';
  categorySlug?: string | 'all';
  filterCategory?: ToolFilterCategory | 'all';
  toolType?: ToolType | 'all';
  contentType?: ContentType | 'all';
  sortBy?: ToolSortOption;
  savedOnly?: boolean;
  bookmarks?: string[];
}

export function searchAndFilterTools(params: ToolFilterParams): ToolDefinition[] {
  const q = (params.query || '').trim().toLowerCase();
  const terms = q ? q.split(/\s+/).filter(Boolean) : [];

  const matched = TOOLS.filter((tool) => {
    if (params.savedOnly && params.bookmarks && !params.bookmarks.includes(tool.slug)) {
      return false;
    }
    if (params.country && params.country !== 'all') {
      if (!tool.countries?.includes(params.country)) return false;
    }
    if (params.platform && params.platform !== 'all') {
      if (!tool.platforms?.includes(params.platform)) return false;
    }
    if (params.categorySlug && params.categorySlug !== 'all') {
      if (!tool.categories.includes(params.categorySlug)) return false;
    }
    if (params.filterCategory && params.filterCategory !== 'all') {
      if (!tool.filterCategories?.includes(params.filterCategory)) return false;
    }
    if (params.toolType && params.toolType !== 'all') {
      if (tool.toolType !== params.toolType) return false;
    }
    if (params.contentType && params.contentType !== 'all') {
      if (!tool.contentTypes?.includes(params.contentType)) return false;
    }
    if (terms.length > 0) {
      const haystack = [
        tool.name,
        tool.shortTitle,
        tool.description,
        tool.badgeLabel,
        tool.toolType || '',
        ...(tool.platforms || []),
        ...(tool.filterCategories || []),
        ...(tool.contentTypes || []),
        ...(tool.keywords || []),
        ...(tool.countries || []),
      ]
        .join(' ')
        .toLowerCase();
      if (!terms.every((term) => haystack.includes(term))) {
        return false;
      }
    }
    return true;
  });

  const sortBy = params.sortBy || 'relevant';
  return [...matched].sort((a, b) => {
    if (sortBy === 'alphabetical') {
      return a.name.localeCompare(b.name);
    }
    if (sortBy === 'recent') {
      if (a.recentlyAdded !== b.recentlyAdded) return a.recentlyAdded ? -1 : 1;
      return a.name.localeCompare(b.name);
    }
    // Most relevant: prioritize query name match, then featured, then popular
    if (q) {
      const aName = a.name.toLowerCase().includes(q) ? 1 : 0;
      const bName = b.name.toLowerCase().includes(q) ? 1 : 0;
      if (aName !== bName) return bName - aName;
    }
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    if (a.popular !== b.popular) return a.popular ? -1 : 1;
    return 0;
  });
}

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getToolsByCategory(categorySlug: string): ToolDefinition[] {
  return TOOLS.filter((t) => t.categories.includes(categorySlug));
}

export function getToolsByPlatform(platform: SocialPlatform): ToolDefinition[] {
  return TOOLS.filter((t) => t.platforms?.includes(platform));
}

export function getToolsByCountry(countrySlug: CountrySlug): ToolDefinition[] {
  return TOOLS.filter((t) => t.countries?.includes(countrySlug));
}

