import { formatMoneyShort } from "@/lib/format";

/** Places each competitor's price, and yours, along one scale. */
export function PricePositions({ price, currency, competitors }: {
  price: number;
  currency: string;
  competitors: { name: string; price: number }[];
}) {
  const points = [
    ...competitors.map((c) => ({ label: c.name.replace("Competitor ", ""), price: c.price, own: false })),
    { label: "You", price, own: true },
  ];

  const prices = points.map((p) => p.price);
  const lowest = Math.min(...prices);
  const range = Math.max(...prices) - lowest || 1;
  // Keeps the outer labels 6% in from each end.
  const position = (value: number) => 6 + ((value - lowest) / range) * 88;

  return (
    <figure>
      <figcaption className="font-display font-semibold">Price positions</figcaption>
      {/* Prices are repeated in the table below, so this is hidden from screen readers. */}
      <div aria-hidden="true" className="relative mx-3 mt-4 h-20">
        <div className="absolute inset-x-0 top-8 h-px bg-line-strong" />
        {points.map((p) => (
          <div
            key={p.label}
            className="absolute flex w-12 -translate-x-1/2 flex-col items-center text-xs"
            style={{ left: `${position(p.price)}%` }}
          >
            <span className={p.own ? "font-bold" : "text-muted"}>{p.label}</span>
            <span
              className={`my-1.5 rounded-full ring-2 ring-surface ${p.own ? "size-4 bg-brand" : "my-2 size-3 bg-line-strong"}`}
            />
            <span className={`whitespace-nowrap font-semibold ${p.own ? "" : "max-sm:hidden"}`}>{formatMoneyShort(p.price, currency)}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}
