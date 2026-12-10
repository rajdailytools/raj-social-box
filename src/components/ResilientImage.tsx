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
        className={`${aspectClass} w-full bg-gradient-to-br from-[#6D28D9]/15 via-[#EC4899]/10 to-[#06B6D4]/15 dark:from-[#6D28D9]/30 dark:via-[#EC4899]/20 dark:to-[#06B6D4]/20 flex flex-col items-center justify-center p-6 text-center`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-2xl brand-gradient-bg text-white inline-flex items-center justify-center mb-3 shadow-md">
          <Sparkles className="w-6 h-6" />
        </div>
        <p className="text-sm font-semibold text-[#24143D] dark:text-white">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden bg-purple-100/50 dark:bg-purple-950/40`}>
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
