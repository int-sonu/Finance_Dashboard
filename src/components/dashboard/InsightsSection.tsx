import { Lightbulb, TrendingDown, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  computeTotals,
  lastTwoMonthKeys,
  spendingByCategory,
  totalsForMonth,
} from "@/lib/aggregates"
import { formatCurrency, monthLabel } from "@/lib/format"
import type { Transaction } from "@/types"

type InsightsSectionProps = {
  transactions: Transaction[]
}

export function InsightsSection({ transactions }: InsightsSectionProps) {
  const byCat = spendingByCategory(transactions)
  const top = byCat[0]
  const pair = lastTwoMonthKeys(transactions)
  const { balance } = computeTotals(transactions)

  let monthCompare: string | null = null
  if (pair) {
    const [prevKey, curKey] = pair
    const prevExp = totalsForMonth(transactions, prevKey).expenses
    const curExp = totalsForMonth(transactions, curKey).expenses
    const delta = curExp - prevExp
    const pct =
      prevExp > 0 ? Math.round((delta / prevExp) * 100) : delta === 0 ? 0 : 100
    monthCompare = `${monthLabel(curKey)} expenses ${delta <= 0 ? "dropped" : "rose"} vs ${monthLabel(prevKey)} (${delta <= 0 ? "" : "+"}${formatCurrency(Math.abs(delta))}, ${pct >= 0 ? "+" : ""}${pct}%).`
  }

  const observation =
    balance >= 0
      ? "Your recorded inflows exceed outflows overall — you are net positive in this mock dataset."
      : "Outflows exceed inflows in the current history — a good moment to review the largest categories below."

  const insights: { title: string; body: string; icon: typeof Lightbulb }[] = []

  if (top) {
    insights.push({
      title: "Highest spending category",
      body: `${top.category} leads expenses at ${formatCurrency(top.amount)} total.`,
      icon: TrendingUp,
    })
  } else {
    insights.push({
      title: "Highest spending category",
      body: "No expense transactions yet — add data to see a leader.",
      icon: TrendingUp,
    })
  }

  insights.push({
    title: "Month-over-month",
    body: monthCompare ?? "Need at least one month of data to compare spending.",
    icon: TrendingDown,
  })

  insights.push({
    title: "Snapshot",
    body: observation,
    icon: Lightbulb,
  })

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-base">Insights</CardTitle>
        <p className="text-muted-foreground text-sm">
          Simple observations derived from your current dataset.
        </p>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-3">
        {insights.map(({ title, body, icon: Icon }) => (
          <div
            key={title}
            className="bg-muted/40 rounded-xl border border-border/80 p-4"
          >
            <div className="mb-2 flex items-center gap-2">
              <Icon className="text-primary size-4 shrink-0" />
              <span className="text-sm font-medium">{title}</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">{body}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
