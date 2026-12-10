import React, { useEffect, useRef, useState } from 'react';
import { Download, Image as ImageIcon, RotateCcw, Upload } from 'lucide-react';
import { formatBytes } from '../../utils/browserHelpers';

interface Preset {
  id: string;
  label: string;
  width: number;
  height: number;
}

const PRESETS: Preset[] = [
  { id: 'ig-square', label: 'Instagram Square (1080×1080)', width: 1080, height: 1080 },
  { id: 'ig-portrait', label: 'Instagram Portrait 4:5 (1080×1350)', width: 1080, height: 1350 },
  { id: 'ig-story', label: 'Instagram / TikTok Story 9:16 (1080×1920)', width: 1080, height: 1920 },
  { id: 'yt-thumb', label: 'YouTube Thumbnail 16:9 (1280×720)', width: 1280, height: 720 },
  { id: 'fb-post', label: 'Facebook Feed Post (1200×630)', width: 1200, height: 630 },
  { id: 'fb-cover', label: 'Facebook Cover Photo (820×312)', width: 820, height: 312 },
  { id: 'li-post', label: 'LinkedIn Post Image (1200×627)', width: 1200, height: 627 },
  { id: 'x-post', label: 'X (Twitter) Post 16:9 (1600×900)', width: 1600, height: 900 },
  { id: 'pin-standard', label: 'Pinterest Pin 2:3 (1000×1500)', width: 1000, height: 1500 },
  { id: 'custom', label: 'Custom Dimensions', width: 1200, height: 1200 },
];

