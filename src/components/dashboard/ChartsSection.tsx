import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Bar,
  BarChart,
  Cell,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  balanceTrendByMonth,
  spendingByCategory,
} from "@/lib/aggregates"
import { formatCurrency } from "@/lib/format"
import type { Transaction } from "@/types"

const PIE_BAR_COLORS = [
  "oklch(0.55 0.15 264)",
  "oklch(0.55 0.12 145)",
  "oklch(0.65 0.15 85)",
  "oklch(0.55 0.2 25)",
  "oklch(0.5 0.12 200)",
  "oklch(0.55 0.18 310)",
  "oklch(0.5 0.05 0)",
]

type ChartsSectionProps = {
  transactions: Transaction[]
}

export function ChartsSection({ transactions }: ChartsSectionProps) {
  const trend = balanceTrendByMonth(transactions)
  const categories = spendingByCategory(transactions)

  const empty = transactions.length === 0

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Balance trend</CardTitle>
          <p className="text-muted-foreground text-sm">
            Running balance by month from your transaction history.
          </p>
        </CardHeader>
        <CardContent className="h-[280px] pt-0">
          {empty ? (
            <EmptyChart message="Add or restore sample transactions to see the trend." />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="balFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.55 0.15 264)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="oklch(0.55 0.15 264)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                <YAxis
                  tick={{ fontSize: 11 }}
                  tickFormatter={(v: number) =>
                    new Intl.NumberFormat(undefined, {
                      notation: "compact",
                      maximumFractionDigits: 1,
                    }).format(v)
                  }
                />
                <Tooltip
                  formatter={(value: number) => [formatCurrency(value), "Balance"]}
                  labelClassName="font-medium"
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid var(--border)",
                    background: "var(--popover)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="balance"
                  stroke="oklch(0.45 0.18 264)"
                  strokeWidth={2}
                  fill="url(#balFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Spending by category</CardTitle>
          <p className="text-muted-foreground text-sm">
            Expense totals grouped by category (all time).
          </p>
        </CardHeader>
        <CardContent className="h-[280px] pt-0">
          {categories.length === 0 ? (
            <EmptyChart message="No expense rows yet — spending breakdown will appear here." />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categories} layout="vertical" margin={{ left: 8, right: 16 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fontSize: 11 }}
                  tickFormatter={(v: number) =>
                    new Intl.NumberFormat(undefined, {
                      notation: "compact",
                      maximumFractionDigits: 1,
                    }).format(v)
                  }
                />
                <YAxis type="category" dataKey="category" width={88} tick={{ fontSize: 11 }} />
                <Tooltip
                  formatter={(value: number) => [formatCurrency(value), "Spent"]}
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid var(--border)",
                    background: "var(--popover)",
                  }}
                />
                <Bar dataKey="amount" radius={[0, 4, 4, 0]}>
                  {categories.map((_, i) => (
                    <Cell
                      key={i}
                      fill={PIE_BAR_COLORS[i % PIE_BAR_COLORS.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function EmptyChart({ message }: { message: string }) {
  return (
    <div className="bg-muted/40 text-muted-foreground flex h-full items-center justify-center rounded-lg border border-dashed text-center text-sm">
      {message}
    </div>
  )
}
