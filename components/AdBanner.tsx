'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { cn } from '@/lib/utils';

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

type AdBannerProps = {
  /** AdSense reklam birimi (ör. "1234567890"); yoksa env'den okunur */
  slot?: string;
  className?: string;
  /** Yatay banner veya dikdörtgen */
  format?: 'horizontal' | 'rectangle';
};

/**
 * Google AdSense için reklam alanı.
 * `.env.local` içine `NEXT_PUBLIC_ADSENSE_CLIENT_ID` ve isteğe bağlı `NEXT_PUBLIC_ADSENSE_SLOT_*` ekleyin;
 * yoksa yer tutucu gösterilir (geliştirme / AdSense onayı öncesi).
 */
export default function AdBanner({
  slot,
  className,
  format = 'horizontal',
}: AdBannerProps) {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  const adSlot =
    slot ??
    process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOP ??
    process.env.NEXT_PUBLIC_ADSENSE_SLOT_GAME;

  const showAd = Boolean(clientId && adSlot);
  const heightClass =
    format === 'horizontal' ? 'min-h-[90px]' : 'min-h-[250px]';

  useEffect(() => {
    if (!showAd) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch {
      /* reklam engelleyici veya ağ hatası */
    }
  }, [showAd]);

  if (!showAd) {
    return (
      <div
        className={cn(
          'flex items-center justify-center rounded-lg border border-dashed border-blue-300/60 bg-blue-50/80 px-4 py-6 text-center text-sm text-muted-foreground',
          heightClass,
          className
        )}
        role="region"
        aria-label="Reklam alanı yer tutucusu"
      >
        <p>
          Reklam alanı —{' '}
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
            NEXT_PUBLIC_ADSENSE_CLIENT_ID
          </code>{' '}
          ve slot ile AdSense burada yüklenir.
        </p>
      </div>
    );
  }

  return (
    <div className={cn('overflow-hidden rounded-lg bg-muted/30', className)}>
      <Script
        async
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`}
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
      <ins
        className="adsbygoogle block"
        style={{ display: 'block' }}
        data-ad-client={clientId}
        data-ad-slot={adSlot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
