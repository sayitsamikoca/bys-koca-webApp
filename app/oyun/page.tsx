import type { Metadata } from 'next';
import BolGame from '@/components/BolGame';
import AdBanner from '@/components/AdBanner';

export const metadata: Metadata = {
  title: 'Bol Konteyner — Mini Oyun | BYS KOCA',
  description:
    'İthalat temalı minik oyun: düşen konteynerleri yakala. Sayfa reklam alanlarına uygundur.',
};

export default function OyunPage() {
  return (
    <div className="min-h-[calc(100vh-8rem)] bg-gradient-to-b from-slate-50 to-blue-50/80 py-10">
      <div className="container mx-auto max-w-3xl px-4">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-blue-950 md:text-4xl">
            Bol Konteyner
          </h1>
          <p className="mt-2 text-muted-foreground">
            Limana düşen yükleri topla; her yakalama ekstra puan, kaçırsan can gider.
          </p>
        </header>

        <div className="mb-6 space-y-4">
          <AdBanner format="horizontal" />
        </div>

        <BolGame />

        <div className="mt-8 space-y-4">
          <AdBanner format="rectangle" slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_BOTTOM} />
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          Reklam geliri için Google AdSense kimliklerini ortam değişkenlerinde tanımlayın; aksi halde yer tutucu gösterilir.
        </p>
      </div>
    </div>
  );
}
