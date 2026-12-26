import { Check, FlaskConical, Minus } from "lucide-react";
import type { Metadata } from "next";
import { PricePositions } from "@/components/price-positions";
import { PriceSplit } from "@/components/price-split";
import { ReportSection } from "@/components/report-section";
import { TrendChart } from "@/components/trend-chart";
import { VerdictLabel } from "@/components/ui";
import { formatMoney, formatPercent, unitMargin, unitProfit } from "@/lib/format";
import { sampleReport as r } from "@/lib/mock-data";
import type { Verdict } from "@/lib/types";

export const metadata: Metadata = { title: "Sample report" };

const CONTENTS = [
  { id: "market", title: "Market opportunity", rating: r.market.rating },
  { id: "competitors", title: "Competitor analysis", rating: r.competitors.rating },
  { id: "product", title: "Product analysis", rating: r.product.rating },
  { id: "financials", title: "Financial feasibility", rating: r.financials.rating },
  { id: "marketing", title: "Marketing strategy", rating: r.marketing.rating },
  { id: "risks", title: "Risk analysis", rating: r.risks.rating },
  { id: "recommendation", title: "Final recommendation", rating: "" },
];

const th = "py-2.5 pr-4 text-left font-medium text-muted";
const td = "py-3 pr-4 align-top";

