import React, { useState } from 'react';
import { Check, Copy, Download, FileText, RotateCcw } from 'lucide-react';
import { copyTextToClipboard, downloadTextFile } from '../../utils/browserHelpers';

function composeDescription(
  topic: string,
  channelName: string,
  channelBio: string,
  keywords: string,
  links: string,
  chapters: string
): string {
  const cleanTopic = topic.trim() || 'your video topic';
  const kwList = keywords
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean);
  const kwSentence =
    kwList.length > 0
      ? `We cover ${kwList.slice(0, 4).join(', ')} with practical steps you can apply right away.`
      : `Watch step-by-step examples and practical takeaways you can apply right away.`;

  const chapterLines = chapters.trim()
    ? chapters
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
        .join('\n')
    : `00:00 Introduction to ${cleanTopic}\n01:15 Core Setup & Essentials\n04:10 Step-by-Step Walkthrough\n07:45 Common Mistakes to Avoid\n09:30 Final Checklist & Next Steps`;

  const hashtags = (kwList.length > 0 ? kwList : [cleanTopic])
    .slice(0, 3)
    .map((k) => `#${k.replace(/[^a-zA-Z0-9]/g, '')}`)
    .filter((h) => h.length > 1)
    .join(' ');

  const sections = [
    `In this video, you will learn how to get better results with ${cleanTopic}. ${kwSentence}`,
    `WHAT YOU WILL LEARN:\n• Clear framework for ${cleanTopic}\n• Practical examples you can follow along with\n• Simple tips to save time and stay consistent`,
    `CHAPTERS:\n${chapterLines}`,
    links.trim() ? `RESOURCES & LINKS MENTIONED:\n${links.trim()}` : '',
    channelName.trim() || channelBio.trim()
      ? `ABOUT ${channelName.trim().toUpperCase() || 'THIS CHANNEL'}:\n${channelBio.trim() || `Subscribe to ${channelName.trim()} for practical tutorials and honest creator workflows every week.`}`
      : '',
    hashtags,
  ].filter(Boolean);

  return sections.join('\n\n');
}

export const ToolYoutubeDescriptionGenerator: React.FC = () => {
  const [topic, setTopic] = useState('Beginner DSLR Camera Settings');
  const [channelName, setChannelName] = useState('Creator Studio Lab');
  const [channelBio, setChannelBio] = useState(
    'Weekly tutorials on photography, lighting, and practical gear workflows for everyday creators.'
  );
  const [keywords, setKeywords] = useState('aperture, shutter speed, ISO, camera settings');
  const [links, setLinks] = useState('Free Camera Cheat Sheet: https://example.com/guide\nNewsletter: https://example.com/newsletter');
  const [chapters, setChapters] = useState('');
  const [error, setError] = useState('');
  const [output, setOutput] = useState(() =>
    composeDescription(
      'Beginner DSLR Camera Settings',
      'Creator Studio Lab',
      'Weekly tutorials on photography, lighting, and practical gear workflows for everyday creators.',
      'aperture, shutter speed, ISO, camera settings',
      'Free Camera Cheat Sheet: https://example.com/guide\nNewsletter: https://example.com/newsletter',
      ''
    )
  );
  const [copied, setCopied] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      setError('Please enter your video topic.');
      return;
    }
    setError('');
    setOutput(composeDescription(topic, channelName, channelBio, keywords, links, chapters));
  };

  const handleCopy = async () => {
    if (!output) return;
    if (await copyTextToClipboard(output)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleReset = () => {
    setTopic('');
    setChannelName('');
    setChannelBio('');
    setKeywords('');
    setLinks('');
    setChapters('');
    setOutput('');
    setError('');
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleGenerate} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="yd-topic" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Video Topic *
            </label>
            <input
              id="yd-topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., How to organize a monthly content calendar"
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="yd-keywords" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Keywords (comma separated)
            </label>
            <input
              id="yd-keywords"
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="e.g., content calendar, social planning, creator tips"
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="yd-channel" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Channel Name
            </label>
            <input
              id="yd-channel"
              type="text"
              value={channelName}
              onChange={(e) => setChannelName(e.target.value)}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="yd-bio" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Channel Description
            </label>
            <input
              id="yd-bio"
              type="text"
              value={channelBio}
              onChange={(e) => setChannelBio(e.target.value)}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="yd-links" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Links / Resources (one per line)
            </label>
            <textarea
              id="yd-links"
              rows={3}
              value={links}
              onChange={(e) => setLinks(e.target.value)}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 p-3 text-sm text-[#24143D] dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="yd-chapters" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Custom Timestamps (Optional — auto-generates if blank)
            </label>
            <textarea
              id="yd-chapters"
              rows={3}
              value={chapters}
              onChange={(e) => setChapters(e.target.value)}
              placeholder={'00:00 Intro\n02:10 Setup\n05:40 Summary'}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 p-3 text-sm font-mono text-[#24143D] dark:text-white"
            />
          </div>
        </div>

        {error && <p role="alert" className="text-sm font-semibold text-red-600 dark:text-red-400">{error}</p>}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="brand-gradient-bg text-white text-sm font-bold px-6 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>Generate Description</span>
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
      </form>

      {output && (
        <div className="pt-5 border-t border-purple-100 dark:border-purple-800/60 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="yd-output" className="text-base font-bold text-[#24143D] dark:text-white">
              Editable YouTube Description
            </label>
            <span
              className={`text-xs font-mono tabular-nums font-semibold ${
                output.length > 5000 ? 'text-red-600 dark:text-red-400' : 'text-slate-500 dark:text-purple-300/80'
              }`}
            >
              {output.length.toLocaleString()} / 5,000 chars
            </span>
          </div>

          <textarea
            id="yd-output"
            rows={12}
            value={output}
            onChange={(e) => setOutput(e.target.value)}
            className="w-full rounded-2xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 p-4 text-sm text-[#24143D] dark:text-white leading-relaxed focus:border-[#6D28D9] focus:outline-none"
          />

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="brand-gradient-bg text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied Description' : 'Copy Description'}</span>
            </button>
            <button
              type="button"
              onClick={() => downloadTextFile('youtube-description.txt', output)}
              className="px-4 py-2.5 rounded-xl border border-purple-200 dark:border-purple-800 text-xs sm:text-sm font-semibold text-[#6D28D9] dark:text-[#06B6D4] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download .txt</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
