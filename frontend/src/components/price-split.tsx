import { formatMoney, unitProfit } from "@/lib/format";
import type { UnitEconomics } from "@/lib/types";

function segments(unit: UnitEconomics) {
  return [
    { name: "Product cost", value: unit.productCost, fill: "bg-series-cost" },
    { name: "Shipping and fees", value: unit.shippingAndFees, fill: "bg-series-fees" },
    { name: "Advertising", value: unit.marketing, fill: "bg-series-marketing" },
    { name: "Profit", value: unitProfit(unit), fill: "bg-series-profit" },
  ].filter((s) => s.value > 0);
}

/** The bar alone, for dense rows. Decorative: put the numbers beside it. */
export function PriceSplitBar({
  unit,
  size = "sm",
}: {
  unit: UnitEconomics;
  size?: "sm" | "lg";
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex w-full gap-0.5 ${size === "lg" ? "h-7" : "h-2"}`}
    >
      {segments(unit).map((s) => (
        <div
          key={s.name}
          className={`${s.fill} ${size === "lg" ? "rounded" : "rounded-sm"}`}
          style={{ flex: `${s.value} 0 0` }}
        />
      ))}
    </div>
  );
}

/** Shows where each unit's selling price goes, with a labelled breakdown. */
export function PriceSplit({
  unit,
  currency = "USD",
}: {
  unit: UnitEconomics;
  currency?: string;
}) {
  const profit = unitProfit(unit);
  return (
    <div>
      <PriceSplitBar unit={unit} size="lg" />
      <dl className="mt-4 divide-y divide-line text-sm">
        {segments(unit).map((s) => (
          <div key={s.name} className="flex items-center justify-between py-2">
            <dt className="flex items-center gap-2.5 text-muted">
              <span className={`size-2.5 rounded-sm ${s.fill}`} aria-hidden="true" />
              {s.name}
            </dt>
            <dd className="font-semibold tabular-nums">
              {formatMoney(s.value, currency)}
            </dd>
          </div>
        ))}
        {profit < 0 && (
          <div className="flex items-center justify-between py-2">
            <dt className="font-semibold text-danger">Loss on each sale</dt>
            <dd className="font-semibold tabular-nums">{formatMoney(-profit, currency)}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}