export default function SampleReportPage() {
  const profit = unitProfit(r.unit);
  const verdict = r.recommendation.verdict as Verdict;
  const setupTotal = r.financials.setupCosts.reduce((sum, c) => sum + c.amount, 0);
  const topChannel = Math.max(...r.marketing.channels.map((c) => c.amount));

  return (
    <>
      <p className="flex gap-3 rounded-lg bg-notice p-4 text-sm leading-relaxed text-notice-ink">
        <FlaskConical className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <span>
          <strong>This is a sample with mock data.</strong> Every figure,
          competitor and finding is invented to show the layout. Don&apos;t base
          decisions on it.
        </span>
      </p>

      <header className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{r.productName}</h1>
          <p className="mt-3 text-lg"><VerdictLabel verdict={verdict} /></p>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">{r.recommendation.summary}</p>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
          {[
            ["Country", r.brief.country],
            ["Business model", r.brief.businessModel],
            ["Budget", formatMoney(r.brief.budget)],
            ["Budget type", r.brief.budgetType],
          ].map(([term, detail]) => (
            <div key={term}>
              <dt className="text-muted">{term}</dt>
              <dd className="mt-0.5 font-semibold">{detail}</dd>
            </div>
          ))}
          <div className="col-span-2">
            <dt className="text-muted">Audience</dt>
            <dd className="mt-0.5 font-semibold">{r.brief.audience}</dd>
          </div>
        </dl>
      </header>

      <div className="mt-10 grid items-start gap-6 xl:grid-cols-[14rem_minmax(0,1fr)]">
        <nav aria-label="Report sections" className="xl:sticky xl:top-10 print:hidden">
          <ul className="grid gap-x-6 sm:grid-cols-2 xl:grid-cols-1">
            {CONTENTS.map((c) => (
              <li key={c.id} className="border-b border-line">
                <a
                  href={`#${c.id}`}
                  className="flex min-h-11 items-center justify-between gap-3 text-sm font-medium hover:text-brand"
                >
                  {c.title}
                  <span className="font-normal text-muted">{c.rating}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <article className="min-w-0 divide-y divide-line rounded-xl border border-line bg-surface shadow-panel">
          <ReportSection id="market" title="Market opportunity" summary={r.market.summary}>
            <TrendChart
              title="Search interest by month"
              description="Relative scale, where 100 is the busiest month"
              data={r.market.searchInterest}
              valueLabel="Search interest"
            />
            <dl className="mt-8 grid gap-6 sm:grid-cols-3">
              {r.market.findings.map((f) => (
                <div key={f.term}>
                  <dt className="font-semibold">{f.term}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted">{f.detail}</dd>
                </div>
              ))}
            </dl>
          </ReportSection>

          <ReportSection id="competitors" title="Competitor analysis" summary={r.competitors.summary}>
            <PricePositions price={r.unit.price} competitors={r.competitors.rows} />
            <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Competitor table">
              <table className="w-full min-w-[36rem] text-sm">
                <thead className="border-b border-line-strong">
                  <tr>
                    <th scope="col" className={th}>Seller</th>
                    <th scope="col" className={th}>Price</th>
                    <th scope="col" className={th}>Rating</th>
                    <th scope="col" className={th}>Strength</th>
                    <th scope="col" className={th}>Gap</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {r.competitors.rows.map((c) => (
                    <tr key={c.name}>
                      <th scope="row" className={`${td} text-left font-semibold`}>{c.name}</th>
                      <td className={`${td} tabular-nums`}>{formatMoney(c.price)}</td>
                      <td className={`${td} tabular-nums`}>{c.rating} / 5</td>
                      <td className={td}>{c.strength}</td>
                      <td className={td}>{c.gap}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ReportSection>

          <ReportSection id="product" title="Product analysis" summary={r.product.summary}>
            <div className="grid gap-8 sm:grid-cols-2">
              {[
                { title: "Works in its favor", items: r.product.strengths, icon: Check, color: "text-[#00704f]" },
                { title: "Works against it", items: r.product.weaknesses, icon: Minus, color: "text-danger" },
              ].map(({ title, items, icon: Icon, color }) => (
                <div key={title}>
                  <h3 className="font-semibold">{title}</h3>
                  <ul className="mt-3 space-y-3 text-sm leading-relaxed">
                    {items.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <Icon className={`mt-1 size-4 shrink-0 ${color}`} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ReportSection>

          <ReportSection
            id="financials"
            title="Financial feasibility"
            summary={`Each sale leaves ${formatMoney(profit)}, or ${formatPercent(unitMargin(r.unit))} of the price. Selling ${r.financials.breakEvenUnits} units a month covers the ${formatMoney(r.financials.monthlyFixedCosts)} running costs, and launch costs are paid back in month ${r.financials.paybackMonth}.`}
          >
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <h3 className="mb-4 font-semibold">Where each {formatMoney(r.unit.price)} goes</h3>
                <PriceSplit unit={r.unit} />
              </div>
              <div>
                <h3 className="font-semibold">How the budget is spent</h3>
                <table className="mt-2 w-full text-sm">
                  <tbody className="divide-y divide-line">
                    {r.financials.setupCosts.map((c) => (
                      <tr key={c.item}>
                        <th scope="row" className="py-2.5 pr-4 text-left font-normal text-muted">{c.item}</th>
                        <td className="py-2.5 text-right font-semibold tabular-nums">{formatMoney(c.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="border-t border-line-strong">
                    <tr>
                      <th scope="row" className="py-2.5 text-left font-semibold">Total</th>
                      <td className="py-2.5 text-right font-semibold tabular-nums">{formatMoney(setupTotal)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
            <div className="mt-10">
              <TrendChart
                title="Total profit since launch"
                description="Starts below zero because of store setup and safety testing. Excludes tax and cash tied up in stock."
                data={r.financials.cumulativeProfit}
                valueLabel="Total profit"
                money
                zeroLabel="Launch costs paid back"
              />
            </div>
          </ReportSection>

          <ReportSection id="marketing" title="Marketing strategy" summary={r.marketing.summary}>
            <h3 className="font-semibold">Launch budget by channel</h3>
            <ul className="mt-3 space-y-4 text-sm">
              {r.marketing.channels.map((c) => (
                <li key={c.name}>
                  <div className="flex justify-between gap-4">
                    <span>{c.name}</span>
                    <span className="font-semibold tabular-nums">{formatMoney(c.amount)}</span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="mt-1.5 h-2 rounded-r bg-brand"
                    style={{ width: `${(c.amount / topChannel) * 100}%` }}
                  />
                </li>
              ))}
            </ul>
            <h3 className="mt-10 font-semibold">First 90 days</h3>
            <ol className="mt-4 grid gap-6 sm:grid-cols-3">
              {r.marketing.phases.map((p) => (
                <li key={p.when} className="border-t-2 border-brand pt-3">
                  <p className="text-sm text-muted">{p.when}</p>
                  <p className="mt-1 font-semibold">{p.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{p.detail}</p>
                </li>
              ))}
            </ol>
          </ReportSection>

          <ReportSection
            id="risks"
            title="Risk analysis"
            summary="These risks could change the outcome. Safety testing comes first, because nothing can be sold until it passes."
          >
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Risk table">
              <table className="w-full min-w-[36rem] text-sm">
                <thead className="border-b border-line-strong">
                  <tr>
                    <th scope="col" className={th}>Risk</th>
                    <th scope="col" className={th}>Likelihood</th>
                    <th scope="col" className={th}>Impact</th>
                    <th scope="col" className={th}>What to do</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {r.risks.rows.map((k) => (
                    <tr key={k.risk}>
                      <th scope="row" className={`${td} text-left font-semibold`}>{k.risk}</th>
                      <td className={td}>{k.likelihood}</td>
                      <td className={td}>{k.impact}</td>
                      <td className={td}>{k.response}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ReportSection>

          <ReportSection id="recommendation" title="Final recommendation" summary={r.recommendation.summary}>
            <div className="rounded-lg bg-brand-soft p-5 sm:p-6">
              <p className="text-xl"><VerdictLabel verdict={verdict} /></p>
              <h3 className="mt-5 font-semibold">Before ordering stock, confirm that</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed">
                {r.recommendation.conditions.map((c) => (
                  <li key={c} className="flex gap-2.5">
                    <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </ReportSection>
        </article>
      </div>
    </>
  );
}
