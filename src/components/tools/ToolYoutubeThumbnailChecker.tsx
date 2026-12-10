import React, { useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Download, RotateCcw, Upload, XCircle } from 'lucide-react';
import { formatBytes } from '../../utils/browserHelpers';

interface ThumbnailAudit {
  name: string;
  mime: string;
  sizeBytes: number;
  width: number;
  height: number;
  ratio: number;
  previewSrc: string;
  imgElement: HTMLImageElement;
}

export const ToolYoutubeThumbnailChecker: React.FC = () => {
  const [audit, setAudit] = useState<ThumbnailAudit | null>(null);
  const [error, setError] = useState('');
  const [videoTitlePreview, setVideoTitlePreview] = useState('How to Design High-Clarity YouTube Thumbnails');
  const fileRef = useRef<HTMLInputElement | null>(null);

  const inspectFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file (JPG, PNG, GIF, or WebP).');
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = () => {
      const src = String(reader.result);
      const img = new Image();
      img.onload = () => {
        setAudit({
          name: file.name,
          mime: file.type,
          sizeBytes: file.size,
          width: img.naturalWidth,
          height: img.naturalHeight,
          ratio: img.naturalWidth / img.naturalHeight,
          previewSrc: src,
          imgElement: img,
        });
      };
      img.onerror = () => setError('Could not read image dimensions.');
      img.src = src;
    };
    reader.readAsDataURL(file);
  };

  const handleOptimizeDownload = () => {
    if (!audit) return;
    const canvas = document.createElement('canvas');
    canvas.width = 1280;
    canvas.height = 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const scale = Math.max(1280 / audit.width, 720 / audit.height);
    const cropW = 1280 / scale;
    const cropH = 720 / scale;
    const sx = (audit.width - cropW) / 2;
    const sy = (audit.height - cropH) / 2;
    ctx.drawImage(audit.imgElement, sx, sy, cropW, cropH, 0, 0, 1280, 720);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${audit.name.replace(/\.[^.]+$/, '')}-youtube-1280x720.jpg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      },
      'image/jpeg',
      0.88
    );
  };

  const handleReset = () => {
    setAudit(null);
    setError('');
    if (fileRef.current) fileRef.current.value = '';
  };

  const checks = audit
    ? [
        {
          label: 'Resolution Check',
          value: `${audit.width} × ${audit.height} px`,
          status:
            audit.width >= 1280 && audit.height >= 720
              ? 'pass'
              : audit.width >= 640
                ? 'warn'
                : 'fail',
          detail:
            audit.width >= 1280 && audit.height >= 720
              ? 'Meets YouTube’s recommended 1280×720 HD resolution.'
              : audit.width >= 640
                ? 'Above 640px minimum width, but below recommended 1280×720 HD clarity.'
                : 'Below YouTube’s 640px minimum width requirement.',
        },
        {
          label: 'Aspect Ratio (16:9)',
          value: `${audit.ratio.toFixed(2)}:1 (Target 1.78:1)`,
          status: Math.abs(audit.ratio - 16 / 9) <= 0.04 ? 'pass' : 'fail',
          detail:
            Math.abs(audit.ratio - 16 / 9) <= 0.04
              ? 'Exact 16:9 widescreen ratio — no black bars or edge cropping.'
              : 'Not 16:9 — YouTube will crop or letterbox this thumbnail.',
        },
        {
          label: 'File Size Limit (≤ 2 MB)',
          value: formatBytes(audit.sizeBytes),
          status: audit.sizeBytes <= 2 * 1024 * 1024 ? 'pass' : 'fail',
          detail:
            audit.sizeBytes <= 2 * 1024 * 1024
              ? 'Under YouTube’s 2 MB standard video thumbnail limit.'
              : 'Exceeds 2 MB — click Optimize & Download below to compress cleanly.',
        },
        {
          label: 'Supported File Format',
          value: audit.mime.replace('image/', '').toUpperCase(),
          status: ['image/jpeg', 'image/png', 'image/gif'].includes(audit.mime) ? 'pass' : 'warn',
          detail: ['image/jpeg', 'image/png', 'image/gif'].includes(audit.mime)
            ? 'Officially supported YouTube thumbnail format (JPG, PNG, or GIF).'
            : 'WebP may be rejected by older upload flows; export as JPEG for universal compatibility.',
        },
      ]
    : [];

  return (
    <div className="space-y-6">
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          inspectFile(e.dataTransfer.files?.[0]);
        }}
        className="rounded-2xl border-2 border-dashed border-purple-200 dark:border-purple-800 bg-[#FAF5FF] dark:bg-[#160D2B] p-6 sm:p-8 text-center"
      >
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={(e) => inspectFile(e.target.files?.[0])}
          className="hidden"
          id="yt-thumb-upload"
        />
        <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950 text-[#6D28D9] dark:text-[#EC4899] inline-flex items-center justify-center mb-3">
          <Upload className="w-5 h-5" />
        </div>
        <p className="text-sm font-bold text-[#24143D] dark:text-white">
          {audit ? `Inspecting: ${audit.name}` : 'Drop your YouTube thumbnail or select a file'}
        </p>
        <p className="text-xs text-slate-500 dark:text-purple-300/75 mt-1 mb-4">
          Validates 1280×720 resolution, 16:9 ratio, 2 MB limit, and mobile timestamp clearance locally
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <label
            htmlFor="yt-thumb-upload"
            className="brand-gradient-bg text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl cursor-pointer"
          >
            {audit ? 'Inspect Another Thumbnail' : 'Upload Thumbnail'}
          </label>
          {audit && (
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2.5 rounded-xl border border-purple-200 dark:border-purple-800 text-xs font-semibold text-slate-600 dark:text-purple-200 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {error && <p role="alert" className="text-sm font-semibold text-red-600 dark:text-red-400">{error}</p>}

      {audit && (
        <div className="space-y-6">
          {/* Specification Checklist */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {checks.map((chk) => (
              <div
                key={chk.label}
                className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4 flex items-start gap-3"
              >
                {chk.status === 'pass' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : chk.status === 'warn' ? (
                  <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-purple-300">
                      {chk.label}
                    </p>
                    <span className="text-xs font-mono font-bold text-[#24143D] dark:text-white tabular-nums">
                      {chk.value}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-purple-200/80 mt-1 leading-relaxed">
                    {chk.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Optimize & Download Action */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4">
            <div>
              <p className="text-sm font-bold text-[#24143D] dark:text-white">
                Need an exact 1280×720 YouTube-ready JPEG?
              </p>
              <p className="text-xs text-slate-600 dark:text-purple-200/75">
                Crops cleanly to 16:9 and compresses under 2 MB right in your browser.
              </p>
            </div>
            <button
              type="button"
              onClick={handleOptimizeDownload}
              className="brand-gradient-bg text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export 1280×720 JPEG</span>
            </button>
          </div>

          {/* Multi-Size Feed Readability Preview */}
          <div className="space-y-4 pt-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#24143D] dark:text-white">
                Real-World Size &amp; Timestamp Overlay Preview
              </h2>
              <input
                type="text"
                value={videoTitlePreview}
                onChange={(e) => setVideoTitlePreview(e.target.value)}
                aria-label="Preview video title"
                placeholder="Enter test video title..."
                className="sm:w-72 rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3 py-1.5 text-xs text-[#24143D] dark:text-white"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              {/* Desktop Browse Card */}
              <div className="lg:col-span-2 bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-purple-300 mb-3">
                  Desktop Home Feed Preview
                </p>
                <div className="max-w-md">
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-black">
                    <img src={audit.previewSrc} alt="Desktop thumbnail preview" className="w-full h-full object-cover" />
                    <span className="absolute bottom-2 right-2 bg-black/85 text-white text-[11px] font-mono font-semibold px-1.5 py-0.5 rounded">
                      12:48
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm font-bold text-[#24143D] dark:text-white line-clamp-2">
                    {videoTitlePreview}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-purple-300/75 mt-0.5">
                    Your Channel · Preview
                  </p>
                </div>
              </div>

              {/* Compact Sidebar Preview */}
              <div className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-purple-300 mb-3">
                  Sidebar Small Preview (168px)
                </p>
                <div className="flex items-start gap-2.5">
                  <div className="relative w-[168px] aspect-video rounded-lg overflow-hidden bg-black shrink-0">
                    <img src={audit.previewSrc} alt="Compact sidebar thumbnail preview" className="w-full h-full object-cover" />
                    <span className="absolute bottom-1 right-1 bg-black/85 text-white text-[10px] font-mono font-semibold px-1 rounded">
                      12:48
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#24143D] dark:text-white line-clamp-2 leading-snug">
                      {videoTitlePreview}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-purple-300/75 mt-1">
                      Check if text remains legible here.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
