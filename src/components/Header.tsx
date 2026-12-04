import { useEffect, useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { DEFAULT_WA_MESSAGE, whatsappLink } from '../lib/constants';

export type Page =
  | 'home'
  | 'candles'
  | 'gifting'
  | 'bulk'
  | 'about'
  | 'care';

export const NAV_LINKS: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Candles', page: 'candles' },
  { label: 'Gifting & Weddings', page: 'gifting' },
  { label: 'Bulk & Corporate', page: 'bulk' },
  { label: 'Our Story', page: 'about' },
  { label: 'Care & Rituals', page: 'care' },
];

type HeaderProps = {
  current: Page;
  onNavigate: (page: Page) => void;
};

export default function Header({ current, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const go = (page: Page) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-hairline bg-alabaster/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
          <button
            onClick={() => go('home')}
            aria-label="Aura & Wick — home"
            className="transition-opacity duration-300 hover:opacity-70"
          >
            <Logo />
          </button>

          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.page}
                onClick={() => go(link.page)}
                className={`relative text-[12px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                  current === link.page ? 'text-ink' : 'text-taupe hover:text-ink'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px bg-ink transition-all duration-300 ${
                    current === link.page ? 'w-full' : 'w-0'
                  }`}
                />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={whatsappLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 border border-ink px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] text-ink transition-all duration-300 hover:bg-ink hover:text-alabaster md:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
              WhatsApp Us
            </a>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-hairline text-ink transition-colors duration-300 hover:border-ink lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile drawer */}
      <div
        className={`fixed inset-0 z-50 bg-alabaster transition-all duration-500 lg:hidden ${
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-hairline px-5">
          <Logo />
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="inline-flex h-10 w-10 items-center justify-center border border-hairline text-ink transition-colors hover:border-ink"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
        <nav className="flex flex-col px-6 pt-10">
          {NAV_LINKS.map((link, i) => (
            <button
              key={link.page}
              onClick={() => go(link.page)}
              style={{ animationDelay: `${i * 60}ms` }}
              className={`animate-fade-up border-b border-hairline py-5 text-left font-serif text-3xl tracking-wide transition-colors duration-300 ${
                current === link.page ? 'text-ink' : 'text-taupe hover:text-ink'
              }`}
            >
              {link.label}
            </button>
          ))}
          <a
            href={whatsappLink(DEFAULT_WA_MESSAGE)}
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
            className="btn-primary mt-10 w-full"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
            WhatsApp Us
          </a>
        </nav>
      </div>
    </>
  );
}
