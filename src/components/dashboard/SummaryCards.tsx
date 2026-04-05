import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { computeTotals } from "@/lib/aggregates"
import { formatCurrency } from "@/lib/format"
import type { Transaction } from "@/types"

type SummaryCardsProps = {
  transactions: Transaction[]
}

export function SummaryCards({ transactions }: SummaryCardsProps) {
  const { balance, income, expenses } = computeTotals(transactions)

  const items: {
    title: string
    value: string
    hint: string
    icon: typeof Wallet
    trend?: "up" | "down"
  }[] = [
    {
      title: "Total balance",
      value: formatCurrency(balance),
      hint: "Income minus expenses (all time)",
      icon: Wallet,
      trend: balance >= 0 ? "up" : "down",
    },
    {
      title: "Income",
      value: formatCurrency(income),
      hint: "Recorded inflows",
      icon: ArrowUpRight,
    },
    {
      title: "Expenses",
      value: formatCurrency(expenses),
      hint: "Recorded outflows",
      icon: ArrowDownRight,
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {items.map(({ title, value, hint, icon: Icon, trend }) => (
        <Card key={title} className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-muted-foreground text-sm font-medium">
              {title}
            </CardTitle>
            <Icon
              className={
                trend === "up"
                  ? "text-emerald-600 dark:text-emerald-400 size-4"
                  : trend === "down"
                    ? "text-destructive size-4"
                    : "text-muted-foreground size-4"
              }
            />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold tracking-tight">{value}</p>
            <p className="text-muted-foreground mt-1 text-xs">{hint}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
