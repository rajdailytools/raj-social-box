import React, { useMemo, useState } from 'react';
import { Check, Copy, Film } from 'lucide-react';
import { copyTextToClipboard } from '../../utils/browserHelpers';

const PRESETS = [
  { label: 'Reels / Shorts / TikTok (9:16)', width: 1080, height: 1920 },
  { label: 'YouTube HD (16:9)', width: 1920, height: 1080 },
  { label: 'YouTube 4K (16:9)', width: 3840, height: 2160 },
  { label: 'Square Feed (1:1)', width: 1080, height: 1080 },
  { label: 'Instagram Portrait (4:5)', width: 1080, height: 1350 },
];

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export const ToolVideoAspectRatioCalculator: React.FC = () => {
  const [width, setWidth] = useState('1080');
  const [height, setHeight] = useState('1920');
  const [durationSec, setDurationSec] = useState('45');
  const [videoBitrateMbps, setVideoBitrateMbps] = useState('8');
  const [audioBitrateKbps, setAudioBitrateKbps] = useState('192');
  const [copied, setCopied] = useState(false);

  const calc = useMemo(() => {
    const w = Number(width);
    const h = Number(height);
    const dur = Number(durationSec);
    const vMbps = Number(videoBitrateMbps);
    const aKbps = Number(audioBitrateKbps);
    if (!Number.isFinite(w) || w <= 0 || !Number.isFinite(h) || h <= 0) {
      return { error: 'Enter positive pixel dimensions for width and height.' };
    }
    const divisor = gcd(w, h);
    const ratioW = Math.round(w / divisor);
    const ratioH = Math.round(h / divisor);
    const decimalRatio = w / h;
    const totalBitrateMbps = Math.max(0, Number.isFinite(vMbps) ? vMbps : 0) + Math.max(0, Number.isFinite(aKbps) ? aKbps / 1000 : 0);
    const estMB = Number.isFinite(dur) && dur > 0 ? (totalBitrateMbps * dur) / 8 : 0;
    const orientation = w === h ? 'Square' : w > h ? 'Landscape (Horizontal)' : 'Portrait (Vertical)';
    return { error: '', ratioW, ratioH, decimalRatio, totalBitrateMbps, estMB, orientation };
  }, [width, height, durationSec, videoBitrateMbps, audioBitrateKbps]);

  const handleCopy = async () => {
    if (calc.error) return;
    const text = `Video Specs Summary\nResolution: ${width} × ${height} px (${calc.orientation})\nAspect Ratio: ${calc.ratioW}:${calc.ratioH} (${calc.decimalRatio?.toFixed(2)}:1)\nDuration: ${durationSec}s · Total Bitrate: ${calc.totalBitrateMbps?.toFixed(2)} Mbps\nEstimated File Size: ~${calc.estMB?.toFixed(1)} MB`;
    if (await copyTextToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setWidth(String(p.width));
              setHeight(String(p.height));
            }}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-cyan-500/25 bg-slate-50 dark:bg-[#0B1220] text-[#0F172A] dark:text-white hover:border-[#00E5FF] cursor-pointer transition-colors"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label htmlFor="vid-w" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5">Width (px)</label>
          <input id="vid-w" type="number" min="1" value={width} onChange={(e) => setWidth(e.target.value)} className="w-full rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-3 py-2.5 text-sm font-mono text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none" />
        </div>
        <div>
          <label htmlFor="vid-h" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5">Height (px)</label>
          <input id="vid-h" type="number" min="1" value={height} onChange={(e) => setHeight(e.target.value)} className="w-full rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-3 py-2.5 text-sm font-mono text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none" />
        </div>
        <div>
          <label htmlFor="vid-dur" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5">Duration (sec)</label>
          <input id="vid-dur" type="number" min="1" value={durationSec} onChange={(e) => setDurationSec(e.target.value)} className="w-full rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-3 py-2.5 text-sm font-mono text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none" />
        </div>
        <div>
          <label htmlFor="vid-mbps" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5">Video (Mbps)</label>
          <input id="vid-mbps" type="number" step="0.5" min="0.5" value={videoBitrateMbps} onChange={(e) => setVideoBitrateMbps(e.target.value)} className="w-full rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-3 py-2.5 text-sm font-mono text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none" />
        </div>
        <div>
          <label htmlFor="vid-audio" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-[#AAB4C5] mb-1.5">Audio (kbps)</label>
          <input id="vid-audio" type="number" min="0" value={audioBitrateKbps} onChange={(e) => setAudioBitrateKbps(e.target.value)} className="w-full rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-cyan-500/25 px-3 py-2.5 text-sm font-mono text-[#0F172A] dark:text-white focus:border-[#00E5FF] focus:outline-none" />
        </div>
      </div>

      {calc.error ? (
        <p role="alert" className="text-xs font-semibold text-red-600 dark:text-red-400">{calc.error}</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
          <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-50 dark:bg-[#0B1220] p-4 flex items-center justify-center min-h-[120px]">
            <div
              className="rounded-lg border-2 border-[#00E5FF] bg-gradient-to-br from-[#FF1744]/25 to-[#00E5FF]/20 flex items-center justify-center text-xs font-mono font-bold text-[#0F172A] dark:text-white shadow-[0_0_16px_rgba(0,229,255,0.2)]"
              style={{
                width: (calc.decimalRatio || 1) >= 1 ? '100px' : `${Math.max(44, Math.round(92 * (calc.decimalRatio || 0.56)))}px`,
                height: (calc.decimalRatio || 1) <= 1 ? '92px' : `${Math.max(44, Math.round(100 / (calc.decimalRatio || 1.77)))}px`,
              }}
            >
              {calc.ratioW}:{calc.ratioH}
            </div>
          </div>

          <div className="rounded-2xl border border-[#FF1744]/35 bg-red-50/50 dark:bg-[#FF1744]/10 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FF1744] dark:text-[#FF6B00]">Aspect Ratio</p>
            <p className="mt-1 text-2xl font-extrabold font-mono text-[#0F172A] dark:text-white tabular-nums">
              {calc.ratioW}:{calc.ratioH}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-[#AAB4C5] mt-0.5">{calc.orientation}</p>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-50 dark:bg-[#0B1220] p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5]">Est. File Size</p>
            <p className="mt-1 text-2xl font-extrabold font-mono text-[#0088AA] dark:text-[#00E5FF] tabular-nums">
              ~{calc.estMB?.toFixed(1)} MB
            </p>
            <p className="text-[11px] text-slate-500 dark:text-[#AAB4C5] mt-0.5">
              {calc.estMB && calc.estMB >= 1024 ? `(~${(calc.estMB / 1024).toFixed(2)} GB)` : 'Binary MiB approximation'}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-slate-50 dark:bg-[#0B1220] p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#AAB4C5] flex items-center gap-1">
              <Film className="w-3.5 h-3.5 text-[#00E5FF]" />
              <span>Total Bitrate</span>
            </p>
            <p className="mt-1 text-2xl font-extrabold font-mono text-[#0F172A] dark:text-white tabular-nums">
              {calc.totalBitrateMbps?.toFixed(2)} Mbps
            </p>
            <p className="text-[11px] text-slate-500 dark:text-[#AAB4C5] mt-0.5">Video + audio streams</p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={handleCopy}
        disabled={Boolean(calc.error)}
        className="brand-gradient-bg rsb-btn-glow text-white text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
      >
        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
        <span>{copied ? 'Copied Specs' : 'Copy Video Specs'}</span>
      </button>
    </div>
  );
};
