import { formatMoney, formatNumber, formatPercent } from "@/lib/format";
import type { BusinessBrief } from "@/lib/types";

/** Plain arithmetic on the numbers being typed. No estimates, no AI. */
export function MarginPreview({ brief }: { brief: BusinessBrief }) {
  const price = Number(brief.sellingPrice);
  const cost = Number(brief.unitCost);
  const budget = Number(brief.budget);
  const ready = price > 0 && brief.unitCost !== "" && cost >= 0;
  const left = price - cost;

  return (
    <div className="rounded-xl border border-line bg-surface p-5 shadow-panel">
      <h2 className="font-semibold">Your numbers so far</h2>
      {!ready ? (
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Enter a selling price and unit cost to see what each sale leaves you.
        </p>
      ) : left <= 0 ? (
        <p className="mt-2 text-sm leading-relaxed">
          <strong className="text-danger">Each sale would earn nothing.</strong>{" "}
          The unit cost is {left === 0 ? "the same as" : "higher than"} the
          selling price. You can still continue, but check both numbers.
        </p>
      ) : (
        <>
          <p className="mt-3 text-3xl font-semibold tracking-tight">
            {formatMoney(left, brief.currency)}
          </p>
          <p className="mt-1 text-sm text-muted">
            left from each sale ({formatPercent(left / price)}) before shipping,
            fees and advertising
          </p>
          <div aria-hidden="true" className="mt-4 flex h-7 gap-0.5">
            {cost > 0 && (
              <div className="rounded bg-series-cost" style={{ flex: `${cost} 0 0` }} />
            )}
            <div className="rounded bg-series-profit" style={{ flex: `${left} 0 0` }} />
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
            <li className="flex items-center gap-2">
              <span className="size-2.5 rounded-sm bg-series-cost" aria-hidden="true" />
              Unit cost
            </li>
            <li className="flex items-center gap-2">
              <span className="size-2.5 rounded-sm bg-series-profit" aria-hidden="true" />
              Left over
            </li>
          </ul>
        </>
      )}
      {ready && budget > 0 && cost > 0 && (
        <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-muted">
          If the whole budget went on stock, it would buy{" "}
          <strong className="text-ink">
            {formatNumber(Math.floor(budget / cost))} units
          </strong>
          .
        </p>
      )}
    </div>
  );
}
