import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  AtSign,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Globe,
  Heart,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Trash2,
  Type,
  Wand2,
} from 'lucide-react';
import {
  ACCOUNT_TYPES,
  CATEGORIES,
  DEFAULT_GENERATOR_OPTIONS,
  DISPLAY_DECORATIVE_SYMBOLS,
  DISPLAY_FONT_STYLES,
  DISPLAY_NAME_SEPARATORS,
  EMOJI_CATEGORIES,
  EmojiCategoryId,
  GENDER_STYLES,
  GeneratedDisplayName,
  GeneratedUsername,
  GeneratorOptions,
  IgNameLang,
  NAME_FORMATS,
  RESULT_FILTERS,
  ResultFilterId,
  SORT_OPTIONS,
  SortOrderId,
  TONES,
} from '../../data/igNameGenConfig';
import { IgNameGenBundle } from '../../data/igNameGenContent';
import {
  buildDisplayNames,
  buildUsernames,
  generateInstagramIdentity,
  validateInstagramUsername,
} from '../../utils/igNameGenerator';

const FAVOURITES_STORAGE_KEY = 'rsb-ig-name-gen-favs';

interface SavedFavourites {
  names: string[];
  usernames: string[];
}

function loadFavourites(): SavedFavourites {
  if (typeof window === 'undefined') return { names: [], usernames: [] };
  try {
    const raw = window.localStorage.getItem(FAVOURITES_STORAGE_KEY);
    if (!raw) return { names: [], usernames: [] };
    const parsed = JSON.parse(raw) as Partial<SavedFavourites>;
    return {
      names: Array.isArray(parsed.names) ? parsed.names.filter((x) => typeof x === 'string') : [],
      usernames: Array.isArray(parsed.usernames)
        ? parsed.usernames.filter((x) => typeof x === 'string')
        : [],
    };
  } catch {
    return { names: [], usernames: [] };
  }
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
}

interface NameGenWorkspaceProps {
  lang: IgNameLang;
  onLangChange: (lang: IgNameLang) => void;
  content: IgNameGenBundle;
}

