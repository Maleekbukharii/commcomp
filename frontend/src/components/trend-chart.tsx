"use client";

import { Suspense } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatMoney, formatMoneyShort, formatNumber } from "@/lib/format";

interface TrendChartProps {
  title: string;
  description: string;
  data: { month: string; value: number }[];
  valueLabel: string;
  /** Set for money. Leave out for plain numbers. */
  currency?: string;
  /** Draws a labelled dashed line at zero. */
  zeroLabel?: string;
}

export function TrendChart({
  title,
  description,
  data,
  valueLabel,
  currency,
  zeroLabel,
}: TrendChartProps) {
  const format = (n: number) => (currency ? formatMoney(n, currency) : formatNumber(n));
  const formatTick = (n: number) =>
    currency ? formatMoneyShort(n, currency) : formatNumber(n);

  return (
    <figure>
      <figcaption>
        <h3 className="font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </figcaption>
      <div className="mt-4 h-60">
        {/* Recharts makes random ids, which Next.js only prerenders inside Suspense. */}
        <Suspense fallback={null}>
          <ResponsiveContainer
            width="100%"
            height="100%"
            initialDimension={{ width: 560, height: 240 }}
          >
            <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
              <CartesianGrid vertical={false} stroke="var(--color-line)" />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fill: "var(--color-muted)" }}
                tickMargin={8}
              />
              <YAxis
                width={currency ? 76 : 36}
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fill: "var(--color-muted)" }}
                tickFormatter={formatTick}
              />
              <Tooltip
                formatter={(value) => [format(Number(value)), valueLabel]}
                contentStyle={{
                  borderRadius: 8,
                  borderColor: "var(--color-line)",
                  fontSize: 13,
                }}
                itemStyle={{ color: "var(--color-ink)" }}
              />
              {zeroLabel && (
                <ReferenceLine
                  y={0}
                  stroke="var(--color-muted)"
                  strokeWidth={1.5}
                  strokeDasharray="6 4"
                  label={{
                    value: zeroLabel,
                    position: "insideTopLeft",
                    fontSize: 12,
                    fill: "var(--color-muted)",
                    dy: -20,
                  }}
                />
              )}
              <Line
                dataKey="value"
                name={valueLabel}
                stroke="var(--color-brand)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 5, stroke: "#fff", strokeWidth: 2 }}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </Suspense>
      </div>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer py-1 font-medium text-brand">
          View as table
        </summary>
        <table className="mt-2 w-full max-w-xs">
          <thead>
            <tr className="border-b border-line text-left text-muted">
              <th scope="col" className="py-1.5 font-medium">Month</th>
              <th scope="col" className="py-1.5 text-right font-medium">{valueLabel}</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.month} className="border-b border-line">
                <td className="py-1.5">{d.month}</td>
                <td className="py-1.5 text-right tabular-nums">{format(d.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
