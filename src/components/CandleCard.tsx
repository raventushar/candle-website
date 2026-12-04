import { Flame } from 'lucide-react';
import type { Candle } from '../lib/data';
import { inquireAbout } from '../lib/constants';

export default function CandleCard({ candle }: { candle: Candle }) {
  return (
    <article className="group flex h-full flex-col border border-hairline bg-white/40 transition-all duration-500 hover:border-ink/30 hover:shadow-[0_24px_60px_-30px_rgba(28,27,25,0.25)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        <img
          src={candle.image}
          alt={candle.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        {candle.badge && (
          <span className="absolute left-3 right-3 top-3 bg-ink/90 px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-alabaster">
            {candle.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 md:p-6">
        <div>
          <span className="text-[10px] uppercase tracking-[0.22em] text-taupe">
            {candle.category}
          </span>
          <h3 className="mt-2 font-serif text-2xl leading-snug">{candle.name}</h3>
        </div>

        <p className="text-[13px] leading-relaxed text-taupe">
          <span className="font-medium text-ink">Top</span> {candle.notes.top}{' '}
          <span className="text-hairline">•</span>{' '}
          <span className="font-medium text-ink">Heart</span> {candle.notes.heart}{' '}
          <span className="text-hairline">•</span>{' '}
          <span className="font-medium text-ink">Base</span> {candle.notes.base}
        </p>

        <div className="mt-auto space-y-1 border-t border-hairline pt-4 text-[12px] uppercase tracking-[0.14em] text-taupe">
          <p>{candle.specs}</p>
          <p>{candle.vessel}</p>
        </div>

        <a
          href={inquireAbout(candle.name)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 border border-ink px-5 py-3 text-[11px] uppercase tracking-[0.18em] text-ink transition-all duration-300 hover:bg-ink hover:text-alabaster"
        >
          <Flame className="h-3.5 w-3.5" strokeWidth={1.75} />
          Order / Inquire on WhatsApp
        </a>
      </div>
    </article>
  );
}
