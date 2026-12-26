/** A price tag with a compass needle cut into it. */
export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
        <path
          d="M4 7a3 3 0 0 1 3-3h10.8a3 3 0 0 1 2.1.9l7.2 7.2a3 3 0 0 1 0 4.2L16.3 27.1a3 3 0 0 1-4.2 0L4.9 19.9a3 3 0 0 1-.9-2.1Z"
          className="fill-brand"
        />
        <path d="m10 10 11 4.2-4.8 2-2 4.8Z" fill="#fff" />
      </svg>
      <span className="font-display text-lg font-bold tracking-tight">
        MarketPilot AI
      </span>
    </span>
  );
}
