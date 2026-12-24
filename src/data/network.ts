export interface NetworkWebsite {
  id: number;
  name: string;
  url: string | null;
  category: string;
  description: string;
  iconName: string;
  accentHex: string;
  isCurrent?: boolean;
  urlNote?: string;
}

export interface InterestArea {
  title: string;
  description: string;
  iconName: string;
  accentHex: string;
}

export const PARENT_NETWORK = {
  name: 'RajToolBox Network',
  url: 'https://www.rajtoolbox.com/',
  domainLabel: 'rajtoolbox.com',
  subtitle: 'One Connected Digital Ecosystem. 26 Specialized Platforms. Endless Possibilities.',
  description:
    'RajToolBox Network is an integrated ecosystem of 26 specialized online tool platforms created by Raj Singh Sengar—built to deliver practical, fast, browser-friendly utilities across productivity, education, creators, business, health, finance, technology, and everyday digital life.',
};

export const FOUNDER_INFO = {
  name: 'Raj Singh Sengar',
  role: 'Founder of RajToolBox Network',
  education: 'B.Sc. Physics',
  email: 'rajdailytools@gmail.com',
  photo: '/assets/aistudio/1798105788942_f4e31304.jpg',
  photoAlt: 'Portrait photograph of Raj Singh Sengar, Founder of RajToolBox Network',
  aboutPath: '/about-founder',
  shortBio:
    'Raj Singh Sengar holds a B.Sc. Physics degree and is the Founder of RajToolBox Network, an ecosystem of 26 specialized online tool platforms including RajSocialBox.',
  whoIs:
    'Raj Singh Sengar is an independent digital platform creator with a B.Sc. Physics background and the Founder of the RajToolBox Network. He builds accessible, browser-first utility websites focused on simplifying everyday workflows for students, creators, professionals, marketers, and businesses.',
  aboutFounderParagraphs: [
    'Driven by curiosity for how science, technology, and web design come together, Raj Singh Sengar focuses on creating practical online tools that solve real everyday problems without unnecessary friction, paywalls, or cluttered interfaces.',
    'Through the RajToolBox Network, he brings together 26 focused platforms—each dedicated to a clear niche, from developer utilities and career documents to social media tools, finance estimators, travel planners, and study resources.',
  ],
  educationalBackground:
    'Raj Singh Sengar completed his Bachelor of Science in Physics (B.Sc. Physics). His academic training in physics fostered structured analytical thinking, clarity with formulas and calculations, and a methodical approach to problem solving—qualities reflected across every calculator, planner, and utility inside the RajToolBox Network.',
  webDevelopmentInterest:
    'Alongside his physics background, Raj Singh Sengar developed a strong interest in website development, practical digital product design, and building fast, useful online experiences. Rather than building abstract software, he prioritizes lightweight, mobile-friendly tools that visitors can open, understand immediately, and use directly in their browser.',
  vision:
    'To build an open, dependable, and globally accessible ecosystem of specialized online utility platforms that help people learn faster, create smarter, work more efficiently, and solve practical digital problems with ease.',
  mission:
    'To maintain focused, transparent, and user-friendly websites across the RajToolBox Network—combining clean design, browser-local privacy, clear educational guides, and practical tools across 26 everyday categories.',
};

export const FOUNDER_INTERESTS: InterestArea[] = [
  {
    title: 'Website Development',
    description: 'Designing clean, responsive, browser-first web platforms built for speed and usability.',
    iconName: 'Code2',
    accentHex: '#00E5FF',
  },
  {
    title: 'Digital Utilities & Tools',
    description: 'Building practical calculators, generators, planners, and everyday productivity utilities.',
    iconName: 'Wrench',
    accentHex: '#FF1744',
  },
  {
    title: 'Creator & Social Media Workflows',
    description: 'Simplifying captions, hashtags, formatting, analytics, and publishing routines for creators.',
    iconName: 'Share2',
    accentHex: '#FF6B00',
  },
  {
    title: 'Physics & Analytical Thinking',
    description: 'Applying structured reasoning, formulas, and accuracy from a B.Sc. Physics foundation.',
    iconName: 'Atom',
    accentHex: '#168BFF',
  },
  {
    title: 'Search & Technical SEO',
    description: 'Structuring fast, crawlable, well-organized websites with clear metadata and internal linking.',
    iconName: 'Search',
    accentHex: '#00E6A8',
  },
  {
    title: 'Education & Knowledge Platforms',
    description: 'Creating helpful study tools, guides, language aids, and math resources accessible online.',
    iconName: 'GraduationCap',
    accentHex: '#F5B400',
  },
  {
    title: 'Digital Ecosystem Architecture',
    description: 'Connecting specialized niche platforms under one cohesive RajToolBox Network identity.',
    iconName: 'Network',
    accentHex: '#5B7CFA',
  },
];

