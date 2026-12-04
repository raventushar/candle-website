import { useMemo, useState } from 'react';
import { PackageCheck, FlaskConical, Tags, Truck, Send } from 'lucide-react';
import { CATEGORIES } from '../lib/data';
import { whatsappLink } from '../lib/constants';

const USE_CASES = ['Corporate Gifting', 'Wedding Favors', 'Spa / Hotel', 'Retail / White-Label'];
const QUANTITIES = ['25–50 units', '50–150 units', '150–500 units', '500+ units'];
const TIMELINES = ['Within 2 weeks', 'Within 1 month', 'Next quarter', 'Flexible'];

const PARTNER_POINTS = [
  {
    icon: PackageCheck,
    title: 'Low Minimum Order Quantities',
    text: 'MOQs starting from just 25 units — accessible for boutique studios and intimate weddings alike.',
  },
  {
    icon: FlaskConical,
    title: 'Custom Scent Formulation',
    text: 'Work with our pour team to develop a signature blend that belongs entirely to your brand or event.',
  },
  {
    icon: Tags,
    title: 'Custom Branded Labels & Boxes',
    text: 'Your logo, your palette, your unboxing — printed labels and rigid boxes designed in-house.',
  },
  {
    icon: Truck,
    title: 'Pan-India Safe Transit Packaging',
    text: 'Shock-resistant, temperature-aware packing so every candle arrives perfect, anywhere in India.',
  },
];

const inputCls =
  'w-full border border-hairline bg-alabaster px-4 py-3 text-sm text-ink outline-none transition-colors duration-300 focus:border-ink';

export default function Bulk() {
  const [useCase, setUseCase] = useState(USE_CASES[0]);
  const [quantity, setQuantity] = useState(QUANTITIES[0]);
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [timeline, setTimeline] = useState(TIMELINES[0]);
  const [brand, setBrand] = useState('');

  const message = useMemo(() => {
    const lines = [
      "Hello Aura & Wick! I'd like to send a bulk / corporate inquiry.",
      '',
      `• Occasion / Use Case: ${useCase}`,
      `• Estimated Quantity: ${quantity}`,
      `• Preferred Candle Category: ${category}`,
      `• Delivery Timeline: ${timeline}`,
    ];
    if (brand.trim()) lines.push(`• Brand / Event Name: ${brand.trim()}`);
    lines.push('', 'Please share pricing, MOQs and next steps. Thank you!');
    return lines.join('\n');
  }, [useCase, quantity, category, timeline, brand]);

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <section className="border-b border-hairline bg-sand">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-28 md:px-8 md:pb-20 md:pt-40">
          <span className="eyebrow">Bulk & Corporate Requirements</span>
          <h1 className="mt-5 max-w-2xl font-serif text-5xl leading-[1.1] md:text-6xl">
            Candlelight, <span className="italic text-taupe">at scale</span>
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-taupe">
            Corporate gifting, boutique hotels, wellness spas, yoga studios, wedding
            planners and private-label collaborations — small-batch craft, delivered
            in volume.
          </p>
        </div>
      </section>

      {/* Why partner */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <span className="eyebrow">Why Partner With Us</span>
        <h2 className="mt-4 max-w-xl font-serif text-4xl md:text-5xl">
          Built for brands & planners
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PARTNER_POINTS.map((p, i) => (
            <div
              key={p.title}
              style={{ animationDelay: `${i * 80}ms` }}
              className="animate-fade-up border-t border-ink/20 pt-6"
            >
              <p.icon className="h-5 w-5 text-ink" strokeWidth={1.5} />
              <h3 className="mt-4 font-serif text-xl leading-snug">{p.title}</h3>
              <p className="mt-2.5 text-[13px] leading-relaxed text-taupe">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Inquiry builder */}
      <section className="border-t border-hairline bg-sand">
        <div className="mx-auto max-w-3xl px-5 py-20 md:px-8 md:py-24">
          <div className="text-center">
            <span className="eyebrow">Bulk Inquiry Builder</span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">Tell us what you need</h2>
            <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-taupe">
              Fill in a few details — your selections compile into a neat WhatsApp
              message, no account or email required.
            </p>
          </div>

          <form
            className="mt-12 space-y-7 border border-hairline bg-alabaster p-6 md:p-10"
            onSubmit={(e) => {
              e.preventDefault();
              window.open(whatsappLink(message), '_blank', 'noreferrer');
            }}
          >
            <div>
              <label className="eyebrow mb-3 block">Occasion / Use Case</label>
              <div className="grid grid-cols-2 gap-2">
                {USE_CASES.map((u) => (
                  <button
                    type="button"
                    key={u}
                    onClick={() => setUseCase(u)}
                    className={`border px-3 py-3 text-[12px] tracking-wide transition-all duration-300 ${
                      useCase === u
                        ? 'border-ink bg-ink text-alabaster'
                        : 'border-hairline text-taupe hover:border-ink hover:text-ink'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <label htmlFor="qty" className="eyebrow mb-3 block">Estimated Quantity</label>
                <select id="qty" value={quantity} onChange={(e) => setQuantity(e.target.value)} className={inputCls}>
                  {QUANTITIES.map((q) => (
                    <option key={q}>{q}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="timeline" className="eyebrow mb-3 block">Delivery Timeline</label>
                <select id="timeline" value={timeline} onChange={(e) => setTimeline(e.target.value)} className={inputCls}>
                  {TIMELINES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="cat" className="eyebrow mb-3 block">Preferred Candle Category</label>
              <select id="cat" value={category} onChange={(e) => setCategory(e.target.value)} className={inputCls}>
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="brand" className="eyebrow mb-3 block">
                Brand / Event Name <span className="normal-case tracking-normal">(optional)</span>
              </label>
              <input
                id="brand"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="e.g. The Verma Wedding, Hotel Nirvana"
                className={inputCls}
              />
            </div>

            <button type="submit" className="btn-primary w-full">
              <Send className="h-4 w-4" strokeWidth={1.75} />
              Send Bulk Inquiry via WhatsApp
            </button>
            <p className="text-center text-[11px] leading-relaxed text-taupe">
              Opens WhatsApp with your inquiry pre-filled — you review it before sending.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
