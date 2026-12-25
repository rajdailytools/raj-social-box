import React, { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';

interface ShareToolBarProps {
  canonicalUrl: string;
  shareTitle: string;
  description?: string;
}

export const ShareToolBar: React.FC<ShareToolBarProps> = ({
  canonicalUrl,
  shareTitle,
  description = 'Help creators and teammates find this free Instagram Video Downloader.',
}) => {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedText = encodeURIComponent(`${shareTitle} – ${canonicalUrl}`);
  const encodedTitle = encodeURIComponent(shareTitle);

  const supportsWebShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = canonicalUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleNativeShare = async () => {
    try {
      await navigator.share({
        title: shareTitle,
        text: shareTitle,
        url: canonicalUrl,
      });
    } catch {
      // User dismissed share sheet
    }
  };

  const links = [
    {
      name: 'WhatsApp',
      href: `https://wa.me/?text=${encodedText}`,
      accent: 'hover:border-emerald-400/60 hover:text-emerald-600 dark:hover:text-emerald-300',
    },
    {
      name: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      accent: 'hover:border-blue-400/60 hover:text-blue-600 dark:hover:text-blue-300',
    },
    {
      name: 'Telegram',
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
      accent: 'hover:border-sky-400/60 hover:text-sky-600 dark:hover:text-sky-300',
    },
    {
      name: 'X',
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      accent: 'hover:border-slate-500/60 hover:text-[#0F172A] dark:hover:text-white',
    },
  ];

  return (
    <section
      aria-label="Share this tool"
      className="rsb-glass rounded-2xl border border-slate-200/80 dark:border-[#1E2E4A] p-5 sm:p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#00E5FF]/12 border border-[#00E5FF]/30 text-[#0088AA] dark:text-[#00E5FF] inline-flex items-center justify-center shrink-0">
            <Share2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#0F172A] dark:text-white">Share This Tool</h2>
            <p className="text-xs text-[#4B5B73] dark:text-[#AAB4C5]">
              {description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {links.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#071426] border border-slate-200 dark:border-[#1E2E4A] text-[#0F172A] dark:text-white transition-colors ${item.accent}`}
            >
              {item.name}
            </a>
          ))}

          {supportsWebShare && (
            <button
              type="button"
              onClick={handleNativeShare}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-50 dark:bg-[#071426] border border-slate-200 dark:border-[#1E2E4A] text-[#0F172A] dark:text-white hover:border-[#00E5FF]/60 transition-colors cursor-pointer"
            >
              Share
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#FF1744]/12 border border-[#FF1744]/35 text-[#FF1744] dark:text-[#FF8DA1] hover:bg-[#FF1744]/20 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copied' : 'Copy Link'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