export const NameGenWorkspace: React.FC<NameGenWorkspaceProps> = ({
  lang,
  onLangChange,
  content,
}) => {
  const ui = content.ui;
  const [options, setOptions] = useState<GeneratorOptions>(() => ({
    ...DEFAULT_GENERATOR_OPTIONS,
    language: lang,
  }));
  const [seed, setSeed] = useState(1);
  const [nameSeed, setNameSeed] = useState(1);
  const [usernameSeed, setUsernameSeed] = useState(1);
  const [displayNames, setDisplayNames] = useState<GeneratedDisplayName[]>([]);
  const [usernames, setUsernames] = useState<GeneratedUsername[]>([]);
  const [hasGenerated, setHasGenerated] = useState(false);

  const [specialOpen, setSpecialOpen] = useState(false);
  const [activeEmojiCat, setActiveEmojiCat] = useState<EmojiCategoryId>('lifestyle');
  const [resultFilter, setResultFilter] = useState<ResultFilterId>('all');
  const [sortOrder, setSortOrder] = useState<SortOrderId>('recent');
  const [showFavsOnly, setShowFavsOnly] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedAllNames, setCopiedAllNames] = useState(false);
  const [copiedAllUsernames, setCopiedAllUsernames] = useState(false);
  const [validatorInput, setValidatorInput] = useState('');

  const [favourites, setFavourites] = useState<SavedFavourites>(loadFavourites);

  useEffect(() => {
    setOptions((prev) => ({ ...prev, language: lang }));
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(favourites));
    } catch {
      // ignore storage errors
    }
  }, [favourites]);

  const updateOption = <K extends keyof GeneratorOptions>(key: K, value: GeneratorOptions[K]) => {
    setOptions((prev) => {
      const next = { ...prev, [key]: value };
      // Keep mutually exclusive controls logically consistent
      if (key === 'avoidNumbers' && value === true) {
        next.numbersAllowed = false;
      } else if (key === 'numbersAllowed' && value === true) {
        next.avoidNumbers = false;
      }
      if (key === 'shortUsernames' && value === true) {
        next.longUsernames = false;
      } else if (key === 'longUsernames' && value === true) {
        next.shortUsernames = false;
      }
      return next;
    });
  };

  const toggleDisplaySymbol = (sym: string) => {
    setOptions((prev) => {
      const exists = prev.selectedDisplaySymbols.includes(sym);
      return {
        ...prev,
        selectedDisplaySymbols: exists
          ? prev.selectedDisplaySymbols.filter((s) => s !== sym)
          : [...prev.selectedDisplaySymbols, sym].slice(0, 6),
      };
    });
  };

  const toggleEmoji = (emoji: string) => {
    setOptions((prev) => {
      const exists = prev.selectedEmojis.includes(emoji);
      return {
        ...prev,
        selectedEmojis: exists
          ? prev.selectedEmojis.filter((e) => e !== emoji)
          : [...prev.selectedEmojis, emoji].slice(0, 8),
      };
    });
  };

  const handleGenerate = () => {
    const nextSeed = seed + 1;
    setSeed(nextSeed);
    setNameSeed(nextSeed);
    setUsernameSeed(nextSeed);
    const output = generateInstagramIdentity({ ...options, language: lang }, nextSeed);
    setDisplayNames(output.displayNames);
    setUsernames(output.usernames);
    setHasGenerated(true);
    setResultFilter('all');
    setShowFavsOnly(false);
    if (output.usernames[0]) {
      setValidatorInput(output.usernames[0].handle);
    }
  };

  const handleRegenerateNames = () => {
    const next = nameSeed + 7;
    setNameSeed(next);
    setDisplayNames(buildDisplayNames({ ...options, language: lang }, next));
  };

  const handleRegenerateUsernames = () => {
    const next = usernameSeed + 11;
    setUsernameSeed(next);
    const fresh = buildUsernames({ ...options, language: lang }, next);
    setUsernames(fresh);
    if (fresh[0]) {
      setValidatorInput(fresh[0].handle);
    }
  };

  const handleClearAll = () => {
    setOptions({ ...DEFAULT_GENERATOR_OPTIONS, language: lang });
    setDisplayNames([]);
    setUsernames([]);
    setHasGenerated(false);
    setResultFilter('all');
    setSortOrder('recent');
    setShowFavsOnly(false);
    setValidatorInput('');
  };

  const handleCopyOne = async (value: string, id: string) => {
    const ok = await copyText(value);
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1600);
    }
  };

  const handleCopyAll = async (kind: 'names' | 'usernames') => {
    const text =
      kind === 'names'
        ? filteredDisplayNames.map((item) => item.text).join('\n')
        : filteredUsernames.map((item) => item.displayHandle).join('\n');
    if (!text) return;
    const ok = await copyText(text);
    if (ok) {
      if (kind === 'names') {
        setCopiedAllNames(true);
        window.setTimeout(() => setCopiedAllNames(false), 1800);
      } else {
        setCopiedAllUsernames(true);
        window.setTimeout(() => setCopiedAllUsernames(false), 1800);
      }
    }
  };

  const toggleFav = (kind: 'names' | 'usernames', value: string) => {
    setFavourites((prev) => {
      const list = prev[kind];
      const exists = list.includes(value);
      return {
        ...prev,
        [kind]: exists ? list.filter((item) => item !== value) : [value, ...list],
      };
    });
  };

  const filteredDisplayNames = useMemo(() => {
    let list = displayNames;
    if (resultFilter !== 'all') {
      list = list.filter((item) => item.tags.includes(resultFilter));
    }
    if (showFavsOnly) {
      list = list.filter((item) => favourites.names.includes(item.text));
    }
    const sorted = [...list];
    if (sortOrder === 'shortest') sorted.sort((a, b) => a.text.length - b.text.length);
    else if (sortOrder === 'longest') sorted.sort((a, b) => b.text.length - a.text.length);
    else if (sortOrder === 'alphabetical') sorted.sort((a, b) => a.text.localeCompare(b.text));
    else sorted.sort((a, b) => a.createdOrder - b.createdOrder);
    return sorted;
  }, [displayNames, resultFilter, showFavsOnly, favourites.names, sortOrder]);

  const filteredUsernames = useMemo(() => {
    let list = usernames;
    if (resultFilter !== 'all') {
      list = list.filter((item) => item.tags.includes(resultFilter));
    }
    if (showFavsOnly) {
      list = list.filter((item) => favourites.usernames.includes(item.displayHandle));
    }
    const sorted = [...list];
    if (sortOrder === 'shortest') sorted.sort((a, b) => a.charCount - b.charCount);
    else if (sortOrder === 'longest') sorted.sort((a, b) => b.charCount - a.charCount);
    else if (sortOrder === 'alphabetical') sorted.sort((a, b) => a.handle.localeCompare(b.handle));
    else sorted.sort((a, b) => a.createdOrder - b.createdOrder);
    return sorted;
  }, [usernames, resultFilter, showFavsOnly, favourites.usernames, sortOrder]);

  const validatorResult = useMemo(
    () => validateInstagramUsername(validatorInput),
    [validatorInput]
  );

  const activeEmojiCategory =
    EMOJI_CATEGORIES.find((cat) => cat.id === activeEmojiCat) ?? EMOJI_CATEGORIES[0];

  const totalFavs = favourites.names.length + favourites.usernames.length;

  return (
    <div className="space-y-8">
      {/* Main Generator Card */}
      <section
        aria-label={ui.h1}
        className="rsb-glass rounded-[24px] border border-slate-200 dark:border-[#1E2E4A] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737]"
        />

        <div className="p-5 sm:p-7 lg:p-8 space-y-6">
          {/* Top Bar: Instructions + Language Switcher */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-white/10">
            <div className="space-y-1 max-w-2xl">
              <p className="text-xs font-medium text-[#0088AA] dark:text-[#00E5FF]">
                {ui.freeLabel}
              </p>
              <p className="text-sm text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
                {ui.instructions}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Globe className="w-4 h-4 text-[#0088AA] dark:text-[#00E5FF] shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#4B5B73] dark:text-[#AAB4C5] whitespace-nowrap">
                {ui.langLabel}:
              </span>
              <div
                role="group"
                aria-label="Language selector"
                className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-[#071426] border border-slate-200 dark:border-[#1E2E4A]"
              >
                {(['en', 'hi'] as IgNameLang[]).map((code) => {
                  const active = lang === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => onLangChange(code)}
                      aria-pressed={active}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] text-white'
                          : 'text-[#4B5B73] dark:text-[#AAB4C5] hover:text-[#0F172A] dark:hover:text-white'
                      }`}
                    >
                      {code === 'en' ? 'English' : 'हिंदी'}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Primary Inputs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="ig-name-input"
                className="block text-sm font-bold text-[#0F172A] dark:text-white"
              >
                {ui.nameLabel}
              </label>
              <input
                id="ig-name-input"
                type="text"
                value={options.name}
                onChange={(e) => updateOption('name', e.target.value)}
                placeholder={ui.namePlaceholder}
                disabled={options.withoutPersonalName}
                className="w-full h-12 px-4 rounded-xl bg-white dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] focus:border-[#E1306C] focus:outline-none text-sm text-[#0F172A] dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#AAB4C5]/55 disabled:opacity-50 transition-colors"
              />
              <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5]">{ui.nameHint}</p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="ig-keyword-input"
                className="block text-sm font-bold text-[#0F172A] dark:text-white"
              >
                {ui.keywordLabel}
              </label>
              <input
                id="ig-keyword-input"
                type="text"
                value={options.keyword}
                onChange={(e) => updateOption('keyword', e.target.value)}
                placeholder={ui.keywordPlaceholder}
                className="w-full h-12 px-4 rounded-xl bg-white dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] focus:border-[#E1306C] focus:outline-none text-sm text-[#0F172A] dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#AAB4C5]/55 transition-colors"
              />
              <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5]">{ui.keywordHint}</p>
            </div>
          </div>

          {/* Account Type, Category, Gender, Format */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="ig-account-type"
                className="block text-xs font-bold text-[#0F172A] dark:text-white"
              >
                {ui.accountTypeLabel}
              </label>
              <select
                id="ig-account-type"
                value={options.accountType}
                onChange={(e) =>
                  updateOption('accountType', e.target.value as GeneratorOptions['accountType'])
                }
                className="w-full h-11 px-3 rounded-xl bg-white dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] focus:border-[#00E5FF] focus:outline-none text-sm text-[#0F172A] dark:text-white"
              >
                {ACCOUNT_TYPES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {lang === 'hi' ? item.hi : item.en}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="ig-category"
                className="block text-xs font-bold text-[#0F172A] dark:text-white"
              >
                {ui.categoryLabel}
              </label>
              <select
                id="ig-category"
                value={options.category}
                onChange={(e) =>
                  updateOption('category', e.target.value as GeneratorOptions['category'])
                }
                className="w-full h-11 px-3 rounded-xl bg-white dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] focus:border-[#00E5FF] focus:outline-none text-sm text-[#0F172A] dark:text-white"
              >
                {CATEGORIES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {lang === 'hi' ? item.hi : item.en}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="ig-gender"
                className="block text-xs font-bold text-[#0F172A] dark:text-white"
              >
                {ui.genderLabel}
              </label>
              <select
                id="ig-gender"
                value={options.gender}
                onChange={(e) =>
                  updateOption('gender', e.target.value as GeneratorOptions['gender'])
                }
                className="w-full h-11 px-3 rounded-xl bg-white dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] focus:border-[#00E5FF] focus:outline-none text-sm text-[#0F172A] dark:text-white"
              >
                {GENDER_STYLES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {lang === 'hi' ? item.hi : item.en}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="ig-format"
                className="block text-xs font-bold text-[#0F172A] dark:text-white"
              >
                {ui.formatLabel}
              </label>
              <select
                id="ig-format"
                value={options.format}
                onChange={(e) =>
                  updateOption('format', e.target.value as GeneratorOptions['format'])
                }
                className="w-full h-11 px-3 rounded-xl bg-white dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] focus:border-[#00E5FF] focus:outline-none text-sm text-[#0F172A] dark:text-white"
              >
                {NAME_FORMATS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {lang === 'hi' ? item.hi : item.en}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Tone Selector (21 options, single primary selection) */}
          <div className="space-y-2.5">
            <p className="text-xs font-bold text-[#0F172A] dark:text-white">
              {ui.toneLabel}
            </p>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={ui.toneLabel}>
              {TONES.map((tone) => {
                const active = options.tone === tone.id;
                return (
                  <button
                    key={tone.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => updateOption('tone', tone.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] text-white border-transparent'
                        : 'bg-slate-50 dark:bg-[#071426] text-[#4B5B73] dark:text-[#AAB4C5] border-slate-200 dark:border-[#1E2E4A] hover:border-[#E1306C]/50 hover:text-[#0F172A] dark:hover:text-white'
                    }`}
                  >
                    {lang === 'hi' ? tone.hi : tone.en}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Expandable Special Characters & Font Style Section */}
          <div className="pt-2 border-t border-slate-200/80 dark:border-white/10">
            <button
              type="button"
              onClick={() => setSpecialOpen((prev) => !prev)}
              aria-expanded={specialOpen}
              className="w-full py-2.5 flex items-center justify-between gap-3 text-left cursor-pointer"
            >
              <span className="flex items-center gap-2 text-sm font-bold text-[#0F172A] dark:text-white">
                <Type className="w-4 h-4 text-[#0088AA] dark:text-[#00E5FF]" />
                <span>{ui.specialCharsHeading}</span>
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#4B5B73] dark:text-[#AAB4C5] transition-transform ${
                  specialOpen ? 'rotate-180 text-[#00E5FF]' : ''
                }`}
              />
            </button>

            {specialOpen && (
              <div className="pt-4 pb-2 space-y-5">
                <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5]">{ui.specialCharsHint}</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Username-safe separator */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="ig-un-sep"
                      className="block text-xs font-bold text-[#0088AA] dark:text-[#00E5FF]"
                    >
                      {ui.usernameSepLabel}
                    </label>
                    <select
                      id="ig-un-sep"
                      value={options.usernameSeparatorPref}
                      onChange={(e) =>
                        updateOption(
                          'usernameSeparatorPref',
                          e.target.value as GeneratorOptions['usernameSeparatorPref']
                        )
                      }
                      className="w-full h-11 px-3 rounded-xl bg-white dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] text-sm text-[#0F172A] dark:text-white"
                    >
                      {ui.usernameSepOptions.map((sep) => (
                        <option key={sep.id} value={sep.id}>
                          {sep.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Display name separator */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="ig-dn-sep"
                      className="block text-xs font-bold text-[#C13584] dark:text-[#FF9AC2]"
                    >
                      {ui.displaySeparatorLabel}
                    </label>
                    <select
                      id="ig-dn-sep"
                      value={options.displaySeparator}
                      onChange={(e) => updateOption('displaySeparator', e.target.value)}
                      className="w-full h-11 px-3 rounded-xl bg-white dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] text-sm text-[#0F172A] dark:text-white"
                    >
                      {DISPLAY_NAME_SEPARATORS.map((sep) => (
                        <option key={sep.value} value={sep.value}>
                          {lang === 'hi' ? sep.labelHi : sep.labelEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Display name Unicode Font Style */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="ig-font-style"
                      className="block text-xs font-bold text-[#C13584] dark:text-[#FF9AC2]"
                    >
                      {ui.fontStyleLabel}
                    </label>
                    <select
                      id="ig-font-style"
                      value={options.displayFontStyle}
                      onChange={(e) =>
                        updateOption(
                          'displayFontStyle',
                          e.target.value as GeneratorOptions['displayFontStyle']
                        )
                      }
                      className="w-full h-11 px-3 rounded-xl bg-white dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] text-sm text-[#0F172A] dark:text-white"
                    >
                      {DISPLAY_FONT_STYLES.map((style) => (
                        <option key={style.id} value={style.id}>
                          {lang === 'hi' ? style.hi : style.en} — {style.preview}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Decorative symbols strictly for Display Names */}
                <div className="space-y-2.5">
                  <label className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#0F172A] dark:text-white cursor-pointer">
                    <input
                      type="checkbox"
                      checked={options.includeDecorativeSymbols}
                      onChange={(e) =>
                        updateOption('includeDecorativeSymbols', e.target.checked)
                      }
                      className="w-4 h-4 rounded accent-[#E1306C]"
                    />
                    <span>{ui.decorativeToggleLabel}</span>
                    <span className="text-xs font-normal text-[#4B5B73] dark:text-[#AAB4C5]">
                      · {ui.decorativeNote}
                    </span>
                  </label>

                  {options.includeDecorativeSymbols && (
                    <div className="flex flex-wrap gap-2">
                      {DISPLAY_DECORATIVE_SYMBOLS.map((sym) => {
                        const picked = options.selectedDisplaySymbols.includes(sym);
                        return (
                          <button
                            key={sym}
                            type="button"
                            onClick={() => toggleDisplaySymbol(sym)}
                            aria-pressed={picked}
                            className={`w-10 h-10 rounded-lg text-base font-medium border transition-colors cursor-pointer ${
                              picked
                                ? 'bg-[#E1306C]/15 border-[#E1306C] text-[#E1306C] dark:text-white'
                                : 'bg-white dark:bg-[#05070D] border-slate-200 dark:border-[#1E2E4A] text-[#0F172A] dark:text-white hover:border-[#00E5FF]'
                            }`}
                          >
                            {sym}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Optional Manual Emoji Selector (OFF by default) */}
          <div className="pt-2 border-t border-slate-200/80 dark:border-white/10 space-y-3">
            <label className="inline-flex items-center gap-2.5 text-sm font-bold text-[#0F172A] dark:text-white cursor-pointer">
              <input
                type="checkbox"
                checked={options.includeEmojis}
                onChange={(e) => updateOption('includeEmojis', e.target.checked)}
                className="w-4 h-4 rounded accent-[#E1306C]"
              />
              <Smile className="w-4 h-4 text-[#FF6B00]" aria-hidden="true" />
              <span>{ui.emojiToggleLabel}</span>
            </label>

            {options.includeEmojis && (
              <div className="space-y-3 pt-1">
                <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5]">{ui.emojiNote}</p>

                <div className="flex flex-wrap gap-1.5">
                  {EMOJI_CATEGORIES.map((cat) => {
                    const active = cat.id === activeEmojiCat;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveEmojiCat(cat.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-950 dark:border-white'
                            : 'bg-slate-50 dark:bg-[#071426] text-[#4B5B73] dark:text-[#AAB4C5] border-slate-200 dark:border-[#1E2E4A] hover:border-[#00E5FF]'
                        }`}
                      >
                        {lang === 'hi' ? cat.hi : cat.en}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeEmojiCategory.emojis.map((emoji) => {
                    const picked = options.selectedEmojis.includes(emoji);
                    return (
                      <button
                        key={`${activeEmojiCat}-${emoji}`}
                        type="button"
                        onClick={() => toggleEmoji(emoji)}
                        aria-pressed={picked}
                        aria-label={`Select emoji ${emoji}`}
                        className={`w-11 h-11 rounded-xl text-xl border transition-colors flex items-center justify-center cursor-pointer ${
                          picked
                            ? 'bg-[#FF6B00]/15 border-[#FF6B00]'
                            : 'bg-white dark:bg-[#05070D] border-slate-200 dark:border-[#1E2E4A] hover:border-[#FF6B00]/60'
                        }`}
                      >
                        {emoji}
                      </button>
                    );
                  })}
                </div>

                {options.selectedEmojis.length > 0 && (
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#4B5B73] dark:text-[#AAB4C5]">
                    <span>
                      {ui.emojiSelectedLabel}:{' '}
                      <span className="text-base ml-1">{options.selectedEmojis.join(' ')}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => updateOption('selectedEmojis', [])}
                      className="font-semibold text-[#FF1744] dark:text-[#FF8DA1] hover:underline cursor-pointer"
                    >
                      {ui.clearEmojisLabel}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Additional Options (10 checkboxes) */}
          <div className="pt-3 border-t border-slate-200/80 dark:border-white/10 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A] dark:text-white">
              <SlidersHorizontal className="w-4 h-4 text-[#0088AA] dark:text-[#00E5FF]" />
              <span>{ui.optionsHeading}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs">
              {(
                [
                  ['shortUsernames', ui.optShort],
                  ['longUsernames', ui.optLong],
                  ['numbersAllowed', ui.optNumbers],
                  ['underscoreAllowed', ui.optUnderscore],
                  ['periodAllowed', ui.optPeriod],
                  ['includeInitials', ui.optInitials],
                  ['includeNicheKeyword', ui.optNiche],
                  ['withoutPersonalName', ui.optNoName],
                  ['avoidNumbers', ui.optAvoidNumbers],
                  ['avoidRepeatedChars', ui.optAvoidRepeats],
                ] as const
              ).map(([key, label]) => (
                <label
                  key={key}
                  className="inline-flex items-center gap-2 text-[#0F172A] dark:text-slate-200 cursor-pointer py-1"
                >
                  <input
                    type="checkbox"
                    checked={options[key]}
                    onChange={(e) => updateOption(key, e.target.checked)}
                    className="w-4 h-4 rounded accent-[#E1306C] shrink-0"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-3 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleGenerate}
              className="h-12 px-6 rounded-xl bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] hover:brightness-110 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-all active:scale-[0.99] whitespace-nowrap cursor-pointer"
            >
              <Wand2 className="w-4 h-4" />
              <span>{ui.generateBtn}</span>
            </button>

            {hasGenerated && (
              <button
                type="button"
                onClick={handleGenerate}
                className="h-12 px-5 rounded-xl bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-[#1E2E4A] hover:border-[#00E5FF] text-[#0F172A] dark:text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <RefreshCw className="w-4 h-4 text-[#0088AA] dark:text-[#00E5FF]" />
                <span>{ui.generateAgainBtn}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleClearAll}
              className="h-12 px-5 rounded-xl bg-transparent border border-slate-200 dark:border-[#1E2E4A] hover:border-[#FF1744]/60 text-[#4B5B73] dark:text-[#AAB4C5] hover:text-[#FF1744] dark:hover:text-[#FF8DA1] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>{ui.clearAllBtn}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Results Area */}
      {!hasGenerated ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-[#1E2E4A] bg-slate-50/70 dark:bg-[#071426]/50 px-6 py-10 text-center space-y-2">
          <Sparkles className="w-6 h-6 text-[#E1306C] mx-auto" />
          <p className="text-sm text-[#4B5B73] dark:text-[#AAB4C5] max-w-xl mx-auto">
            {ui.emptyResultsHint}
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Advanced Filter & Sort Toolbar */}
          <div className="rsb-glass rounded-2xl border border-slate-200 dark:border-[#1E2E4A] p-4 sm:p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-2 flex-1">
                <p className="text-xs font-bold text-[#0F172A] dark:text-white">
                  {ui.filterLabel}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {RESULT_FILTERS.map((flt) => {
                    const active = resultFilter === flt.id;
                    return (
                      <button
                        key={flt.id}
                        type="button"
                        onClick={() => setResultFilter(flt.id)}
                        aria-pressed={active}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-slate-900 text-white border-slate-900 dark:bg-[#00E5FF] dark:text-slate-950 dark:border-[#00E5FF]'
                            : 'bg-white dark:bg-[#05070D] text-[#4B5B73] dark:text-[#AAB4C5] border-slate-200 dark:border-[#1E2E4A] hover:border-[#00E5FF]'
                        }`}
                      >
                        {lang === 'hi' ? flt.hi : flt.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F172A] dark:text-white cursor-pointer whitespace-nowrap">
                  <input
                    type="checkbox"
                    checked={showFavsOnly}
                    onChange={(e) => setShowFavsOnly(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#E1306C]"
                  />
                  <span>
                    {ui.showFavouritesOnly} ({totalFavs})
                  </span>
                </label>

                <div className="flex items-center gap-2">
                  <label
                    htmlFor="ig-sort-select"
                    className="text-xs font-semibold text-[#4B5B73] dark:text-[#AAB4C5] whitespace-nowrap"
                  >
                    {ui.sortLabel}:
                  </label>
                  <select
                    id="ig-sort-select"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value as SortOrderId)}
                    className="h-9 px-3 rounded-lg bg-white dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] text-xs font-semibold text-[#0F172A] dark:text-white"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {lang === 'hi' ? opt.hi : opt.en}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* 2 Separate Result Lists: 25 Display Names & 25 Usernames */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
            {/* Display Name Results (25) */}
            <section
              aria-labelledby="ig-display-names-heading"
              className="rsb-glass rounded-2xl border border-slate-200 dark:border-[#1E2E4A] overflow-hidden"
            >
              <div className="p-4 sm:p-5 border-b border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2
                    id="ig-display-names-heading"
                    className="text-lg font-extrabold text-[#0F172A] dark:text-white flex items-center gap-2"
                  >
                    <Type className="w-4 h-4 text-[#E1306C]" />
                    <span>{ui.displayResultsHeading}</span>
                  </h2>
                  <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5] tabular-nums mt-0.5">
                    {filteredDisplayNames.length} / {displayNames.length}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRegenerateNames}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#071426] border border-slate-200 dark:border-[#1E2E4A] text-[#0F172A] dark:text-white hover:border-[#00E5FF] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{ui.regenerateNamesBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyAll('names')}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#E1306C]/12 border border-[#E1306C]/35 text-[#C13584] dark:text-[#FF9AC2] hover:bg-[#E1306C]/20 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    {copiedAllNames ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedAllNames ? ui.copiedBtn : ui.copyAllNamesBtn}</span>
                  </button>
                </div>
              </div>

              {filteredDisplayNames.length === 0 ? (
                <p className="p-6 text-sm text-center text-[#4B5B73] dark:text-[#AAB4C5]">
                  {ui.noFilterMatch}
                </p>
              ) : (
                <ul className="divide-y divide-slate-200/70 dark:divide-white/5">
                  {filteredDisplayNames.map((item, idx) => {
                    const isCopied = copiedId === item.id;
                    const isFav = favourites.names.includes(item.text);
                    return (
                      <li
                        key={item.id}
                        className="px-4 sm:px-5 py-3 flex items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-white/[0.03] transition-colors"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#0F172A] dark:text-white break-words">
                            <span className="text-xs font-mono tabular-nums text-[#4B5B73] dark:text-[#AAB4C5] mr-2">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            {item.text}
                          </p>
                          <p className="text-[11px] text-[#4B5B73] dark:text-[#AAB4C5] mt-0.5 tabular-nums">
                            {item.styleNote} · {item.text.length} chars
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleFav('names', item.text)}
                            aria-label={isFav ? ui.favouritedBtn : ui.favouriteBtn}
                            aria-pressed={isFav}
                            className={`h-9 px-2.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                              isFav
                                ? 'bg-[#E1306C]/14 border-[#E1306C]/45 text-[#E1306C]'
                                : 'bg-white dark:bg-[#05070D] border-slate-200 dark:border-[#1E2E4A] text-[#4B5B73] dark:text-[#AAB4C5] hover:border-[#E1306C]/50'
                            }`}
                          >
                            <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                            <span className="hidden sm:inline">
                              {isFav ? ui.favouritedBtn : ui.favouriteBtn}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleCopyOne(item.text, item.id)}
                            className="h-9 px-3 rounded-lg bg-white dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] hover:border-[#00E5FF] text-xs font-semibold text-[#0F172A] dark:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            {isCopied ? (
                              <Check className="w-3.5 h-3.5 text-emerald-500" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                            <span>{isCopied ? ui.copiedBtn : ui.copyBtn}</span>
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

            {/* Username Results (25) */}
            <section
              aria-labelledby="ig-usernames-heading"
              className="rsb-glass rounded-2xl border border-slate-200 dark:border-[#1E2E4A] overflow-hidden"
            >
              <div className="p-4 sm:p-5 border-b border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2
                    id="ig-usernames-heading"
                    className="text-lg font-extrabold text-[#0F172A] dark:text-white flex items-center gap-2"
                  >
                    <AtSign className="w-4 h-4 text-[#0088AA] dark:text-[#00E5FF]" />
                    <span>{ui.usernameResultsHeading}</span>
                  </h2>
                  <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5] tabular-nums mt-0.5">
                    {filteredUsernames.length} / {usernames.length}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRegenerateUsernames}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#071426] border border-slate-200 dark:border-[#1E2E4A] text-[#0F172A] dark:text-white hover:border-[#00E5FF] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{ui.regenerateUsernamesBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyAll('usernames')}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#00E5FF]/12 border border-[#00E5FF]/35 text-[#006F8C] dark:text-[#00E5FF] hover:bg-[#00E5FF]/20 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    {copiedAllUsernames ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedAllUsernames ? ui.copiedBtn : ui.copyAllUsernamesBtn}</span>
                  </button>
                </div>
              </div>

              {filteredUsernames.length === 0 ? (
                <p className="p-6 text-sm text-center text-[#4B5B73] dark:text-[#AAB4C5]">
                  {ui.noFilterMatch}
                </p>
              ) : (
                <ul className="divide-y divide-slate-200/70 dark:divide-white/5">
                  {filteredUsernames.map((item, idx) => {
                    const isCopied = copiedId === item.id;
                    const isFav = favourites.usernames.includes(item.displayHandle);
                    return (
                      <li
                        key={item.id}
                        className="px-4 sm:px-5 py-3 flex items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-white/[0.03] transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => setValidatorInput(item.handle)}
                          className="min-w-0 flex-1 text-left cursor-pointer"
                          title={ui.validatorSubheading}
                        >
                          <p className="text-sm font-mono font-semibold text-[#0F172A] dark:text-white break-all">
                            <span className="text-xs tabular-nums text-[#4B5B73] dark:text-[#AAB4C5] mr-2">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            {item.displayHandle}
                          </p>
                          <p className="text-[11px] text-[#4B5B73] dark:text-[#AAB4C5] mt-0.5 tabular-nums flex flex-wrap items-center gap-x-1.5">
                            <span>{item.styleNote}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.charCount}/30</span>
                            <span aria-hidden="true">·</span>
                            <span
                              className={
                                item.validation.valid
                                  ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                                  : 'text-red-600 dark:text-red-400 font-medium'
                              }
                            >
                              {item.validation.valid ? ui.validatorValidLabel : ui.validatorInvalidLabel}
                            </span>
                          </p>
                        </button>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleFav('usernames', item.displayHandle)}
                            aria-label={isFav ? ui.favouritedBtn : ui.favouriteBtn}
                            aria-pressed={isFav}
                            className={`h-9 px-2.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                              isFav
                                ? 'bg-[#E1306C]/14 border-[#E1306C]/45 text-[#E1306C]'
                                : 'bg-white dark:bg-[#05070D] border-slate-200 dark:border-[#1E2E4A] text-[#4B5B73] dark:text-[#AAB4C5] hover:border-[#E1306C]/50'
                            }`}
                          >
                            <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                            <span className="hidden sm:inline">
                              {isFav ? ui.favouritedBtn : ui.favouriteBtn}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleCopyOne(item.displayHandle, item.id)}
                            className="h-9 px-3 rounded-lg bg-white dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] hover:border-[#00E5FF] text-xs font-semibold text-[#0F172A] dark:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            {isCopied ? (
                              <Check className="w-3.5 h-3.5 text-emerald-500" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                            <span>{isCopied ? ui.copiedBtn : ui.copyBtn}</span>
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          </div>
        </div>
      )}

      {/* Saved Favourites Shortlist (when any exist) */}
      {totalFavs > 0 && (
        <section
          aria-labelledby="ig-favs-heading"
          className="rsb-glass rounded-2xl border border-slate-200 dark:border-[#1E2E4A] p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="ig-favs-heading"
              className="text-base font-bold text-[#0F172A] dark:text-white flex items-center gap-2"
            >
              <Heart className="w-4 h-4 text-[#E1306C] fill-[#E1306C]" />
              <span>
                {ui.savedFavouritesHeading} ({totalFavs})
              </span>
            </h2>
            <button
              type="button"
              onClick={() => setFavourites({ names: [], usernames: [] })}
              className="text-xs font-semibold text-[#FF1744] dark:text-[#FF8DA1] hover:underline cursor-pointer"
            >
              {ui.clearFavouritesBtn}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {favourites.names.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#4B5B73] dark:text-[#AAB4C5]">
                  {ui.displayResultsHeading}
                </p>
                <ul className="space-y-1.5">
                  {favourites.names.map((name) => (
                    <li
                      key={`fav-n-${name}`}
                      className="flex items-center justify-between gap-2 py-1.5 border-b border-slate-200/70 dark:border-white/5"
                    >
                      <span className="text-[#0F172A] dark:text-white break-words">{name}</span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopyOne(name, `fav-n-${name}`)}
                          className="text-xs font-semibold text-[#0088AA] dark:text-[#00E5FF] hover:underline cursor-pointer"
                        >
                          {copiedId === `fav-n-${name}` ? ui.copiedBtn : ui.copyBtn}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleFav('names', name)}
                          aria-label="Remove saved name"
                          className="text-slate-400 hover:text-[#FF1744] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {favourites.usernames.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#4B5B73] dark:text-[#AAB4C5]">
                  {ui.usernameResultsHeading}
                </p>
                <ul className="space-y-1.5">
                  {favourites.usernames.map((u) => (
                    <li
                      key={`fav-u-${u}`}
                      className="flex items-center justify-between gap-2 py-1.5 border-b border-slate-200/70 dark:border-white/5"
                    >
                      <span className="font-mono text-[#0F172A] dark:text-white break-all">{u}</span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopyOne(u, `fav-u-${u}`)}
                          className="text-xs font-semibold text-[#0088AA] dark:text-[#00E5FF] hover:underline cursor-pointer"
                        >
                          {copiedId === `fav-u-${u}` ? ui.copiedBtn : ui.copyBtn}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleFav('usernames', u)}
                          aria-label="Remove saved username"
                          className="text-slate-400 hover:text-[#FF1744] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Interactive Username Format Validator */}
      <section
        aria-labelledby="ig-validator-heading"
        className="rsb-glass rounded-2xl border border-slate-200 dark:border-[#1E2E4A] p-5 sm:p-6 space-y-4"
      >
        <div className="space-y-1">
          <h2
            id="ig-validator-heading"
            className="text-lg font-extrabold text-[#0F172A] dark:text-white flex items-center gap-2"
          >
            <ShieldCheck className="w-5 h-5 text-[#0088AA] dark:text-[#00E5FF]" />
            <span>{ui.validatorHeading}</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#4B5B73] dark:text-[#AAB4C5]">
            {ui.validatorSubheading}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-mono font-bold text-[#4B5B73] dark:text-[#AAB4C5]">
              @
            </span>
            <input
              type="text"
              value={validatorInput}
              onChange={(e) => setValidatorInput(e.target.value)}
              placeholder={ui.validatorPlaceholder}
              aria-label={ui.validatorHeading}
              className="w-full h-12 pl-9 pr-4 rounded-xl bg-white dark:bg-[#05070D] border border-slate-200 dark:border-[#1E2E4A] focus:border-[#00E5FF] focus:outline-none text-sm font-mono text-[#0F172A] dark:text-white"
            />
          </div>

          <div className="text-xs font-mono tabular-nums text-[#4B5B73] dark:text-[#AAB4C5] shrink-0 px-3">
            {ui.validatorCharsLabel}:{' '}
            <strong className="text-[#0F172A] dark:text-white">
              {validatorResult.charCount} / 30
            </strong>
          </div>
        </div>

        {validatorInput.trim() && (
          <div
            role="status"
            className={`rounded-xl border px-4 py-3 text-xs sm:text-sm flex items-start gap-2.5 ${
              validatorResult.valid
                ? 'bg-emerald-50/80 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-400/35 text-emerald-800 dark:text-emerald-300'
                : 'bg-red-50/80 dark:bg-[#FF1744]/10 border-red-200 dark:border-[#FF1744]/35 text-red-700 dark:text-[#FF8DA1]'
            }`}
          >
            {validatorResult.valid ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            )}
            <div className="space-y-1">
              <p className="font-bold">
                {validatorResult.valid ? ui.validatorValidLabel : ui.validatorInvalidLabel}
              </p>
              {!validatorResult.valid && (
                <ul className="list-disc pl-4 space-y-0.5">
                  {validatorResult.reasons.map((reason, i) => (
                    <li key={`vr-${i}`}>{reason}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5] leading-relaxed">
          {ui.validatorCheckNote}
        </p>
      </section>
    </div>
  );
};
