import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  aspectClass = 'aspect-video',
  fallbackTitle = 'RajSocialBox Creator Workspace',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${aspectClass} w-full bg-gradient-to-br from-[#FF1744]/15 via-[#0B1220]/40 to-[#00E5FF]/15 dark:from-[#FF1744]/25 dark:via-[#071426] dark:to-[#00E5FF]/20 flex flex-col items-center justify-center p-6 text-center`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-2xl brand-gradient-bg text-white inline-flex items-center justify-center mb-3 shadow-md">
          <Sparkles className="w-6 h-6" />
        </div>
        <p className="text-sm font-semibold text-[#0F172A] dark:text-white">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden bg-slate-200/60 dark:bg-[#0B1220]`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
};
