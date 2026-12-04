import { Check, X } from 'lucide-react';
import { POUR_IMAGES } from '../lib/data';

const CLEAN = [
  '100% soy & coconut vegetable wax',
  'Phthalate-free botanical & essential oils',
  'Lead-free braided cotton wicks',
  'Clean, gentle scent throw — never overpowering',
  'Biodegradable, vegan & cruelty-free',
];

const CONVENTIONAL = [
  'Paraffin — a petroleum by-product',
  'Synthetic fragrance & phthalate loads',
  'Metal-core or leaded wicks',
  'Heavy, sooty, artificial scent throw',
  'Non-biodegradable & heavily processed',
];

const PROCESS = [
  {
    step: 'Melt & Blend',
    text: 'Soy and coconut waxes are slowly melted together at low temperatures, then blended with therapeutic-grade essential oils at precise ratios.',
    image: POUR_IMAGES.workshop,
  },
  {
    step: 'Wick & Pour',
    text: 'Each wick is centered by hand before the wax is poured in a slow, single pass — the reason our candles set smooth and burn even.',
    image: POUR_IMAGES.pour,
  },
  {
    step: 'Cure & Inspect',
    text: 'Every candle rests through a full cure so the fragrance matures, then is trimmed, inspected and signed off before it ships.',
    image: POUR_IMAGES.wick,
  },
];

export default function About() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative min-h-[60vh] md:min-h-[72vh]">
        <img
          src={POUR_IMAGES.hero}
          alt="Artisan setting a candle wick in the Aura & Wick studio"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/40" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-16 pt-32 md:px-8 md:pb-24">
          <span className="eyebrow !text-alabaster/70">Our Story</span>
          <h1 className="mt-5 max-w-2xl font-serif text-5xl leading-[1.08] text-alabaster md:text-6xl">
            Slowing modern life down, <span className="italic">one pour at a time</span>
          </h1>
        </div>
      </section>

      {/* Philosophy */}
      <section className="mx-auto max-w-3xl px-5 py-20 text-center md:px-8 md:py-28">
        <span className="eyebrow">Brand Philosophy</span>
        <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
          Clean fragrance. Intentional craft.{' '}
          <span className="italic text-taupe">Nothing else.</span>
        </h2>
        <div className="mt-8 space-y-5 text-left text-[15px] leading-relaxed text-taupe md:text-center">
          <p>
            AURA & WICK began with a simple frustration: most candles smelled
            beautiful and burned dirty. We wanted light that felt as good to live
            with as it looked — so we taught ourselves to pour.
          </p>
          <p>
            Every candle we make is an argument for slower living: plant-based wax,
            oils chosen for how they genuinely make you feel, and small batches
            poured by hand because scale and care rarely share a room. What leaves
            our studio is something we'd burn in our own homes, around our own
            families.
          </p>
        </div>
      </section>

      {/* Ingredient transparency */}
      <section className="border-y border-hairline bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
          <div className="max-w-2xl">
            <span className="eyebrow">Ingredient Transparency</span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">
              What we pour — and what we won't
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="border border-ink/20 bg-alabaster p-8 md:p-10">
              <h3 className="font-serif text-2xl">The Aura & Wick Standard</h3>
              <ul className="mt-6 space-y-4">
                {CLEAN.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-hairline bg-transparent p-8 md:p-10">
              <h3 className="font-serif text-2xl text-taupe">Conventional Paraffin Candles</h3>
              <ul className="mt-6 space-y-4">
                {CONVENTIONAL.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-taupe">
                    <X className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The pouring process */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="max-w-2xl">
          <span className="eyebrow">The Pouring Process</span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">
            Slow craft, in three movements
          </h2>
        </div>
        <div className="mt-12 space-y-14 md:space-y-20">
          {PROCESS.map((p, i) => (
            <div
              key={p.step}
              className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${
                i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
              }`}
            >
              <div className="aspect-[4/3] overflow-hidden bg-sand">
                <img
                  src={p.image}
                  alt={p.step}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div>
                <span className="font-serif text-5xl text-taupe/40">0{i + 1}</span>
                <h3 className="mt-3 font-serif text-3xl">{p.step}</h3>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-taupe">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
