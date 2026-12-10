import React, { useRef, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

type StyleKind = 'bold' | 'italic' | 'boldItalic' | 'mono' | 'strike';

function mapUnicode(text: string, style: StyleKind): string {
  if (style === 'strike') {
    return Array.from(text)
      .map((ch) => (ch === '\n' ? ch : `${ch}\u0336`))
      .join('');
  }

  const offsets: Record<Exclude<StyleKind, 'strike'>, { upper: number; lower: number; digit?: number }> = {
    bold: { upper: 0x1d5d4, lower: 0x1d5ee, digit: 0x1d7ec },
    italic: { upper: 0x1d608, lower: 0x1d622 },
    boldItalic: { upper: 0x1d63c, lower: 0x1d656 },
    mono: { upper: 0x1d670, lower: 0x1d68a, digit: 0x1d7f6 },
  };

  const cfg = offsets[style];
  return Array.from(text)
    .map((ch) => {
      const code = ch.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(cfg.upper + (code - 65));
      if (code >= 97 && code <= 122) return String.fromCodePoint(cfg.lower + (code - 97));
      if (cfg.digit && code >= 48 && code <= 57) return String.fromCodePoint(cfg.digit + (code - 48));
      return ch;
    })
    .join('');
}

const QUICK_EMOJIS = ['✨', '📌', '✅', '👉', '💡', '📣', '🎯', '🚀', '💬', '📅', '🔥', '🙌'];

export const ToolFacebookFormatter: React.FC = () => {
  const [text, setText] = useState(
    'New Weekly Creator Checklist\n\nKeep your Facebook posts effortless to read with clean spacing and short paragraphs.\n\n• Lead with one clear headline\n• Break tips into quick bullets\n• Ask one friendly question at the end'
  );
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const applyStyle = (style: StyleKind) => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    if (start === end) {
      // Style the first line as a helpful headline if no selection
      const lines = text.split('\n');
      lines[0] = mapUnicode(lines[0], style);
      setText(lines.join('\n'));
      return;
    }
    const selected = text.slice(start, end);
    const transformed = mapUnicode(selected, style);
    setText(text.slice(0, start) + transformed + text.slice(end));
  };

  const insertAtCursor = (snippet: string) => {
    const el = textareaRef.current;
    if (!el) {
      setText((prev) => prev + snippet);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    setText(text.slice(0, start) + snippet + text.slice(end));
  };

  const formatParagraphSpacing = () => {
    const cleaned = text
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean)
      .join('\n\n');
    setText(cleaned);
  };

  const addBulletsToLines = () => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const target = start === end ? text : text.slice(start, end);
    const bulleted = target
      .split('\n')
      .map((line) => (line.trim() && !line.trim().startsWith('•') ? `• ${line.trim()}` : line))
      .join('\n');
    if (start === end) setText(bulleted);
    else setText(text.slice(0, start) + bulleted + text.slice(end));
  };

  const handleCopy = async () => {
    if (!text) return;
    if (await copyTextToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const exceedsPreviewFold = text.length > 475;

  return (
    <div className="space-y-6">
      {/* Formatting Toolbar */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => applyStyle('bold')}
            className="px-3.5 py-2 rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 text-xs font-extrabold text-[#24143D] dark:text-white hover:border-[#6D28D9] cursor-pointer"
          >
            Bold
          </button>
          <button
            type="button"
            onClick={() => applyStyle('italic')}
            className="px-3.5 py-2 rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 text-xs italic font-semibold text-[#24143D] dark:text-white hover:border-[#6D28D9] cursor-pointer"
          >
            Italic
          </button>
          <button
            type="button"
            onClick={() => applyStyle('boldItalic')}
            className="px-3.5 py-2 rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 text-xs italic font-extrabold text-[#24143D] dark:text-white hover:border-[#6D28D9] cursor-pointer"
          >
            Bold Italic
          </button>
          <button
            type="button"
            onClick={() => applyStyle('mono')}
            className="px-3.5 py-2 rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 text-xs font-mono text-[#24143D] dark:text-white hover:border-[#6D28D9] cursor-pointer"
          >
            Monospace
          </button>
          <button
            type="button"
            onClick={() => applyStyle('strike')}
            className="px-3.5 py-2 rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 text-xs line-through text-[#24143D] dark:text-white hover:border-[#6D28D9] cursor-pointer"
          >
            Strike
          </button>
          <button
            type="button"
            onClick={addBulletsToLines}
            className="px-3.5 py-2 rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 text-xs font-semibold text-[#6D28D9] dark:text-[#06B6D4] hover:border-[#6D28D9] cursor-pointer"
          >
            • Bullet List
          </button>
          <button
            type="button"
            onClick={formatParagraphSpacing}
            className="px-3.5 py-2 rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 text-xs font-semibold text-[#6D28D9] dark:text-[#06B6D4] hover:border-[#6D28D9] cursor-pointer"
          >
            Clean Spacing
          </button>
        </div>

        {/* Emoji Bar */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-500 dark:text-purple-300 mr-1">Insert Emoji:</span>
          {QUICK_EMOJIS.map((em) => (
            <button
              key={em}
              type="button"
              onClick={() => insertAtCursor(`${em} `)}
              className="w-8 h-8 rounded-lg bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-100 dark:border-purple-800 hover:border-[#6D28D9] text-sm cursor-pointer"
            >
              {em}
            </button>
          ))}
        </div>
      </div>

      {/* Editor + Live Preview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label htmlFor="fb-editor" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200">
              Select text to format
            </label>
            <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-purple-300/80">
              {text.length.toLocaleString()} chars · {words} words
            </span>
          </div>
          <textarea
            ref={textareaRef}
            id="fb-editor"
            rows={9}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write your Facebook update here..."
            className="w-full rounded-2xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 p-4 text-sm text-[#24143D] dark:text-white leading-relaxed focus:border-[#6D28D9] focus:outline-none"
          />

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="brand-gradient-bg text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied Formatted Post' : 'Copy Formatted Text'}</span>
            </button>
            <button
              type="button"
              onClick={() => setText('')}
              className="px-4 py-2.5 rounded-xl border border-purple-200 dark:border-purple-800 text-xs sm:text-sm font-semibold text-slate-600 dark:text-purple-200 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        {/* Live Feed Card Preview */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200">
              Live Feed Preview
            </span>
            <span className="text-xs text-slate-500 dark:text-purple-300/75">
              {exceedsPreviewFold ? 'Will show "See more" fold in feed' : 'Fits above feed fold'}
            </span>
          </div>

          <div className="bg-white dark:bg-[#160D2B] rounded-2xl border border-purple-200/80 dark:border-purple-800 p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full brand-gradient-bg text-white font-bold text-sm inline-flex items-center justify-center">
                RS
              </div>
              <div>
                <p className="text-sm font-bold text-[#24143D] dark:text-white">Your Page Name</p>
                <p className="text-xs text-slate-400">Just now · Public</p>
              </div>
            </div>

            <div className="text-sm text-[#24143D] dark:text-purple-100 whitespace-pre-wrap leading-relaxed break-words min-h-[150px]">
              {text ? (
                exceedsPreviewFold ? (
                  <>
                    {text.slice(0, 475)}...{' '}
                    <span className="font-semibold text-[#6D28D9] dark:text-[#06B6D4]">See more</span>
                  </>
                ) : (
                  text
                )
              ) : (
                <span className="text-slate-400">Your formatted preview appears here...</span>
              )}
            </div>

            <div className="pt-3 border-t border-purple-100 dark:border-purple-900 flex items-center justify-around text-xs font-semibold text-slate-500 dark:text-purple-300/75">
              <span>Like</span>
              <span>Comment</span>
              <span>Share</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
