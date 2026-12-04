import { Instagram, MessageCircle, MapPin } from 'lucide-react';
import Logo from './Logo';
import { NAV_LINKS, type Page } from './Header';
import { DEFAULT_WA_MESSAGE, INSTAGRAM_URL, whatsappLink } from '../lib/constants';

type FooterProps = {
  onNavigate: (page: Page) => void;
};

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-hairline bg-sand">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-taupe">
              Small-batch, hand-poured candles made with 100% soy & coconut wax
              and therapeutic-grade essential oils — clean, non-toxic light for
              mindful living, celebrations and considered spaces.
            </p>
            <div className="mt-7 flex gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Aura & Wick on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center border border-ink/20 text-ink transition-all duration-300 hover:bg-ink hover:text-alabaster"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={whatsappLink(DEFAULT_WA_MESSAGE)}
                target="_blank"
                rel="noreferrer"
                aria-label="Chat with Aura & Wick on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center border border-ink/20 text-ink transition-all duration-300 hover:bg-ink hover:text-alabaster"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="eyebrow">Explore</h4>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.page}>
                  <button
                    onClick={() => onNavigate(link.page)}
                    className="text-sm text-taupe transition-colors duration-300 hover:text-ink"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="eyebrow">The Studio</h4>
            <ul className="mt-5 space-y-3 text-sm text-taupe">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>Hand-poured in India • Shipping Nationwide</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
                <a
                  href={whatsappLink(DEFAULT_WA_MESSAGE)}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-ink"
                >
                  +91 99999 99999 — WhatsApp the studio
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-ink"
                >
                  @auraandwick
                </a>
              </li>
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-taupe/80">
              Custom scents, weddings, corporate & white-label inquiries welcome.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-7 text-[11px] uppercase tracking-[0.18em] text-taupe md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} Aura & Wick</span>
          <span>Crafted slowly. Burned beautifully.</span>
        </div>
      </div>
    </footer>
  );
}
