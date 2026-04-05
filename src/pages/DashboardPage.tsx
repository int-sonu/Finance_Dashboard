import { useFinanceBootstrap } from "@/hooks/useFinanceBootstrap"
import { ChartsSection } from "@/components/dashboard/ChartsSection"
import { InsightsSection } from "@/components/dashboard/InsightsSection"
import { SummaryCards } from "@/components/dashboard/SummaryCards"
import { TransactionsPanel } from "@/components/dashboard/TransactionsPanel"
import { DashboardShell } from "@/components/layout/DashboardShell"
import { useFinanceStore } from "@/stores/finance-store"

export function DashboardPage() {
  useFinanceBootstrap()
  const transactions = useFinanceStore((s) => s.transactions)

  return (
    <DashboardShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-black text-2xl font-semibold tracking-tight">
            Dashboard
          </h1>
         <p className="text-muted-foreground mt-1 text-sm">
  A unified view of your finances with intuitive visuals and actionable insights.
</p>
        </div>
        <SummaryCards transactions={transactions} />
        <ChartsSection transactions={transactions} />
        <InsightsSection transactions={transactions} />
        <TransactionsPanel />
      </div>
    </DashboardShell>
  )
}
