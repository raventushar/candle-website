import { useState } from 'react';
import { Flame } from 'lucide-react';
import CandleCard from '../components/CandleCard';
import { CANDLES, CATEGORIES, type Category } from '../lib/data';
import { DEFAULT_WA_MESSAGE, whatsappLink } from '../lib/constants';

type Filter = 'All Scents' | Category;
const FILTERS: Filter[] = ['All Scents', ...CATEGORIES];

export default function Candles() {
  const [active, setActive] = useState<Filter>('All Scents');
  const visible = active === 'All Scents' ? CANDLES : CANDLES.filter((c) => c.category === active);

  return (
    <div className="animate-fade-in">
      {/* Page header */}
      <section className="border-b border-hairline bg-sand">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-28 md:px-8 md:pb-20 md:pt-40">
          <span className="eyebrow">The Collection</span>
          <h1 className="mt-5 max-w-2xl font-serif text-5xl leading-[1.1] md:text-6xl">
            Scent, blended with <span className="italic text-taupe">intention</span>
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-taupe">
            Every candle is a study in therapeutic scent blending — top, heart and
            base notes layered by hand into clean-burning soy & coconut wax, with a
            cotton wick and nothing you wouldn't want in your home.
          </p>
        </div>
      </section>

      {/* Filter bar */}
      <section className="sticky top-16 z-30 border-b border-hairline bg-alabaster/90 backdrop-blur-md md:top-20">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-4 md:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActive(filter)}
              className={`whitespace-nowrap border px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] transition-all duration-300 ${
                active === filter
                  ? 'border-ink bg-ink text-alabaster'
                  : 'border-hairline text-taupe hover:border-ink hover:text-ink'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <p className="text-[12px] uppercase tracking-[0.18em] text-taupe">
          {visible.length} {visible.length === 1 ? 'scent' : 'scents'}
          {active !== 'All Scents' && ` — ${active}`}
        </p>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((candle, i) => (
            <div key={candle.name} style={{ animationDelay: `${i * 50}ms` }} className="animate-fade-up">
              <CandleCard candle={candle} />
            </div>
          ))}
        </div>
      </section>

      {/* Custom blend CTA */}
      <section className="border-t border-hairline bg-sand">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center md:px-8 md:py-20">
          <Flame className="mx-auto h-6 w-6 text-taupe" strokeWidth={1.5} />
          <h2 className="mt-5 font-serif text-3xl md:text-4xl">
            Looking for a scent we haven't poured yet?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-taupe">
            We formulate custom blends for weddings, spas and brands — starting from
            a single conversation.
          </p>
          <a
            href={whatsappLink(DEFAULT_WA_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            className="btn-primary mt-8"
          >
            Ask the Studio on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
