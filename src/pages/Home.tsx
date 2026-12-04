import { ArrowRight, MoonStar, Gift, Building2, Leaf, Droplets, Flame, HandHeart, Instagram } from 'lucide-react';
import CandleCard from '../components/CandleCard';
import { CANDLES, JOURNAL_IMAGES } from '../lib/data';
import { DEFAULT_WA_MESSAGE, INSTAGRAM_URL, whatsappLink } from '../lib/constants';
import type { Page } from '../components/Header';

type HomeProps = {
  onNavigate: (page: Page) => void;
};

const WORLDS: {
  title: string;
  sub: string[];
  image: string;
  page: Page;
}[] = [
  {
    title: 'Aromatherapy & Wellness',
    sub: ['Sleep', 'Stress Relief', 'Meditation'],
    image: 'https://images.pexels.com/photos/9898741/pexels-photo-9898741.jpeg?auto=compress&cs=tinysrgb&w=900&h=1200&fit=crop',
    page: 'candles',
  },
  {
    title: 'Bespoke Gifting & Weddings',
    sub: ['Favors', 'Festive Hampers', 'Bridesmaid Boxes'],
    image: 'https://images.pexels.com/photos/30263632/pexels-photo-30263632.jpeg?auto=compress&cs=tinysrgb&w=900&h=1200&fit=crop',
    page: 'gifting',
  },
  {
    title: 'Bulk & Hospitality',
    sub: ['Hotels', 'Spas', 'Corporate Events', 'White-Label'],
    image: 'https://images.pexels.com/photos/35884502/pexels-photo-35884502.jpeg?auto=compress&cs=tinysrgb&w=900&h=1200&fit=crop',
    page: 'bulk',
  },
];

const PILLARS = [
  { icon: Leaf, title: '100% Soy & Coconut Wax', text: 'Clean-burning, plant-based, vegan-friendly.' },
  { icon: Droplets, title: 'Therapeutic-Grade Oils', text: 'Phthalate-free botanical fragrance, always.' },
  { icon: Flame, title: 'Lead-Free Cotton Wicks', text: 'Braided cotton for a steady, even flame.' },
  { icon: HandHeart, title: 'Small-Batch Hand Poured', text: 'Poured, cured & inspected by hand.' },
];

export default function Home({ onNavigate }: HomeProps) {
  const bestsellers = CANDLES.filter((c) => c.bestseller).slice(0, 4);

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative border-b border-hairline">
        <div className="mx-auto grid max-w-7xl gap-0 px-0 lg:grid-cols-2">
          <div className="flex items-center px-5 pb-14 pt-28 md:px-8 lg:min-h-[86vh] lg:py-0 lg:pr-16">
            <div className="animate-fade-up">
              <span className="eyebrow">Aura & Wick — Est. Small Batch</span>
              <h1 className="mt-6 font-serif text-5xl leading-[1.08] md:text-6xl lg:text-7xl">
                Hand-Poured Light for Mindful Living{' '}
                <span className="italic text-taupe">& Celebrations</span>
              </h1>
              <p className="mt-7 max-w-md text-[15px] leading-relaxed text-taupe">
                Clean-burning soy & coconut candles blended with therapeutic-grade
                essential oils — poured slowly in small batches for quiet evenings,
                grand weddings, and everything in between.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
                <button onClick={() => onNavigate('candles')} className="btn-primary">
                  Explore Candles
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <button onClick={() => onNavigate('bulk')} className="btn-outline">
                  Custom & Bulk Inquiries
                </button>
              </div>
            </div>
          </div>
          <div className="relative min-h-[60vh] lg:min-h-full">
            <img
              src="https://images.pexels.com/photos/36110483/pexels-photo-36110483.jpeg?auto=compress&cs=tinysrgb&w=1400&h=1600&fit=crop"
              alt="Warm candlelight glowing in decorative holders"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/25 to-transparent" />
          </div>
        </div>
      </section>

      {/* Curated Worlds */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="max-w-2xl">
          <span className="eyebrow">Curated Worlds</span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">
            Three ways to live <span className="italic text-taupe">slowly</span>
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
          {WORLDS.map((world, i) => (
            <button
              key={world.title}
              onClick={() => onNavigate(world.page)}
              style={{ animationDelay: `${i * 90}ms` }}
              className="group relative block animate-fade-up overflow-hidden text-left"
            >
              <div className="aspect-[3/4] overflow-hidden bg-sand">
                <img
                  src={world.image}
                  alt={world.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent p-6 pt-20">
                <h3 className="font-serif text-2xl text-alabaster">{world.title}</h3>
                <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-alabaster/80">
                  {world.sub.join(' • ')}
                </p>
              </div>
              <span className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-alabaster/90 text-ink opacity-0 transition-all duration-500 group-hover:opacity-100">
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="border-y border-hairline bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <span className="eyebrow">Most Loved</span>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl">Signature bestsellers</h2>
            </div>
            <button
              onClick={() => onNavigate('candles')}
              className="group inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.18em] text-ink"
            >
              View full collection
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} />
            </button>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestsellers.map((candle) => (
              <CandleCard key={candle.name} candle={candle} />
            ))}
          </div>
        </div>
      </section>

      {/* Studio Standard */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <div className="text-center">
          <span className="eyebrow">The Studio Standard</span>
          <h2 className="mx-auto mt-4 max-w-xl font-serif text-4xl md:text-5xl">
            What goes into every <span className="italic text-taupe">flame</span>
          </h2>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <div key={p.title} className="flex flex-col items-center text-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-hairline text-ink">
                <p.icon className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <h3 className="mt-5 font-serif text-xl">{p.title}</h3>
              <p className="mt-2 max-w-[26ch] text-[13px] leading-relaxed text-taupe">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Journal */}
      <section className="border-t border-hairline">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">From the Studio</span>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl">The journal</h2>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.18em] text-ink"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.75} />
              Follow @auraandwick on Instagram
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} />
            </a>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {JOURNAL_IMAGES.map((src, i) => (
              <a
                key={src}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                style={{ animationDelay: `${i * 70}ms` }}
                className="group block animate-fade-up overflow-hidden bg-sand"
              >
                <div className="aspect-square">
                  <img
                    src={src}
                    alt={`Studio journal entry ${i + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-hairline bg-ink text-alabaster">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center md:px-8 md:py-28">
          <span className="text-[11px] uppercase tracking-[0.28em] text-alabaster/60">
            Planning Something Special?
          </span>
          <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
            Weddings, hampers & bulk orders — <span className="italic">poured to order</span>
          </h2>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-alabaster px-7 py-3.5 text-[12px] uppercase tracking-[0.18em] text-ink transition-all duration-300 hover:bg-transparent hover:text-alabaster hover:ring-1 hover:ring-alabaster"
            >
              <MoonStar className="h-4 w-4" strokeWidth={1.75} />
              Start a Conversation
            </a>
            <button
              onClick={() => onNavigate('gifting')}
              className="inline-flex items-center gap-2 border border-alabaster/40 px-7 py-3.5 text-[12px] uppercase tracking-[0.18em] text-alabaster transition-all duration-300 hover:bg-alabaster hover:text-ink"
            >
              <Gift className="h-4 w-4" strokeWidth={1.75} />
              Gifting & Weddings
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
