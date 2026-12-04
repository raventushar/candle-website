type LogoProps = {
  className?: string;
  compact?: boolean;
  dark?: boolean;
};

export default function Logo({ className = '', compact = false, dark = false }: LogoProps) {
  const ink = dark ? '#FAF8F5' : '#1C1B19';
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="h-8 w-8 shrink-0 md:h-9 md:w-9"
        aria-hidden="true"
      >
        {/* flame */}
        <path
          d="M24 6c3.4 4.3 5.1 7.4 5.1 10.4a5.1 5.1 0 0 1-10.2 0C18.9 13.4 20.6 10.3 24 6z"
          stroke={ink}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* wick */}
        <line x1="24" y1="25.5" x2="24" y2="30" stroke={ink} strokeWidth="1.6" />
        {/* vessel */}
        <path d="M15 34h18" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
        <path
          d="M17 34v6.5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V34"
          stroke={ink}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className="font-serif text-xl tracking-[0.14em] md:text-2xl"
            style={{ color: ink }}
          >
            AURA <span className="font-normal">&amp;</span> WICK
          </span>
          <span
            className="mt-1 text-[9px] uppercase tracking-[0.34em]"
            style={{ color: '#6E6A63' }}
          >
            Hand-Poured Candles
          </span>
        </span>
      )}
    </span>
  );
}
