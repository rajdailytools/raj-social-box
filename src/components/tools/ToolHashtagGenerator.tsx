import React, { useMemo, useState } from 'react';
import { Check, Copy, Hash, Info, RotateCcw } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

interface PlatformRule {
  id: string;
  label: string;
  recommended: string;
  camelCase: boolean;
}

const PLATFORMS: PlatformRule[] = [
  { id: 'instagram', label: 'Instagram', recommended: '3–10 focused tags (max 30)', camelCase: false },
  { id: 'tiktok', label: 'TikTok', recommended: '3–6 topic & niche tags', camelCase: false },
  { id: 'linkedin', label: 'LinkedIn', recommended: '3–5 CamelCase tags', camelCase: true },
  { id: 'youtube', label: 'YouTube', recommended: '3–5 tags in description', camelCase: false },
  { id: 'x', label: 'X (Twitter)', recommended: '1–2 concise tags', camelCase: true },
  { id: 'facebook', label: 'Facebook', recommended: '1–3 topic tags', camelCase: true },
];

const NICHE_TAXONOMY: Record<string, string[]> = {
  fitness: ['HomeWorkout', 'FitnessRoutine', 'StrengthTraining', 'WellnessJourney', 'DailyMovement', 'HealthyHabits', 'WorkoutTips', 'ActiveLifestyle'],
  food: ['HomeCooking', 'RecipeIdeas', 'FoodPhotography', 'EasyRecipes', 'KitchenInspiration', 'MealPrep', 'FreshIngredients', 'CookingAtHome'],
  travel: ['TravelGuide', 'SlowTravel', 'TravelPhotography', 'WeekendGetaway', 'HiddenGems', 'TravelTips', 'ExploreMore', 'WanderlustDiaries'],
  marketing: ['DigitalMarketing', 'ContentStrategy', 'SocialMediaTips', 'BrandBuilding', 'MarketingStrategy', 'CreatorEconomy', 'SmallBusinessMarketing', 'GrowthStrategy'],
  tech: ['TechTips', 'ProductivityTools', 'WorkflowSetup', 'SoftwareDesign', 'WebDevelopment', 'DigitalWorkspace', 'TechCreator', 'ModernTools'],
  photography: ['PhotographyTips', 'VisualStorytelling', 'PortraitPhotography', 'CameraGear', 'LightAndShadow', 'CreativeShooting', 'PhotoEditing', 'StreetPhotography'],
  fashion: ['EverydayStyle', 'WardrobeEssentials', 'MinimalStyle', 'OutfitInspiration', 'StyleGuide', 'CapsuleWardrobe', 'FashionCreator', 'TimelessStyle'],
  finance: ['PersonalFinance', 'SmartMoney', 'BudgetingTips', 'FinancialLiteracy', 'SavingMoney', 'MoneyHabits', 'InvestingBasics', 'WealthBuilding'],
  business: ['SmallBusinessOwner', 'EntrepreneurLife', 'FounderJourney', 'BusinessTips', 'BrandStory', 'StartupLife', 'OnlineBusiness', 'CustomerExperience'],
  design: ['GraphicDesign', 'BrandIdentity', 'UIDesign', 'CreativeProcess', 'DesignInspiration', 'TypographyDesign', 'VisualDesign', 'DesignStudio'],
};

function formatTag(words: string[], camelCase: boolean): string {
  const cleaned = words
    .map((w) => w.replace(/[^a-zA-Z0-9]/g, ''))
    .filter(Boolean);
  if (cleaned.length === 0) return '';
  if (camelCase) {
    return `#${cleaned.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('')}`;
  }
  return `#${cleaned.join('').toLowerCase()}`;
}

function generateHashtags(keyword: string, camelCase: boolean): { group: string; tags: string[] }[] {
  const rawWords = keyword
    .trim()
    .split(/[\s,]+/)
    .map((w) => w.replace(/[^a-zA-Z0-9]/g, ''))
    .filter(Boolean);

  if (rawWords.length === 0) return [];

  const joined = rawWords;
  const primary = rawWords[0];

  const coreTags = Array.from(
    new Set(
      [
        formatTag(joined, camelCase),
        ...rawWords.map((w) => formatTag([w], camelCase)),
        formatTag([...joined, 'Tips'], camelCase),
        formatTag([...joined, 'Guide'], camelCase),
        formatTag([...joined, 'Ideas'], camelCase),
        formatTag([...joined, 'Inspiration'], camelCase),
      ].filter(Boolean)
    )
  );

  const communityTags = Array.from(
    new Set(
      [
        formatTag([...joined, 'Community'], camelCase),
        formatTag([...joined, 'Creators'], camelCase),
        formatTag([...joined, 'Daily'], camelCase),
        formatTag([...joined, 'Life'], camelCase),
        formatTag(['Learn', ...joined], camelCase),
        formatTag(['Love', primary], camelCase),
        formatTag([...joined, 'Workflow'], camelCase),
        formatTag([...joined, 'Strategy'], camelCase),
      ].filter(Boolean)
    )
  );

  // Match curated taxonomy niches
  const lowerInput = keyword.toLowerCase();
  const matchedNicheTags: string[] = [];
  Object.entries(NICHE_TAXONOMY).forEach(([niche, list]) => {
    if (lowerInput.includes(niche) || rawWords.some((w) => niche.includes(w.toLowerCase()))) {
      list.forEach((item) => {
        matchedNicheTags.push(camelCase ? `#${item}` : `#${item.toLowerCase()}`);
      });
    }
  });

  const nicheGroup =
    matchedNicheTags.length > 0
      ? Array.from(new Set(matchedNicheTags)).slice(0, 8)
      : Array.from(
          new Set([
            formatTag(['Creative', primary], camelCase),
            formatTag(['Modern', primary], camelCase),
            formatTag([primary, 'Checklist'], camelCase),
            formatTag([primary, 'Essentials'], camelCase),
            formatTag([primary, '101'], camelCase),
            formatTag(['BehindTheScenes'], camelCase),
            formatTag(['ContentCreation'], camelCase),
            formatTag(['CreatorTips'], camelCase),
          ])
        );

  return [
    { group: 'Core Topic Tags', tags: coreTags },
    { group: 'Community & Format Tags', tags: communityTags },
    { group: 'Related Niche Taxonomy', tags: nicheGroup },
  ];
}