/**
 * All 26 Official RajToolBox Network Websites.
 * Note: Item #13 (RajYouTubeBox) has no verified URL in the existing project config
 * and must not reuse rajspeedbox.online or invent a domain.
 */
export const NETWORK_WEBSITES: NetworkWebsite[] = [
  {
    id: 1,
    name: 'RajDevBox',
    url: 'https://www.rajdevbox.online/',
    category: 'Developer Tools',
    description: 'Practical online utilities for developers, coding workflows, and web diagnostics.',
    iconName: 'Code2',
    accentHex: '#00E5FF',
  },
  {
    id: 2,
    name: 'RajResumeBox',
    url: 'https://www.rajresumebox.online/',
    category: 'Career & Resumes',
    description: 'Tools for creating, formatting, and polishing professional resumes and CVs.',
    iconName: 'FileText',
    accentHex: '#168BFF',
  },
  {
    id: 3,
    name: 'RajHRBox',
    url: 'https://www.rajhrbox.online/',
    category: 'HR & People Ops',
    description: 'Human resources calculators, templates, and workforce planning utilities.',
    iconName: 'Users',
    accentHex: '#5B7CFA',
  },
  {
    id: 4,
    name: 'RajStudyBox',
    url: 'https://www.rajstudybox.online/',
    category: 'Education & Study',
    description: 'Study planners, academic calculators, and practical learning utilities for students.',
    iconName: 'GraduationCap',
    accentHex: '#F5B400',
  },
  {
    id: 5,
    name: 'RajJobBox',
    url: 'https://www.rajjobbox.online/',
    category: 'Jobs & Career',
    description: 'Job search helpers, interview prep aids, and career planning tools.',
    iconName: 'Briefcase',
    accentHex: '#FF6B00',
  },
  {
    id: 6,
    name: 'RajBusinessBox',
    url: 'https://www.rajbusinessbox.online/',
    category: 'Business Tools',
    description: 'Everyday utilities for startups, small businesses, pricing, and operations.',
    iconName: 'Building2',
    accentHex: '#00E5FF',
  },
  {
    id: 7,
    name: 'RajFitBox',
    url: 'https://www.rajfitbox.online/',
    category: 'Fitness & Health',
    description: 'Fitness calculators, workout trackers, and wellness planning utilities.',
    iconName: 'HeartPulse',
    accentHex: '#FF1744',
  },
  {
    id: 8,
    name: 'RajSpeedBox',
    url: 'https://www.rajspeedbox.online/',
    category: 'Speed & Performance',
    description: 'Utilities focused on speed conversions, performance testing, and timing checks.',
    iconName: 'Gauge',
    accentHex: '#FF6B00',
  },
  {
    id: 9,
    name: 'RajShippingBox',
    url: 'https://www.rajshippingbox.online/',
    category: 'Logistics & Shipping',
    description: 'Shipping calculators, package sizing helpers, and logistics utilities.',
    iconName: 'Package',
    accentHex: '#F5B400',
  },
  {
    id: 10,
    name: 'RajSocialBox',
    url: 'https://www.rajsocialbox.online/',
    category: 'Social Media Tools',
    description: 'Free browser-based social media tools, calculators, and guides for creators.',
    iconName: 'Share2',
    accentHex: '#FF1744',
    isCurrent: true,
  },
  {
    id: 11,
    name: 'RajVideoBox',
    url: 'https://www.rajvideobox.online/',
    category: 'Video Utilities',
    description: 'Tools for video planning, aspect ratios, sizing, and creator production workflows.',
    iconName: 'Video',
    accentHex: '#EF233C',
  },
  {
    id: 12,
    name: 'RajMusicBox',
    url: 'https://www.rajmusicbox.online/',
    category: 'Music & Audio',
    description: 'Practical audio utilities, tempo helpers, and tools for musicians and creators.',
    iconName: 'Music',
    accentHex: '#00E6A8',
  },
  {
    id: 13,
    name: 'RajYouTubeBox',
    url: null,
    category: 'YouTube Tools',
    description: 'Dedicated YouTube creator toolkit for packaging, planning, and channel optimization.',
    iconName: 'Youtube',
    accentHex: '#EF233C',
    urlNote: 'Official URL pending verification',
  },
  {
    id: 14,
    name: 'RajSolarBox',
    url: 'https://www.rajsolarbox.online/',
    category: 'Solar & Energy',
    description: 'Solar panel estimators, energy calculators, and renewable planning tools.',
    iconName: 'Sun',
    accentHex: '#F5B400',
  },
  {
    id: 15,
    name: 'RajTravelBox',
    url: 'https://www.rajtravelbox.online/',
    category: 'Travel Planning',
    description: 'Trip calculators, packing checklists, and practical utilities for travelers.',
    iconName: 'Plane',
    accentHex: '#168BFF',
  },
  {
    id: 16,
    name: 'RajClimateBox',
    url: 'https://www.rajclimatebox.online/',
    category: 'Climate & Weather',
    description: 'Environmental calculators, climate references, and weather utility tools.',
    iconName: 'CloudSun',
    accentHex: '#00E5FF',
  },
  {
    id: 17,
    name: 'RajAgriBox',
    url: 'http://rajagribox.online/',
    category: 'Agriculture Tools',
    description: 'Practical farm planning calculators and agricultural utility resources.',
    iconName: 'Sprout',
    accentHex: '#00E6A8',
  },
  {
    id: 18,
    name: 'RajInvestBox',
    url: 'http://rajinvestbox.online/',
    category: 'Finance & Investing',
    description: 'Investment estimators, compounding calculators, and financial planning tools.',
    iconName: 'TrendingUp',
    accentHex: '#00E6A8',
  },
  {
    id: 19,
    name: 'RajTechBox',
    url: 'https://www.rajtechbox.online/',
    category: 'Tech Utilities',
    description: 'General technology tools, digital helpers, and everyday computing utilities.',
    iconName: 'Cpu',
    accentHex: '#168BFF',
  },
  {
    id: 20,
    name: 'RajFashionBox',
    url: 'https://rajfashionbox.online/',
    category: 'Fashion & Style',
    description: 'Size guides, styling utilities, and fashion planning calculators.',
    iconName: 'Shirt',
    accentHex: '#FF6B00',
  },
  {
    id: 21,
    name: 'RajPropertyBox',
    url: 'https://www.rajpropertybox.online/',
    category: 'Real Estate',
    description: 'Property area converters, mortgage helpers, and real estate calculators.',
    iconName: 'Home',
    accentHex: '#5B7CFA',
  },
  {
    id: 22,
    name: 'RajPetBox',
    url: 'https://rajpetbox.online/',
    category: 'Pet Care Tools',
    description: 'Pet care planners, feeding estimators, and everyday pet utility tools.',
    iconName: 'PawPrint',
    accentHex: '#FF6B00',
  },
  {
    id: 23,
    name: 'RajPrintBox',
    url: 'http://rajprintbox.online/',
    category: 'Printing & Design',
    description: 'Paper size converters, DPI calculators, and print preparation utilities.',
    iconName: 'Printer',
    accentHex: '#00E5FF',
  },
  {
    id: 24,
    name: 'RajLanguageBox',
    url: 'https://www.rajlanguagebox.online/',
    category: 'Language Tools',
    description: 'Text utilities, readability helpers, and practical language learning tools.',
    iconName: 'Languages',
    accentHex: '#168BFF',
  },
  {
    id: 25,
    name: 'RajMathBox',
    url: 'https://www.rajmathbox.online/',
    category: 'Math Calculators',
    description: 'Fast online math calculators, unit solvers, and formula helpers.',
    iconName: 'Calculator',
    accentHex: '#FF1744',
  },
  {
    id: 26,
    name: 'RajParentBox',
    url: 'https://rajparentbox.online/',
    category: 'Parenting Tools',
    description: 'Helpful family planners, milestone references, and parenting utilities.',
    iconName: 'Baby',
    accentHex: '#00E6A8',
  },
];
