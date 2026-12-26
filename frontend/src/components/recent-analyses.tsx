"use client";

import Link from "next/link";
import { listAnalyses } from "@/lib/api";
import { formatDate, formatMoney, formatPercent, unitMargin } from "@/lib/format";
import { useLoad } from "@/lib/use-load";
import { PriceSplitBar } from "./price-split";
import { buttonSecondary, VerdictLabel } from "./ui";

const panel = "rounded-xl border border-line bg-surface shadow-panel";

export function RecentAnalyses() {
  const { data, error, retry } = useLoad(listAnalyses);

  if (error) {
    return (
      <div role="alert" className={`${panel} p-6`}>
        <p className="font-semibold">Your analyses didn&apos;t load</p>
        <p className="mb-4 mt-1 text-sm text-muted">{error.message}</p>
        <button type="button" onClick={retry} className={buttonSecondary}>
          Try again
        </button>
      </div>
    );
  }
  if (!data) {
    return <p role="status" className={`${panel} p-6 text-sm text-muted`}>Loading your analyses…</p>;
  }
  if (data.length === 0) {
    return (
      <div className={`${panel} p-6`}>
        <p className="font-semibold">No analyses yet</p>
        <p className="mt-1 text-sm text-muted">
          <Link href="/analyses/new" className="font-semibold text-brand underline underline-offset-4">
            Start a new analysis
          </Link>{" "}
          and it will be listed here.
        </p>
      </div>
    );
  }

  return (
    <ul className={`${panel} divide-y divide-line`}>
      {data.map((a) => (
        <li
          key={a.id}
          className="grid gap-x-6 gap-y-3 p-5 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1.1fr)_minmax(0,1.1fr)_7rem] lg:items-center"
        >
          <div className="min-w-0">
            <p className="wrap-anywhere font-semibold">{a.productName}</p>
            <p className="mt-0.5 text-sm text-muted">
              {a.businessModel} in {a.targetCountry}, {formatDate(a.createdAt)}
            </p>
          </div>
          <div className="text-sm">
            <VerdictLabel verdict={a.verdict} />
          </div>
          <div className="min-w-0">
            <p className="mb-1.5 text-sm text-muted">
              <span className="font-semibold text-ink">
                {formatPercent(unitMargin(a.unit))}
              </span>{" "}
              {a.isPlaceholder ? "example profit" : "profit"} on{" "}
              {formatMoney(a.unit.price, a.currency)}
            </p>
            <PriceSplitBar unit={a.unit} />
          </div>
          <div className="text-sm lg:text-right">
            <Link
              href={`/analyses/${a.id}`}
              className="inline-flex min-h-11 items-center font-semibold text-brand underline-offset-4 hover:underline"
              aria-label={`Open report for ${a.productName}`}
            >
              Open report
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
