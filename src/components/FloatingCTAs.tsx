import { Instagram, MessageCircle } from 'lucide-react';
import { DEFAULT_WA_MESSAGE, INSTAGRAM_URL, whatsappLink } from '../lib/constants';

export default function FloatingCTAs() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Aura & Wick on Instagram"
        className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-hairline bg-ink text-alabaster shadow-lg transition-transform duration-300 hover:scale-105"
      >
        <Instagram className="h-5 w-5" strokeWidth={1.5} />
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-sm bg-ink px-3 py-1.5 text-[11px] tracking-wide text-alabaster opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Follow @auraandwick
        </span>
      </a>
      <a
        href={whatsappLink(DEFAULT_WA_MESSAGE)}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Studio on WhatsApp"
        className="group relative inline-flex h-12 w-12 animate-soft-pulse items-center justify-center rounded-full bg-botanical text-white shadow-lg transition-transform duration-300 hover:scale-105"
      >
        <MessageCircle className="h-5 w-5" strokeWidth={1.75} />
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-sm bg-ink px-3 py-1.5 text-[11px] tracking-wide text-alabaster opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Chat with Studio
        </span>
      </a>
    </div>
  );
}
