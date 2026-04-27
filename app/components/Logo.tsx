export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="relative inline-flex h-[26px] w-[26px] items-center justify-center">
        <svg viewBox="0 0 32 32" className="h-[26px] w-[26px]" aria-hidden>
          <defs>
            <linearGradient id="pmp-logo-grad" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#ffb7c8" />
              <stop offset="60%" stopColor="#ff7a2a" />
              <stop offset="100%" stopColor="#b07bff" />
            </linearGradient>
          </defs>
          <path
            d="M6 9.5a5.5 5.5 0 0 1 5.5-5.5h6.2c5.7 0 9.3 6.2 6.4 11.2l-3.7 6.5a5.5 5.5 0 0 1-4.8 2.8H11.5A5.5 5.5 0 0 1 6 19v-9.5Z"
            fill="url(#pmp-logo-grad)"
          />
          <path
            d="M11.7 12.4c.4-1.6 1.9-2.7 3.5-2.7h2.4c2.5 0 4 2.7 2.7 4.8l-1.7 2.7c-.6 1-1.7 1.6-2.9 1.6h-2.5c-1.4 0-2.4-1.4-2-2.7l.5-3.7Z"
            fill="#fff"
            fillOpacity="0.95"
          />
        </svg>
      </span>
      <span className="text-display text-[19px] tracking-tight text-ink font-semibold">paymetopost</span>
    </span>
  );
}

