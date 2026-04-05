import type { Transaction } from "@/types"
import { monthKey, monthLabel } from "@/lib/format"

export function computeTotals(transactions: Transaction[]) {
  let income = 0
  let expenses = 0
  for (const t of transactions) {
    if (t.type === "income") income += t.amount
    else expenses += t.amount
  }
  return {
    income,
    expenses,
    balance: income - expenses,
  }
}

export function balanceTrendByMonth(transactions: Transaction[]) {
  const keys = [...new Set(transactions.map((t) => monthKey(t.date)))].sort()
  let running = 0
  return keys.map((key) => {
    const monthTx = transactions.filter((t) => monthKey(t.date) === key)
    for (const t of monthTx) {
      running += t.type === "income" ? t.amount : -t.amount
    }
    return {
      key,
      label: monthLabel(key),
      balance: running,
    }
  })
}

export function spendingByCategory(transactions: Transaction[]) {
  const map = new Map<string, number>()
  for (const t of transactions) {
    if (t.type !== "expense") continue
    map.set(t.category, (map.get(t.category) ?? 0) + t.amount)
  }
  return [...map.entries()]
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount)
}

export function totalsForMonth(
  transactions: Transaction[],
  key: string
) {
  const slice = transactions.filter((t) => monthKey(t.date) === key)
  return computeTotals(slice)
}

export function lastTwoMonthKeys(transactions: Transaction[]): [string, string] | null {
  const keys = [...new Set(transactions.map((t) => monthKey(t.date)))].sort()
  if (keys.length === 0) return null
  if (keys.length === 1) return [keys[0], keys[0]]
  return [keys[keys.length - 2], keys[keys.length - 1]]
}
