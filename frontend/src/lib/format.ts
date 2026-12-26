import type { UnitEconomics } from "./types";

/** Formats money, dropping ".00" on whole amounts. */
export function formatMoney(value: number, currency = "USD"): string {
  const digits = Number.isInteger(value) ? 0 : 2;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatPercent(ratio: number): string {
  return `${Math.round(ratio * 100)}%`;
}

export function unitProfit(unit: UnitEconomics): number {
  return (
    unit.price - unit.productCost - unit.shippingAndFees - unit.marketing
  );
}

export function unitMargin(unit: UnitEconomics): number {
  return unitProfit(unit) / unit.price;
}
