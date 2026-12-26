import { formatMoney } from "@/lib/format";

const MIN = 25;
const MAX = 92;

/** Places each competitor's price, and yours, along one scale. */
export function PricePositions({ price, competitors }: {
  price: number;
  competitors: { name: string; price: number }[];
}) {
  const points = [
    ...competitors.map((c) => ({ label: c.name.replace("Competitor ", ""), price: c.price, own: false })),
    { label: "You", price, own: true },
  ];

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
            style={{ left: `${((p.price - MIN) / (MAX - MIN)) * 100}%` }}
          >
            <span className={p.own ? "font-bold" : "text-muted"}>{p.label}</span>
            <span
              className={`my-1.5 rounded-full ring-2 ring-surface ${p.own ? "size-4 bg-brand" : "my-2 size-3 bg-line-strong"}`}
            />
            <span className="font-semibold">{formatMoney(p.price)}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}
