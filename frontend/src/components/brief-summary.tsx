import Link from "next/link";
import { useEffect, useRef } from "react";
import { formatMoney } from "@/lib/format";
import { BUDGET_TYPES } from "@/lib/form-options";
import type { BusinessBrief } from "@/lib/types";
import { buttonPrimary, buttonSecondary } from "./ui";

export function BriefSummary({
  brief,
  onEdit,
}: {
  brief: BusinessBrief;
  onEdit: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);

  const money = (v: string) => formatMoney(Number(v), brief.currency);
  const budgetType = BUDGET_TYPES.find((t) => t.value === brief.budgetType)?.label;
  const competitors = brief.competitorUrls.filter((u) => u.trim());
  const rows = [
    ["Product", brief.productName],
    ["Description", brief.productDescription],
    ["Target country", brief.targetCountry],
    ["Target audience", brief.targetAudience],
    ["Business model", brief.businessModel],
    ["Selling price", money(brief.sellingPrice)],
    ["Unit cost", money(brief.unitCost)],
    ["Budget", `${money(brief.budget)} (${budgetType?.toLowerCase()})`],
    ["Your website", brief.websiteUrl.trim() || "Not provided"],
    ["Competitors", competitors.join(", ") || "Not provided"],
  ];

  return (
    <div className="max-w-3xl">
      <h1
        ref={heading}
        tabIndex={-1}
        className="text-3xl font-bold tracking-tight outline-none"
      >
        Your brief is complete
      </h1>
      <p className="mt-4 rounded-lg bg-notice p-4 text-sm leading-relaxed text-notice-ink">
        Analysis isn&apos;t available in this version yet, so no report has been
        created. This brief hasn&apos;t been saved and will be lost if you leave
        the page. The sample report shows what a finished one will look like.
      </p>
      <dl className="mt-6 divide-y divide-line rounded-xl border border-line bg-surface px-5 shadow-panel sm:px-8">
        {rows.map(([term, detail]) => (
          <div key={term} className="grid gap-1 py-3.5 text-sm sm:grid-cols-[10rem_minmax(0,1fr)]">
            <dt className="text-muted">{term}</dt>
            <dd className="whitespace-pre-line wrap-anywhere font-medium">{detail}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={onEdit} className={buttonPrimary}>
          Edit brief
        </button>
        <Link href="/analyses/sample" className={buttonSecondary}>
          View sample report
        </Link>
      </div>
    </div>
  );
}
