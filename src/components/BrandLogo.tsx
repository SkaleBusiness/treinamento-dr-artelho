import React, { useEffect, useState } from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

const LOGO_SRC = '/assets/aistudio/artelhio_185841ef.png';

let cachedLightLogoPromise: Promise<string> | null = null;
let cachedLightLogoUrl: string | null = null;

export function getLightModeLogoUrl(): Promise<string> {
  if (cachedLightLogoUrl) return Promise.resolve(cachedLightLogoUrl);
  if (cachedLightLogoPromise) return cachedLightLogoPromise;

  cachedLightLogoPromise = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth || 1920;
        const h = img.naturalHeight || 1000;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(LOGO_SRC);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;

        // Keep left-hand neural hexagon icon untouched (x < 38% of width);
        // Recolor light/white typography on the right half (x >= 38%) to deep navy #08182B
        const splitX = Math.floor(w * 0.38);
        for (let y = 0; y < h; y++) {
          for (let x = splitX; x < w; x++) {
            const idx = (y * w + x) * 4;
            const a = data[idx + 3];
            if (a > 0) {
              data[idx] = 8;
              data[idx + 1] = 24;
              data[idx + 2] = 43;
            }
          }
        }
        ctx.putImageData(imageData, 0, 0);
        const dataUrl = canvas.toDataURL('image/png');
        cachedLightLogoUrl = dataUrl;
        resolve(dataUrl);
      } catch {
        resolve(LOGO_SRC);
      }
    };
    img.onerror = () => resolve(LOGO_SRC);
    img.src = LOGO_SRC;
  });

  return cachedLightLogoPromise;
}

if (typeof window !== 'undefined') {
  void getLightModeLogoUrl();
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'light', size = 'md' }) => {
  const [lightSrc, setLightSrc] = useState<string | null>(() => cachedLightLogoUrl);

  useEffect(() => {
    if (variant !== 'light') return;
    if (cachedLightLogoUrl) {
      setLightSrc(cachedLightLogoUrl);
      return;
    }
    let active = true;
    getLightModeLogoUrl().then((url) => {
      if (active) setLightSrc(url);
    });
    return () => {
      active = false;
    };
  }, [variant]);

  const heightClass = size === 'lg' ? 'h-24' : size === 'sm' ? 'h-10' : 'h-14';

  if (variant === 'dark') {
    return (
      <img
        src={LOGO_SRC}
        alt="Dr. Artelho Guimarães — Neurologista"
        referrerPolicy="no-referrer"
        className={`${heightClass} w-auto object-contain select-none`}
      />
    );
  }

  if (!lightSrc) {
    return (
      <div className="inline-flex items-center rounded-lg bg-[#08182B] px-3 py-1.5">
        <img
          src={LOGO_SRC}
          alt="Dr. Artelho Guimarães — Neurologista"
          referrerPolicy="no-referrer"
          className={`${heightClass} w-auto object-contain select-none`}
        />
      </div>
    );
  }

  return (
    <img
      src={lightSrc}
      alt="Dr. Artelho Guimarães — Neurologista"
      referrerPolicy="no-referrer"
      className={`${heightClass} w-auto object-contain select-none`}
    />
  );
};
