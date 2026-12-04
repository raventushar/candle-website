import { Clock, Scissors, Hand, Recycle } from 'lucide-react';
import { whatsappLink } from '../lib/constants';

const GUIDES = [
  {
    icon: Clock,
    title: 'The First Burn Rule',
    text: 'Your first light matters most. Let the candle burn until the melted wax pool reaches the edges of the vessel — usually 2–3 hours. Wax has memory: a rushed first burn tunnels, and the candle will keep burning down the same narrow channel forever.',
  },
  {
    icon: Scissors,
    title: 'Wick Trimming — 5mm Before Every Light',
    text: 'Trim the wick to about 5mm before every single burn. A long wick flames too high, soots the glass and burns wax faster. No trimmer? Pinch the cold, brittle wick with your fingers or nail clippers — just keep it neat and upright.',
  },
  {
    icon: Hand,
    title: 'How to Safely Use Massage Oil Candles',
    text: 'Our massage candles melt at a low, skin-safe temperature. Light for 10–15 minutes, extinguish the flame, test the warm oil on your fingertip, then pour or scoop it onto skin as a nourishing massage oil. Never apply wax while the candle is lit, and keep it away from eyes and broken skin.',
  },
  {
    icon: Recycle,
    title: 'Repurposing Empty Vessels',
    text: 'Once 5mm or less of wax remains, pour out the warm (never hot) remains, wipe with a paper towel, and wash with warm soapy water. Amber apothecary jars become brush pots or spice jars; ceramic vessels hold tea lights, trinkets or small stems.',
  },
];

export default function Care() {
  return (
    <div className="animate-fade-in">
      {/* Header */}
      <section className="border-b border-hairline bg-sand">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-28 md:px-8 md:pb-20 md:pt-40">
          <span className="eyebrow">Candle Care & Rituals</span>
          <h1 className="mt-5 max-w-2xl font-serif text-5xl leading-[1.1] md:text-6xl">
            A well-kept flame <span className="italic text-taupe">lasts longer</span>
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-taupe">
            Four simple rituals that keep your candles burning evenly, cleanly and
            beautifully — from first light to final repurpose.
          </p>
        </div>
      </section>

      {/* Guides */}
      <section className="mx-auto max-w-4xl px-5 py-20 md:px-8 md:py-24">
        <div className="space-y-0">
          {GUIDES.map((g, i) => (
            <article
              key={g.title}
              style={{ animationDelay: `${i * 80}ms` }}
              className="animate-fade-up grid gap-6 border-b border-hairline py-12 first:pt-0 sm:grid-cols-[auto_1fr] sm:gap-10 md:py-14"
            >
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-hairline text-ink">
                <g.icon className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <div>
                <h2 className="font-serif text-3xl leading-snug">{g.title}</h2>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-taupe">{g.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Quick reference */}
      <section className="border-t border-hairline bg-ink text-alabaster">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center md:px-8 md:py-20">
          <span className="text-[11px] uppercase tracking-[0.28em] text-alabaster/60">
            The Ritual Card
          </span>
          <h2 className="mt-5 font-serif text-3xl md:text-4xl">
            First burn patient • Wick at 5mm • Oil candle unlit on skin • Vessel reborn
          </h2>
          <a
            href={whatsappLink(
              "Hi Aura & Wick! I have a question about candle care and would love some guidance."
            )}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 bg-alabaster px-7 py-3.5 text-[12px] uppercase tracking-[0.18em] text-ink transition-all duration-300 hover:bg-transparent hover:text-alabaster hover:ring-1 hover:ring-alabaster"
          >
            Ask the Studio
          </a>
        </div>
      </section>
    </div>
  );
}
