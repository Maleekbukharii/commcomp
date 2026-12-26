import {
  ChartNoAxesColumn,
  Megaphone,
  Package,
  Plus,
  ShieldAlert,
  Store,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { PriceSplit, PriceSplitBar } from "@/components/price-split";
import { buttonPrimary, buttonSecondary, MockTag, VerdictLabel } from "@/components/ui";
import { formatMoney, formatPercent, unitMargin } from "@/lib/format";
import { recentAnalyses } from "@/lib/mock-data";

const FEATURES = [
  { icon: ChartNoAxesColumn, title: "Market opportunity", text: "How much demand there is, when it peaks and what holds it back." },
  { icon: Store, title: "Competitor analysis", text: "Who already sells this, at what price, and what buyers complain about." },
  { icon: Package, title: "Product analysis", text: "Where your product beats the alternatives and where it falls short." },
  { icon: Wallet, title: "Financial feasibility", text: "What you keep per sale, and how long until the launch pays for itself." },
  { icon: Megaphone, title: "Marketing strategy", text: "Which channels to pay for first, with a plan for the first 90 days." },
  { icon: ShieldAlert, title: "Risk analysis", text: "What could go wrong, how likely it is, and what to do about it." },
];

export default function DashboardPage() {
  const featured = recentAnalyses[0];

  return (
    <div className="space-y-12">
      <section className="grid overflow-hidden rounded-2xl border border-line bg-surface shadow-panel lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="flex flex-col justify-center p-6 sm:p-10">
          <h1 className="max-w-md text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Find out if a product is worth launching
          </h1>
          <p className="mt-4 max-w-md leading-relaxed text-muted">
            Welcome to MarketPilot AI. Describe what you want to sell, and get
            a report on the market, the competition and the money, ending in a
            clear go or no-go.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/analyses/new" className={buttonPrimary}>
              <Plus className="size-4" aria-hidden="true" />
              New analysis
            </Link>
            <Link href="/analyses/sample" className={buttonSecondary}>
              View sample report
            </Link>
          </div>
        </div>
        <div className="border-t border-line bg-brand-soft/50 p-6 sm:p-10 lg:border-l lg:border-t-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h2 className="text-lg font-semibold">
              Where each {formatMoney(featured.unit.price)} goes
            </h2>
            <MockTag />
          </div>
          <p className="mb-5 mt-1 text-sm text-muted">
            {featured.productName}, per unit sold
          </p>
          <PriceSplit unit={featured.unit} />
        </div>
      </section>

      <section aria-labelledby="recent">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 id="recent" className="text-xl font-semibold">Recent analyses</h2>
          <MockTag />
        </div>
        <ul className="divide-y divide-line rounded-xl border border-line bg-surface shadow-panel">
          {recentAnalyses.map((a) => (
            <li
              key={a.id}
              className="grid gap-x-6 gap-y-3 p-5 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1.1fr)_minmax(0,1.1fr)_7rem] lg:items-center"
            >
              <div>
                <p className="font-semibold">{a.productName}</p>
                <p className="mt-0.5 text-sm text-muted">
                  {a.businessModel} in {a.country}, {a.createdOn}
                </p>
              </div>
              <div className="text-sm">
                <VerdictLabel verdict={a.verdict} />
              </div>
              <div>
                <p className="mb-1.5 text-sm text-muted">
                  <span className="font-semibold text-ink">
                    {formatPercent(unitMargin(a.unit))}
                  </span>{" "}
                  profit on {formatMoney(a.unit.price)}
                </p>
                <PriceSplitBar unit={a.unit} />
              </div>
              <div className="text-sm lg:text-right">
                {a.href ? (
                  <Link
                    href={a.href}
                    className="inline-flex min-h-11 items-center font-semibold text-brand underline-offset-4 hover:underline"
                    aria-label={`Open report for ${a.productName}`}
                  >
                    Open report
                  </Link>
                ) : (
                  <span className="text-muted">Example only</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="features">
        <h2 id="features" className="text-xl font-semibold">What each report covers</h2>
        <ul className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <Icon className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