export const ToolHashtagGenerator: React.FC = () => {
  const [keyword, setKeyword] = useState('content marketing');
  const [platformId, setPlatformId] = useState('instagram');
  const [error, setError] = useState('');
  const [submittedKeyword, setSubmittedKeyword] = useState('content marketing');
  const [selected, setSelected] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const platform = PLATFORMS.find((p) => p.id === platformId) || PLATFORMS[0];

  const groups = useMemo(
    () => generateHashtags(submittedKeyword, platform.camelCase),
    [submittedKeyword, platform.camelCase]
  );

  const allTags = useMemo(() => Array.from(new Set(groups.flatMap((g) => g.tags))), [groups]);

  const activeSelection = selected.length > 0 ? selected : allTags.slice(0, 8);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword.trim()) {
      setError('Enter at least one topic keyword to generate hashtags.');
      return;
    }
    setError('');
    setSubmittedKeyword(keyword.trim());
    setSelected([]);
  };

  const toggleTag = (tag: string) => {
    const base = selected.length > 0 ? selected : activeSelection;
    if (base.includes(tag)) {
      setSelected(base.filter((t) => t !== tag));
    } else {
      setSelected([...base, tag]);
    }
  };

  const handleCopy = async () => {
    if (activeSelection.length === 0) return;
    if (await copyTextToClipboard(activeSelection.join(' '))) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleReset = () => {
    setKeyword('');
    setSubmittedKeyword('');
    setSelected([]);
    setError('');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-purple-50/80 dark:bg-purple-950/40 border border-purple-200/70 dark:border-purple-800/60 p-3.5 flex items-start gap-2.5 text-xs text-[#24143D]/85 dark:text-purple-100">
        <Info className="w-4 h-4 text-[#6D28D9] dark:text-[#06B6D4] shrink-0 mt-0.5" />
        <p>
          <strong>Transparent generation method:</strong> Hashtags are generated locally via curated niche taxonomies and keyword-combination rules—not scraped from private APIs. We do not display fabricated live search volume or fake trending scores.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label htmlFor="hash-keyword" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Topic Keyword or Phrase
            </label>
            <input
              id="hash-keyword"
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="e.g., home workout, travel photography, bakery"
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-4 py-2.5 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="hash-platform" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Target Platform
            </label>
            <select
              id="hash-platform"
              value={platformId}
              onChange={(e) => {
                setPlatformId(e.target.value);
                setSelected([]);
              }}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white focus:border-[#6D28D9] focus:outline-none"
            >
              {PLATFORMS.map((p) => (
                <option key={p.id} value={p.id}>{p.label}</option>
              ))}
            </select>
          </div>
        </div>

        {error && <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">{error}</p>}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="brand-gradient-bg text-white font-bold text-sm px-6 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer"
            >
              <Hash className="w-4 h-4" />
              <span>Generate Hashtags</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2.5 rounded-xl border border-purple-200 dark:border-purple-800 text-sm font-semibold text-slate-600 dark:text-purple-200 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
          <span className="text-xs text-slate-500 dark:text-purple-300/75">
            {platform.label} guidance: <strong className="text-[#24143D] dark:text-white">{platform.recommended}</strong>
          </span>
        </div>
      </form>

      {groups.length > 0 && (
        <div className="pt-5 border-t border-purple-100 dark:border-purple-800/60 space-y-5">
          {groups.map((grp) => (
            <div key={grp.group} className="space-y-2.5">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-purple-300">
                {grp.group}
              </h3>
              <div className="flex flex-wrap gap-2">
                {grp.tags.map((tag) => {
                  const isSelected = activeSelection.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      aria-pressed={isSelected}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#6D28D9] text-white border-[#6D28D9]'
                          : 'bg-[#FAF5FF] dark:bg-[#160D2B] text-[#24143D] dark:text-purple-100 border-purple-200 dark:border-purple-800 hover:border-[#6D28D9]'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Selected Output Panel */}
          <div className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#24143D] dark:text-white font-mono tabular-nums">
                Selected Hashtags ({activeSelection.length})
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelected(allTags)}
                  className="text-xs font-semibold text-[#6D28D9] dark:text-[#06B6D4] hover:underline cursor-pointer"
                >
                  Select All
                </button>
                <span className="text-slate-300 dark:text-purple-700">|</span>
                <button
                  type="button"
                  onClick={() => setSelected([allTags[0]].filter(Boolean))}
                  className="text-xs font-semibold text-slate-500 hover:underline cursor-pointer"
                >
                  Minimal (1)
                </button>
              </div>
            </div>

            <textarea
              readOnly
              rows={3}
              value={activeSelection.join(' ')}
              aria-label="Selected hashtags output"
              className="w-full bg-white dark:bg-[#20143B] rounded-xl border border-purple-100 dark:border-purple-800/70 p-3 text-xs font-mono text-[#24143D] dark:text-purple-100 focus:outline-none"
            />

            <button
              type="button"
              onClick={handleCopy}
              className="brand-gradient-bg text-white text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Selected Hashtags' : 'Copy Selected Hashtags'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
