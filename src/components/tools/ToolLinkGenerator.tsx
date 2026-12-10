import React, { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, RotateCcw } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

type SharePlatform =
  | 'facebook'
  | 'x'
  | 'linkedin'
  | 'whatsapp'
  | 'telegram'
  | 'pinterest'
  | 'reddit'
  | 'email'
  | 'utm';

const SHARE_PLATFORMS: { id: SharePlatform; label: string }[] = [
  { id: 'facebook', label: 'Facebook Share Link' },
  { id: 'x', label: 'X (Twitter) Share Intent' },
  { id: 'linkedin', label: 'LinkedIn Share Link' },
  { id: 'whatsapp', label: 'WhatsApp Click-to-Share' },
  { id: 'telegram', label: 'Telegram Share Link' },
  { id: 'pinterest', label: 'Pinterest Create Pin Link' },
  { id: 'reddit', label: 'Reddit Submit Link' },
  { id: 'email', label: 'Email (mailto:) Share' },
  { id: 'utm', label: 'UTM Campaign Tracking Link' },
];

function validateUrl(raw: string): URL | null {
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    return parsed;
  } catch {
    return null;
  }
}

export const ToolLinkGenerator: React.FC = () => {
  const [platform, setPlatform] = useState<SharePlatform>('x');
  const [targetUrl, setTargetUrl] = useState('https://rajsocialbox.online/');
  const [shareText, setShareText] = useState('Check out these 18 free browser-based social media tools on RajSocialBox!');
  const [hashtags, setHashtags] = useState('SocialMediaTools,ContentCreators');
  const [mediaUrl, setMediaUrl] = useState('');
  const [utmSource, setUtmSource] = useState('instagram');
  const [utmMedium, setUtmMedium] = useState('social');
  const [utmCampaign, setUtmCampaign] = useState('spring-launch');
  const [copied, setCopied] = useState(false);

  const generated = useMemo(() => {
    const valid = validateUrl(targetUrl);
    if (!valid) {
      return { url: '', error: 'Please enter a valid target URL starting with https:// or http://' };
    }

    const encodedUrl = encodeURIComponent(valid.toString());
    const encodedText = encodeURIComponent(shareText.trim());
    const cleanTags = hashtags
      .split(',')
      .map((h) => h.replace(/[^a-zA-Z0-9_]/g, '').trim())
      .filter(Boolean)
      .join(',');

    switch (platform) {
      case 'facebook':
        return { url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, error: '' };
      case 'x': {
        const params = new URLSearchParams();
        params.set('url', valid.toString());
        if (shareText.trim()) params.set('text', shareText.trim());
        if (cleanTags) params.set('hashtags', cleanTags);
        return { url: `https://twitter.com/intent/tweet?${params.toString()}`, error: '' };
      }
      case 'linkedin':
        return { url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, error: '' };
      case 'whatsapp': {
        const combined = shareText.trim() ? `${shareText.trim()} ${valid.toString()}` : valid.toString();
        return { url: `https://wa.me/?text=${encodeURIComponent(combined)}`, error: '' };
      }
      case 'telegram':
        return {
          url: `https://t.me/share/url?url=${encodedUrl}${shareText.trim() ? `&text=${encodedText}` : ''}`,
          error: '',
        };
      case 'pinterest': {
        const params = new URLSearchParams();
        params.set('url', valid.toString());
        if (shareText.trim()) params.set('description', shareText.trim());
        if (mediaUrl.trim() && validateUrl(mediaUrl)) params.set('media', mediaUrl.trim());
        return { url: `https://pinterest.com/pin/create/button/?${params.toString()}`, error: '' };
      }
      case 'reddit': {
        const params = new URLSearchParams();
        params.set('url', valid.toString());
        if (shareText.trim()) params.set('title', shareText.trim());
        return { url: `https://www.reddit.com/submit?${params.toString()}`, error: '' };
      }
      case 'email': {
        const subject = encodeURIComponent(shareText.trim() || 'Shared Link');
        const body = encodeURIComponent(`${shareText.trim()}\n\n${valid.toString()}`);
        return { url: `mailto:?subject=${subject}&body=${body}`, error: '' };
      }
      case 'utm': {
        const out = new URL(valid.toString());
        if (utmSource.trim()) out.searchParams.set('utm_source', utmSource.trim());
        if (utmMedium.trim()) out.searchParams.set('utm_medium', utmMedium.trim());
        if (utmCampaign.trim()) out.searchParams.set('utm_campaign', utmCampaign.trim());
        return { url: out.toString(), error: '' };
      }
    }
  }, [platform, targetUrl, shareText, hashtags, mediaUrl, utmSource, utmMedium, utmCampaign]);

  const handleCopy = async () => {
    if (!generated.url) return;
    if (await copyTextToClipboard(generated.url)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleReset = () => {
    setTargetUrl('https://');
    setShareText('');
    setHashtags('');
    setMediaUrl('');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="lg-platform" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Share Platform / Link Type
          </label>
          <select
            id="lg-platform"
            value={platform}
            onChange={(e) => setPlatform(e.target.value as SharePlatform)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white"
          >
            {SHARE_PLATFORMS.map((p) => (
              <option key={p.id} value={p.id}>{p.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="lg-url" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Target URL (include https://) *
          </label>
          <input
            id="lg-url"
            type="url"
            value={targetUrl}
            onChange={(e) => setTargetUrl(e.target.value)}
            placeholder="https://example.com/article"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono text-[#24143D] dark:text-white"
          />
        </div>
      </div>

      {platform !== 'facebook' && platform !== 'linkedin' && platform !== 'utm' && (
        <div>
          <label htmlFor="lg-text" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            {platform === 'reddit' ? 'Post Title' : platform === 'pinterest' ? 'Pin Description' : 'Pre-filled Share Text'}
          </label>
          <input
            id="lg-text"
            type="text"
            value={shareText}
            onChange={(e) => setShareText(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white"
          />
        </div>
      )}

      {platform === 'x' && (
        <div>
          <label htmlFor="lg-tags" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Hashtags (comma separated, without #)
          </label>
          <input
            id="lg-tags"
            type="text"
            value={hashtags}
            onChange={(e) => setHashtags(e.target.value)}
            placeholder="SocialMedia,Marketing"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono text-[#24143D] dark:text-white"
          />
        </div>
      )}

      {platform === 'pinterest' && (
        <div>
          <label htmlFor="lg-media" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Pin Image URL (Optional https://...)
          </label>
          <input
            id="lg-media"
            type="url"
            value={mediaUrl}
            onChange={(e) => setMediaUrl(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono text-[#24143D] dark:text-white"
          />
        </div>
      )}

      {platform === 'utm' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="lg-src" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              utm_source
            </label>
            <input
              id="lg-src"
              type="text"
              value={utmSource}
              onChange={(e) => setUtmSource(e.target.value)}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3 py-2 text-sm font-mono text-[#24143D] dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="lg-med" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              utm_medium
            </label>
            <input
              id="lg-med"
              type="text"
              value={utmMedium}
              onChange={(e) => setUtmMedium(e.target.value)}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3 py-2 text-sm font-mono text-[#24143D] dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="lg-camp" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              utm_campaign
            </label>
            <input
              id="lg-camp"
              type="text"
              value={utmCampaign}
              onChange={(e) => setUtmCampaign(e.target.value)}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3 py-2 text-sm font-mono text-[#24143D] dark:text-white"
            />
          </div>
        </div>
      )}

      {generated.error ? (
        <p role="alert" className="text-sm font-semibold text-red-600 dark:text-red-400">
          {generated.error}
        </p>
      ) : (
        <div className="pt-5 border-t border-purple-100 dark:border-purple-800/60 space-y-3">
          <label htmlFor="lg-output" className="block text-sm font-bold text-[#24143D] dark:text-white">
            Generated Validated Share Link
          </label>
          <textarea
            id="lg-output"
            readOnly
            rows={3}
            value={generated.url}
            className="w-full rounded-2xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 p-3.5 text-xs sm:text-sm font-mono text-[#6D28D9] dark:text-[#06B6D4] break-all"
          />

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="brand-gradient-bg text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied Link' : 'Copy Share Link'}</span>
            </button>
            <a
              href={generated.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl border border-purple-200 dark:border-purple-800 text-xs sm:text-sm font-semibold text-[#24143D] dark:text-purple-100 inline-flex items-center gap-1.5 hover:border-[#6D28D9]"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Test Link</span>
            </a>
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2.5 rounded-xl border border-purple-200 dark:border-purple-800 text-xs sm:text-sm font-semibold text-slate-600 dark:text-purple-200 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
