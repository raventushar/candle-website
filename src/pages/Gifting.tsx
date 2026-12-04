import { ArrowRight, MessageCircle } from 'lucide-react';
import { GIFTING_IMAGES } from '../lib/data';
import { whatsappLink } from '../lib/constants';

const FORMATS = [
  {
    title: 'Wedding & Mehendi Favors',
    text: 'Mini 60g–100g jars with custom monogrammed labels & ribbon packaging — keepsakes your guests will actually burn.',
    image: GIFTING_IMAGES.favors,
  },
  {
    title: 'Luxury Gift Hampers',
    text: 'Multi-candle discovery sets paired with wick trimmers and brass snuffers, presented in rigid keepsake boxes.',
    image: GIFTING_IMAGES.hampers,
  },
  {
    title: 'Festive & Housewarming Editions',
    text: 'Hand-painted ceramic vessels & brass-accented jars, made for Diwali, Christmas and new beginnings.',
    image: GIFTING_IMAGES.festive,
  },
];

const STEPS = [
  {
    n: '01',
    title: 'Choose Your Scents & Vessels',
    text: 'Explore the collection with our studio team and pick the blends, jar styles and sizes that fit your occasion.',
  },
  {
    n: '02',
    title: 'Personalize Labels & Packaging',
    text: 'Monograms, names, dates or brand marks — we design labels, ribbons and boxes around your story.',
  },
  {
    n: '03',
    title: 'Hand-Poured & Delivered',
    text: 'Your batch is poured, cured, quality-checked and packed safely — delivered to your door, pan-India.',
  },
];

export default function Gifting() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative min-h-[70vh] md:min-h-[80vh]">
        <img
          src={GIFTING_IMAGES.hero}
          alt="Warm gifting flat lay with candle and folded knits"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-16 pt-32 md:px-8 md:pb-24">
          <span className="eyebrow !text-alabaster/70">Gifting & Weddings</span>
          <h1 className="mt-5 max-w-2xl font-serif text-5xl leading-[1.08] text-alabaster md:text-6xl">
            Gifts that carry <span className="italic">warmth, memory & light</span>
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-alabaster/85">
            Weddings, bridal trousseaus, housewarmings and festive hampers —
            sensory keepsakes designed around your people, poured by hand.
          </p>
        </div>
      </section>

      {/* Formats */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="max-w-2xl">
          <span className="eyebrow">Curated Gifting Formats</span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">
            Made to be <span className="italic text-taupe">given</span>
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
          {FORMATS.map((f, i) => (
            <article key={f.title} style={{ animationDelay: `${i * 90}ms` }} className="animate-fade-up">
              <div className="aspect-[3/4] overflow-hidden bg-sand">
                <img
                  src={f.image}
                  alt={f.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                />
              </div>
              <h3 className="mt-6 font-serif text-2xl">{f.title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-taupe">{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-hairline bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
          <div className="text-center">
            <span className="eyebrow">The Customization Process</span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">Three steps to yours</h2>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map((s, i) => (
              <div
                key={s.n}
                style={{ animationDelay: `${i * 90}ms` }}
                className="relative animate-fade-up border-t border-ink/20 pt-7 text-center md:text-left"
              >
                <span className="font-serif text-4xl text-taupe/50">{s.n}</span>
                <h3 className="mt-4 font-serif text-2xl">{s.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-taupe">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-5 py-20 text-center md:px-8 md:py-28">
        <span className="eyebrow">Let's Design Yours</span>
        <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
          Request the gifting lookbook
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-taupe">
          See full packaging options, monogram styles and pricing — we'll send the
          latest lookbook straight to your chat.
        </p>
        <a
          href={whatsappLink(
            "Hello Aura & Wick! I'd love to request your Gifting Lookbook for an upcoming celebration. Could you share the latest options and pricing?"
          )}
          target="_blank"
          rel="noreferrer"
          className="btn-primary mt-9"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
          Request Gifting Lookbook on WhatsApp
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
        </a>
      </section>
    </div>
  );
}