export const ToolImageResizer: React.FC = () => {
  const [sourceImg, setSourceImg] = useState<HTMLImageElement | null>(null);
  const [sourceMeta, setSourceMeta] = useState<{ name: string; size: number; w: number; h: number } | null>(null);
  const [presetId, setPresetId] = useState('ig-portrait');
  const [targetW, setTargetW] = useState(1080);
  const [targetH, setTargetH] = useState(1350);
  const [fitMode, setFitMode] = useState<'cover' | 'contain' | 'stretch'>('cover');
  const [focalAlign, setFocalAlign] = useState<'center' | 'top' | 'bottom' | 'left' | 'right'>('center');
  const [bgColor, setBgColor] = useState('#FAF5FF');
  const [format, setFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/jpeg');
  const [quality, setQuality] = useState(0.9);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [outputBytes, setOutputBytes] = useState<number>(0);
  const [error, setError] = useState('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handlePresetChange = (id: string) => {
    setPresetId(id);
    const found = PRESETS.find((p) => p.id === id);
    if (found && id !== 'custom') {
      setTargetW(found.width);
      setTargetH(found.height);
    }
  };

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file (JPG, PNG, WebP, or GIF).');
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        setSourceImg(img);
        setSourceMeta({ name: file.name, size: file.size, w: img.naturalWidth, h: img.naturalHeight });
      };
      img.onerror = () => setError('Could not decode this image file.');
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (!sourceImg) return;
    const w = Math.max(50, Math.min(4096, Number(targetW) || 1080));
    const h = Math.max(50, Math.min(4096, Number(targetH) || 1080));

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, w, h);

    const sw = sourceImg.naturalWidth;
    const sh = sourceImg.naturalHeight;

    if (fitMode === 'stretch') {
      ctx.drawImage(sourceImg, 0, 0, w, h);
    } else if (fitMode === 'contain') {
      const scale = Math.min(w / sw, h / sh);
      const dw = sw * scale;
      const dh = sh * scale;
      const dx = (w - dw) / 2;
      const dy = (h - dh) / 2;
      ctx.drawImage(sourceImg, dx, dy, dw, dh);
    } else {
      // Cover smart crop
      const scale = Math.max(w / sw, h / sh);
      const cropW = w / scale;
      const cropH = h / scale;
      let sx = (sw - cropW) / 2;
      let sy = (sh - cropH) / 2;
      if (focalAlign === 'top') sy = 0;
      if (focalAlign === 'bottom') sy = sh - cropH;
      if (focalAlign === 'left') sx = 0;
      if (focalAlign === 'right') sx = sw - cropW;
      ctx.drawImage(sourceImg, sx, sy, cropW, cropH, 0, 0, w, h);
    }

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        setOutputBytes(blob.size);
        const url = URL.createObjectURL(blob);
        setPreviewUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
      },
      format,
      format === 'image/png' ? undefined : quality
    );
  }, [sourceImg, targetW, targetH, fitMode, focalAlign, bgColor, format, quality]);

  const handleDownload = () => {
    if (!previewUrl || !sourceMeta) return;
    const ext = format === 'image/png' ? 'png' : format === 'image/webp' ? 'webp' : 'jpg';
    const baseName = sourceMeta.name.replace(/\.[^.]+$/, '');
    const a = document.createElement('a');
    a.href = previewUrl;
    a.download = `${baseName}-${targetW}x${targetH}.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleReset = () => {
    setSourceImg(null);
    setSourceMeta(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setOutputBytes(0);
    setError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Upload Dropzone */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className="rounded-2xl border-2 border-dashed border-purple-200 dark:border-purple-800 bg-[#FAF5FF] dark:bg-[#160D2B] p-6 sm:p-8 text-center"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={(e) => handleFile(e.target.files?.[0])}
          className="hidden"
          id="img-resizer-upload"
        />
        <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950 text-[#6D28D9] dark:text-[#EC4899] inline-flex items-center justify-center mb-3">
          <Upload className="w-5 h-5" />
        </div>
        <p className="text-sm font-bold text-[#24143D] dark:text-white">
          {sourceMeta ? `Loaded: ${sourceMeta.name}` : 'Drop an image here or choose a file'}
        </p>
        <p className="text-xs text-slate-500 dark:text-purple-300/75 mt-1 mb-4">
          100% browser-local HTML5 Canvas processing · Supports JPG, PNG, WebP
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <label
            htmlFor="img-resizer-upload"
            className="brand-gradient-bg text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl cursor-pointer inline-flex items-center gap-1.5"
          >
            <ImageIcon className="w-4 h-4" />
            <span>{sourceMeta ? 'Choose Different Image' : 'Select Image'}</span>
          </label>
          {sourceMeta && (
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2.5 rounded-xl border border-purple-200 dark:border-purple-800 text-xs font-semibold text-slate-600 dark:text-purple-200 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {error && <p role="alert" className="text-sm font-semibold text-red-600 dark:text-red-400">{error}</p>}

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-2">
          <label htmlFor="resizer-preset" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Platform Dimension Preset
          </label>
          <select
            id="resizer-preset"
            value={presetId}
            onChange={(e) => handlePresetChange(e.target.value)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm text-[#24143D] dark:text-white"
          >
            {PRESETS.map((p) => (
              <option key={p.id} value={p.id}>{p.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="resizer-w" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Width (px)
          </label>
          <input
            id="resizer-w"
            type="number"
            min={50}
            max={4096}
            value={targetW}
            onChange={(e) => {
              setPresetId('custom');
              setTargetW(Number(e.target.value));
            }}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#24143D] dark:text-white"
          />
        </div>

        <div>
          <label htmlFor="resizer-h" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Height (px)
          </label>
          <input
            id="resizer-h"
            type="number"
            min={50}
            max={4096}
            value={targetH}
            onChange={(e) => {
              setPresetId('custom');
              setTargetH(Number(e.target.value));
            }}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#24143D] dark:text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="resizer-fit" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Resize / Crop Mode
          </label>
          <select
            id="resizer-fit"
            value={fitMode}
            onChange={(e) => setFitMode(e.target.value as 'cover' | 'contain' | 'stretch')}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3 py-2.5 text-sm text-[#24143D] dark:text-white"
          >
            <option value="cover">Cover (Smart Crop)</option>
            <option value="contain">Contain (Fit with Fill)</option>
            <option value="stretch">Stretch to Exact Size</option>
          </select>
        </div>

        {fitMode === 'cover' ? (
          <div>
            <label htmlFor="resizer-align" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Crop Focal Anchor
            </label>
            <select
              id="resizer-align"
              value={focalAlign}
              onChange={(e) => setFocalAlign(e.target.value as typeof focalAlign)}
              className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3 py-2.5 text-sm text-[#24143D] dark:text-white"
            >
              <option value="center">Center</option>
              <option value="top">Top</option>
              <option value="bottom">Bottom</option>
              <option value="left">Left</option>
              <option value="right">Right</option>
            </select>
          </div>
        ) : (
          <div>
            <label htmlFor="resizer-bg" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
              Background Fill
            </label>
            <div className="flex items-center gap-2">
              <input
                id="resizer-bg"
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-10 h-10 rounded-lg border border-purple-200 cursor-pointer"
              />
              <span className="text-xs font-mono text-slate-600 dark:text-purple-200">{bgColor}</span>
            </div>
          </div>
        )}

        <div>
          <label htmlFor="resizer-format" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Output Format
          </label>
          <select
            id="resizer-format"
            value={format}
            onChange={(e) => setFormat(e.target.value as typeof format)}
            className="w-full rounded-xl bg-[#FAF5FF] dark:bg-[#160D2B] border border-purple-200 dark:border-purple-800 px-3 py-2.5 text-sm text-[#24143D] dark:text-white"
          >
            <option value="image/jpeg">JPEG (.jpg)</option>
            <option value="image/png">PNG (.png)</option>
            <option value="image/webp">WebP (.webp)</option>
          </select>
        </div>

        <div>
          <label htmlFor="resizer-quality" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-purple-200 mb-1.5">
            Quality ({Math.round(quality * 100)}%)
          </label>
          <input
            id="resizer-quality"
            type="range"
            min={0.5}
            max={1}
            step={0.05}
            disabled={format === 'image/png'}
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
            className="w-full accent-[#6D28D9] mt-2"
          />
        </div>
      </div>

      {/* Live Preview & Download */}
      {previewUrl && sourceMeta && (
        <div className="pt-6 border-t border-purple-100 dark:border-purple-800/60 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs font-mono text-slate-600 dark:text-purple-200 space-x-3 tabular-nums">
              <span>Original: <strong>{sourceMeta.w}×{sourceMeta.h}</strong> ({formatBytes(sourceMeta.size)})</span>
              <span>→</span>
              <span className="text-[#6D28D9] dark:text-[#06B6D4]">
                Resized: <strong>{targetW}×{targetH}</strong> ({formatBytes(outputBytes)})
              </span>
            </div>
            <button
              type="button"
              onClick={handleDownload}
              className="brand-gradient-bg text-white text-sm font-bold px-5 py-2.5 rounded-xl inline-flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Resized Image</span>
            </button>
          </div>

          <div className="bg-[#FAF5FF] dark:bg-[#160D2B] rounded-2xl border border-purple-100 dark:border-purple-800/60 p-4 flex items-center justify-center">
            <img
              src={previewUrl}
              alt={`Resized preview ${targetW} by ${targetH} pixels`}
              className="max-h-[420px] max-w-full rounded-xl shadow-md object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};
